# JD'z Hotels

A hotel booking app made with React and Redux, with a backend made with Node, Express and PostgreSQL.

## Folders

```
frontend/   React + Redux app (Vite)
backend/    Express API that saves data in PostgreSQL
demo video/ video of the project running
```

## Run the project

1. Install PostgreSQL and remember the password of the `postgres` user.
2. Copy `backend/.env.example` to `backend/.env` and put your PostgreSQL password in it.
3. Run:

```
npm install
npm run dev
```

The first time the backend starts, it creates the `jdz_hotels` database, the tables from `backend/schema.sql` and adds the dummy data.

`npm install` in the main folder also installs the packages of `frontend` and `backend`. `npm run dev` starts both:

- Backend on http://localhost:5000
- Frontend on http://localhost:5173

Open http://localhost:5173 in the browser. Calls to `/api` go to the backend.

## Demo video

`demo video/JDz-Hotels-demo-video.mp4` shows the project running: code in VS Code, `npm run dev` starting the backend and frontend, then booking, login and add/edit/delete hotel in the browser.

## Backend and database

- `backend/server.js` - the API routes, they run SQL queries with the `pg` package
- `backend/db.js` - connects to PostgreSQL, makes the database and tables and adds the dummy data
- `backend/schema.sql` - tables: `hotels`, `users`, `bookings`, `reviews`
- `backend/data` - dummy hotels, reviews and users that are added the first time

All changes (new hotels, edits, deletes, users, bookings, reviews, saved hotels) are saved in PostgreSQL, so they stay after the server restarts. To start again with the dummy data, drop the `jdz_hotels` database and start the backend.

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

Login is only for demo. Passwords are saved as plain text in the database, so do not use a real password.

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
