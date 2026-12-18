import express from "express";
import hotelData from "./data/hotels.js";
import reviewData from "./data/reviews.js";
import userData from "./data/users.js";

// dummy backend: data is kept in memory, so it resets when the server restarts
let hotels = [...hotelData];
let reviews = [...reviewData];
let users = [...userData];
let bookings = [];

const app = express();
const port = 5000;

// hotel images come as base64 text, so allow a bigger body
app.use(express.json({ limit: "5mb" }));

const nextId = (list) => Math.max(0, ...list.map((item) => item.id)) + 1;

// never send the password to the browser
const withoutPassword = (user) => {
  const safeUser = { ...user };
  delete safeUser.password;
  return safeUser;
};

// hotels

app.get("/api/hotels", (req, res) => {
  res.json(hotels);
});

app.post("/api/hotels", (req, res) => {
  const hotel = { ...req.body, id: nextId(hotels) };
  hotels.unshift(hotel);
  res.status(201).json(hotel);
});

app.put("/api/hotels/:id", (req, res) => {
  const id = Number(req.params.id);
  hotels = hotels.map((hotel) => (hotel.id === id ? { ...req.body, id } : hotel));
  res.json({ ...req.body, id });
});

app.delete("/api/hotels/:id", (req, res) => {
  hotels = hotels.filter((hotel) => hotel.id !== Number(req.params.id));
  res.json({ message: "Hotel deleted" });
});

// users

app.get("/api/users", (req, res) => {
  res.json(users.map(withoutPassword));
});

app.post("/api/register", (req, res) => {
  if (users.some((user) => user.email === req.body.email)) {
    return res.status(409).json({ message: "This email is already registered" });
  }

  const user = { ...req.body, id: nextId(users), role: "user", saved: [] };
  users.push(user);
  res.status(201).json(withoutPassword(user));
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((item) => item.email === email && item.password === password);

  if (!user) return res.status(401).json({ message: "Email or password is wrong" });
  res.json(withoutPassword(user));
});

app.put("/api/users/:id/saved", (req, res) => {
  const user = users.find((item) => item.id === Number(req.params.id));
  const hotelId = Number(req.body.hotelId);

  if (user.saved.includes(hotelId)) {
    user.saved = user.saved.filter((id) => id !== hotelId);
  } else {
    user.saved = [...user.saved, hotelId];
  }
  res.json(withoutPassword(user));
});

// bookings

app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

app.post("/api/bookings", (req, res) => {
  const booking = { ...req.body, id: "JDZ" + String(Date.now()).slice(-8), status: "confirmed" };
  bookings.unshift(booking);
  res.status(201).json(booking);
});

app.put("/api/bookings/:id/cancel", (req, res) => {
  const booking = bookings.find((item) => item.id === req.params.id);
  booking.status = "cancelled";
  res.json(booking);
});

// reviews

app.get("/api/reviews", (req, res) => {
  res.json(reviews);
});

app.post("/api/reviews", (req, res) => {
  const review = { ...req.body, id: nextId(reviews) };
  reviews.unshift(review);
  res.status(201).json(review);
});

app.delete("/api/reviews/:id", (req, res) => {
  reviews = reviews.filter((review) => review.id !== Number(req.params.id));
  res.json({ message: "Review deleted" });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
