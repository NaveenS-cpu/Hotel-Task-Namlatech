import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Gallery from "../components/Gallery";
import HotelCard from "../components/HotelCard";
import HotelMap from "../components/HotelMap";
import Rating from "../components/Rating";
import Reviews from "../components/Reviews";
import RoomList from "../components/RoomList";
import SaveButton from "../components/SaveButton";
import TripFields from "../components/TripFields";
import { selectUser } from "../redux/authSlice";
import { formatPrice } from "../utils/booking";
import NotFound from "./NotFound";

function HotelDetail() {
  const { id } = useParams();
  const hotels = useSelector((state) => state.hotel.hotels);
  const user = useSelector(selectUser);

  const hotel = hotels.find((item) => item.id === Number(id));
  if (!hotel) return <NotFound />;

  const otherHotels = hotels
    .filter((item) => item.state === hotel.state && item.id !== hotel.id)
    .slice(0, 4);

  return (
    <div className="container">
      <Helmet>
        <title>{`${hotel.title} | JD'z Hotels`}</title>
        <meta name="description" content={hotel.description} />
        <meta property="og:title" content={hotel.title} />
        <meta property="og:description" content={hotel.description} />
      </Helmet>

      <Link to="/hotels" className="text-btn">Back to hotels</Link>

      <div className="detail-head">
        <div>
          <span className="type-badge">{hotel.type}</span>
          <h1>{hotel.title}</h1>
          <p className="small-text">{hotel.city}, {hotel.state}</p>
          <Rating hotelId={hotel.id} />
        </div>
        <div className="buttons">
          <SaveButton hotel={hotel} />
          {user?.role === "admin" && (
            <Link to={`/edit/${hotel.id}`} className="btn">Edit hotel</Link>
          )}
        </div>
      </div>

      <div className="detail">
        <div>
          <Gallery key={hotel.id} hotel={hotel} />

          <h2>About this place</h2>
          <p>{hotel.description}</p>

          <h2>Amenities</h2>
          <div className="chips">
            {hotel.amenities.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          {hotel.nearby?.length > 0 && (
            <>
              <h2>Nearby places</h2>
              <div className="chips">
                {hotel.nearby.map((place) => (
                  <span key={place}>{place}</span>
                ))}
              </div>
            </>
          )}
        </div>

        <aside className="box price-box">
          <p className="small-text">Starting from</p>
          <p>
            <span className="price">{formatPrice(hotel.price)}</span> / night
          </p>
          <ul className="rules">
            <li>Free cancellation until one day before</li>
            <li>Pay at the hotel by cash, card or UPI</li>
            <li>Check-in from 12:00 PM</li>
            <li>Check-out before 11:00 AM</li>
            <li>ID proof needed for all adults</li>
            <li>No smoking inside the rooms</li>
          </ul>
          <a href="#rooms" className="btn full">Choose a room</a>
        </aside>
      </div>

      <h2 id="rooms">Choose your room</h2>
      <div className="trip-box">
        <TripFields />
      </div>
      <RoomList hotel={hotel} />

      <h2>Location</h2>
      <HotelMap hotel={hotel} />

      <Reviews key={`reviews-${hotel.id}`} hotel={hotel} />

      {otherHotels.length > 0 && (
        <>
          <h2>Other hotels in {hotel.state}</h2>
          <div className="cards">
            {otherHotels.map((item) => (
              <HotelCard key={item.id} hotel={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default HotelDetail;
