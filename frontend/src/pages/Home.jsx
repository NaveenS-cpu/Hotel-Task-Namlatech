import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import HotelCard from "../components/HotelCard";
import SearchBox from "../components/SearchBox";
import { types } from "../data/options";
import { clearFilters, setFilters } from "../redux/searchSlice";
import { getRating } from "../utils/rating";

const cities = ["Chennai", "Ooty", "Kochi", "Munnar", "Mysuru", "Coorg"];

function Home() {
  const hotels = useSelector((state) => state.hotel.hotels);
  const reviews = useSelector((state) => state.review.reviews);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const topRated = [...hotels]
    .sort(
      (a, b) => getRating(b.id, reviews).average - getRating(a.id, reviews).average
    )
    .slice(0, 4);

  const lowPrice = [...hotels].sort((a, b) => a.price - b.price).slice(0, 4);

  const showHotels = (filters) => {
    dispatch(clearFilters());
    dispatch(setFilters(filters));
    navigate("/hotels");
  };

  return (
    <>
      <Helmet>
        <title>JD'z Hotels | Book hotels, resorts, villas and apartments</title>
        <meta
          name="description"
          content="Book hotels, resorts, villas and apartments in Tamil Nadu, Kerala and Karnataka."
        />
      </Helmet>

      <div className="container hero">
        <div>
          <p className="hero-tag">Tamil Nadu, Kerala and Karnataka</p>
          <h1>Find a stay for your next trip</h1>
          <p>Hotels, resorts, villas and apartments. Book now and pay at the hotel.</p>
          <SearchBox />
        </div>
        <img
          src="https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=900&h=900&fit=crop&q=75"
          alt="Houseboat in Kerala"
        />
      </div>

      <div className="container">
        <h2>Browse by type</h2>
        <div className="type-list">
          {types.map((type) => {
            const list = hotels.filter((hotel) => hotel.type === type);
            return (
              <button key={type} onClick={() => showHotels({ types: [type] })}>
                {list.length > 0 && <img src={list[0].image} alt={type} />}
                <b>{type}s</b>
                <span className="small-text">{list.length} places</span>
              </button>
            );
          })}
        </div>

        <h2>Popular cities</h2>
        <div className="city-list">
          {cities.map((city) => {
            const list = hotels.filter((hotel) => hotel.city === city);
            if (list.length === 0) return null;
            return (
              <button key={city} onClick={() => showHotels({ text: city })}>
                <img src={list[0].image} alt={city} />
                <b>{city}</b>
              </button>
            );
          })}
        </div>

        <h2>Top rated hotels</h2>
        <div className="cards">
          {topRated.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>

        <h2>Low price hotels</h2>
        <div className="cards">
          {lowPrice.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>

      </div>
    </>
  );
}

export default Home;
