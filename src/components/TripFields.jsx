import { useDispatch, useSelector } from "react-redux";
import { setTrip } from "../redux/searchSlice";
import { addDays, getToday } from "../utils/dates";

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function TripFields() {
  const { checkIn, checkOut, guests } = useSelector((state) => state.search.trip);
  const dispatch = useDispatch();

  const handleDate = (e) => {
    const { name, value } = e.target;
    if (value < getToday()) return;
    dispatch(setTrip({ [name]: value }));
  };

  return (
    <>
      <label>
        Check-in
        <input
          type="date"
          name="checkIn"
          min={getToday()}
          value={checkIn}
          onChange={handleDate}
        />
      </label>
      <label>
        Check-out
        <input
          type="date"
          name="checkOut"
          min={addDays(checkIn, 1)}
          value={checkOut}
          onChange={handleDate}
        />
      </label>
      <label>
        Guests
        <select
          value={guests}
          onChange={(e) => dispatch(setTrip({ guests: Number(e.target.value) }))}
        >
          {guestOptions.map((number) => (
            <option key={number} value={number}>{number}</option>
          ))}
        </select>
      </label>
    </>
  );
}

export default TripFields;
