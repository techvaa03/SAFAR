# Firebase setup for Safar

1. Open [Firebase Console](https://console.firebase.google.com/) and create a project (e.g. `safar-travel`).
2. Add a **Web** app and copy the config object.
3. Paste it into `firebase-config.js` (create from `firebase-config.example.js` if needed).
   - **Never commit `firebase-config.js`** — it is gitignored. Commit only the `.example` file.
4. Create **Cloud Firestore** (production mode), then deploy rules from `firestore.rules`:
   ```bash
   firebase deploy --only firestore:rules,storage
   ```
5. Enable **Storage**, then deploy `storage.rules` (included above).
6. Enable **Authentication → Sign-in method → Email/Password** (admin CMS).
7. Enable **Authentication → Sign-in method → Anonymous** (traveller food ratings after name/mobile login).
8. **Authentication → Users → Add user** — create your admin email + password.
9. Upgrade to **Blaze** if you need Storage uploads in production.
10. Open `admin.html`, sign in with that **email + password**, then run **Seed from local JSON** once.
11. Deploy rules after pulling rating changes: `firebase deploy --only firestore:rules`.

## Security model

| Surface | Rule |
|---------|------|
| Traveller app | Public **read** of Firestore / Storage |
| Admin writes / uploads | Only when `request.auth != null` (Firebase Auth session) |

Client-side login alone does **not** protect data. Rules enforce writes after Auth sign-in.

## Required files in git (do not omit)

The other PC will 404 without these paths in the repo:

- `index.html`, `app.js`, `styles.css`
- `admin.html`, `admin.js`, `admin.css`
- `js/` (`public-boot.js`, `firebase-init.js`, `content-store.js`, `content-render.js`, `category-hierarchy.js`)
- `data/seed.json`
- `assets/` (images)
- `firebase-config.example.js`, `firestore.rules`, `storage.rules`

After clone on a new machine:

```powershell
copy firebase-config.example.js firebase-config.js
# paste Firebase web config
python -m http.server 8080 --bind 127.0.0.1
```

## If `firebase-config.js` was already committed

Remove it from the remote without deleting your local file:

```powershell
git rm --cached firebase-config.js
git commit -m "Stop tracking firebase-config.js"
git push
```
