import fs from "fs";
import hotels from "./data/hotels.js";
import reviews from "./data/reviews.js";
import users from "./data/users.js";

// all data is kept in this json file, delete it to get the dummy data back
const file = new URL("./db.json", import.meta.url);

export function readData() {
  if (!fs.existsSync(file)) {
    saveData({ hotels, users, bookings: [], reviews });
  }
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}

export function saveData(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

export function nextId(list) {
  return list.length === 0 ? 1 : Math.max(...list.map((item) => item.id)) + 1;
}
