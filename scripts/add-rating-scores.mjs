import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const seedPath = path.join(__dirname, '..', 'data', 'seed.json');
const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

const LABEL_SCORES = {
  'local favourite': 4.7,
  'must try': 4.8,
  'city classic': 4.6,
  'popular': 4.5,
  'seasonal favourite': 4.6,
  'unique to hills': 4.7,
  'explore options': 4.3,
  'named varanasi riverfront ghat': 4.5,
  'recognized riverfront landmark': 4.4,
  'historic landmark': 4.6,
  'iconic landmark': 4.8,
  'major heritage site': 4.7,
  'major pilgrimage site': 4.8,
  'beloved local temple': 4.6,
  'historic temple': 4.6,
  'cultural landmark': 4.5,
  'sarnath landmark': 4.7,
  'university landmark': 4.4,
  'city speciality': 4.6,
  'safar guide': 4.5,
  'suggested stop': 4.4
};

function scoreFromRating(raw) {
  const text = String(raw ?? '').trim();
  if (!text) return 4.5;
  if (/^\d+(\.\d+)?$/.test(text)) {
    const n = Number(text);
    return Math.min(5, Math.max(1, Math.round(n * 10) / 10));
  }
  const key = text.toLowerCase();
  if (LABEL_SCORES[key] != null) return LABEL_SCORES[key];
  if (/must|iconic|favourite|favorite/.test(key)) return 4.7;
  if (/historic|heritage|landmark|pilgrim/.test(key)) return 4.6;
  if (/popular|classic|special/.test(key)) return 4.5;
  return 4.5;
}

let updated = 0;
let alreadyNumeric = 0;
for (const place of seed.places || []) {
  if (/^\d+(\.\d+)?$/.test(String(place.rating ?? '').trim())) alreadyNumeric += 1;
  place.ratingScore = scoreFromRating(place.rating);
  if (!place.rating) place.rating = 'Safar guide';
  updated += 1;
}

seed.settings = seed.settings || {};
seed.settings.version = Math.max(Number(seed.settings.version || 1) + 1, 4);
seed.settings.updatedAt = new Date().toISOString();
seed.settings.ratingScore = {
  addedAt: seed.settings.updatedAt,
  placesUpdated: updated,
  scale: '1.0-5.0'
};

fs.writeFileSync(seedPath, JSON.stringify(seed, null, 2) + '\n');

const scores = seed.places.map((p) => p.ratingScore);
const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
console.log(
  JSON.stringify(
    {
      updated,
      alreadyNumeric,
      textLabels: updated - alreadyNumeric,
      min: Math.min(...scores),
      max: Math.max(...scores),
      avg: Math.round(avg * 100) / 100,
      settingsVersion: seed.settings.version,
      sample: seed.places.slice(0, 3).map((p) => ({
        name: p.name,
        rating: p.rating,
        ratingScore: p.ratingScore
      }))
    },
    null,
    2
  )
);
