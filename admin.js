import {
  ref as storageRef,
  uploadBytes,
  getDownloadURL
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js';
import { storage, firebaseReady, firebaseMissing } from './js/firebase-init.js';
import {
  loadFromFirestore,
  loadSeedJson,
  seedFirestoreFromBundle,
  upsertDoc,
  removeDoc,
  slugify,
  nextNumericId,
  allocateNextId,
  ID_SEQUENCES
} from './js/content-store.js';

const ADMIN_USERNAME = 'safar';
const ADMIN_PASSWORD = 'safar';
const ADMIN_SESSION_KEY = 'safar-admin-session-v1';

const state = {
  user: null,
  bundle: {
    settings: {},
    states: [],
    cities: [],
    categories: [],
    places: []
  },
  view: 'dashboard',
  editing: null
};

function isAdminLoggedIn() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
  } catch (error) {
    return false;
  }
}

function setAdminLoggedIn(enabled) {
  try {
    if (enabled) sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    else sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch (error) {
    console.error('Could not update admin session.', error);
  }
}

const loginView = document.getElementById('login-view');
const appView = document.getElementById('app-view');
const globalStatus = document.getElementById('global-status');
const modalRoot = document.getElementById('modal-root');
const modalForm = document.getElementById('modal-form');
const modalTitle = document.getElementById('modal-title');

function setStatus(el, message, kind = '') {
  if (!el) return;
  el.textContent = message || '';
  el.className = `status${kind ? ` ${kind}` : ''}`;
}

function cityName(id) {
  return state.bundle.cities.find(city => city.id === id)?.name || id || '—';
}

function categoryLabel(id) {
  const category = state.bundle.categories.find(item => item.id === id);
  return category ? `${category.title} (${category.type})` : id || '—';
}

function showView(view) {
  state.view = view;
  document.querySelectorAll('.admin-nav button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });
  document.querySelectorAll('.view').forEach(panel => {
    panel.hidden = panel.id !== `view-${view}`;
  });
  renderCurrentView();
}

async function refreshBundle() {
  if (!firebaseReady) {
    state.bundle = await loadSeedJson();
    setStatus(globalStatus, 'Firebase config missing — showing local seed.json only.', 'error');
    return;
  }
  try {
    state.bundle = await loadFromFirestore();
    if (!state.bundle.cities.length) {
      setStatus(globalStatus, 'Firestore is empty. Open Seed / Import to load data/seed.json.', '');
    } else {
      setStatus(globalStatus, `Loaded from Firestore · ${state.bundle.places.length} places`, 'ok');
    }
  } catch (error) {
    console.error(error);
    state.bundle = await loadSeedJson();
    setStatus(globalStatus, `Firestore error: ${error.message}. Showing local seed.`, 'error');
  }
}

function fillCityFilters() {
  ['filter-category-city', 'filter-place-city'].forEach(id => {
    const select = document.getElementById(id);
    if (!select) return;
    const current = select.value;
    select.innerHTML = '<option value="">All cities</option>' +
      state.bundle.cities.map(city => `<option value="${city.id}">${city.name}</option>`).join('');
    select.value = current;
  });
  updatePlaceCategoryFilter();
}

function updatePlaceCategoryFilter() {
  const cityId = document.getElementById('filter-place-city')?.value || '';
  const select = document.getElementById('filter-place-category');
  if (!select) return;
  const current = select.value;
  const categories = state.bundle.categories.filter(category => !cityId || category.cityId === cityId);
  select.innerHTML = '<option value="">All categories</option>' +
    categories.map(category => `<option value="${category.id}">${cityName(category.cityId)} · ${category.title}</option>`).join('');
  select.value = current;
}

function renderDashboard() {
  const { states, cities, categories, places, settings } = state.bundle;
  document.getElementById('dash-stats').innerHTML = `
    <div class="stat"><strong>${states.length}</strong><span>States</span></div>
    <div class="stat"><strong>${cities.length}</strong><span>Cities</span></div>
    <div class="stat"><strong>${categories.length}</strong><span>Categories</span></div>
    <div class="stat"><strong>${places.length}</strong><span>Places</span></div>
  `;
  const details = document.getElementById('dash-details');
  if (!cities.length && !places.length) {
    details.innerHTML = `
      Firestore is empty (zeros are expected until you seed).<br><br>
      <button class="btn accent" type="button" id="dash-goto-seed">Go to Seed / Import</button>
    `;
    document.getElementById('dash-goto-seed')?.addEventListener('click', () => showView('seed'));
    return;
  }
  const byCity = cities.map(city => {
    const count = places.filter(place => place.cityId === city.id).length;
    return `${city.name}: ${count} places`;
  }).join(' · ');
  details.textContent =
    `${byCity || 'No cities yet'}${settings?.source ? ` · source: ${settings.source}` : ''}`;
}

function renderStates() {
  const body = document.getElementById('table-states');
  body.innerHTML = state.bundle.states.map(row => `
    <tr>
      <td>${escapeHtml(row.name)}</td>
      <td>${row.order ?? ''}</td>
      <td><code>${escapeHtml(row.id)}</code></td>
      <td class="row-actions">
        <button type="button" data-edit="states" data-id="${row.id}">Edit</button>
        <button type="button" data-delete="states" data-id="${row.id}">Delete</button>
      </td>
    </tr>
  `).join('') || `<tr><td colspan="4">No states yet.</td></tr>`;
}

function renderCities() {
  const body = document.getElementById('table-cities');
  body.innerHTML = state.bundle.cities.map(row => `
    <tr>
      <td>${escapeHtml(row.name)}</td>
      <td>${escapeHtml(cityName(row.stateId))}</td>
      <td>${escapeHtml(row.theme || '')}</td>
      <td>${row.active === false ? 'No' : 'Yes'}</td>
      <td class="row-actions">
        <button type="button" data-edit="cities" data-id="${row.id}">Edit</button>
        <button type="button" data-delete="cities" data-id="${row.id}">Delete</button>
      </td>
    </tr>
  `).join('') || `<tr><td colspan="5">No cities yet.</td></tr>`;
}

function renderCategories() {
  const cityFilter = document.getElementById('filter-category-city')?.value || '';
  const rows = state.bundle.categories.filter(row => !cityFilter || row.cityId === cityFilter);
  const body = document.getElementById('table-categories');
  body.innerHTML = rows.map(row => `
    <tr>
      <td>${escapeHtml(row.title)}</td>
      <td>${escapeHtml(row.type)}</td>
      <td>${escapeHtml(cityName(row.cityId))}</td>
      <td>${row.order ?? ''}</td>
      <td class="row-actions">
        <button type="button" data-edit="categories" data-id="${row.id}">Edit</button>
        <button type="button" data-delete="categories" data-id="${row.id}">Delete</button>
      </td>
    </tr>
  `).join('') || `<tr><td colspan="5">No categories yet.</td></tr>`;
}

function renderPlaces() {
  const cityFilter = document.getElementById('filter-place-city')?.value || '';
  const categoryFilter = document.getElementById('filter-place-category')?.value || '';
  const rows = state.bundle.places.filter(row =>
    (!cityFilter || row.cityId === cityFilter) &&
    (!categoryFilter || row.categoryId === categoryFilter)
  ).slice(0, 500);
  const body = document.getElementById('table-places');
  body.innerHTML = rows.map(row => `
    <tr>
      <td>${row.photoUrl ? `<img class="thumb" src="${escapeAttr(row.photoUrl)}" alt="">` : '—'}</td>
      <td>${escapeHtml(row.name)}</td>
      <td>${escapeHtml(categoryLabel(row.categoryId))}</td>
      <td>${escapeHtml(cityName(row.cityId))}</td>
      <td>${row.active === false ? 'No' : 'Yes'}</td>
      <td class="row-actions">
        <button type="button" data-edit="places" data-id="${row.id}">Edit</button>
        <button type="button" data-delete="places" data-id="${row.id}">Delete</button>
      </td>
    </tr>
  `).join('') || `<tr><td colspan="6">No places yet.</td></tr>`;
}

function renderCurrentView() {
  fillCityFilters();
  if (state.view === 'dashboard') renderDashboard();
  if (state.view === 'states') renderStates();
  if (state.view === 'cities') renderCities();
  if (state.view === 'categories') renderCategories();
  if (state.view === 'places') renderPlaces();
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/'/g, '&#39;');
}

function parseList(value) {
  return String(value || '')
    .split(',')
    .map(item => item.trim())
    .filter(Boolean);
}

function parseFilters(value) {
  return String(value || '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const [id, label] = line.split('|').map(part => part.trim());
      return { id: id || slugify(label), label: label || id };
    });
}

function filtersToText(filters) {
  if (!Array.isArray(filters)) return 'all|All';
  return filters.map(item => {
    if (Array.isArray(item)) return item.join('|');
    if (item && typeof item === 'object') return `${item.id || ''}|${item.label || item.id || ''}`;
    return String(item);
  }).join('\n');
}

async function openModal(collectionName, row = null) {
  let editingRow = row;
  if (!editingRow) {
    // For new records, always take max(existing)+1 from live Firestore data.
    setStatus(globalStatus, `Allocating next ${collectionName.slice(0, -1)} id…`, '');
    try {
      await refreshBundle();
      const nextId = await allocateNextId(collectionName, state.bundle[collectionName] || []);
      editingRow = { id: nextId };
      setStatus(globalStatus, `Next ${collectionName.slice(0, -1)} id: ${nextId}`, 'ok');
    } catch (error) {
      const nextId = nextNumericId(collectionName, state.bundle[collectionName] || []);
      editingRow = { id: nextId };
      setStatus(globalStatus, error.message || `Using local next id ${nextId}`, 'error');
    }
  }
  state.editing = { collectionName, row: row ? row : null, assignedId: editingRow.id };
  modalTitle.textContent = row ? `Edit ${collectionName.slice(0, -1)}` : `Add ${collectionName.slice(0, -1)}`;
  modalForm.innerHTML = buildFormFields(collectionName, row ? row : { id: editingRow.id });
  modalRoot.hidden = false;
}

function closeModal() {
  state.editing = null;
  modalRoot.hidden = true;
  modalForm.innerHTML = '';
}

function previewId(collectionName, row) {
  if (row && row.id != null && String(row.id).trim() !== '') return String(row.id);
  return nextNumericId(collectionName, state.bundle[collectionName] || []);
}

function buildFormFields(collectionName, row) {
  if (collectionName === 'states') {
    const idValue = previewId('states', row);
    return `
      <label>Id * (auto) <input name="id" value="${escapeAttr(idValue)}" readonly required></label>
      <label>Name * <input name="name" value="${escapeAttr(row.name || '')}" required></label>
      <label>Order * <input name="order" type="number" value="${escapeAttr(row.order ?? 1)}" required></label>
      <p class="panel-sub" style="grid-column:1/-1;margin:0">State ids start at ${ID_SEQUENCES.states} and increase automatically.</p>
    `;
  }
  if (collectionName === 'cities') {
    const idValue = previewId('cities', row);
    const options = state.bundle.states.map(item =>
      `<option value="${item.id}" ${item.id === row.stateId ? 'selected' : ''}>${escapeHtml(item.name)} (${escapeHtml(item.id)})</option>`
    ).join('');
    return `
      <label>Id * (auto) <input name="id" value="${escapeAttr(idValue)}" readonly required></label>
      <label>Name * <input name="name" value="${escapeAttr(row.name || '')}" required></label>
      <label>State * <select name="stateId" required><option value="">Select a state</option>${options}</select></label>
      <label>Slug * <input name="slug" value="${escapeAttr(row.slug || '')}" required></label>
      <label>Theme * <input name="theme" value="${escapeAttr(row.theme || 'blue')}" placeholder="blue|green|orange" required></label>
      <label>Order * <input name="order" type="number" value="${escapeAttr(row.order ?? 1)}" required></label>
      <label class="full">Map query * <input name="mapQuery" value="${escapeAttr(row.mapQuery || '')}" required></label>
      <label class="full">Map highlights * <input name="mapHighlights" value="${escapeAttr(row.mapHighlights || '')}" required></label>
      <label class="full">Community placeholder * <input name="communityPlaceholder" value="${escapeAttr(row.communityPlaceholder || '')}" required></label>
      <label class="full">Hero image URL/path * <input name="heroImage" value="${escapeAttr(row.heroImage || '')}" required></label>
      <label>Active *
        <select name="active" required>
          <option value="true" ${row.active !== false ? 'selected' : ''}>Yes</option>
          <option value="false" ${row.active === false ? 'selected' : ''}>No</option>
        </select>
      </label>
      <p class="panel-sub" style="grid-column:1/-1;margin:0">City ids start at ${ID_SEQUENCES.cities} and increase automatically.</p>
    `;
  }
  if (collectionName === 'categories') {
    const idValue = previewId('categories', row);
    const cityOptions = state.bundle.cities.map(item =>
      `<option value="${item.id}" ${item.id === row.cityId ? 'selected' : ''}>${escapeHtml(item.name)} (${escapeHtml(item.id)})</option>`
    ).join('');
    return `
      <label>Id * (auto) <input name="id" value="${escapeAttr(idValue)}" readonly required></label>
      <label>City * <select name="cityId" required><option value="">Select a city</option>${cityOptions}</select></label>
      <label>Type * <input name="type" value="${escapeAttr(row.type || 'food')}" placeholder="food|stay|market|visit|..." required></label>
      <label>Title * <input name="title" value="${escapeAttr(row.title || '')}" required></label>
      <label class="full">Subtitle * <input name="subtitle" value="${escapeAttr(row.subtitle || '')}" required></label>
      <label>Order * <input name="order" type="number" value="${escapeAttr(row.order ?? 1)}" required></label>
      <label class="full">Tile image URL/path * <input name="tileImage" value="${escapeAttr(row.tileImage || '')}" required></label>
      <label class="full">Filters * (one per line: id|Label)
        <textarea name="filters" required>${escapeHtml(filtersToText(row.filters || [{ id: 'all', label: 'All' }]))}</textarea>
      </label>
      <p class="panel-sub" style="grid-column:1/-1;margin:0">Category ids start at ${ID_SEQUENCES.categories} and increase automatically.</p>
    `;
  }
  const idValue = previewId('places', row);
  const cityOptions = state.bundle.cities.map(item =>
    `<option value="${item.id}" ${item.id === row.cityId ? 'selected' : ''}>${escapeHtml(item.name)} (${escapeHtml(item.id)})</option>`
  ).join('');
  const categoryOptions = state.bundle.categories.map(item =>
    `<option value="${item.id}" ${item.id === row.categoryId ? 'selected' : ''}>${escapeHtml(cityName(item.cityId) + ' · ' + item.title)} (${escapeHtml(item.id)})</option>`
  ).join('');
  return `
    <label>Id * (auto) <input name="id" value="${escapeAttr(idValue)}" readonly required></label>
    <label>Name * <input name="name" value="${escapeAttr(row.name || '')}" required></label>
    <label>City * <select name="cityId" required><option value="">Select a city</option>${cityOptions}</select></label>
    <label>Category * <select name="categoryId" required><option value="">Select a category</option>${categoryOptions}</select></label>
    <label>Type label * <input name="type" value="${escapeAttr(row.type || '')}" required></label>
    <label>Rating * <input name="rating" value="${escapeAttr(row.rating || '')}" required></label>
    <label class="full">Location * <input name="location" value="${escapeAttr(row.location || '')}" required></label>
    <label class="full">Description * <textarea name="desc" required>${escapeHtml(row.desc || '')}</textarea></label>
    <label class="full">Local tip * <textarea name="tip" required>${escapeHtml(row.tip || '')}</textarea></label>
    <label>Tags * (comma) <input name="tags" value="${escapeAttr(Array.isArray(row.tags) ? row.tags.join(', ') : (row.tags || ''))}" required></label>
    <label>Moods * (comma) <input name="moods" value="${escapeAttr(Array.isArray(row.moods) ? row.moods.join(', ') : (row.moods || ''))}" required></label>
    <label>Order * <input name="order" type="number" value="${escapeAttr(row.order ?? 1)}" required></label>
    <label>Active *
      <select name="active" required>
        <option value="true" ${row.active !== false ? 'selected' : ''}>Yes</option>
        <option value="false" ${row.active === false ? 'selected' : ''}>No</option>
      </select>
    </label>
    <label class="full">Photo URL/path * <input name="photoUrl" value="${escapeAttr(row.photoUrl || '')}" placeholder="Required unless you upload a photo"></label>
    <label class="full">Upload new photo <input name="photoFile" type="file" accept="image/*"></label>
    <p class="panel-sub" style="grid-column:1/-1;margin:0">Provide a photo URL/path or upload a photo (at least one is required). Place ids start at ${ID_SEQUENCES.places}.</p>
  `;
}

async function maybeUploadPhoto(file, placeId) {
  if (!file || !file.size) return null;
  if (!firebaseReady || !storage) throw new Error('Storage is not available. Check Firebase config and Storage rules.');
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
  const path = `content/places/${placeId}/${Date.now()}-${safeName}`;
  const fileRef = storageRef(storage, path);
  await uploadBytes(fileRef, file);
  return getDownloadURL(fileRef);
}

function normalizeUniqueName(value) {
  return String(value || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

function findDuplicateByName(collectionName, name, currentId) {
  const needle = normalizeUniqueName(name);
  if (!needle) return null;
  const rows = state.bundle[collectionName] || [];
  return rows.find(item =>
    item.id !== currentId && normalizeUniqueName(item.name) === needle
  ) || null;
}

function requireText(value, label) {
  const text = String(value ?? '').trim();
  if (!text) throw new Error(`${label} is required.`);
  return text;
}

function requireFilled(fields) {
  for (const [value, label] of fields) {
    requireText(value, label);
  }
}

async function saveModal(event) {
  event.preventDefault();
  if (!state.editing) return;
  if (!firebaseReady) {
    setStatus(globalStatus, 'Configure firebase-config.js before saving.', 'error');
    return;
  }
  if (!modalForm.checkValidity()) {
    modalForm.reportValidity();
    setStatus(globalStatus, 'Please fill all required fields marked with *.', 'error');
    return;
  }
  const { collectionName, row } = state.editing;
  const form = new FormData(modalForm);
  const data = Object.fromEntries(form.entries());
  let id = String(data.id || '').trim();

  try {
    // Primary key is always numeric: edit keeps id; create = max(existing in DB)+1.
    if (row && row.id) {
      id = String(row.id);
    } else {
      await refreshBundle();
      id = await allocateNextId(collectionName, state.bundle[collectionName] || []);
    }

    if (collectionName === 'states') {
      const name = requireText(data.name, 'State name').replace(/\s+/g, ' ');
      requireFilled([[data.order, 'Order']]);
      const duplicate = findDuplicateByName('states', name, id);
      if (duplicate) {
        throw new Error(`State "${duplicate.name}" already exists. State names must be unique.`);
      }
      await upsertDoc('states', id, {
        name,
        order: Number(data.order || 0)
      });
    } else if (collectionName === 'cities') {
      const name = requireText(data.name, 'City name').replace(/\s+/g, ' ');
      requireFilled([
        [data.stateId, 'State'],
        [data.slug || slugify(name), 'Slug'],
        [data.theme, 'Theme'],
        [data.order, 'Order'],
        [data.mapQuery, 'Map query'],
        [data.mapHighlights, 'Map highlights'],
        [data.communityPlaceholder, 'Community placeholder'],
        [data.heroImage, 'Hero image URL/path'],
        [data.active, 'Active']
      ]);
      const duplicate = findDuplicateByName('cities', name, id);
      if (duplicate) {
        throw new Error(`City "${duplicate.name}" already exists. City names must be unique.`);
      }
      await upsertDoc('cities', id, {
        stateId: requireText(data.stateId, 'State'),
        name,
        slug: requireText(data.slug || slugify(name), 'Slug').trim(),
        theme: requireText(data.theme, 'Theme').trim(),
        mapQuery: requireText(data.mapQuery, 'Map query').trim(),
        mapHighlights: requireText(data.mapHighlights, 'Map highlights').trim(),
        communityPlaceholder: requireText(data.communityPlaceholder, 'Community placeholder').trim(),
        heroImage: requireText(data.heroImage, 'Hero image URL/path').trim(),
        order: Number(data.order || 0),
        active: data.active !== 'false'
      });
    } else if (collectionName === 'categories') {
      requireFilled([
        [data.cityId, 'City'],
        [data.type, 'Type'],
        [data.title, 'Title'],
        [data.subtitle, 'Subtitle'],
        [data.order, 'Order'],
        [data.tileImage, 'Tile image URL/path'],
        [data.filters, 'Filters']
      ]);
      await upsertDoc('categories', id, {
        cityId: requireText(data.cityId, 'City'),
        type: requireText(data.type, 'Type').trim(),
        title: requireText(data.title, 'Title').trim(),
        subtitle: requireText(data.subtitle, 'Subtitle').trim(),
        order: Number(data.order || 0),
        tileImage: requireText(data.tileImage, 'Tile image URL/path').trim(),
        filters: parseFilters(data.filters)
      });
    } else if (collectionName === 'places') {
      requireFilled([
        [data.name, 'Name'],
        [data.cityId, 'City'],
        [data.categoryId, 'Category'],
        [data.type, 'Type label'],
        [data.rating, 'Rating'],
        [data.location, 'Location'],
        [data.desc, 'Description'],
        [data.tip, 'Local tip'],
        [data.tags, 'Tags'],
        [data.moods, 'Moods'],
        [data.order, 'Order'],
        [data.active, 'Active']
      ]);
      let photoUrl = String(data.photoUrl || '').trim();
      const fileInput = modalForm.querySelector('[name="photoFile"]');
      const file = fileInput?.files?.[0];
      if (file) photoUrl = await maybeUploadPhoto(file, id);
      photoUrl = requireText(photoUrl, 'Photo URL/path (or upload a photo)');
      await upsertDoc('places', id, {
        cityId: requireText(data.cityId, 'City'),
        categoryId: requireText(data.categoryId, 'Category'),
        name: requireText(data.name, 'Name').trim(),
        type: requireText(data.type, 'Type label').trim(),
        tags: parseList(data.tags),
        rating: requireText(data.rating, 'Rating').trim(),
        location: requireText(data.location, 'Location').trim(),
        desc: requireText(data.desc, 'Description').trim(),
        tip: requireText(data.tip, 'Local tip').trim(),
        moods: parseList(data.moods),
        photoUrl,
        order: Number(data.order || 0),
        active: data.active !== 'false'
      });
    }
    closeModal();
    await refreshBundle();
    renderCurrentView();
    setStatus(globalStatus, `Saved ${collectionName.slice(0, -1)} “${id}”.`, 'ok');
  } catch (error) {
    console.error(error);
    setStatus(globalStatus, error.message || 'Save failed', 'error');
  }
}

async function deleteRow(collectionName, id) {
  if (!firebaseReady) {
    setStatus(globalStatus, 'Configure firebase-config.js before deleting.', 'error');
    return;
  }
  if (!confirm(`Delete ${collectionName} / ${id}?`)) return;
  try {
    await removeDoc(collectionName, id);
    await refreshBundle();
    renderCurrentView();
    setStatus(globalStatus, `Deleted ${id}.`, 'ok');
  } catch (error) {
    setStatus(globalStatus, error.message || 'Delete failed', 'error');
  }
}

async function runSeed(replace) {
  const log = document.getElementById('seed-log');
  if (!firebaseReady) {
    log.textContent = 'Firebase is not configured. Fill firebase-config.js first.';
    return;
  }
  log.textContent = 'Loading data/seed.json…';
  try {
    const bundle = await loadSeedJson();
    log.textContent += `\nLoaded ${bundle.places.length} places. Writing to Firestore${replace ? ' (replace)' : ' (merge)'}…`;
    const counts = await seedFirestoreFromBundle(bundle, { clearExisting: replace });
    log.textContent += `\nDone.\n${JSON.stringify(counts, null, 2)}`;
    await refreshBundle();
    renderCurrentView();
    setStatus(globalStatus, 'Seed completed.', 'ok');
  } catch (error) {
    console.error(error);
    log.textContent += `\nError: ${error.message}`;
    setStatus(globalStatus, error.message, 'error');
  }
}

function bindEvents() {
  document.getElementById('login-form').addEventListener('submit', async event => {
    event.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const status = document.getElementById('login-status');
    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
      setStatus(status, 'Invalid username or password.', 'error');
      return;
    }
    setStatus(status, '');
    setAdminLoggedIn(true);
    await enterAdmin();
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    setAdminLoggedIn(false);
    showLoggedOut();
  });
  document.getElementById('admin-nav').addEventListener('click', event => {
    const btn = event.target.closest('button[data-view]');
    if (btn) showView(btn.dataset.view);
  });
  document.body.addEventListener('click', event => {
    const createBtn = event.target.closest('[data-create]');
    if (createBtn) {
      openModal(createBtn.dataset.create);
      return;
    }
    const editBtn = event.target.closest('[data-edit]');
    if (editBtn) {
      const collectionName = editBtn.dataset.edit;
      const row = state.bundle[collectionName].find(item => item.id === editBtn.dataset.id);
      if (row) openModal(collectionName, row);
    }
    const deleteBtn = event.target.closest('[data-delete]');
    if (deleteBtn) deleteRow(deleteBtn.dataset.delete, deleteBtn.dataset.id);
  });
  document.getElementById('modal-cancel').addEventListener('click', closeModal);
  modalRoot.addEventListener('click', event => {
    if (event.target === modalRoot) closeModal();
  });
  modalForm.addEventListener('submit', saveModal);
  document.getElementById('filter-category-city')?.addEventListener('change', renderCategories);
  document.getElementById('filter-place-city')?.addEventListener('change', () => {
    updatePlaceCategoryFilter();
    renderPlaces();
  });
  document.getElementById('filter-place-category')?.addEventListener('change', renderPlaces);
  document.getElementById('seed-merge-btn').addEventListener('click', () => runSeed(false));
  document.getElementById('seed-replace-btn').addEventListener('click', () => {
    if (confirm('This deletes existing Firestore content collections, then re-seeds. Continue?')) runSeed(true);
  });
  document.getElementById('reload-btn').addEventListener('click', async () => {
    await refreshBundle();
    renderCurrentView();
  });
}

function showLoggedIn() {
  loginView.hidden = true;
  appView.hidden = false;
  document.getElementById('admin-user').textContent = `Signed in as ${ADMIN_USERNAME}`;
}

function showLoggedOut() {
  state.user = null;
  appView.hidden = true;
  loginView.hidden = false;
  const form = document.getElementById('login-form');
  if (form) form.reset();
  setStatus(document.getElementById('login-status'), '');
}

async function enterAdmin() {
  state.user = { username: ADMIN_USERNAME };
  showLoggedIn();
  await refreshBundle();
  showView('dashboard');
}

bindEvents();

if (!firebaseReady) {
  const warn = document.getElementById('login-config-warn');
  warn.hidden = false;
  warn.textContent = `Firebase config is optional for login. To save to Firestore, add firebase-config.js values. Missing: ${firebaseMissing.join(', ') || 'values'}. See FIREBASE_SETUP.md.`;
}

if (isAdminLoggedIn()) {
  enterAdmin();
} else {
  showLoggedOut();
}
