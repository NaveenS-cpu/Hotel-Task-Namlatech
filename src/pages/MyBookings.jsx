import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Popup from "../components/Popup";
import { selectUser } from "../redux/authSlice";
import { cancelBooking } from "../redux/bookingSlice";
import { formatPrice } from "../utils/booking";
import { formatDate, getToday } from "../utils/dates";

const tabs = ["Upcoming", "Completed", "Cancelled"];

function getTab(booking) {
  if (booking.status === "cancelled") return "Cancelled";
  if (booking.checkOut <= getToday()) return "Completed";
  return "Upcoming";
}

function MyBookings() {
  const user = useSelector(selectUser);
  const bookings = useSelector((state) => state.booking.bookings);
  const dispatch = useDispatch();

  const [tab, setTab] = useState("Upcoming");
  const [selected, setSelected] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const myBookings = bookings.filter((booking) => booking.userId === user.id);
  const tabBookings = myBookings.filter((booking) => getTab(booking) === tab);

  const handleCancel = async () => {
    await dispatch(cancelBooking(selected.id));
    setSelected(null);
    setShowSuccess(true);
  };

  return (
    <div className="container">
      <Helmet>
        <title>My bookings | JD'z Hotels</title>
        <meta name="description" content="See and manage your bookings." />
      </Helmet>

      <h1>My bookings</h1>

      <div className="buttons tabs">
        {tabs.map((name) => (
          <button
            key={name}
            className={name === tab ? "btn" : "btn btn-light"}
            aria-pressed={name === tab}
            onClick={() => setTab(name)}
          >
            {name} ({myBookings.filter((booking) => getTab(booking) === name).length})
          </button>
        ))}
      </div>

      {tabBookings.length === 0 && (
        <p>No {tab.toLowerCase()} bookings.</p>
      )}

      {tabBookings.map((booking) => (
        <div key={booking.id} className="box booking-row">
          <div>
            <h3>{booking.hotelTitle}</h3>
            <p>
              {formatDate(booking.checkIn)} to {formatDate(booking.checkOut)}
            </p>
            <p className="small-text">
              {booking.roomCount} x {booking.roomName}, {booking.guests}{" "}
              {booking.guests === 1 ? "guest" : "guests"}, {booking.id}
            </p>
          </div>
          <div>
            <p className="price">{formatPrice(booking.total)}</p>
            <div className="buttons">
              <Link to={`/booking/${booking.id}`} className="text-btn">View</Link>
              {tab === "Upcoming" && booking.checkIn > getToday() && (
                <button
                  className="text-btn danger"
                  onClick={() => setSelected(booking)}
                >
                  Cancel booking
                </button>
              )}
            </div>
          </div>
        </div>
      ))}

      {selected && (
        <Popup
          title="Cancel booking?"
          message={`Do you want to cancel your stay at ${selected.hotelTitle}?`}
          confirmText="Yes, cancel it"
          onClose={() => setSelected(null)}
          onConfirm={handleCancel}
        />
      )}

      {showSuccess && (
        <Popup
          title="Booking cancelled"
          message="Your booking is cancelled. There is nothing to pay."
          onClose={() => setShowSuccess(false)}
        />
      )}
    </div>
  );
}

export default MyBookings;
