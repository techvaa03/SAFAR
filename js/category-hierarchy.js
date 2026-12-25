/**
 * Global category taxonomy + migration helpers for Safar.
 * Hierarchy lives in the existing `categories` collection.
 */

export const PARENT_CODES = Object.freeze({
  FOOD: 'FOOD',
  STAY: 'STAY',
  MARKET: 'MARKET',
  VISIT: 'VISIT'
});

/** Canonical taxonomy (stable numeric ids above legacy 7001–7023). */
export const TAXONOMY = [
  {
    id: '7101',
    code: 'FOOD',
    name: 'Food',
    slug: 'food',
    type: 'food',
    title: 'Food',
    subtitle: 'Cafes, restaurants, street food and bakeries',
    tileImage: 'assets/categories/food.jpg',
    displayOrder: 1,
    children: [
      { id: '7111', code: 'CAFE', name: 'Cafe', slug: 'cafe', displayOrder: 1 },
      { id: '7112', code: 'RESTAURANT', name: 'Restaurant', slug: 'restaurant', displayOrder: 2 },
      { id: '7113', code: 'STREET_FOOD', name: 'Street Food', slug: 'street-food', displayOrder: 3 },
      { id: '7114', code: 'BAKERY', name: 'Bakery', slug: 'bakery', displayOrder: 4 }
    ]
  },
  {
    id: '7102',
    code: 'STAY',
    name: 'Stay',
    slug: 'stay',
    type: 'stay',
    title: 'Stay',
    subtitle: 'Hotels, hostels, homestays and Airbnb',
    tileImage: 'assets/categories/stay.jpg',
    displayOrder: 2,
    children: [
      { id: '7121', code: 'HOTEL', name: 'Hotel', slug: 'hotel', displayOrder: 1 },
      { id: '7122', code: 'HOSTELS', name: 'Hostels', slug: 'hostels', displayOrder: 2 },
      { id: '7123', code: 'HOMESTAY', name: 'Homestay', slug: 'homestay', displayOrder: 3 },
      { id: '7124', code: 'AIRBNB', name: 'Airbnb', slug: 'airbnb', displayOrder: 4 }
    ]
  },
  {
    id: '7103',
    code: 'MARKET',
    name: 'Local Market',
    slug: 'market',
    type: 'market',
    title: 'Local Market',
    subtitle: 'Local shops, markets and souvenirs',
    tileImage: 'assets/categories/market.jpg',
    displayOrder: 3,
    children: []
  },
  {
    id: '7104',
    code: 'VISIT',
    name: 'Must Visit',
    slug: 'visit',
    type: 'visit',
    title: 'Must Visit',
    subtitle: 'Temples, hidden spots, treks and beaches',
    tileImage: 'assets/categories/visit.jpg',
    displayOrder: 4,
    children: [
      { id: '7141', code: 'TEMPLES', name: 'Temples', slug: 'temples', displayOrder: 1 },
      { id: '7142', code: 'HIDDEN_SPOTS', name: 'Hidden Spots', slug: 'hidden-spots', displayOrder: 2 },
      { id: '7143', code: 'TREKS', name: 'Treks', slug: 'treks', displayOrder: 3 },
      { id: '7144', code: 'BEACHES', name: 'Beaches', slug: 'beaches', displayOrder: 4 }
    ]
  }
];

const FOOD_TAG_TO_SUB = {
  cafe: 'CAFE',
  bakery: 'BAKERY',
  street: 'STREET_FOOD',
  sweets: 'BAKERY',
  meal: 'RESTAURANT',
  restaurant: 'RESTAURANT',
  garhwali: 'RESTAURANT',
  tibetan: 'RESTAURANT'
};

const STAY_TAG_TO_SUB = {
  hotel: 'HOTEL',
  hostel: 'HOSTELS',
  hostels: 'HOSTELS',
  homestay: 'HOMESTAY',
  airbnb: 'AIRBNB',
  luxury: 'HOTEL',
  mid: 'HOTEL',
  budget: 'HOSTELS',
  comfort: 'HOTEL',
  heritage: 'HOTEL',
  river: 'HOTEL'
};

const LEGACY_TYPE_TO_PARENT = {
  food: 'FOOD',
  stay: 'STAY',
  market: 'MARKET',
  visit: 'VISIT',
  temples: 'VISIT',
  hidden: 'VISIT',
  treks: 'VISIT',
  walks: 'VISIT',
  selfie: 'VISIT',
  ghats: 'VISIT'
};

const LEGACY_TYPE_TO_SUB = {
  temples: 'TEMPLES',
  hidden: 'HIDDEN_SPOTS',
  treks: 'TREKS',
  walks: 'TREKS',
  selfie: 'HIDDEN_SPOTS',
  ghats: 'HIDDEN_SPOTS',
  visit: 'TEMPLES'
};

export function slugifyCode(value) {
  return String(value || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '') || 'CATEGORY';
}

export function slugifyName(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'category';
}

export function isHierarchyCategory(category) {
  if (!category) return false;
  if (category.level === 1 || category.level === 2) return true;
  if (category.parentId != null && String(category.parentId).trim() !== '') return true;
  if (category.code && PARENT_CODES[category.code]) return true;
  return false;
}

export function isLegacyCityCategory(category) {
  return Boolean(category && category.cityId && !isHierarchyCategory(category));
}

export function categoryDisplayName(category) {
  if (!category) return '';
  return category.name || category.title || category.code || category.id || '';
}

export function getParentCategories(categories = []) {
  return categories
    .filter(category => {
      if (category.status === 'inactive' || category.active === false) return false;
      if (Number(category.level) === 1) return true;
      if (!category.parentId && category.code && PARENT_CODES[category.code]) return true;
      if (!category.parentId && !category.cityId && ['food', 'stay', 'market', 'visit'].includes(category.type)) {
        return true;
      }
      return false;
    })
    .sort((a, b) => (a.displayOrder ?? a.order ?? 0) - (b.displayOrder ?? b.order ?? 0));
}

export function getChildCategories(categories = [], parentId) {
  if (!parentId) return [];
  return categories
    .filter(category =>
      String(category.parentId || '') === String(parentId) &&
      category.status !== 'inactive' &&
      category.active !== false
    )
    .sort((a, b) => (a.displayOrder ?? a.order ?? 0) - (b.displayOrder ?? b.order ?? 0));
}

export function findCategoryByCode(categories = [], code) {
  const needle = String(code || '').toUpperCase();
  return categories.find(category => String(category.code || '').toUpperCase() === needle) || null;
}

export function findParentForCategory(categories = [], category) {
  if (!category) return null;
  if (Number(category.level) === 1 || !category.parentId) {
    if (category.code && PARENT_CODES[category.code]) return category;
    if (['food', 'stay', 'market', 'visit'].includes(category.type) && !category.parentId) return category;
  }
  return categories.find(item => item.id === category.parentId) || null;
}

export function buildTaxonomyDocuments(nowIso = new Date().toISOString()) {
  const docs = [];
  TAXONOMY.forEach(parent => {
    docs.push({
      id: parent.id,
      name: parent.name,
      title: parent.title || parent.name,
      slug: parent.slug,
      code: parent.code,
      type: parent.type,
      parentId: null,
      level: 1,
      status: 'active',
      active: true,
      displayOrder: parent.displayOrder,
      order: parent.displayOrder,
      subtitle: parent.subtitle || '',
      tileImage: parent.tileImage || '',
      cityId: null,
      filters: [
        { id: 'all', label: 'All' },
        ...parent.children.map(child => ({ id: child.slug, label: child.name }))
      ],
      createdAt: nowIso,
      updatedAt: nowIso
    });
    parent.children.forEach(child => {
      docs.push({
        id: child.id,
        name: child.name,
        title: child.name,
        slug: child.slug,
        code: child.code,
        type: child.slug,
        parentId: parent.id,
        level: 2,
        status: 'active',
        active: true,
        displayOrder: child.displayOrder,
        order: child.displayOrder,
        subtitle: '',
        tileImage: '',
        cityId: null,
        filters: [],
        createdAt: nowIso,
        updatedAt: nowIso
      });
    });
  });
  return docs;
}

function tagsOf(place) {
  if (Array.isArray(place.tags)) return place.tags.map(tag => String(tag).toLowerCase());
  if (typeof place.tags === 'string') {
    return place.tags.split(/[\s,]+/).map(tag => tag.trim().toLowerCase()).filter(Boolean);
  }
  return [];
}

export function mapLegacyPlaceToHierarchy(place, legacyCategory, taxonomyByCode) {
  const legacyType = String(legacyCategory?.type || place.type || '').toLowerCase();
  const parentCode = LEGACY_TYPE_TO_PARENT[legacyType] || 'VISIT';
  const parent = taxonomyByCode[parentCode];
  if (!parent) {
    return null;
  }

  let subCode = LEGACY_TYPE_TO_SUB[legacyType] || null;
  const tags = tagsOf(place);

  if (parentCode === 'FOOD') {
    subCode = null;
    for (const tag of tags) {
      if (FOOD_TAG_TO_SUB[tag]) {
        subCode = FOOD_TAG_TO_SUB[tag];
        break;
      }
    }
    if (!subCode) subCode = 'RESTAURANT';
  } else if (parentCode === 'STAY') {
    subCode = null;
    for (const tag of tags) {
      if (STAY_TAG_TO_SUB[tag]) {
        subCode = STAY_TAG_TO_SUB[tag];
        break;
      }
    }
    if (!subCode) subCode = 'HOTEL';
  } else if (parentCode === 'MARKET') {
    subCode = null;
  } else if (parentCode === 'VISIT' && !subCode) {
    subCode = 'HIDDEN_SPOTS';
  }

  const child = subCode ? taxonomyByCode[subCode] : null;
  return {
    categoryId: parent.id,
    categoryCode: parent.code,
    categoryName: parent.name,
    subcategoryId: child ? child.id : null,
    subcategoryCode: child ? child.code : null,
    subcategoryName: child ? child.name : null,
    legacyCategoryId: place.categoryId || legacyCategory?.id || null
  };
}

/**
 * Non-destructive migration:
 * - upserts taxonomy docs (by id/code)
 * - remaps places that still point at legacy city categories
 * - marks legacy city categories inactive (does not delete)
 */
export function planHierarchyMigration(bundle) {
  const nowIso = new Date().toISOString();
  const taxonomyDocs = buildTaxonomyDocuments(nowIso);
  const taxonomyByCode = Object.fromEntries(taxonomyDocs.map(doc => [doc.code, doc]));

  const existingCats = [...(bundle.categories || [])];
  const byId = Object.fromEntries(existingCats.map(cat => [cat.id, cat]));
  const categoryUpserts = [];

  taxonomyDocs.forEach(doc => {
    const existing = byId[doc.id] || existingCats.find(cat => String(cat.code || '').toUpperCase() === doc.code);
    if (existing) {
      categoryUpserts.push({
        ...existing,
        ...doc,
        id: existing.id || doc.id,
        createdAt: existing.createdAt || doc.createdAt,
        updatedAt: nowIso
      });
    } else {
      categoryUpserts.push(doc);
    }
  });

  const legacyDeactivates = existingCats
    .filter(isLegacyCityCategory)
    .map(cat => ({
      ...cat,
      status: 'inactive',
      active: false,
      legacy: true,
      updatedAt: nowIso
    }));

  const placeUpdates = [];
  (bundle.places || []).forEach(place => {
    if (place.categoryCode && taxonomyByCode[place.categoryCode] && place.categoryId === taxonomyByCode[place.categoryCode].id) {
      return;
    }
    const legacyCat = byId[place.categoryId];
    if (legacyCat && isHierarchyCategory(legacyCat) && Number(legacyCat.level) === 1) {
      return;
    }
    if (legacyCat && isHierarchyCategory(legacyCat) && Number(legacyCat.level) === 2) {
      const parent = byId[legacyCat.parentId] || taxonomyDocs.find(doc => doc.id === legacyCat.parentId);
      placeUpdates.push({
        ...place,
        categoryId: parent?.id || place.categoryId,
        categoryCode: parent?.code || place.categoryCode,
        categoryName: categoryDisplayName(parent) || place.categoryName,
        subcategoryId: legacyCat.id,
        subcategoryCode: legacyCat.code,
        subcategoryName: categoryDisplayName(legacyCat),
        updatedAt: nowIso
      });
      return;
    }
    const mapped = mapLegacyPlaceToHierarchy(place, legacyCat, taxonomyByCode);
    if (!mapped) return;
    placeUpdates.push({
      ...place,
      ...mapped,
      type: mapped.subcategoryName || mapped.categoryName || place.type,
      updatedAt: nowIso
    });
  });

  return {
    categoryUpserts,
    legacyDeactivates,
    placeUpdates,
    summary: {
      taxonomyDocs: taxonomyDocs.length,
      legacyDeactivated: legacyDeactivates.length,
      placesRemapped: placeUpdates.length
    }
  };
}

export function applyHierarchyPlanToBundle(bundle, plan) {
  const byId = new Map((bundle.categories || []).map(cat => [cat.id, { ...cat }]));
  [...plan.categoryUpserts, ...plan.legacyDeactivates].forEach(cat => {
    byId.set(cat.id, { ...byId.get(cat.id), ...cat });
  });
  const placeMap = new Map((bundle.places || []).map(place => [place.id, { ...place }]));
  plan.placeUpdates.forEach(place => {
    placeMap.set(place.id, { ...placeMap.get(place.id), ...place });
  });
  return {
    ...bundle,
    categories: [...byId.values()],
    places: [...placeMap.values()]
  };
}

/** Public route aliases: old per-type screens → parent type (+ optional subcategory filter). */
export const LEGACY_ROUTE_ALIASES = {
  temples: { type: 'visit', subcategory: 'temples' },
  hidden: { type: 'visit', subcategory: 'hidden-spots' },
  treks: { type: 'visit', subcategory: 'treks' },
  walks: { type: 'visit', subcategory: 'treks' },
  selfie: { type: 'visit', subcategory: 'hidden-spots' },
  ghats: { type: 'visit', subcategory: 'hidden-spots' },
  food: { type: 'food' },
  stay: { type: 'stay' },
  market: { type: 'market' },
  visit: { type: 'visit' }
};

export function resolvePlaceParentId(place, categories = []) {
  if (!place) return null;
  if (place.categoryId) return place.categoryId;
  const byCode = findCategoryByCode(categories, place.categoryCode);
  return byCode?.id || null;
}

export function placeMatchesSubcategory(place, subcategory, categories = []) {
  if (!subcategory || subcategory === 'all') return true;
  if (place.subcategoryId) {
    const child = categories.find(cat => cat.id === place.subcategoryId);
    if (child && (child.slug === subcategory || child.id === subcategory || child.code?.toLowerCase() === subcategory)) {
      return true;
    }
    if (place.subcategoryId === subcategory) return true;
  }
  if (place.subcategoryCode && String(place.subcategoryCode).toLowerCase().replace(/_/g, '-') === String(subcategory).toLowerCase()) {
    return true;
  }
  const tags = tagsOf(place);
  const needle = String(subcategory).toLowerCase();
  if (tags.includes(needle)) return true;
  if (needle === 'street-food' && tags.includes('street')) return true;
  if (needle === 'hidden-spots' && (tags.includes('hidden') || tags.includes('gem'))) return true;
  return false;
}
