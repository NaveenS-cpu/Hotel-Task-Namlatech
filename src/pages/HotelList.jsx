import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Helmet } from "react-helmet-async";
import FilterBar from "../components/FilterBar";
import HotelCard from "../components/HotelCard";
import Pagination from "../components/Pagination";
import Popup from "../components/Popup";
import SearchBox from "../components/SearchBox";
import { selectUser } from "../redux/authSlice";
import { deleteHotel } from "../redux/hotelSlice";
import { setPage } from "../redux/searchSlice";
import { isAvailable } from "../utils/booking";
import { getRating } from "../utils/rating";

const hotelsPerPage = 12;

function HotelList() {
  const hotels = useSelector((state) => state.hotel.hotels);
  const reviews = useSelector((state) => state.review.reviews);
  const bookings = useSelector((state) => state.booking.bookings);
  const { trip, filters, page } = useSelector((state) => state.search);
  const user = useSelector(selectUser);
  const dispatch = useDispatch();

  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const isAdmin = user?.role === "admin";
  const { text, types, minPrice, maxPrice, minRating, amenities, sort } = filters;

  const filteredHotels = hotels.filter((hotel) => {
    const name = `${hotel.title} ${hotel.city} ${hotel.state}`.toLowerCase();
    const rating = getRating(hotel.id, reviews).average;

    if (!name.includes(text.trim().toLowerCase())) return false;
    if (types.length > 0 && !types.includes(hotel.type)) return false;
    if (minPrice !== "" && hotel.price < Number(minPrice)) return false;
    if (maxPrice !== "" && hotel.price > Number(maxPrice)) return false;
    if (rating < Number(minRating)) return false;
    if (!amenities.every((item) => hotel.amenities.includes(item))) return false;

    // admin should see all the hotels, even if the rooms are full
    return isAdmin || isAvailable(hotel, trip, bookings);
  });

  if (sort === "low") {
    filteredHotels.sort((a, b) => a.price - b.price);
  }
  if (sort === "high") {
    filteredHotels.sort((a, b) => b.price - a.price);
  }
  if (sort === "rating") {
    filteredHotels.sort(
      (a, b) => getRating(b.id, reviews).average - getRating(a.id, reviews).average
    );
  }

  const totalPages = Math.ceil(filteredHotels.length / hotelsPerPage) || 1;
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * hotelsPerPage;
  const pageHotels = filteredHotels.slice(start, start + hotelsPerPage);

  const handlePageChange = (number) => {
    dispatch(setPage(number));
    window.scrollTo(0, 0);
  };

  const handleDelete = async () => {
    await dispatch(deleteHotel(selectedHotel.id));
    setSelectedHotel(null);
    setShowSuccess(true);
  };

  return (
    <div className="container">
      <Helmet>
        <title>Hotels | JD'z Hotels</title>
        <meta
          name="description"
          content="Search hotels, resorts, villas and apartments by name, city, price and rating."
        />
      </Helmet>

      <h1>Hotels</h1>
      <SearchBox />
      <FilterBar />

      <p className="count">{filteredHotels.length} hotels found</p>

      {pageHotels.length === 0 && (
        <p>No hotels found. Try other dates or clear the filters.</p>
      )}

      <div className="cards list-cards">
        {pageHotels.map((hotel) => (
          <HotelCard
            key={hotel.id}
            hotel={hotel}
            onDelete={isAdmin ? setSelectedHotel : null}
          />
        ))}
      </div>

      <Pagination
        page={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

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

export default HotelList;
