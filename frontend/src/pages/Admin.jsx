import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Popup from "../components/Popup";
import { deleteHotel } from "../redux/hotelSlice";
import { formatPrice } from "../utils/booking";
import { formatDate } from "../utils/dates";

function Admin() {
  const hotels = useSelector((state) => state.hotel.hotels);
  const users = useSelector((state) => state.auth.users);
  const bookings = useSelector((state) => state.booking.bookings);
  const dispatch = useDispatch();

  const [tab, setTab] = useState("Bookings");
  const [search, setSearch] = useState("");
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const guests = users.filter((user) => user.role === "user");
  const confirmed = bookings.filter((booking) => booking.status === "confirmed");
  const totalValue = confirmed.reduce((sum, booking) => sum + booking.total, 0);

  const shownHotels = hotels.filter((hotel) =>
    hotel.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  const handleDelete = async () => {
    await dispatch(deleteHotel(selectedHotel.id));
    setSelectedHotel(null);
    setShowSuccess(true);
  };

  return (
    <div className="container">
      <Helmet>
        <title>Dashboard | JD'z Hotels</title>
        <meta name="description" content="Manage hotels and bookings." />
      </Helmet>

      <h1>Dashboard</h1>

      <div className="stats">
        <p className="box"><b>{hotels.length}</b>Hotels</p>
        <p className="box"><b>{guests.length}</b>Guests</p>
        <p className="box"><b>{confirmed.length}</b>Bookings</p>
        <p className="box"><b>{formatPrice(totalValue)}</b>Total amount</p>
      </div>

      <div className="buttons tabs">
        {["Bookings", "Hotels"].map((name) => (
          <button
            key={name}
            className={name === tab ? "btn" : "btn btn-light"}
            aria-pressed={name === tab}
            onClick={() => setTab(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {tab === "Bookings" && bookings.length === 0 && (
        <p>No bookings yet.</p>
      )}

      {tab === "Bookings" && bookings.length > 0 && (
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Booking</th>
                <th>Guest</th>
                <th>Hotel</th>
                <th>Dates</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>
                    <Link to={`/booking/${booking.id}`} className="text-btn">
                      {booking.id}
                    </Link>
                  </td>
                  <td>
                    {booking.name}
                    <br />
                    {booking.phone}
                  </td>
                  <td>
                    {booking.hotelTitle}
                    <br />
                    {booking.roomCount} x {booking.roomName}
                  </td>
                  <td>
                    {formatDate(booking.checkIn)}
                    <br />
                    {formatDate(booking.checkOut)}
                  </td>
                  <td>{formatPrice(booking.total)}</td>
                  <td>{booking.status === "confirmed" ? "Confirmed" : "Cancelled"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "Hotels" && (
        <>
          <div className="admin-top">
            <input
              type="search"
              aria-label="Search hotels"
              placeholder="Search by name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Link to="/add" className="btn">Add hotel</Link>
          </div>

          {shownHotels.map((hotel) => (
            <div key={hotel.id} className="admin-row">
              <img src={hotel.image} alt={hotel.title} loading="lazy" />
              <div>
                <Link to={`/hotel/${hotel.id}`}><b>{hotel.title}</b></Link>
                <p className="small-text">
                  {hotel.type} in {hotel.city}, {formatPrice(hotel.price)} a night
                </p>
              </div>
              <div className="buttons">
                <Link to={`/edit/${hotel.id}`} className="text-btn">Edit</Link>
                <button
                  className="text-btn danger"
                  onClick={() => setSelectedHotel(hotel)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </>
      )}

      {selectedHotel && (
        <Popup
          title="Delete hotel?"
          message={`Do you want to delete ${selectedHotel.title}?`}
          confirmText="Yes, delete"
          onClose={() => setSelectedHotel(null)}
          onConfirm={handleDelete}
        />
      )}

      {showSuccess && (
        <Popup
          title="Success"
          message="Hotel deleted successfully."
          onClose={() => setShowSuccess(false)}
        />
      )}
    </div>
  );
}

export default Admin;
