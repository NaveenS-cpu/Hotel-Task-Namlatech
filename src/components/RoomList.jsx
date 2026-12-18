import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { selectUser } from "../redux/authSlice";
import { formatPrice, getBill, getRooms, getRoomsLeft } from "../utils/booking";

function RoomList({ hotel }) {
  const trip = useSelector((state) => state.search.trip);
  const bookings = useSelector((state) => state.booking.bookings);
  const user = useSelector(selectUser);

  return (
    <div className="rooms">
      {getRooms(hotel).map((room) => {
        const { nights, roomCount, roomTotal } = getBill(room, trip);
        const left = getRoomsLeft(hotel.id, room, trip, bookings);
        const canBook = left >= roomCount;

        return (
          <div key={room.id} className="box room">
            <div>
              <h3>{room.name}</h3>
              <p>{room.bed}</p>
              <p className="small-text">
                Sleeps {room.guests}, {room.size} sq ft
              </p>
            </div>

            <ul className="room-extras">
              {room.extras.map((extra) => (
                <li key={extra}>{extra}</li>
              ))}
            </ul>

            <div className="room-side">
              <p className="price">{formatPrice(roomTotal)}</p>
              <p className="small-text">
                {nights} {nights === 1 ? "night" : "nights"}, {trip.guests}{" "}
                {trip.guests === 1 ? "guest" : "guests"}
                {roomCount > 1 && `, ${roomCount} rooms needed`}
              </p>

              {canBook ? (
                <p className="small-text">{left} left on these dates</p>
              ) : (
                <p className="error">
                  {left > 0 ? `Only ${left} left for these dates` : "Full on these dates"}
                </p>
              )}

              {canBook && user?.role !== "admin" && (
                <Link to={`/book/${hotel.id}/${room.id}`} className="btn">Book now</Link>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default RoomList;
