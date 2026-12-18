import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectUser } from "../redux/authSlice";
import { addReview, deleteReview } from "../redux/reviewSlice";
import { formatDate, getToday } from "../utils/dates";
import Rating from "./Rating";

function Reviews({ hotel }) {
  const user = useSelector(selectUser);
  const bookings = useSelector((state) => state.booking.bookings);
  const allReviews = useSelector((state) => state.review.reviews);
  const dispatch = useDispatch();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(false);

  const reviews = allReviews.filter((review) => review.hotelId === hotel.id);
  const shownReviews = showAll ? reviews : reviews.slice(0, 3);

  const hasBooked = bookings.some(
    (booking) =>
      user &&
      booking.userId === user.id &&
      booking.hotelId === hotel.id &&
      booking.status === "confirmed"
  );
  const hasReviewed = reviews.some((review) => user && review.userId === user.id);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (rating === 0) {
      setError("Please select a rating");
      return;
    }
    if (comment.trim().length < 10) {
      setError("Please write at least 10 characters");
      return;
    }

    dispatch(
      addReview({
        id: Date.now(),
        hotelId: hotel.id,
        userId: user.id,
        name: user.name,
        rating,
        comment: comment.trim(),
        date: getToday(),
      })
    );
  };

  return (
    <div>
      <h2>Reviews</h2>
      <Rating hotelId={hotel.id} />

      {hasBooked && !hasReviewed && (
        <form className="box review-form" onSubmit={handleSubmit}>
          <h3>Write a review</h3>
          <div className="star-input">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`${star} star`}
                aria-pressed={star === rating}
                onClick={() => setRating(star)}
              >
                {star <= rating ? "★" : "☆"}
              </button>
            ))}
          </div>
          <textarea
            rows="3"
            aria-label="Your review"
            placeholder="How was your stay?"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn">Post review</button>
        </form>
      )}

      {!hasBooked && user?.role !== "admin" && (
        <p className="small-text">Book this hotel to write a review.</p>
      )}

      <div className="review-list">
        {shownReviews.map((review) => (
          <div key={review.id} className="box review">
            <p>
              <b>{review.name}</b>{" "}
              <span className="stars" role="img" aria-label={`${review.rating} out of 5`}>
                {"★".repeat(review.rating)}
              </span>
            </p>
            <p>{review.comment}</p>
            <p className="small-text">{formatDate(review.date)}</p>
            {user?.role === "admin" && (
              <button
                className="text-btn danger"
                onClick={() => dispatch(deleteReview(review.id))}
              >
                Delete review
              </button>
            )}
          </div>
        ))}
      </div>

      {reviews.length > 3 && (
        <button className="text-btn" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show less" : `Show all ${reviews.length} reviews`}
        </button>
      )}
    </div>
  );
}

export default Reviews;
