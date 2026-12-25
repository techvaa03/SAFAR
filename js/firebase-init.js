import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { getStorage } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js';

function readConfig() {
  const cfg = window.SAFAR_FIREBASE_CONFIG || {};
  const required = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
  const missing = required.filter(key => !cfg[key] || String(cfg[key]).startsWith('YOUR_'));
  return { cfg, ready: missing.length === 0, missing };
}

const { cfg, ready, missing } = readConfig();

let app = null;
let auth = null;
let db = null;
let storage = null;

if (ready) {
  app = initializeApp(cfg);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
}

export const firebaseReady = ready;
export const firebaseMissing = missing;
export { app, auth, db, storage };
