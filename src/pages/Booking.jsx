import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import BillSummary from "../components/BillSummary";
import Field from "../components/Field";
import { selectUser } from "../redux/authSlice";
import { addBooking } from "../redux/bookingSlice";
import { getBill, getRooms, getRoomsLeft } from "../utils/booking";
import { isEmail, isPhone } from "../utils/validate";
import NotFound from "./NotFound";

function Booking() {
  const { hotelId, roomId } = useParams();
  const hotels = useSelector((state) => state.hotel.hotels);
  const bookings = useSelector((state) => state.booking.bookings);
  const trip = useSelector((state) => state.search.trip);
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    arrival: "12 PM to 3 PM",
    request: "",
  });
  const [errors, setErrors] = useState({});

  const hotel = hotels.find((item) => item.id === Number(hotelId));
  const room = hotel && getRooms(hotel).find((item) => item.id === roomId);
  if (!room) return <NotFound />;

  const bill = { ...trip, ...getBill(room, trip), roomName: room.name };
  const isFree = getRoomsLeft(hotel.id, room, trip, bookings) >= bill.roomCount;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!isEmail(form.email)) newErrors.email = "Enter a valid email";
    if (!isPhone(form.phone)) newErrors.phone = "Enter a 10 digit mobile number";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const id = "JDZ" + String(Date.now()).slice(-8);
    dispatch(
      addBooking({
        ...form,
        ...bill,
        id,
        userId: user.id,
        hotelId: hotel.id,
        hotelTitle: hotel.title,
        roomId: room.id,
        status: "confirmed",
      })
    );
    navigate(`/booking/${id}`, { replace: true });
  };

  return (
    <div className="container">
      <Helmet>
        <title>{`Book ${hotel.title} | JD'z Hotels`}</title>
        <meta name="description" content={`Book your stay at ${hotel.title}.`} />
      </Helmet>

      <Link to={`/hotel/${hotel.id}`} className="text-btn">Back to {hotel.title}</Link>

      <div className="book-page">
        <form className="box" onSubmit={handleSubmit} noValidate>
          <h1>Guest details</h1>

          <Field
            label="Guest name"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <Field
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
          <Field
            label="Mobile number"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            error={errors.phone}
          />

          <div className="field">
            <label htmlFor="arrival">Arrival time</label>
            <select
              id="arrival"
              name="arrival"
              value={form.arrival}
              onChange={handleChange}
            >
              <option>12 PM to 3 PM</option>
              <option>3 PM to 6 PM</option>
              <option>6 PM to 9 PM</option>
              <option>After 9 PM</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="request">Special request (optional)</label>
            <textarea
              id="request"
              name="request"
              rows="3"
              placeholder="Extra bed, high floor, baby cot"
              value={form.request}
              onChange={handleChange}
            />
          </div>

          {isFree ? (
            <>
              <button type="submit" className="btn">Confirm booking</button>
              <p className="small-text">Pay at the hotel. No online payment now.</p>
            </>
          ) : (
            <p className="error">
              This room is full on your dates. Please go back and change the dates.
            </p>
          )}
        </form>

        <aside className="box">
          <img src={hotel.image} alt={hotel.title} />
          <h3>{hotel.title}</h3>
          <p className="small-text">{hotel.type} in {hotel.city}, {hotel.state}</p>
          <BillSummary bill={bill} />
        </aside>
      </div>
    </div>
  );
}

export default Booking;
