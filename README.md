# Safar

Safar is a static travel discovery website for exploring destinations, places,
food, stays, itineraries, and local recommendations.

## Run locally

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/`.

## Project structure

- `index.html` - Page markup and destination screens
- `styles.css` - Responsive application styles
- `app.js` - Navigation, filtering, search, planning, and local browser storage

The profile screen is a front-end preview: it keeps submitted profile details
in the current browser session only. It does not send an OTP or authenticate
the mobile number.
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
