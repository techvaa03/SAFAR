/** Build public city screens from a content bundle (Firestore or seed.json). */

import {
  getParentCategories,
  getChildCategories,
  placeMatchesSubcategory,
  LEGACY_ROUTE_ALIASES,
  categoryDisplayName
} from './category-hierarchy.js';

const THEME = {
  blue: {
    hero: 'linear-gradient(135deg,#1a3a5c 0%,#2d6a9f 50%,#4a9fd4 100%)',
    accent: '#1a3a5c',
    chip: '#1b6ca8'
  },
  green: {
    hero: 'linear-gradient(135deg,#1b4332,#2d6a4f,#52b788)',
    accent: '#064e3b',
    chip: '#2d6a4f'
  },
  saffron: {
    hero: 'linear-gradient(135deg,#7c2d12,#c2410c,#f59e0b)',
    accent: '#9a3412',
    chip: '#c2410c'
  },
  orange: {
    hero: 'linear-gradient(135deg,#7c2d12,#c2410c,#f59e0b)',
    accent: '#9a3412',
    chip: '#c2410c'
  }
};

function themeFor(city) {
  return THEME[city.theme] || THEME.blue;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Prefer numeric ratingScore (1–5); fall back to legacy text rating. */
function formatPlaceRating(place) {
  const score = Number(place?.ratingScore);
  if (Number.isFinite(score) && score > 0) return `★ ${score.toFixed(1)}`;
  return String(place?.rating || 'Safar guide');
}

const CAT_CLASS = {
  food: 'cat-food',
  stay: 'cat-stay',
  visit: 'cat-visit',
  market: 'cat-local'
};

function resolveHomeCategories(parentCategories) {
  return (parentCategories || []).map(category => {
    const type = category.type || category.slug || 'visit';
    return {
      ...category,
      displayTitle: categoryDisplayName(category),
      displayImage: category.tileImage || '',
      className: CAT_CLASS[type] || 'cat-visit',
      targetType: type
    };
  });
}

function ensureScreen(id) {
  let screen = document.getElementById(id);
  if (!screen) {
    screen = document.createElement('div');
    screen.className = 'screen';
    screen.id = id;
    const nav = document.getElementById('bottom-nav');
    document.body.insertBefore(screen, nav || null);
  }
  return screen;
}

function photoStyle(photoUrl) {
  if (!photoUrl) return '';
  return `style="--place-photo:url('${photoUrl.replace(/'/g, '%27')}');background-size:cover;background-position:center;"`;
}

function renderPlaceCard(place, cityId, categoryType) {
  const moods = Array.isArray(place.moods) ? place.moods.join(' ') : (place.moods || '');
  const tags = Array.isArray(place.tags) ? place.tags.join(' ') : (place.tags || '');
  const subSlug = place.subcategoryCode
    ? String(place.subcategoryCode).toLowerCase().replace(/_/g, '-')
    : '';
  const photo = place.photoUrl
    ? `<div class="card-emoji-box photo-media" ${photoStyle(place.photoUrl)} role="img" aria-label="${escapeHtml(place.name)}"></div>`
    : `<div class="card-emoji-box bg-orange photo-unavailable"><span>Photo unavailable</span></div>`;
  return `
    <article class="temple-card" data-bn-tags="${escapeHtml(tags)}" data-subcategory="${escapeHtml(subSlug)}" data-subcategory-id="${escapeHtml(place.subcategoryId || '')}" data-name="${escapeHtml(place.name)}" data-moods="${escapeHtml(moods)}">
      <div class="card-top">${photo}<div class="card-info">
        <div class="card-name2">${escapeHtml(place.name)}</div>
        <span class="card-type">${escapeHtml(place.subcategoryName || place.type || categoryType)}</span>
        <div class="card-rating-row"><span class="verified-badge">${escapeHtml(formatPlaceRating(place))}</span></div>
        <div class="card-location">${escapeHtml(place.location || '')}</div>
      </div></div>
      <div class="card-desc2">${escapeHtml(place.desc || '')}</div>
      ${place.tip ? `<div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> ${escapeHtml(place.tip)}</div>` : ''}
      <div class="card-actions">
        <button type="button" class="action-btn" style="background:#1a3a5c;color:#fff" aria-label="Directions to ${escapeHtml(place.name)}"> Directions</button>
        <button type="button" class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button>
        <button type="button" class="action-btn btn-share">Share</button>
      </div>
    </article>`;
}

function buildParentFilters(parent, children) {
  if (!children.length) return [{ id: 'all', label: 'All' }];
  return [
    { id: 'all', label: 'All' },
    ...children.map(child => ({ id: child.slug || child.code?.toLowerCase(), label: categoryDisplayName(child) }))
  ];
}

function renderCategoryScreen(city, category, places, theme, children = []) {
  const screenType = category.type || category.slug || 'visit';
  const screenId = `screen-${city.id}-${screenType}`;
  const screen = ensureScreen(screenId);
  const title = categoryDisplayName(category);
  const filterList = buildParentFilters(category, children);
  const filters = filterList
    .map((item, index) =>
      `<button type="button" class="filter-chip" ${index === 0 ? `style="background:${theme.accent};color:#fff;border-color:${theme.accent}"` : ''} onclick="setContentFilter(this,'${city.id}','${screenType}','${escapeHtml(item.id)}')">${escapeHtml(item.label)}</button>`
    ).join('');
  const cards = places.map(place => renderPlaceCard(place, city.id, screenType)).join('');
  screen.innerHTML = `
    <div class="list-header" style="background:${theme.hero}">
      <div class="back-row"><button class="back-btn" onclick="goTo('${city.id}-home')">Back</button><span class="breadcrumb">${escapeHtml(city.name)} / ${escapeHtml(title)}</span></div>
      <div class="list-header-title">${escapeHtml(title)}</div>
      <div class="list-header-sub">${escapeHtml(category.subtitle || '')}</div>
    </div>
    <div class="sticky-bar">
      <div class="search-row"><span></span><input type="search" placeholder="Search ${escapeHtml(title.toLowerCase())}..." oninput="filterContentCategory('${city.id}','${screenType}',this.value)" aria-label="Search ${escapeHtml(title)}"/></div>
      <div class="filter-row">${filters}</div>
    </div>
    <div class="count-bar">Showing <span id="${city.id}-${screenType}-count" style="color:${theme.accent};font-weight:700">${places.length}</span> places</div>
    <div class="cards-list" id="${city.id}-${screenType}-cards">${cards}</div>
    <div class="nav-spacer"></div>`;
  return screenId;
}

function renderLegacyAliasScreen(city, aliasKey, targetType, theme) {
  const screenId = `screen-${city.id}-${aliasKey}`;
  if (document.getElementById(screenId) && aliasKey === targetType) return screenId;
  const screen = ensureScreen(screenId);
  const alias = LEGACY_ROUTE_ALIASES[aliasKey];
  if (!alias || aliasKey === targetType) return screenId;
  screen.innerHTML = `
    <div class="list-header" style="background:${theme.hero}">
      <div class="back-row"><button class="back-btn" onclick="goTo('${city.id}-home')">Back</button><span class="breadcrumb">${escapeHtml(city.name)}</span></div>
      <div class="list-header-title">Opening ${escapeHtml(alias.type)}…</div>
    </div>`;
  screen.dataset.redirectTo = `${city.id}-${alias.type}`;
  screen.dataset.redirectFilter = alias.subcategory || 'all';
  return screenId;
}

function renderCityHome(city, parentCategories, highlightPlaces, theme) {
  const screen = ensureScreen(`screen-${city.id}-home`);
  const homeCats = resolveHomeCategories(parentCategories);
  const tiles = homeCats.map(category => {
    const image = category.displayImage
      ? `<div class="cat-icon"><img src="${escapeHtml(category.displayImage)}" alt="${escapeHtml(category.displayTitle)}"></div>`
      : `<div class="cat-icon"></div>`;
    return `<div class="cat-item ${category.className}" onclick="goTo('${city.id}-${category.targetType}')">${image}<span class="cat-label">${escapeHtml(category.displayTitle)}</span></div>`;
  }).join('');

  const visitParent = parentCategories.find(category => category.type === 'visit' || category.code === 'VISIT');
  const highlights = (highlightPlaces || []).slice(0, 6).map(place => {
    const media = place.photoUrl
      ? `<div class="card-img photo-media" ${photoStyle(place.photoUrl)} role="img" aria-label="${escapeHtml(place.name)}"><span class="card-badge">Explore</span></div>`
      : `<div class="card-img bg-orange photo-unavailable"><span class="card-badge">Explore</span></div>`;
    const target = visitParent?.type || 'visit';
    return `
        <div class="place-card" data-moods="${escapeHtml((place.moods || []).join(' '))}" onclick="goTo('${city.id}-${target}')">
          ${media}
          <div class="card-body"><div class="card-name">${escapeHtml(place.name)}</div><div class="card-meta"><span class="card-rating">${escapeHtml(formatPlaceRating(place))}</span></div><span class="card-tag">${escapeHtml(place.subcategoryName || place.type || '')}</span></div>
        </div>`;
  }).join('');

  const heroImage = city.heroImage
    ? `background-image:linear-gradient(180deg,rgba(10,20,35,.45),rgba(10,20,35,.7)),url('${city.heroImage.replace(/'/g, '%27')}');background-size:cover;background-position:center;`
    : `background:${theme.hero};`;

  screen.innerHTML = `
    <div class="hero" style="${heroImage}">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="top-bar">
          <div class="app-logo"><div class="logo-icon"></div><div><div class="app-name">Safar</div><div class="app-tagline">Travel like you know someone there.</div></div></div>
          <button onclick="goTo('city')" style="background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:700;cursor:pointer"> Cities</button>
        </div>
        <div class="hero-title">${escapeHtml(city.name)}</div>
        <div class="hero-subtitle">What are you looking for in ${escapeHtml(city.name)} today?</div>
      </div>
    </div>
    <div class="search-wrapper">
      <div class="search-box">
        <span></span>
        <input type="search" placeholder="Search places, food, stays..." aria-label="Search ${escapeHtml(city.name)}" oninput="searchHome(this,'${city.id}')"/>
        <button type="button" class="filter-btn" onclick="searchHome(this.parentElement.querySelector('input'),'${city.id}')">Search</button>
      </div>
      <div class="home-search-results" hidden></div>
    </div>
    <div class="section"><div class="section-header"><span class="section-title">Explore by Category</span></div><div class="categories cards-scroll category-scroll">${tiles}</div></div>
    <div class="section" style="padding-top:18px"><div class="section-header"><span class="section-title">Explore by Mood</span></div><div class="mood-scroll">
      <div class="mood-chip active" onclick="setMood(this,'all')"> All</div>
      <div class="mood-chip" onclick="setMood(this,'adventure')"> Adventure</div>
      <div class="mood-chip" onclick="setMood(this,'relaxing')"> Relaxing</div>
      <div class="mood-chip" onclick="setMood(this,'budget')"> Budget</div>
      <div class="mood-chip" onclick="setMood(this,'family')"> Family</div>
      <div class="mood-chip" onclick="setMood(this,'religious')"> Religious</div>
      <div class="mood-chip" onclick="setMood(this,'photography')"> Photography</div>
    </div></div>
    <div class="section" style="padding-top:18px"><div class="section-header"><span class="section-title"> City Highlights</span></div><div class="cards-scroll">${highlights}</div></div>
    <div class="ask-local-banner" onclick="goTo('community')" style="background:${theme.hero}">
      <div class="banner-icon"></div>
      <div><div class="banner-title">Ask a Local</div><div class="banner-sub">Get real answers from people who know ${escapeHtml(city.name)}</div></div>
      <button class="banner-arrow">Open</button>
    </div>
    <div class="nav-spacer"></div>`;
}

export function applyContentBundle(bundle) {
  const states = [...(bundle.states || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
  const cities = [...(bundle.cities || [])].filter(city => city.active !== false).sort((a, b) => (a.order || 0) - (b.order || 0));
  const categories = [...(bundle.categories || [])].sort((a, b) =>
    (a.displayOrder ?? a.order ?? 0) - (b.displayOrder ?? b.order ?? 0)
  );
  const places = [...(bundle.places || [])].filter(place => place.active !== false).sort((a, b) => (a.order || 0) - (b.order || 0));

  const cityContext = {};
  const stateCities = {};
  const exploreRoutes = [];
  const planLabels = {};
  const planOrder = {};

  states.forEach(state => {
    stateCities[state.name] = [];
  });

  const parents = getParentCategories(categories);
  const placesByParent = {};
  places.forEach(place => {
    const parentId = place.categoryId;
    if (!parentId) return;
    if (!placesByParent[parentId]) placesByParent[parentId] = [];
    placesByParent[parentId].push(place);
  });

  cities.forEach(city => {
    const state = states.find(item => item.id === city.stateId);
    const stateName = state?.name || 'Other';
    if (!stateCities[stateName]) stateCities[stateName] = [];
    stateCities[stateName].push({ id: city.id, label: city.name });

    cityContext[city.id] = {
      label: city.name,
      slug: city.slug || String(city.id),
      mapHighlights: city.mapHighlights || '',
      mapQuery: city.mapQuery || `${city.name} tourist places`,
      communityPlaceholder: city.communityPlaceholder || 'Ask a local question…'
    };
    planLabels[city.id] = city.name;
    planOrder[city.id] = {
      adventure: ['visit', 'food', 'market', 'stay'],
      family: ['visit', 'food', 'stay', 'market'],
      spiritual: ['visit', 'food', 'market', 'stay'],
      explorer: ['visit', 'market', 'food', 'stay']
    };

    const theme = themeFor(city);
    const cityPlaces = places.filter(place => place.cityId === city.id);
    const visitParent = parents.find(category => category.type === 'visit' || category.code === 'VISIT');
    const highlightPlaces = visitParent
      ? (placesByParent[visitParent.id] || []).filter(place => place.cityId === city.id)
      : cityPlaces;

    renderCityHome(city, parents, highlightPlaces, theme);
    exploreRoutes.push(`${city.id}-home`);

    parents.forEach(parent => {
      const children = getChildCategories(categories, parent.id);
      const list = (placesByParent[parent.id] || []).filter(place => place.cityId === city.id);
      renderCategoryScreen(city, parent, list, theme, children);
      exploreRoutes.push(`${city.id}-${parent.type || parent.slug}`);
    });

    // Keep old public routes working (temples/selfie/hidden/treks → Must Visit).
    Object.keys(LEGACY_ROUTE_ALIASES).forEach(aliasKey => {
      if (['food', 'stay', 'market', 'visit'].includes(aliasKey)) return;
      renderLegacyAliasScreen(city, aliasKey, LEGACY_ROUTE_ALIASES[aliasKey].type, theme);
      exploreRoutes.push(`${city.id}-${aliasKey}`);
    });
  });

  window.SAFAR_CATEGORIES = categories;
  window.SAFAR_PARENT_CATEGORIES = parents;

  const legacyIds = [
    'screen-home', 'screen-temples', 'screen-selfie', 'screen-hidden', 'screen-treks',
    'screen-market', 'screen-food', 'screen-stay', 'screen-mussoorie-visit',
    'screen-chakrata-home', 'screen-chakrata-temples', 'screen-chakrata-treks',
    'screen-chakrata-selfie', 'screen-chakrata-food', 'screen-chakrata-stay',
    'screen-chakrata-hidden', 'screen-chakrata-market', 'screen-chakrata-visit',
    'screen-banaras-home'
  ];
  legacyIds.forEach(id => document.getElementById(id)?.remove());
  document.querySelectorAll('[id^="screen-banaras-"]').forEach(el => el.remove());
  document.querySelectorAll('[data-city-screen-template]').forEach(el => el.remove());

  return {
    CITY_CONTEXT: cityContext,
    STATE_CITIES: stateCities,
    PLAN_CITY_LABELS: planLabels,
    PLAN_CATEGORY_ORDER: planOrder,
    EXPLORE_ROUTES: exploreRoutes,
    contentMode: true,
    cities,
    categories,
    places
  };
}

export function installContentFilters() {
  window.setContentFilter = function setContentFilter(button, cityId, categoryType, filter) {
    const screen = document.getElementById(`screen-${cityId}-${categoryType}`);
    if (!screen) return;
    screen.querySelectorAll('.filter-chip').forEach(chip => {
      chip.style.background = '';
      chip.style.color = '';
      chip.style.borderColor = '';
    });
    button.style.background = '#1a3a5c';
    button.style.color = '#fff';
    button.style.borderColor = '#1a3a5c';
    screen.dataset.contentFilter = filter;
    filterContentCategory(cityId, categoryType, screen.querySelector('.search-row input')?.value || '');
  };

  window.filterContentCategory = function filterContentCategory(cityId, categoryType, query) {
    const screen = document.getElementById(`screen-${cityId}-${categoryType}`);
    if (!screen) return;
    const filter = screen.dataset.contentFilter || 'all';
    const q = String(query || '').trim().toLowerCase();
    const categories = window.SAFAR_CATEGORIES || [];
    let visible = 0;
    screen.querySelectorAll('.temple-card').forEach(card => {
      const tags = (card.getAttribute('data-bn-tags') || '').toLowerCase();
      const sub = (card.getAttribute('data-subcategory') || '').toLowerCase();
      const subId = card.getAttribute('data-subcategory-id') || '';
      const name = (card.getAttribute('data-name') || '').toLowerCase();
      const text = card.textContent.toLowerCase();
      const pseudoPlace = {
        subcategoryId: subId,
        subcategoryCode: sub ? sub.toUpperCase().replace(/-/g, '_') : '',
        tags: tags.split(/\s+/).filter(Boolean)
      };
      let show = true;
      if (filter !== 'all' && !placeMatchesSubcategory(pseudoPlace, filter, categories)) {
        // also allow direct slug / tag match
        if (sub !== filter && !tags.split(/\s+/).includes(filter)) show = false;
        else show = true;
      }
      if (q && !name.includes(q) && !text.includes(q)) show = false;
      card.style.display = show ? '' : 'none';
      if (show) visible += 1;
    });
    const count = document.getElementById(`${cityId}-${categoryType}-count`);
    if (count) count.textContent = String(visible);
  };
}
