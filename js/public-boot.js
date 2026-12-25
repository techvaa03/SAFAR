import { loadContent } from './content-store.js';
import { applyContentBundle, installContentFilters } from './content-render.js';
import { firebaseReady } from './firebase-init.js';
import './food-ratings.js';

async function boot() {
  installContentFilters();

  let bundle;
  try {
    bundle = await loadContent();
  } catch (error) {
    console.error('Content load failed', error);
    bundle = { states: [], cities: [], categories: [], places: [], settings: {}, source: 'empty' };
  }

  window.SAFAR_CONTENT = bundle;
  window.SAFAR_FIREBASE_READY = firebaseReady;
  window.SAFAR_APPLIED = null;

  if (bundle.cities && bundle.cities.length) {
    try {
      window.SAFAR_APPLIED = applyContentBundle(bundle);
    } catch (error) {
      console.error('Failed to render content bundle', error);
    }
  }

  const script = document.createElement('script');
  script.src = 'app.js';
  script.onload = () => {
    if (typeof window.startSafarApp === 'function') {
      window.startSafarApp(bundle);
    }
    if (typeof window.flushSafarPendingActions === 'function') {
      window.flushSafarPendingActions();
    }
  };
  script.onerror = () => console.error('Failed to load app.js');
  document.body.appendChild(script);
}

boot();
