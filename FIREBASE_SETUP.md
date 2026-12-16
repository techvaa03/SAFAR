# Firebase setup for Safar

1. Open [Firebase Console](https://console.firebase.google.com/) and create a project (e.g. `safar-travel`).
2. Add a **Web** app and copy the config object.
3. Paste it into `firebase-config.js` (create from `firebase-config.example.js` if needed).
4. Create **Cloud Firestore** (production mode), then deploy rules from `firestore.rules`.
5. Enable **Storage**, then deploy rules from `storage.rules`.
6. Upgrade to **Blaze** if you need Storage uploads in production.
7. Open `admin.html` and sign in with:
   - **Username:** `safar`
   - **Password:** `safar`
8. Click **Seed from local JSON** once to load Mussoorie / Chakrata / Banaras content.

Admin login is hardcoded in the app (not Firebase Auth). Firebase Auth is not required for the admin panel.
