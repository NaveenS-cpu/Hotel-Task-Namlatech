import fs from "fs";
import pg from "pg";
import hotels from "./data/hotels.js";
import reviews from "./data/reviews.js";
import users from "./data/users.js";

// show DATE columns as "2026-12-19" text, not as a JS Date
pg.types.setTypeParser(1082, (value) => value);

// host, user, password and database come from the .env file
const pool = new pg.Pool();

export default pool;

// make the database, the tables and the dummy data the first time
export async function setupDatabase() {
  const client = new pg.Client({ database: "postgres" });
  await client.connect();
  const found = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [
    process.env.PGDATABASE,
  ]);
  if (found.rowCount === 0) {
    await client.query(`CREATE DATABASE ${process.env.PGDATABASE}`);
  }
  await client.end();

  const schema = fs.readFileSync(new URL("./schema.sql", import.meta.url), "utf-8");
  await pool.query(schema);

  const result = await pool.query("SELECT COUNT(*) FROM hotels");
  if (Number(result.rows[0].count) === 0) {
    await addDummyData();
    console.log("Dummy data added to the database");
  }
  console.log(`Connected to PostgreSQL database ${process.env.PGDATABASE}`);
}

async function addDummyData() {
  for (const hotel of hotels) {
    await pool.query(
      `INSERT INTO hotels (id, title, type, city, state, description, latitude, longitude, price, image, amenities, nearby)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
      [
        hotel.id, hotel.title, hotel.type, hotel.city, hotel.state, hotel.description,
        hotel.latitude, hotel.longitude, hotel.price, hotel.image, hotel.amenities, hotel.nearby,
      ]
    );
  }

  for (const user of users) {
    await pool.query(
      `INSERT INTO users (id, name, email, phone, password, role)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [user.id, user.name, user.email, user.phone, user.password, user.role]
    );
  }

  for (const review of reviews) {
    await pool.query(
      `INSERT INTO reviews (id, hotel_id, name, rating, comment, date)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [review.id, review.hotelId, review.name, review.rating, review.comment, review.date]
    );
  }

  // new rows should get the next id after the dummy data
  await pool.query("SELECT setval('hotels_id_seq', (SELECT MAX(id) FROM hotels))");
  await pool.query("SELECT setval('users_id_seq', (SELECT MAX(id) FROM users))");
  await pool.query("SELECT setval('reviews_id_seq', (SELECT MAX(id) FROM reviews))");
}
