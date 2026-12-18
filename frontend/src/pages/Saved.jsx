import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import HotelCard from "../components/HotelCard";
import { selectUser } from "../redux/authSlice";

function Saved() {
  const user = useSelector(selectUser);
  const hotels = useSelector((state) => state.hotel.hotels);
  const savedHotels = hotels.filter((hotel) => user.saved.includes(hotel.id));

  return (
    <div className="container">
      <Helmet>
        <title>Saved hotels | JD'z Hotels</title>
        <meta name="description" content="Hotels you saved for later." />
      </Helmet>

      <h1>Saved hotels</h1>

      {savedHotels.length === 0 ? (
        <>
          <p>You have not saved any hotels yet.</p>
          <Link to="/hotels" className="btn">See hotels</Link>
        </>
      ) : (
        <div className="cards">
          {savedHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Saved;
