import { useSelector } from "react-redux";
import { getRating, getRatingText } from "../utils/rating";

function Rating({ hotelId }) {
  const reviews = useSelector((state) => state.review.reviews);
  const { average, count } = getRating(hotelId, reviews);

  if (count === 0) return <p className="rating small-text">No reviews yet</p>;

  return (
    <p className="rating">
      <span className="stars">★</span> <b>{average.toFixed(1)}</b>{" "}
      <span className="small-text">
        {getRatingText(average)} ({count} {count === 1 ? "review" : "reviews"})
      </span>
    </p>
  );
}

export default Rating;
