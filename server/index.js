import express from "express";
import { nextId, readData, saveData } from "./db.js";

const app = express();
const port = 5000;

// hotel images come as base64 text, so allow a bigger body
app.use(express.json({ limit: "5mb" }));

// never send the password to the browser
const withoutPassword = (user) => {
  const safeUser = { ...user };
  delete safeUser.password;
  return safeUser;
};

const hotelFields = ["title", "type", "city", "state", "description", "price", "image"];

function checkHotel(hotel) {
  const missing = hotelFields.filter((field) => !hotel[field]);
  if (missing.length > 0) return `Missing ${missing.join(", ")}`;
  if (Number(hotel.price) <= 0) return "Price must be more than 0";
  return "";
}

// ---------- hotels ----------

app.get("/api/hotels", (req, res) => {
  res.json(readData().hotels);
});

app.get("/api/hotels/:id", (req, res) => {
  const hotel = readData().hotels.find((item) => item.id === Number(req.params.id));
  if (!hotel) return res.status(404).json({ message: "Hotel not found" });
  res.json(hotel);
});

app.post("/api/hotels", (req, res) => {
  const error = checkHotel(req.body);
  if (error) return res.status(400).json({ message: error });

  const data = readData();
  const hotel = { ...req.body, id: nextId(data.hotels), price: Number(req.body.price) };
  data.hotels.unshift(hotel);
  saveData(data);
  res.status(201).json(hotel);
});

app.put("/api/hotels/:id", (req, res) => {
  const error = checkHotel(req.body);
  if (error) return res.status(400).json({ message: error });

  const data = readData();
  const index = data.hotels.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Hotel not found" });

  data.hotels[index] = { ...req.body, id: data.hotels[index].id, price: Number(req.body.price) };
  saveData(data);
  res.json(data.hotels[index]);
});

app.delete("/api/hotels/:id", (req, res) => {
  const data = readData();
  const id = Number(req.params.id);
  if (!data.hotels.some((item) => item.id === id)) {
    return res.status(404).json({ message: "Hotel not found" });
  }

  data.hotels = data.hotels.filter((item) => item.id !== id);
  saveData(data);
  res.json({ message: "Hotel deleted" });
});

// ---------- users ----------

app.get("/api/users", (req, res) => {
  res.json(readData().users.map(withoutPassword));
});

app.post("/api/register", (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !phone || !password) {
    return res.status(400).json({ message: "Please fill all the fields" });
  }

  const data = readData();
  if (data.users.some((user) => user.email === email)) {
    return res.status(409).json({ message: "This email is already registered" });
  }

  const user = { id: nextId(data.users), name, email, phone, password, role: "user", saved: [] };
  data.users.push(user);
  saveData(data);
  res.status(201).json(withoutPassword(user));
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = readData().users.find(
    (item) => item.email === email && item.password === password
  );
  if (!user) return res.status(401).json({ message: "Email or password is wrong" });
  res.json(withoutPassword(user));
});

app.put("/api/users/:id/saved", (req, res) => {
  const data = readData();
  const user = data.users.find((item) => item.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });

  const hotelId = Number(req.body.hotelId);
  if (user.saved.includes(hotelId)) {
    user.saved = user.saved.filter((id) => id !== hotelId);
  } else {
    user.saved.push(hotelId);
  }
  saveData(data);
  res.json(withoutPassword(user));
});

// ---------- bookings ----------

app.get("/api/bookings", (req, res) => {
  res.json(readData().bookings);
});

app.post("/api/bookings", (req, res) => {
  const data = readData();
  const booking = {
    ...req.body,
    id: "JDZ" + String(Date.now()).slice(-8),
    status: "confirmed",
  };
  data.bookings.unshift(booking);
  saveData(data);
  res.status(201).json(booking);
});

app.put("/api/bookings/:id/cancel", (req, res) => {
  const data = readData();
  const booking = data.bookings.find((item) => item.id === req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  booking.status = "cancelled";
  saveData(data);
  res.json(booking);
});

// ---------- reviews ----------

app.get("/api/reviews", (req, res) => {
  res.json(readData().reviews);
});

app.post("/api/reviews", (req, res) => {
  const data = readData();
  const review = { ...req.body, id: nextId(data.reviews) };
  data.reviews.unshift(review);
  saveData(data);
  res.status(201).json(review);
});

app.delete("/api/reviews/:id", (req, res) => {
  const data = readData();
  data.reviews = data.reviews.filter((item) => item.id !== Number(req.params.id));
  saveData(data);
  res.json({ message: "Review deleted" });
});

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
