import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { db, firebaseReady } from './firebase-init.js';

const COLLECTIONS = ['states', 'cities', 'categories', 'places'];

/** Numeric primary-key sequences (stored as string doc ids in Firestore). */
export const ID_SEQUENCES = {
  states: 1001,
  cities: 5555,
  categories: 7001,
  places: 9001
};

export function isNumericId(value) {
  return /^\d+$/.test(String(value || '').trim());
}

/** Next primary key = max(existing numeric ids, sequenceStart - 1) + 1 */
export function nextNumericId(collectionName, rows = []) {
  const start = ID_SEQUENCES[collectionName];
  if (!start) throw new Error(`No id sequence for ${collectionName}`);
  let max = start - 1;
  rows.forEach(row => {
    const raw = row && row.id != null ? String(row.id).trim() : '';
    if (!/^\d+$/.test(raw)) return;
    const n = Number(raw);
    if (n > max) max = n;
  });
  return String(max + 1);
}

/** Read live collection from Firestore and return max+1 (falls back to local rows). */
export async function allocateNextId(collectionName, localRows = []) {
  let rows = localRows || [];
  if (firebaseReady && db) {
    try {
      rows = await fetchCollection(collectionName);
    } catch (error) {
      console.warn(`Could not read ${collectionName} for next id; using local data.`, error);
    }
  }
  return nextNumericId(collectionName, rows);
}

function emptyBundle() {
  return {
    settings: { version: 1, updatedAt: null, source: 'empty' },
    states: [],
    cities: [],
    categories: [],
    places: []
  };
}

async function fetchCollection(name) {
  const snap = await getDocs(collection(db, name));
  return snap.docs.map(item => ({ id: item.id, ...item.data() }));
}

export async function loadSeedJson(url = './data/seed.json') {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Could not load seed JSON (${response.status})`);
  const data = await response.json();
  return {
    settings: data.settings || { version: 1, updatedAt: null },
    states: data.states || [],
    cities: data.cities || [],
    categories: data.categories || [],
    places: data.places || [],
    source: 'seed'
  };
}

export async function loadFromFirestore() {
  if (!firebaseReady || !db) throw new Error('Firebase is not configured');
  const [states, cities, categories, places] = await Promise.all(
    COLLECTIONS.map(name => fetchCollection(name))
  );
  let settings = { version: 1, updatedAt: null };
  try {
    const settingsSnap = await getDoc(doc(db, 'settings', 'app'));
    if (settingsSnap.exists()) settings = { id: 'app', ...settingsSnap.data() };
  } catch (error) {
    console.warn('Could not read settings/app', error);
  }
  return {
    settings,
    states: states.sort((a, b) => (a.order || 0) - (b.order || 0)),
    cities: cities.sort((a, b) => (a.order || 0) - (b.order || 0)),
    categories: categories.sort((a, b) => (a.order || 0) - (b.order || 0)),
    places: places.sort((a, b) => (a.order || 0) - (b.order || 0)),
    source: 'firestore'
  };
}

export async function loadContent() {
  if (firebaseReady) {
    try {
      const remote = await loadFromFirestore();
      if (remote.cities.length > 0) return remote;
    } catch (error) {
      console.warn('Firestore load failed, falling back to seed.json', error);
    }
  }
  try {
    return await loadSeedJson();
  } catch (error) {
    console.error('Seed load failed', error);
    return emptyBundle();
  }
}

/** Firestore rejects nested arrays — convert filter pairs to objects. */
export function normalizeFilters(filters) {
  if (!Array.isArray(filters) || !filters.length) {
    return [{ id: 'all', label: 'All' }];
  }
  return filters.map(item => {
    if (Array.isArray(item)) {
      return { id: String(item[0] || 'all'), label: String(item[1] || item[0] || 'All') };
    }
    if (item && typeof item === 'object') {
      return {
        id: String(item.id || item.value || 'all'),
        label: String(item.label || item.name || item.id || 'All')
      };
    }
    return { id: String(item), label: String(item) };
  });
}

export function filtersAsPairs(filters) {
  return normalizeFilters(filters).map(item => [item.id, item.label]);
}

function sanitizeDoc(collectionName, data) {
  const payload = { ...data };
  delete payload.id;
  if (collectionName === 'categories' && payload.filters !== undefined) {
    payload.filters = normalizeFilters(payload.filters);
  }
  return payload;
}

export async function upsertDoc(collectionName, id, data) {
  if (!firebaseReady || !db) throw new Error('Firebase is not configured');
  await setDoc(doc(db, collectionName, id), sanitizeDoc(collectionName, data), { merge: true });
}

export async function removeDoc(collectionName, id) {
  if (!firebaseReady || !db) throw new Error('Firebase is not configured');
  await deleteDoc(doc(db, collectionName, id));
}

export async function seedFirestoreFromBundle(bundle, { clearExisting = false } = {}) {
  if (!firebaseReady || !db) throw new Error('Firebase is not configured');

  if (clearExisting) {
    for (const name of COLLECTIONS) {
      const existing = await getDocs(collection(db, name));
      let batch = writeBatch(db);
      let count = 0;
      for (const item of existing.docs) {
        batch.delete(item.ref);
        count += 1;
        if (count % 400 === 0) {
          await batch.commit();
          batch = writeBatch(db);
        }
      }
      if (count % 400 !== 0) await batch.commit();
    }
  }

  const writeAll = async (name, rows) => {
    let batch = writeBatch(db);
    let count = 0;
    for (const row of rows) {
      const id = row.id;
      if (!id) continue;
      batch.set(doc(db, name, id), sanitizeDoc(name, row), { merge: true });
      count += 1;
      if (count % 400 === 0) {
        await batch.commit();
        batch = writeBatch(db);
      }
    }
    if (count % 400 !== 0) await batch.commit();
    return count;
  };

  const counts = {
    states: await writeAll('states', bundle.states || []),
    cities: await writeAll('cities', bundle.cities || []),
    categories: await writeAll('categories', bundle.categories || []),
    places: await writeAll('places', bundle.places || [])
  };

  await setDoc(doc(db, 'settings', 'app'), {
    version: (bundle.settings && bundle.settings.version) || 1,
    updatedAt: serverTimestamp(),
    seededAt: serverTimestamp(),
    counts
  }, { merge: true });

  return counts;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `item-${Date.now()}`;
}

export function groupContent(bundle) {
  const states = bundle.states || [];
  const cities = (bundle.cities || []).filter(city => city.active !== false);
  const categories = bundle.categories || [];
  const places = (bundle.places || []).filter(place => place.active !== false);

  const categoriesByCity = {};
  const placesByCategory = {};
  categories.forEach(category => {
    if (!categoriesByCity[category.cityId]) categoriesByCity[category.cityId] = [];
    categoriesByCity[category.cityId].push(category);
  });
  places.forEach(place => {
    if (!placesByCategory[place.categoryId]) placesByCategory[place.categoryId] = [];
    placesByCategory[place.categoryId].push(place);
  });

  return { states, cities, categories, places, categoriesByCity, placesByCategory };
}

/** Non-destructive hierarchy migration against live Firestore. Does not delete docs. */
export async function migrateCategoryHierarchy(bundle) {
  if (!firebaseReady || !db) throw new Error('Firebase is not configured');
  const { planHierarchyMigration, applyHierarchyPlanToBundle } = await import('./category-hierarchy.js');
  const plan = planHierarchyMigration(bundle || await loadFromFirestore());
  const merged = applyHierarchyPlanToBundle(bundle || { categories: [], places: [] }, plan);

  const writeRows = async (name, rows) => {
    let batch = writeBatch(db);
    let count = 0;
    for (const row of rows) {
      if (!row?.id) continue;
      batch.set(doc(db, name, String(row.id)), sanitizeDoc(name, row), { merge: true });
      count += 1;
      if (count % 400 === 0) {
        await batch.commit();
        batch = writeBatch(db);
      }
    }
    if (count % 400 !== 0) await batch.commit();
    return count;
  };

  const categoryWrites = [...plan.categoryUpserts, ...plan.legacyDeactivates];
  const categoriesWritten = await writeRows('categories', categoryWrites);
  const placesWritten = await writeRows('places', plan.placeUpdates);

  await setDoc(doc(db, 'settings', 'app'), {
    hierarchyVersion: 1,
    hierarchyMigratedAt: serverTimestamp(),
    hierarchySummary: plan.summary,
    updatedAt: serverTimestamp()
  }, { merge: true });

  return {
    ...plan.summary,
    categoriesWritten,
    placesWritten,
    bundle: merged
  };
}
