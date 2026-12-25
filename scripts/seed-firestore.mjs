import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  setDoc,
  writeBatch,
  serverTimestamp
} from 'firebase/firestore';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const firebaseConfig = {
  apiKey: 'AIzaSyARc5toPjgWrsguFWyWFxhYq9wAV8gItis',
  authDomain: 'safar-f40e1.firebaseapp.com',
  projectId: 'safar-f40e1',
  storageBucket: 'safar-f40e1.firebasestorage.app',
  messagingSenderId: '959551450815',
  appId: '1:959551450815:web:c3bbbe3bde5c2451cde00a'
};

const bundle = JSON.parse(readFileSync(join(root, 'data', 'seed.json'), 'utf8'));
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function writeAll(collectionName, rows) {
  let batch = writeBatch(db);
  let count = 0;
  let written = 0;
  for (const row of rows) {
    const id = row.id;
    if (!id) continue;
    const payload = { ...row };
    delete payload.id;
    batch.set(doc(db, collectionName, id), payload, { merge: true });
    count += 1;
    written += 1;
    if (count % 400 === 0) {
      await batch.commit();
      batch = writeBatch(db);
      count = 0;
      console.log(`  … ${collectionName}: ${written}`);
    }
  }
  if (count > 0) await batch.commit();
  return written;
}

const counts = {
  states: await writeAll('states', bundle.states || []),
  cities: await writeAll('cities', bundle.cities || []),
  categories: await writeAll('categories', bundle.categories || []),
  places: await writeAll('places', bundle.places || [])
};

await setDoc(doc(db, 'settings', 'app'), {
  version: bundle.settings?.version || 1,
  updatedAt: serverTimestamp(),
  seededAt: serverTimestamp(),
  counts
}, { merge: true });

console.log('Seed complete:', counts);
process.exit(0);
