import rooms from "../data/rooms";
import { countNights } from "./dates";

export function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

export function getRooms(hotel) {
  return rooms[hotel.type].map((room) => ({
    ...room,
    price: Math.round(hotel.price * room.priceTimes),
  }));
}

// how many rooms are free between the two dates
export function getRoomsLeft(hotelId, room, trip, bookings) {
  const booked = bookings.filter(
    (booking) =>
      booking.status === "confirmed" &&
      booking.hotelId === hotelId &&
      booking.roomId === room.id &&
      booking.checkIn < trip.checkOut &&
      booking.checkOut > trip.checkIn
  );
  const count = booked.reduce((sum, booking) => sum + booking.roomCount, 0);
  return room.total - count;
}

export function getRoomCount(room, guests) {
  return Math.ceil(guests / room.guests);
}

export function isAvailable(hotel, trip, bookings) {
  return getRooms(hotel).some(
    (room) =>
      getRoomsLeft(hotel.id, room, trip, bookings) >= getRoomCount(room, trip.guests)
  );
}

export function getBill(room, trip) {
  const nights = countNights(trip.checkIn, trip.checkOut);
  const roomCount = getRoomCount(room, trip.guests);
  const roomTotal = room.price * nights * roomCount;
  const tax = Math.round(roomTotal * 0.12);
  return { nights, roomCount, roomTotal, tax, total: roomTotal + tax };
}
