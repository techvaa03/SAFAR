# Safar

Safar is a static travel discovery website for exploring destinations, places,
food, stays, itineraries, and local recommendations. Content is loaded from
`data/seed.json` (and from **Cloud Firestore** once Firebase is configured).

## Run locally

```powershell
cd path\to\SAFAR-safar.raman
python -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/` for the traveller app.  
Open `http://127.0.0.1:8080/admin.html` for the admin CMS.

**Do not open `index.html` / `admin.html` by double-clicking** (`file://`). ES modules and Firebase need an HTTP server.

## Transfer to another PC

1. Copy the **whole project folder** (including `assets/`, `data/seed.json`, `js/`).
2. On the new PC, recreate Firebase config (this file is gitignored and often missing after copy/git clone):
   ```powershell
   copy firebase-config.example.js firebase-config.js
   ```
   Paste the same web config from Firebase Console → Project settings → Your apps.
3. Start the local server from the project root (see above).
4. Confirm `js/public-boot.js` and `data/seed.json` exist (if missing, the git clone/copy was incomplete).
5. Open admin → sign in with your Firebase Auth email/password.
6. If Firestore looks empty, run **Seed from local JSON (merge)** or **Migrate category hierarchy (safe)** once.

Needs on the new PC: **Python 3** (for `http.server`) or any static file server. No `npm install` required for the app itself.

## Admin + Firebase

See [FIREBASE_SETUP.md](FIREBASE_SETUP.md). Short version:

1. Create a Firebase project (Firestore + Storage + **Email/Password Auth**).
2. Copy `firebase-config.example.js` → `firebase-config.js` and paste your web config (**do not commit** `firebase-config.js`).
3. Deploy `firestore.rules` and `storage.rules` (public read, Auth-only write).
4. Create an admin user under Authentication → Users.
5. Sign in at `admin.html` with that **email + password**.
6. Run **Seed from local JSON** once, then manage states, cities, categories, and places.

Without Firebase config, the public site still runs from `data/seed.json` (requires `js/` + `data/` in the repo).

### Before you push — checklist

- [ ] `js/` folder and `data/seed.json` are included (`git status` should list them)
- [ ] `firebase-config.js` is **not** staged (run `git rm --cached firebase-config.js` if it was committed earlier)
- [ ] Deploy updated rules after pull: `firebase deploy --only firestore:rules,storage`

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
