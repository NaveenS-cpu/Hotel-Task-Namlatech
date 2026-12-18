# JD'z Hotels

A hotel booking app made with React and Redux, with a small dummy backend made with Node and Express.

## Folders

```
frontend/   React + Redux app (Vite)
backend/    dummy Express API with dummy data
demo video/ video of the project running
```

## Run the project

```
npm install
npm run dev
```

`npm install` in the main folder also installs the packages of `frontend` and `backend`. `npm run dev` starts both:

- Backend on http://localhost:5000
- Frontend on http://localhost:5173

Open http://localhost:5173 in the browser. Calls to `/api` go to the backend.

## Demo video

`demo video/JDz-Hotels-demo-video.mp4` shows the project running: code in VS Code, `npm run dev` starting the backend and frontend, then booking, login and add/edit/delete hotel in the browser.

## Dummy backend

The backend is one file, `backend/server.js`. There is no database. The dummy hotels, reviews and users in `backend/data` are kept in memory, so all changes go back to the dummy data when the server restarts. It only has the APIs the frontend needs.

| Method | URL | What it does |
|---|---|---|
| GET | /api/hotels | List all hotels |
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

Demo admin and guest accounts are in `backend/data/users.js`. The login page also has buttons to fill them.

| | Guest | Admin |
|---|---|---|
| Book, cancel, save, review | Yes | No |
| Add, edit, delete hotels | No | Yes |
| See all bookings | No | Yes |

Login is only for demo. Passwords are kept as plain text in the dummy backend, so do not use a real password.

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

## Frontend folders

- `src/api.js` - fetch functions to call the backend
- `src/redux` - store and slices, they call the API and keep the data
- `src/components` - reusable components
- `src/pages` - pages
- `src/data` - rooms, photos and form options
- `src/utils` - dates, booking, rating, form check and image functions
