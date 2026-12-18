import { Link } from "react-router-dom";
import { formatPrice } from "../utils/booking";
import Rating from "./Rating";
import SaveButton from "./SaveButton";

function HotelCard({ hotel, onDelete }) {
  return (
    <div className="card">
      <Link to={`/hotel/${hotel.id}`}>
        <div className="card-photo">
          <img src={hotel.image} alt={hotel.title} loading="lazy" />
          <span className="type-badge">{hotel.type}</span>
        </div>
        <div className="card-body">
          <h3>{hotel.title}</h3>
          <p className="small-text">{hotel.city}, {hotel.state}</p>
          <Rating hotelId={hotel.id} />
          <p className="card-price">
            <b>{formatPrice(hotel.price)}</b> / night
          </p>
        </div>
      </Link>

      {onDelete ? (
        <div className="card-buttons">
          <Link to={`/edit/${hotel.id}`} className="btn btn-light">Edit</Link>
          <button className="btn btn-danger" onClick={() => onDelete(hotel)}>
            Delete
          </button>
        </div>
      ) : (
        <SaveButton hotel={hotel} />
      )}
    </div>
  );
}

export default HotelCard;
