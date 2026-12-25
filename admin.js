import {
  ref as storageRef,
  uploadBytes,
  getDownloadURL
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { auth, storage, firebaseReady, firebaseMissing } from './js/firebase-init.js';
import {
  loadFromFirestore,
  loadSeedJson,
  seedFirestoreFromBundle,
  upsertDoc,
  removeDoc,
  slugify,
  nextNumericId,
  allocateNextId,
  ID_SEQUENCES,
  migrateCategoryHierarchy
} from './js/content-store.js';
import {
  getParentCategories,
  getChildCategories,
  isLegacyCityCategory,
  categoryDisplayName,
  slugifyCode,
  slugifyName,
  TAXONOMY
} from './js/category-hierarchy.js';

const SUBCATEGORY_PRESETS = Object.fromEntries(
  TAXONOMY.map(parent => [
    parent.code,
    parent.children.map(child => ({
      name: child.name,
      slug: child.slug,
      code: child.code,
      displayOrder: child.displayOrder
    }))
  ])
);

const expandedParents = new Set();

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
  editing: null,
  authReady: false
};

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
  if (!category) return id || '—';
  return `${categoryDisplayName(category)}${category.code ? ` (${category.code})` : ''}`;
}

function stateName(id) {
  return state.bundle.states.find(item => item.id === id)?.name || id || '—';
}

const PARENT_TYPE_CODES = new Set(['FOOD', 'STAY', 'MARKET', 'VISIT']);

function isParentCategory(cat) {
  if (!cat || isLegacyCityCategory(cat)) return false;
  if (cat.parentId) return false;
  if (Number(cat.level) === 2) return false;
  if (Number(cat.level) === 1) return true;
  if (cat.code && PARENT_TYPE_CODES.has(String(cat.code).toUpperCase())) return true;
  return false;
}

function hierarchyParents() {
  const fromHelper = getParentCategories(state.bundle.categories || []);
  if (fromHelper.length) return fromHelper.filter(isParentCategory);
  return (state.bundle.categories || []).filter(isParentCategory)
    .sort((a, b) => (a.displayOrder ?? a.order ?? 0) - (b.displayOrder ?? b.order ?? 0));
}

function allHierarchyCategories() {
  return (state.bundle.categories || []).filter(cat => !isLegacyCityCategory(cat));
}

function placesUsingCategory(categoryId) {
  return (state.bundle.places || []).filter(place =>
    place.categoryId === categoryId || place.subcategoryId === categoryId
  );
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
  const stateSelect = document.getElementById('filter-place-state');
  if (stateSelect) {
    const currentState = stateSelect.value;
    stateSelect.innerHTML = '<option value="">All states</option>' +
      state.bundle.states.map(item => `<option value="${item.id}">${item.name}</option>`).join('');
    stateSelect.value = currentState;
  }

  const selectedState = document.getElementById('filter-place-state')?.value || '';
  const citySelect = document.getElementById('filter-place-city');
  if (citySelect) {
    const current = citySelect.value;
    const cities = state.bundle.cities.filter(city => !selectedState || city.stateId === selectedState);
    citySelect.innerHTML = '<option value="">All cities</option>' +
      cities.map(city => `<option value="${city.id}">${city.name}</option>`).join('');
    citySelect.value = cities.some(city => city.id === current) ? current : '';
  }

  updateCategoryPageFilters();
  updatePlaceCategoryFilter();
  updatePlaceSubcategoryFilter();
}

/** Category page: Category + Subcategory dropdowns (dynamic from Firestore). */
function updateCategoryPageFilters() {
  const parentSelect = document.getElementById('filter-category-parent');
  const subSelect = document.getElementById('filter-category-sub');
  if (!parentSelect || !subSelect) return;

  const parents = hierarchyParents();

  const currentParent = parentSelect.value;
  parentSelect.innerHTML = '<option value="">All categories</option>' +
    parents.map(cat => {
      const value = cat.code || cat.id;
      return `<option value="${escapeAttr(value)}">${escapeHtml(categoryDisplayName(cat))}</option>`;
    }).join('');

  if (currentParent && parents.some(cat => cat.code === currentParent || cat.id === currentParent)) {
    parentSelect.value = currentParent;
  } else {
    parentSelect.value = '';
  }
  updateCategorySubFilter();
}

function resolveSelectedParentCategory() {
  const value = document.getElementById('filter-category-parent')?.value || '';
  if (!value) return null;
  return (state.bundle.categories || []).find(cat => cat.code === value || cat.id === value) || null;
}

function updateCategorySubFilter() {
  const subSelect = document.getElementById('filter-category-sub');
  if (!subSelect) return;
  const parent = resolveSelectedParentCategory();
  const current = subSelect.value;
  if (!parent) {
    subSelect.innerHTML = '<option value="">All subcategories</option>';
    subSelect.value = '';
    subSelect.disabled = true;
    return;
  }
  const children = getChildCategories(state.bundle.categories, parent.id)
    .concat(
      (state.bundle.categories || []).filter(cat =>
        String(cat.parentId || '') === String(parent.id) &&
        (cat.status === 'inactive' || cat.active === false)
      )
    )
    .filter((cat, index, arr) => arr.findIndex(item => item.id === cat.id) === index)
    .sort((a, b) => (a.displayOrder ?? a.order ?? 0) - (b.displayOrder ?? b.order ?? 0));

  subSelect.disabled = false;
  subSelect.innerHTML = '<option value="">All subcategories</option>' +
    children.map(cat => `<option value="${escapeAttr(cat.code || cat.id)}">${escapeHtml(categoryDisplayName(cat))}</option>`).join('');
  subSelect.value = children.some(cat => cat.code === current || cat.id === current) ? current : '';
}

function updatePlaceCategoryFilter() {
  const select = document.getElementById('filter-place-category');
  if (!select) return;
  const current = select.value;
  const parents = hierarchyParents();
  select.innerHTML = '<option value="">All</option>' +
    parents.map(category => `<option value="${category.id}">${escapeHtml(categoryDisplayName(category))}</option>`).join('');
  select.value = parents.some(category => category.id === current) ? current : '';
}

function updatePlaceSubcategoryFilter() {
  const parentId = document.getElementById('filter-place-category')?.value || '';
  const select = document.getElementById('filter-place-subcategory');
  if (!select) return;
  const current = select.value;
  const children = parentId ? getChildCategories(state.bundle.categories, parentId) : [];
  select.innerHTML = '<option value="">All</option>' +
    children.map(category => `<option value="${category.id}">${escapeHtml(categoryDisplayName(category))}</option>`).join('');
  select.value = children.some(category => category.id === current) ? current : '';
  select.disabled = !parentId;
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
  const search = (document.getElementById('filter-category-search')?.value || '').trim().toLowerCase();
  const statusFilter = document.getElementById('filter-category-status')?.value || '';
  const selectedParent = resolveSelectedParentCategory();
  const selectedSubValue = document.getElementById('filter-category-sub')?.value || '';
  const tree = document.getElementById('category-tree');
  let parents = (state.bundle.categories || [])
    .filter(isParentCategory)
    .sort((a, b) => (a.displayOrder ?? a.order ?? 0) - (b.displayOrder ?? b.order ?? 0));

  if (selectedParent) {
    parents = parents.filter(cat => cat.id === selectedParent.id);
  }

  const matches = (cat) => {
    if (statusFilter === 'active' && cat.status === 'inactive') return false;
    if (statusFilter === 'inactive' && cat.status !== 'inactive' && cat.active !== false) return false;
    if (selectedSubValue && Number(cat.level) === 2) {
      if (cat.code !== selectedSubValue && cat.id !== selectedSubValue) return false;
    }
    if (!search) return true;
    const hay = `${categoryDisplayName(cat)} ${cat.code || ''} ${cat.slug || ''}`.toLowerCase();
    return hay.includes(search);
  };

  // Keep parents expanded by default so hierarchy is obvious.
  parents.forEach(parent => expandedParents.add(parent.id));

  tree.innerHTML = parents.map(parent => {
    let children = (state.bundle.categories || [])
      .filter(cat =>
        String(cat.parentId || '') === String(parent.id) &&
        !isParentCategory(cat) &&
        !isLegacyCityCategory(cat)
      )
      .sort((a, b) => (a.displayOrder ?? a.order ?? 0) - (b.displayOrder ?? b.order ?? 0));

    if (selectedSubValue) {
      children = children.filter(cat => cat.code === selectedSubValue || cat.id === selectedSubValue);
    }

    const parentVisible = matches(parent) || children.some(matches);
    if (!parentVisible) return '';

    const open = expandedParents.has(parent.id) || Boolean(search) || Boolean(selectedParent) || Boolean(selectedSubValue);
    const status = parent.status === 'inactive' || parent.active === false ? 'inactive' : 'active';
    const childRows = children.filter(matches).map(child => {
      const childStatus = child.status === 'inactive' || child.active === false ? 'inactive' : 'active';
      return `
        <div class="cat-child">
          <div class="cat-child-info">
            <strong>${escapeHtml(categoryDisplayName(child))}</strong>
            <span class="cat-meta">order ${child.displayOrder ?? child.order ?? ''}</span>
            <span class="cat-badge ${childStatus}">${childStatus}</span>
          </div>
          <span class="row-actions">
            <button type="button" data-edit="categories" data-id="${child.id}">Edit</button>
            <button type="button" data-toggle-status="categories" data-id="${child.id}">${childStatus === 'active' ? 'Deactivate' : 'Activate'}</button>
            <button type="button" data-delete="categories" data-id="${child.id}">Delete</button>
          </span>
        </div>`;
    }).join('') || `<div class="cat-empty">No subcategories yet. Local Market can stay empty.</div>`;

    return `
      <div class="cat-parent ${open ? 'open' : ''}" data-parent-id="${parent.id}">
        <div class="cat-parent-head" data-toggle-parent="${parent.id}">
          <div class="cat-parent-info">
            <span class="cat-chevron">${open ? '▼' : '▶'}</span>
            <strong>${escapeHtml(categoryDisplayName(parent))}</strong>
            <span class="cat-meta">order ${parent.displayOrder ?? parent.order ?? ''} · ${children.length} sub</span>
            <span class="cat-badge ${status}">${status}</span>
          </div>
          <span class="row-actions" onclick="event.stopPropagation()">
            <button type="button" data-edit="categories" data-id="${parent.id}">Edit</button>
            <button type="button" data-add-child="${parent.id}">Add subcategory</button>
            <button type="button" data-toggle-status="categories" data-id="${parent.id}">${status === 'active' ? 'Deactivate' : 'Activate'}</button>
          </span>
        </div>
        <div class="cat-children">${childRows}</div>
      </div>`;
  }).join('') || `<p class="panel-sub">No hierarchy categories yet. Use Seed → “Migrate category hierarchy (safe)”.</p>`;

  const legacyBody = document.getElementById('table-legacy-categories');
  if (legacyBody) {
    const legacy = (state.bundle.categories || []).filter(isLegacyCityCategory);
    legacyBody.innerHTML = legacy.map(row => `
      <tr>
        <td>${escapeHtml(row.title || row.name || '')}</td>
        <td>${escapeHtml(row.type || '')}</td>
        <td>${escapeHtml(cityName(row.cityId))}</td>
        <td>${row.status === 'inactive' || row.active === false ? 'inactive' : 'active'}</td>
        <td>${escapeHtml(row.id)}</td>
      </tr>
    `).join('') || `<tr><td colspan="5">No legacy categories.</td></tr>`;
  }
}

function renderPlaces() {
  const stateFilter = document.getElementById('filter-place-state')?.value || '';
  const cityFilter = document.getElementById('filter-place-city')?.value || '';
  const categoryFilter = document.getElementById('filter-place-category')?.value || '';
  const subcategoryFilter = document.getElementById('filter-place-subcategory')?.value || '';
  const statusFilter = document.getElementById('filter-place-status')?.value || '';
  const cityIds = new Set(
    state.bundle.cities
      .filter(city => !stateFilter || city.stateId === stateFilter)
      .map(city => city.id)
  );
  const rows = state.bundle.places.filter(row => {
    if (stateFilter && !cityIds.has(row.cityId)) return false;
    if (cityFilter && row.cityId !== cityFilter) return false;
    if (categoryFilter && row.categoryId !== categoryFilter) return false;
    if (subcategoryFilter && row.subcategoryId !== subcategoryFilter) return false;
    if (statusFilter === 'active' && row.active === false) return false;
    if (statusFilter === 'inactive' && row.active !== false) return false;
    return true;
  }).slice(0, 500);
  const body = document.getElementById('table-places');
  body.innerHTML = rows.map(row => `
    <tr>
      <td>${row.photoUrl ? `<img class="thumb" src="${escapeAttr(row.photoUrl)}" alt="">` : '—'}</td>
      <td>${escapeHtml(row.name)}</td>
      <td>${escapeHtml(row.categoryName || categoryLabel(row.categoryId))}</td>
      <td>${escapeHtml(row.subcategoryName || (row.subcategoryId ? categoryLabel(row.subcategoryId) : '—'))}</td>
      <td>${escapeHtml(cityName(row.cityId))}</td>
      <td>${escapeHtml(formatPlaceRating(row))}</td>
      <td>${row.active === false ? 'No' : 'Yes'}</td>
      <td class="row-actions">
        <button type="button" data-edit="places" data-id="${row.id}">Edit</button>
        <button type="button" data-delete="places" data-id="${row.id}">Delete</button>
      </td>
    </tr>
  `).join('') || `<tr><td colspan="8">No places yet.</td></tr>`;
}

function formatPlaceRating(place) {
  const score = Number(place?.ratingScore);
  if (Number.isFinite(score) && score > 0) return `★ ${score.toFixed(1)}`;
  return String(place?.rating || '—');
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
  const isNew = !row || row.id == null || String(row.id).trim() === '';
  let editingRow = row ? { ...row } : {};
  if (isNew) {
    // For new records, always take max(existing)+1 from live Firestore data.
    setStatus(globalStatus, `Allocating next ${collectionName.slice(0, -1)} id…`, '');
    try {
      await refreshBundle();
      const nextId = await allocateNextId(collectionName, state.bundle[collectionName] || []);
      editingRow = { ...editingRow, id: nextId };
      setStatus(globalStatus, `Next ${collectionName.slice(0, -1)} id: ${nextId}`, 'ok');
    } catch (error) {
      const nextId = nextNumericId(collectionName, state.bundle[collectionName] || []);
      editingRow = { ...editingRow, id: nextId };
      setStatus(globalStatus, error.message || `Using local next id ${nextId}`, 'error');
    }
  }
  state.editing = { collectionName, row: isNew ? null : row, assignedId: editingRow.id };
  const singularLabels = { categories: 'category', cities: 'city', places: 'place', states: 'state' };
  const singular = singularLabels[collectionName] || collectionName;
  modalTitle.textContent = isNew
    ? (collectionName === 'categories' ? 'Add subcategory' : `Add ${singular}`)
    : `Edit ${singular}`;
  modalForm.innerHTML = buildFormFields(collectionName, editingRow);
  modalRoot.hidden = false;
  if (collectionName === 'categories') wireCategoryModalHelpers();
  if (collectionName === 'places') wirePlaceModalHelpers();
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
    const isExistingCategory = Boolean(row?.id && (state.bundle.categories || []).some(item => item.id === row.id));
    const isParentEdit = isExistingCategory && isParentCategory(row);
    const parents = hierarchyParents();
    const selectedParentId = row.parentId || parents[0]?.id || '';
    const selectedParent = parents.find(item => item.id === selectedParentId) || parents[0];
    const parentCode = selectedParent?.code || 'FOOD';
    const presets = SUBCATEGORY_PRESETS[parentCode] || [];
    const nameValue = row.name || row.title || '';
    const matchedPreset = presets.find(item =>
      item.code === row.code || item.slug === row.slug || item.name.toLowerCase() === nameValue.toLowerCase()
    );
    const parentOptions = parents.map(item =>
      `<option value="${item.id}" ${item.id === selectedParentId ? 'selected' : ''}>${escapeHtml(categoryDisplayName(item))}</option>`
    ).join('');
    const presetOptions = [
      `<option value="">Custom subcategory…</option>`,
      ...presets.map(item =>
        `<option value="${escapeAttr(item.code)}" ${matchedPreset?.code === item.code ? 'selected' : ''}>${escapeHtml(item.name)}</option>`
      )
    ].join('');

    if (isParentEdit) {
      return `
        <label>Id * (auto) <input name="id" value="${escapeAttr(idValue)}" readonly required></label>
        <input type="hidden" name="level" value="1"/>
        <input type="hidden" name="parentId" value=""/>
        <input type="hidden" name="typeCode" value="${escapeAttr(row.code || '')}"/>
        <label>Parent category <input value="${escapeAttr(categoryDisplayName(row))}" readonly></label>
        <label>Name * <input name="name" id="category-name" value="${escapeAttr(nameValue)}" required></label>
        <label>Slug * <input name="slug" id="category-slug" value="${escapeAttr(row.slug || '')}" readonly required></label>
        <label>Code * <input name="code" id="category-code" value="${escapeAttr(row.code || '')}" readonly required></label>
        <label>Display order * <input name="displayOrder" type="number" value="${escapeAttr(row.displayOrder ?? row.order ?? 1)}" required></label>
        <label>Status *
          <select name="status" required>
            <option value="active" ${row.status !== 'inactive' && row.active !== false ? 'selected' : ''}>active</option>
            <option value="inactive" ${row.status === 'inactive' || row.active === false ? 'selected' : ''}>inactive</option>
          </select>
        </label>
        <label class="full">Subtitle <input name="subtitle" value="${escapeAttr(row.subtitle || '')}"></label>
        <label class="full">Tile image URL/path <input name="tileImage" value="${escapeAttr(row.tileImage || '')}"></label>
        <p class="panel-sub" style="grid-column:1/-1;margin:0">Parent categories are fixed. Edit display settings only.</p>
      `;
    }

    return `
      <p class="panel-sub full" style="margin:0 0 4px">Flow: choose parent (e.g. Food) → choose subcategory (e.g. Cafe) → fill details → Save to Firestore.</p>
      <label>Id * (auto) <input name="id" value="${escapeAttr(idValue)}" readonly required></label>
      <input type="hidden" name="level" value="2"/>
      <label>1. Parent category *
        <select name="parentId" id="category-parent" required>
          <option value="">Select parent</option>
          ${parentOptions}
        </select>
      </label>
      <label>2. Subcategory *
        <select id="category-preset" ${presets.length ? '' : 'disabled'}>
          ${presetOptions}
        </select>
      </label>
      <label>Subcategory name * <input name="name" id="category-name" value="${escapeAttr(nameValue)}" required placeholder="e.g. Cafe"></label>
      <label>Slug * <input name="slug" id="category-slug" value="${escapeAttr(row.slug || slugifyName(nameValue))}" required></label>
      <label>Code * <input name="code" id="category-code" value="${escapeAttr(row.code || (nameValue ? slugifyCode(nameValue) : ''))}" required></label>
      <label>Display order * <input name="displayOrder" id="category-order" type="number" value="${escapeAttr(row.displayOrder ?? row.order ?? (matchedPreset?.displayOrder || 1))}" required></label>
      <label>Status *
        <select name="status" required>
          <option value="active" ${row.status !== 'inactive' && row.active !== false ? 'selected' : ''}>active</option>
          <option value="inactive" ${row.status === 'inactive' || row.active === false ? 'selected' : ''}>inactive</option>
        </select>
      </label>
      <label class="full">Subtitle <input name="subtitle" value="${escapeAttr(row.subtitle || '')}" placeholder="Optional short description"></label>
      <label class="full">Tile image URL/path <input name="tileImage" value="${escapeAttr(row.tileImage || '')}" placeholder="Optional image path"></label>
      <p class="panel-sub" style="grid-column:1/-1;margin:0">Example: Parent = Food, Subcategory = Cafe. Saved under Food in Firestore.</p>
    `;
  }
  const idValue = previewId('places', row);
  const cityOptions = state.bundle.cities.map(item =>
    `<option value="${item.id}" ${item.id === row.cityId ? 'selected' : ''}>${escapeHtml(item.name)}</option>`
  ).join('');
  const parentOptions = hierarchyParents().map(item =>
    `<option value="${item.id}" ${item.id === row.categoryId ? 'selected' : ''}>${escapeHtml(categoryDisplayName(item))}</option>`
  ).join('');
  const selectedParent = row.categoryId || '';
  const childOptions = getChildCategories(state.bundle.categories, selectedParent).map(item =>
    `<option value="${item.id}" ${item.id === row.subcategoryId ? 'selected' : ''}>${escapeHtml(categoryDisplayName(item))}</option>`
  ).join('');
  const parentNeedsSub = selectedParent
    ? getChildCategories(state.bundle.categories, selectedParent).length > 0
    : false;
  return `
    <p class="panel-sub full" style="margin:0 0 4px">Flow: City → Parent (Food) → Subcategory (Cafe) → place details → Save to Firestore.</p>
    <label>Id * (auto) <input name="id" value="${escapeAttr(idValue)}" readonly required></label>
    <label>1. City * <select name="cityId" required><option value="">Select a city</option>${cityOptions}</select></label>
    <label>2. Parent category * <select name="categoryId" id="place-category-id" required><option value="">Select parent</option>${parentOptions}</select></label>
    <label>3. Subcategory <select name="subcategoryId" id="place-subcategory-id" ${parentNeedsSub ? 'required' : ''}><option value="">${parentNeedsSub ? 'Select subcategory' : 'None (optional for Local Market)'}</option>${childOptions}</select></label>
    <label>Place name * <input name="name" value="${escapeAttr(row.name || '')}" required placeholder="e.g. Cafe Coffee Day"></label>
    <label>Type label * <input name="type" id="place-type-label" value="${escapeAttr(row.type || row.subcategoryName || row.categoryName || '')}" required placeholder="Usually matches subcategory"></label>
    <label>Rating score * (1.0–5.0) <input name="ratingScore" type="number" min="1" max="5" step="0.1" value="${escapeAttr(row.ratingScore ?? (Number(row.rating) || 4.5))}" required></label>
    <label>Rating label <input name="rating" value="${escapeAttr(row.rating || 'Safar guide')}" placeholder="e.g. Local favourite or 4.7"></label>
    <label>Order * <input name="order" type="number" value="${escapeAttr(row.order ?? 1)}" required></label>
    <label class="full">Location * <input name="location" value="${escapeAttr(row.location || '')}" required></label>
    <label class="full">Description * <textarea name="desc" required>${escapeHtml(row.desc || '')}</textarea></label>
    <label class="full">Local tip * <textarea name="tip" required>${escapeHtml(row.tip || '')}</textarea></label>
    <label>Tags (comma) <input name="tags" value="${escapeAttr(Array.isArray(row.tags) ? row.tags.join(', ') : (row.tags || ''))}" placeholder="e.g. cafe, coffee"></label>
    <label>Moods (comma) <input name="moods" value="${escapeAttr(Array.isArray(row.moods) ? row.moods.join(', ') : (row.moods || ''))}" placeholder="e.g. relaxing, family"></label>
    <label>Active *
      <select name="active" required>
        <option value="true" ${row.active !== false ? 'selected' : ''}>Yes</option>
        <option value="false" ${row.active === false ? 'selected' : ''}>No</option>
      </select>
    </label>
    <label class="full">Photo URL/path <input name="photoUrl" value="${escapeAttr(row.photoUrl || '')}" placeholder="URL/path or upload below"></label>
    <label class="full">Upload photo <input name="photoFile" type="file" accept="image/*"></label>
    <p class="panel-sub" style="grid-column:1/-1;margin:0">Provide a photo URL or upload. Local Market can skip subcategory.</p>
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
      const existing = row ? state.bundle.categories.find(item => item.id === row.id) : null;
      const editingParent = existing && isParentCategory(existing);
      if (!existing && Number(data.level || 2) === 1) {
        throw new Error('Parent categories are fixed. You can only add subcategories.');
      }
      const level = editingParent ? 1 : 2;
      const name = requireText(data.name, 'Subcategory name').replace(/\s+/g, ' ');
      const slug = requireText(data.slug || slugifyName(name), 'Slug').trim();
      const code = requireText(data.code || slugifyCode(name), 'Code').trim().toUpperCase();
      let parentId = level === 2 ? requireText(data.parentId, 'Parent category') : null;
      const parent = parentId
        ? state.bundle.categories.find(item => item.id === parentId)
        : null;
      if (level === 2 && !parent) {
        throw new Error('Select a valid parent category (Food, Stay, Local Market, or Must Visit).');
      }
      const displayOrder = Number(data.displayOrder || data.order || 0);
      const status = data.status === 'inactive' ? 'inactive' : 'active';
      requireFilled([[String(displayOrder || ''), 'Display order'], [data.status, 'Status']]);

      const siblings = (state.bundle.categories || []).filter(item =>
        item.id !== id &&
        String(item.parentId || '') === String(parentId || '') &&
        !isLegacyCityCategory(item) &&
        !isParentCategory(item)
      );
      if (siblings.some(item => normalizeUniqueName(item.name || item.title) === normalizeUniqueName(name))) {
        throw new Error(`Subcategory "${name}" already exists under ${categoryDisplayName(parent)}.`);
      }
      if (siblings.some(item => String(item.code || '').toUpperCase() === code)) {
        throw new Error(`Code "${code}" already exists under ${categoryDisplayName(parent)}.`);
      }

      const type = level === 1
        ? (existing?.type || slug)
        : (parent.type || parent.slug || slug);
      const nowIso = new Date().toISOString();

      await upsertDoc('categories', id, {
        name,
        title: name,
        slug,
        code,
        type,
        parentId: level === 2 ? parentId : null,
        level,
        status,
        active: status === 'active',
        displayOrder,
        order: displayOrder,
        subtitle: String(data.subtitle || '').trim(),
        tileImage: String(data.tileImage || '').trim(),
        cityId: null,
        filters: level === 1 ? (existing?.filters || [{ id: 'all', label: 'All' }]) : [],
        updatedAt: nowIso,
        createdAt: existing?.createdAt || nowIso
      });

      if (level === 2 && parentId) {
        const projected = state.bundle.categories.map(item =>
          item.id === id
            ? { ...item, name, slug, code, status, active: status === 'active', parentId, level: 2 }
            : item
        );
        if (!projected.some(item => item.id === id)) {
          projected.push({ id, name, slug, code, parentId, status, active: status === 'active', level: 2 });
        }
        const childFilters = projected
          .filter(item => String(item.parentId || '') === String(parentId) && item.status !== 'inactive' && item.active !== false)
          .sort((a, b) => (a.displayOrder ?? a.order ?? 0) - (b.displayOrder ?? b.order ?? 0))
          .map(child => ({
            id: child.slug || slugifyName(child.name),
            label: categoryDisplayName(child)
          }));
        await upsertDoc('categories', parentId, {
          filters: [{ id: 'all', label: 'All' }, ...childFilters],
          updatedAt: nowIso
        });
      }
    } else if (collectionName === 'places') {
      requireFilled([
        [data.name, 'Place name'],
        [data.cityId, 'City'],
        [data.categoryId, 'Parent category'],
        [data.type, 'Type label'],
        [data.ratingScore, 'Rating score'],
        [data.location, 'Location'],
        [data.desc, 'Description'],
        [data.tip, 'Local tip'],
        [data.order, 'Order'],
        [data.active, 'Active']
      ]);
      const ratingScore = Number(data.ratingScore);
      if (!Number.isFinite(ratingScore) || ratingScore < 1 || ratingScore > 5) {
        throw new Error('Rating score must be a number between 1.0 and 5.0.');
      }
      const ratingLabel = String(data.rating || '').trim() || String(ratingScore);
      const parent = state.bundle.categories.find(item => item.id === data.categoryId);
      if (!parent || !isParentCategory(parent)) {
        throw new Error('Select a valid parent category (Food, Stay, Local Market, or Must Visit).');
      }
      const children = (state.bundle.categories || []).filter(item =>
        String(item.parentId || '') === String(parent.id) &&
        item.status !== 'inactive' &&
        item.active !== false
      );
      const subcategoryId = String(data.subcategoryId || '').trim() || null;
      if (children.length && !subcategoryId) {
        throw new Error(`Select a subcategory under ${categoryDisplayName(parent)} (e.g. Cafe).`);
      }
      const child = subcategoryId
        ? state.bundle.categories.find(item => item.id === subcategoryId)
        : null;
      if (subcategoryId && (!child || String(child.parentId) !== String(parent.id))) {
        throw new Error('Subcategory does not belong to the selected parent category.');
      }

      let photoUrl = String(data.photoUrl || '').trim();
      const fileInput = modalForm.querySelector('[name="photoFile"]');
      const file = fileInput?.files?.[0];
      if (file) photoUrl = await maybeUploadPhoto(file, id);
      if (!photoUrl) {
        throw new Error('Provide a photo URL/path or upload a photo.');
      }
      const nowIso = new Date().toISOString();
      await upsertDoc('places', id, {
        cityId: requireText(data.cityId, 'City'),
        categoryId: parent.id,
        categoryCode: parent.code || '',
        categoryName: categoryDisplayName(parent),
        subcategoryId: child ? child.id : null,
        subcategoryCode: child ? (child.code || '') : null,
        subcategoryName: child ? categoryDisplayName(child) : null,
        name: requireText(data.name, 'Place name').trim(),
        type: requireText(data.type, 'Type label').trim(),
        tags: parseList(data.tags),
        ratingScore: Math.round(ratingScore * 10) / 10,
        rating: ratingLabel,
        location: requireText(data.location, 'Location').trim(),
        desc: requireText(data.desc, 'Description').trim(),
        tip: requireText(data.tip, 'Local tip').trim(),
        moods: parseList(data.moods),
        photoUrl,
        order: Number(data.order || 0),
        active: data.active !== 'false',
        updatedAt: nowIso,
        createdAt: row?.createdAt || nowIso
      });
    }
    closeModal();
    await refreshBundle();
    renderCurrentView();
    const savedLabel = collectionName === 'categories' ? 'subcategory' : collectionName.slice(0, -1);
    setStatus(globalStatus, `Saved ${savedLabel} “${id}” to Firestore.`, 'ok');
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
  if (collectionName === 'categories') {
    const cat = state.bundle.categories.find(item => item.id === id);
    if (cat && (Number(cat.level) === 1 || (!cat.parentId && !isLegacyCityCategory(cat)))) {
      setStatus(globalStatus, 'Parent categories cannot be deleted. Deactivate instead if needed.', 'error');
      return;
    }
    const linked = placesUsingCategory(id);
    if (linked.length) {
      setStatus(
        globalStatus,
        `Cannot delete category ${id}: ${linked.length} place(s) still linked. Reassign or deactivate those places first.`,
        'error'
      );
      return;
    }
    const children = (state.bundle.categories || []).filter(item => String(item.parentId || '') === String(id));
    if (children.length) {
      setStatus(
        globalStatus,
        `Cannot delete: ${children.length} subcategory(ies) exist. Delete or move children first.`,
        'error'
      );
      return;
    }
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

async function toggleCategoryStatus(id) {
  if (!firebaseReady) {
    setStatus(globalStatus, 'Configure firebase-config.js before updating.', 'error');
    return;
  }
  const row = state.bundle.categories.find(item => item.id === id);
  if (!row) return;
  const next = row.status === 'inactive' || row.active === false ? 'active' : 'inactive';
  try {
    await upsertDoc('categories', id, {
      status: next,
      active: next === 'active',
      updatedAt: new Date().toISOString()
    });
    await refreshBundle();
    renderCurrentView();
    setStatus(globalStatus, `Category ${id} is now ${next}.`, 'ok');
  } catch (error) {
    setStatus(globalStatus, error.message || 'Status update failed', 'error');
  }
}

function wireCategoryModalHelpers() {
  const parentSelect = modalForm.querySelector('#category-parent');
  const presetSelect = modalForm.querySelector('#category-preset');
  const name = modalForm.querySelector('#category-name');
  const slug = modalForm.querySelector('#category-slug');
  const code = modalForm.querySelector('#category-code');
  const order = modalForm.querySelector('#category-order');
  if (!parentSelect || !presetSelect) return; // parent edit form

  const fillFromPreset = (preset) => {
    if (!preset) return;
    if (name) name.value = preset.name;
    if (slug) {
      slug.value = preset.slug;
      slug.dataset.touched = '1';
    }
    if (code) {
      code.value = preset.code;
      code.dataset.touched = '1';
    }
    if (order && preset.displayOrder != null) order.value = String(preset.displayOrder);
  };

  const refreshPresets = () => {
    const parent = state.bundle.categories.find(item => item.id === parentSelect.value);
    const parentCode = parent?.code || '';
    const presets = SUBCATEGORY_PRESETS[parentCode] || [];
    const current = presetSelect.value;
    presetSelect.disabled = false;
    presetSelect.innerHTML = `<option value="">Custom subcategory…</option>` +
      presets.map(item =>
        `<option value="${escapeAttr(item.code)}">${escapeHtml(item.name)}</option>`
      ).join('');
    if (current && presets.some(item => item.code === current)) {
      presetSelect.value = current;
      fillFromPreset(presets.find(item => item.code === current));
    } else {
      presetSelect.value = '';
    }
  };

  parentSelect.addEventListener('change', () => {
    refreshPresets();
  });
  presetSelect.addEventListener('change', () => {
    const parent = state.bundle.categories.find(item => item.id === parentSelect.value);
    const presets = SUBCATEGORY_PRESETS[parent?.code || ''] || [];
    const preset = presets.find(item => item.code === presetSelect.value);
    if (preset) fillFromPreset(preset);
  });

  name?.addEventListener('input', () => {
    name.dataset.touched = '1';
    if (presetSelect) presetSelect.value = '';
    if (!slug || slug.dataset.touched === '1') {
      // still update code/slug if not manually locked
    }
    if (slug && slug.dataset.touched !== '1') slug.value = slugifyName(name.value);
    if (code && code.dataset.touched !== '1') code.value = slugifyCode(name.value);
  });
  slug?.addEventListener('input', () => { slug.dataset.touched = '1'; });
  code?.addEventListener('input', () => { code.dataset.touched = '1'; });

  refreshPresets();
  // If opened from "Add subcategory" under a parent, keep that parent and suggest first unused preset.
  if (parentSelect.value) {
    const parent = state.bundle.categories.find(item => item.id === parentSelect.value);
    const presets = SUBCATEGORY_PRESETS[parent?.code || ''] || [];
    const existingCodes = new Set(
      (state.bundle.categories || [])
        .filter(item => String(item.parentId || '') === String(parentSelect.value))
        .map(item => String(item.code || '').toUpperCase())
    );
    const firstFree = presets.find(item => !existingCodes.has(item.code));
    if (firstFree && !name?.value) {
      presetSelect.value = firstFree.code;
      fillFromPreset(firstFree);
    }
  }
}

function wirePlaceModalHelpers() {
  const categorySelect = modalForm.querySelector('#place-category-id');
  const subcategorySelect = modalForm.querySelector('#place-subcategory-id');
  const typeLabel = modalForm.querySelector('#place-type-label');
  if (!categorySelect || !subcategorySelect) return;

  const refreshSubs = () => {
    const parentId = categorySelect.value;
    const children = (state.bundle.categories || [])
      .filter(item =>
        String(item.parentId || '') === String(parentId) &&
        item.status !== 'inactive' &&
        item.active !== false
      )
      .sort((a, b) => (a.displayOrder ?? a.order ?? 0) - (b.displayOrder ?? b.order ?? 0));
    const current = subcategorySelect.value;
    const parent = state.bundle.categories.find(item => item.id === parentId);
    const optional = !children.length || parent?.code === 'MARKET';
    subcategorySelect.innerHTML = `<option value="">${optional ? 'None (optional)' : 'Select subcategory'}</option>` +
      children.map(item =>
        `<option value="${item.id}">${escapeHtml(categoryDisplayName(item))}</option>`
      ).join('');
    subcategorySelect.value = children.some(item => item.id === current) ? current : '';
    subcategorySelect.required = !optional;
  };

  categorySelect.addEventListener('change', () => {
    refreshSubs();
    const parent = state.bundle.categories.find(item => item.id === categorySelect.value);
    if (parent && typeLabel && !subcategorySelect.value) {
      typeLabel.value = categoryDisplayName(parent);
    }
  });
  subcategorySelect.addEventListener('change', () => {
    const child = state.bundle.categories.find(item => item.id === subcategorySelect.value);
    const parent = state.bundle.categories.find(item => item.id === categorySelect.value);
    if (child && typeLabel) typeLabel.value = categoryDisplayName(child);
    else if (parent && typeLabel) typeLabel.value = categoryDisplayName(parent);
  });
  refreshSubs();
}

async function runHierarchyMigration() {
  const log = document.getElementById('seed-log');
  if (!firebaseReady) {
    log.textContent = 'Firebase is not configured. Fill firebase-config.js first.';
    return;
  }
  if (!confirm('Run safe hierarchy migration? This upserts FOOD/STAY/MARKET/VISIT + subcategories and remaps places. No deletes.')) {
    return;
  }
  log.textContent = 'Migrating category hierarchy…';
  try {
    const result = await migrateCategoryHierarchy(state.bundle);
    log.textContent += `\nDone.\n${JSON.stringify(result, null, 2)}`;
    await refreshBundle();
    renderCurrentView();
    setStatus(globalStatus, 'Hierarchy migration completed.', 'ok');
  } catch (error) {
    console.error(error);
    log.textContent += `\nError: ${error.message}`;
    setStatus(globalStatus, error.message, 'error');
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
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const status = document.getElementById('login-status');
    if (!firebaseReady || !auth) {
      setStatus(status, 'Firebase config required. Create firebase-config.js from the example.', 'error');
      return;
    }
    setStatus(status, 'Signing in…', '');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setStatus(status, '');
    } catch (error) {
      console.error(error);
      const hint = error?.code === 'auth/user-not-found' || error?.code === 'auth/invalid-credential'
        ? ' Create an Email/Password user in Firebase Console → Authentication → Users.'
        : '';
      setStatus(status, `Sign-in failed: ${error.message || error.code || 'unknown'}.${hint}`, 'error');
    }
  });

  document.getElementById('logout-btn').addEventListener('click', async () => {
    try {
      if (auth) await signOut(auth);
    } catch (error) {
      console.error(error);
    }
    showLoggedOut();
  });
  document.getElementById('admin-nav').addEventListener('click', event => {
    const btn = event.target.closest('button[data-view]');
    if (btn) showView(btn.dataset.view);
  });
  document.body.addEventListener('click', event => {
    const toggleParent = event.target.closest('[data-toggle-parent]');
    if (toggleParent) {
      const parentId = toggleParent.dataset.toggleParent;
      if (expandedParents.has(parentId)) expandedParents.delete(parentId);
      else expandedParents.add(parentId);
      renderCategories();
      return;
    }
    const addChild = event.target.closest('[data-add-child]');
    if (addChild) {
      openModal('categories', {
        level: 2,
        parentId: addChild.dataset.addChild,
        status: 'active'
      });
      return;
    }
    const toggleStatus = event.target.closest('[data-toggle-status]');
    if (toggleStatus) {
      toggleCategoryStatus(toggleStatus.dataset.id);
      return;
    }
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
  document.getElementById('filter-category-parent')?.addEventListener('change', () => {
    updateCategorySubFilter();
    const parent = resolveSelectedParentCategory();
    if (parent) expandedParents.add(parent.id);
    renderCategories();
  });
  document.getElementById('filter-category-sub')?.addEventListener('change', () => {
    const parent = resolveSelectedParentCategory();
    if (parent) expandedParents.add(parent.id);
    renderCategories();
  });
  document.getElementById('filter-category-search')?.addEventListener('input', renderCategories);
  document.getElementById('filter-category-status')?.addEventListener('change', renderCategories);
  document.getElementById('add-subcategory-btn')?.addEventListener('click', () => {
    openModal('categories', { level: 2, parentId: '', status: 'active' });
  });
  document.getElementById('filter-place-state')?.addEventListener('change', () => {
    fillCityFilters();
    renderPlaces();
  });
  document.getElementById('filter-place-city')?.addEventListener('change', () => {
    renderPlaces();
  });
  document.getElementById('filter-place-category')?.addEventListener('change', () => {
    updatePlaceSubcategoryFilter();
    renderPlaces();
  });
  document.getElementById('filter-place-subcategory')?.addEventListener('change', renderPlaces);
  document.getElementById('filter-place-status')?.addEventListener('change', renderPlaces);
  document.getElementById('seed-merge-btn').addEventListener('click', () => runSeed(false));
  document.getElementById('seed-replace-btn').addEventListener('click', () => {
    if (confirm('This deletes existing Firestore content collections, then re-seeds. Continue?')) runSeed(true);
  });
  document.getElementById('migrate-hierarchy-btn')?.addEventListener('click', runHierarchyMigration);
  document.getElementById('reload-btn').addEventListener('click', async () => {
    await refreshBundle();
    renderCurrentView();
  });
}

function showLoggedIn() {
  loginView.hidden = true;
  appView.hidden = false;
  const label = state.user?.email || state.user?.uid || 'admin';
  document.getElementById('admin-user').textContent = `Signed in as ${label}`;
}

function showLoggedOut() {
  state.user = null;
  appView.hidden = true;
  loginView.hidden = false;
  const form = document.getElementById('login-form');
  if (form) form.reset();
  setStatus(document.getElementById('login-status'), '');
}

async function enterAdmin(user) {
  state.user = { email: user?.email || '', uid: user?.uid || '' };
  showLoggedIn();
  await refreshBundle();
  showView('dashboard');
}

bindEvents();

if (!firebaseReady) {
  const warn = document.getElementById('login-config-warn');
  warn.hidden = false;
  warn.textContent = `Firebase config is required for admin. Copy firebase-config.example.js → firebase-config.js and paste your web config. Missing: ${firebaseMissing.join(', ') || 'values'}. See FIREBASE_SETUP.md.`;
  showLoggedOut();
} else {
  onAuthStateChanged(auth, async user => {
    state.authReady = true;
    if (user) await enterAdmin(user);
    else showLoggedOut();
  });
}
