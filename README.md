# JD'z Hotels

A hotel booking app made with React and Redux. It uses dummy data, so there is no backend.

## Run the project

```
npm install
npm run dev
```

Open http://localhost:5173 in the browser.

## Demo video

`demo video/JDz-Hotels-demo-video.mp4` shows the project running: code in VS Code, `npm run dev`, then booking, login and add/edit/delete hotel in the browser.

## Login

Demo admin and guest accounts are in `src/data/users.js`. The login page also has buttons to fill them.

| | Guest | Admin |
|---|---|---|
| Book, cancel, save, review | Yes | No |
| Add, edit, delete hotels | No | Yes |
| See all bookings | No | Yes |

Login is only for demo. Users and passwords are saved in the browser, so do not use a real password. A real app needs a backend for this.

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

All data is saved in localStorage. To get the dummy data back, clear the site data in the browser.

## Folders

- `src/data` - dummy hotels, rooms, reviews and users
- `src/redux` - store and slices
- `src/components` - reusable components
- `src/pages` - pages
- `src/utils` - dates, booking, rating, form check and image functions
