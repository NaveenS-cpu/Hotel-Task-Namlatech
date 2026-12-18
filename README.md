# JD'z Hotels

A hotel booking app made with React and Redux, with a small dummy backend made with Node and Express.

## Run the project

```
npm install
npm run dev
```

This starts both parts:

- Backend (Express API) on http://localhost:5000
- Frontend (Vite) on http://localhost:5173

Open http://localhost:5173 in the browser. Calls to `/api` go to the backend.

## Demo video

`demo video/JDz-Hotels-demo-video.mp4` shows the project running: code in VS Code, `npm run dev`, then booking, login and add/edit/delete hotel in the browser.

## Dummy backend

The backend is in `server/index.js`. There is no database. The dummy data in `server/data` is copied to `server/db.json` the first time the server starts, and every change is saved in that file. Delete `server/db.json` to get the dummy data back.

| Method | URL | What it does |
|---|---|---|
| GET | /api/hotels | List all hotels |
| GET | /api/hotels/:id | Get one hotel |
| POST | /api/hotels | Add a hotel |
| PUT | /api/hotels/:id | Edit a hotel |
| DELETE | /api/hotels/:id | Delete a hotel |
| POST | /api/register | Create an account |
| POST | /api/login | Log in |
| GET | /api/users | List users (without passwords) |
| PUT | /api/users/:id/saved | Save or unsave a hotel |
| GET | /api/bookings | List bookings |
| POST | /api/bookings | Book a room |
| PUT | /api/bookings/:id/cancel | Cancel a booking |
| GET | /api/reviews | List reviews |
| POST | /api/reviews | Add a review |
| DELETE | /api/reviews/:id | Delete a review |

## Login

Demo admin and guest accounts are in `server/data/users.js`. The login page also has buttons to fill them.

| | Guest | Admin |
|---|---|---|
| Book, cancel, save, review | Yes | No |
| Add, edit, delete hotels | No | Yes |
| See all bookings | No | Yes |

Login is only for demo. Passwords are saved as plain text in `server/db.json`, so do not use a real password.

## Features

- Home page with search, hotel types, popular cities, top rated and low price hotels
- Hotels, resorts, villas and apartments
- Filters: name, city, price, rating, type, amenities, dates and guests
- Sort by price or rating, pagination
- Detail page with photos, rooms, rules, reviews, map and distance from your location
- Room booking with date check, bill and confirmation page
- My bookings, cancel booking, saved hotels
- Admin dashboard
- Meta tags with React Helmet
- Works on mobile and desktop

## Folders

- `server` - Express API and dummy data (hotels, reviews, users)
- `src/api.js` - fetch functions to call the API
- `src/redux` - store and slices, they call the API and keep the data
- `src/components` - reusable components
- `src/pages` - pages
- `src/data` - rooms, photos and form options used by the frontend
- `src/utils` - dates, booking, rating, form check and image functions
