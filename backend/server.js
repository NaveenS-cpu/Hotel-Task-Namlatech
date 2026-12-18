import express from "express";
import pool, { setupDatabase } from "./db.js";

const app = express();
const port = 5000;

// hotel images come as base64 text, so allow a bigger body
app.use(express.json({ limit: "5mb" }));

// column names in the database use snake_case, the frontend uses camelCase
const userColumns = "id, name, email, phone, role, saved";

const reviewColumns = `id, hotel_id AS "hotelId", user_id AS "userId", name, rating, comment, date`;

const bookingColumns = `id, user_id AS "userId", hotel_id AS "hotelId", hotel_title AS "hotelTitle",
  room_id AS "roomId", room_name AS "roomName", name, email, phone, arrival, request,
  check_in AS "checkIn", check_out AS "checkOut", guests, nights, room_count AS "roomCount",
  room_total AS "roomTotal", tax, total, status`;

const hotelValues = (hotel) => [
  hotel.title, hotel.type, hotel.city, hotel.state, hotel.description, hotel.latitude,
  hotel.longitude, hotel.price, hotel.image, hotel.amenities, hotel.nearby || [],
];

// hotels

app.get("/api/hotels", async (req, res) => {
  const result = await pool.query("SELECT * FROM hotels ORDER BY id DESC");
  res.json(result.rows);
});

app.post("/api/hotels", async (req, res) => {
  const result = await pool.query(
    `INSERT INTO hotels (title, type, city, state, description, latitude, longitude, price, image, amenities, nearby)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
    hotelValues(req.body)
  );
  res.status(201).json(result.rows[0]);
});

app.put("/api/hotels/:id", async (req, res) => {
  const result = await pool.query(
    `UPDATE hotels SET title = $1, type = $2, city = $3, state = $4, description = $5, latitude = $6,
     longitude = $7, price = $8, image = $9, amenities = $10, nearby = $11
     WHERE id = $12 RETURNING *`,
    [...hotelValues(req.body), req.params.id]
  );
  res.json(result.rows[0]);
});

app.delete("/api/hotels/:id", async (req, res) => {
  await pool.query("DELETE FROM hotels WHERE id = $1", [req.params.id]);
  res.json({ message: "Hotel deleted" });
});

// users

app.get("/api/users", async (req, res) => {
  const result = await pool.query(`SELECT ${userColumns} FROM users ORDER BY id`);
  res.json(result.rows);
});

app.post("/api/register", async (req, res) => {
  const { name, email, phone, password } = req.body;
  const found = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
  if (found.rowCount > 0) {
    return res.status(409).json({ message: "This email is already registered" });
  }

  const result = await pool.query(
    `INSERT INTO users (name, email, phone, password) VALUES ($1, $2, $3, $4) RETURNING ${userColumns}`,
    [name, email, phone, password]
  );
  res.status(201).json(result.rows[0]);
});

app.post("/api/login", async (req, res) => {
  const result = await pool.query(
    `SELECT ${userColumns} FROM users WHERE email = $1 AND password = $2`,
    [req.body.email, req.body.password]
  );
  if (result.rowCount === 0) {
    return res.status(401).json({ message: "Email or password is wrong" });
  }
  res.json(result.rows[0]);
});

app.put("/api/users/:id/saved", async (req, res) => {
  const result = await pool.query(
    `UPDATE users SET saved = CASE
       WHEN $2::int = ANY(saved) THEN array_remove(saved, $2::int)
       ELSE array_append(saved, $2::int)
     END
     WHERE id = $1 RETURNING ${userColumns}`,
    [req.params.id, req.body.hotelId]
  );
  res.json(result.rows[0]);
});

// bookings

app.get("/api/bookings", async (req, res) => {
  const result = await pool.query(`SELECT ${bookingColumns} FROM bookings ORDER BY created_at DESC`);
  res.json(result.rows);
});

app.post("/api/bookings", async (req, res) => {
  const b = req.body;
  const id = "JDZ" + String(Date.now()).slice(-8);
  const result = await pool.query(
    `INSERT INTO bookings (id, user_id, hotel_id, hotel_title, room_id, room_name, name, email, phone,
       arrival, request, check_in, check_out, guests, nights, room_count, room_total, tax, total)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)
     RETURNING ${bookingColumns}`,
    [
      id, b.userId, b.hotelId, b.hotelTitle, b.roomId, b.roomName, b.name, b.email, b.phone,
      b.arrival, b.request, b.checkIn, b.checkOut, b.guests, b.nights, b.roomCount, b.roomTotal,
      b.tax, b.total,
    ]
  );
  res.status(201).json(result.rows[0]);
});

app.put("/api/bookings/:id/cancel", async (req, res) => {
  const result = await pool.query(
    `UPDATE bookings SET status = 'cancelled' WHERE id = $1 RETURNING ${bookingColumns}`,
    [req.params.id]
  );
  res.json(result.rows[0]);
});

// reviews

app.get("/api/reviews", async (req, res) => {
  const result = await pool.query(`SELECT ${reviewColumns} FROM reviews ORDER BY id DESC`);
  res.json(result.rows);
});

app.post("/api/reviews", async (req, res) => {
  const { hotelId, userId, name, rating, comment, date } = req.body;
  const result = await pool.query(
    `INSERT INTO reviews (hotel_id, user_id, name, rating, comment, date)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${reviewColumns}`,
    [hotelId, userId, name, rating, comment, date]
  );
  res.status(201).json(result.rows[0]);
});

app.delete("/api/reviews/:id", async (req, res) => {
  await pool.query("DELETE FROM reviews WHERE id = $1", [req.params.id]);
  res.json({ message: "Review deleted" });
});

// send database errors as json
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ message: "Something went wrong on the server" });
});

setupDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Backend running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Could not connect to PostgreSQL:", err.message);
    process.exit(1);
  });
