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
<<<<<<< HEAD

## Image sources

Travel photographs are stored locally under `assets/places/`. Place-specific
photos are sourced from Google Maps place imagery or Wikimedia Commons.
The app does not substitute a generic image when a place-specific photograph
is unavailable; those cards display a "Photo unavailable" label instead.

The “Explore by Category” tiles use separate, unique photographs stored under
`assets/categories/` so category imagery is never reused for a place card.

The “City Highlights” carousels use distinct, place-specific photographs from
the local `assets/places/` collection for Mussoorie, Chakrata, and Banaras.
=======
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
