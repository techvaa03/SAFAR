# Safar

Safar is a static travel discovery website for exploring destinations, places,
food, stays, itineraries, and local recommendations. Content is loaded from
`data/seed.json` (and from **Cloud Firestore** once Firebase is configured).

## Run locally

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/` for the traveller app.  
Open `http://127.0.0.1:8080/admin.html` for the admin CMS.

## Admin + Firebase

See [FIREBASE_SETUP.md](FIREBASE_SETUP.md). Short version:

1. Create a Firebase project (Firestore + Storage).
2. Copy `firebase-config.example.js` → `firebase-config.js` and paste your web config.
3. Deploy `firestore.rules` and `storage.rules`.
4. Sign in at `admin.html` with username **`safar`** / password **`safar`**.
5. Run **Seed from local JSON** once, then manage states, cities, categories, and places.

Without Firebase config, the public site still runs from `data/seed.json`.

### Numeric primary keys

| Collection | Id sequence |
|------------|-------------|
| States | 1001, 1002, 1003… |
| Cities | 5555, 5556, 5557… |
| Categories | 7001, 7002, 7003… |
| Places | 9001, 9002, 9003… |

Ids are auto-assigned in admin (read-only). After changing the id scheme, use **Replace existing + seed** once.

## Project structure

- `index.html` / `app.js` / `styles.css` - Traveller app
- `admin.html` / `admin.js` / `admin.css` - Content admin panel
- `js/` - Firebase init, content store, public boot + renderer
- `data/seed.json` - Seeded states, cities, categories, places
- `firebase-config.js` - Local Firebase web config (gitignored)

Login uses name + mobile + a demo OTP (no SMS is sent). You can also enter
**Explore mode** without signing in and browse the full app; sign in anytime
from the city page or Profile. Signed-in details stay in this browser tab only.
## Image sources

Travel photographs are stored locally under `assets/places/`. Place-specific
photos are sourced from Google Maps place imagery or Wikimedia Commons.
The app does not substitute a generic image when a place-specific photograph
is unavailable; those cards display a "Photo unavailable" label instead.

The “Explore by Category” tiles use separate photographs stored under
`assets/categories/`. Mussoorie and Chakrata's Must Visit tiles use their
city-specific hero photographs from `assets/places/`.

The “City Highlights” carousels use distinct, place-specific photographs from
the local `assets/places/` collection for Mussoorie, Chakrata, and Banaras.

The Mussoorie and Chakrata “Must Visit” pages group the existing selfie spot,
hidden gem, trek, and temple guides. Each page links to the official
[Mussoorie](https://uttarakhandtourism.gov.in/destination/mussoorie) or
[Chakrata](https://uttarakhandtourism.gov.in/destination/chakrata) tourism guide
for additional destination information.
