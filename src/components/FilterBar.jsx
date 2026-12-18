import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { amenityList, types } from "../data/options";
import { clearFilters, setFilters } from "../redux/searchSlice";

function FilterBar() {
  const filters = useSelector((state) => state.search.filters);
  const dispatch = useDispatch();
  const [showMore, setShowMore] = useState(false);

  const { minPrice, maxPrice } = filters;
  const wrongPrice =
    minPrice !== "" && maxPrice !== "" && Number(minPrice) > Number(maxPrice);

  const handleChange = (e) => {
    dispatch(setFilters({ [e.target.name]: e.target.value }));
  };

  const toggleType = (type) => {
    const list = filters.types.includes(type)
      ? filters.types.filter((item) => item !== type)
      : [...filters.types, type];
    dispatch(setFilters({ types: list }));
  };

  const handleAmenity = (e) => {
    const { value, checked } = e.target;
    const list = checked
      ? [...filters.amenities, value]
      : filters.amenities.filter((item) => item !== value);
    dispatch(setFilters({ amenities: list }));
  };

  return (
    <div className="filter-bar">
      <div className="type-tabs">
        <button
          className={filters.types.length === 0 ? "active" : ""}
          onClick={() => dispatch(setFilters({ types: [] }))}
        >
          All
        </button>
        {types.map((type) => (
          <button
            key={type}
            className={filters.types.includes(type) ? "active" : ""}
            onClick={() => toggleType(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="filter-row">
        <input
          type="number"
          name="minPrice"
          min="0"
          placeholder="Min price"
          aria-label="Min price"
          value={minPrice}
          onChange={handleChange}
        />
        <input
          type="number"
          name="maxPrice"
          min="0"
          placeholder="Max price"
          aria-label="Max price"
          value={maxPrice}
          onChange={handleChange}
        />
        <select
          name="minRating"
          aria-label="Rating"
          value={filters.minRating}
          onChange={handleChange}
        >
          <option value={0}>Any rating</option>
          <option value={4}>4 and above</option>
          <option value={4.5}>4.5 and above</option>
        </select>
        <select name="sort" aria-label="Sort by" value={filters.sort} onChange={handleChange}>
          <option value="newest">Newest</option>
          <option value="rating">Top rated</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
        <button className="btn btn-light" onClick={() => setShowMore(!showMore)}>
          Amenities {filters.amenities.length > 0 && `(${filters.amenities.length})`}
        </button>
        <button className="text-btn" onClick={() => dispatch(clearFilters())}>
          Clear all
        </button>
      </div>

      {wrongPrice && <p className="error">Min price should be less than max price</p>}

      {showMore && (
        <div className="check-list">
          {amenityList.map((item) => (
            <label key={item} className="check">
              <input
                type="checkbox"
                value={item}
                checked={filters.amenities.includes(item)}
                onChange={handleAmenity}
              />
              {item}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export default FilterBar;
