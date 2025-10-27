# Movie Finder (Simple)

Small React app to search movies using the OMDb API, view details, and save favorites.

Features
- Search movies by name
- Responsive movie cards showing poster, title, year and genre
- Add/remove favorites (persisted to localStorage)
- Click a card for detailed info (modal)
- Loading indicator while fetching

Setup (Windows PowerShell)
1. Get a (free) OMDb API key from https://www.omdbapi.com/
2. Copy `.env.example` to `.env` and set your key:

```powershell
copy .env.example .env
notepad .env
# set VITE_OMDB_API_KEY=yourkey
```

3. Install and run:

```powershell
npm install
npm run dev
```

Open the printed local URL in your browser (Vite).

Notes
- This is intentionally simple for a test/demo. The OMDb key is required. The app fetches search results then fetches each movie's details to show Genre and other fields.
