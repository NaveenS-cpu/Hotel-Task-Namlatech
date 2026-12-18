import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setFilters } from "../redux/searchSlice";
import TripFields from "./TripFields";

function SearchBox() {
  const text = useSelector((state) => state.search.filters.text);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/hotels");
  };

  return (
    <form className="search-box" onSubmit={handleSubmit}>
      <label className="search-text">
        Where are you going?
        <input
          type="text"
          placeholder="City or hotel name"
          value={text}
          onChange={(e) => dispatch(setFilters({ text: e.target.value }))}
        />
      </label>
      <TripFields />
      <button type="submit" className="btn">Search</button>
    </form>
  );
}

export default SearchBox;
