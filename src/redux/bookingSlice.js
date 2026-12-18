import { createSlice } from "@reduxjs/toolkit";
import { getData, postData, putData } from "../api";

const bookingSlice = createSlice({
  name: "booking",
  initialState: {
    bookings: [],
  },
  reducers: {
    setBookings: (state, action) => {
      state.bookings = action.payload;
    },
    bookingAdded: (state, action) => {
      state.bookings.unshift(action.payload);
    },
    bookingUpdated: (state, action) => {
      state.bookings = state.bookings.map((booking) =>
        booking.id === action.payload.id ? action.payload : booking
      );
    },
  },
});

export const { setBookings, bookingAdded, bookingUpdated } = bookingSlice.actions;

export const loadBookings = () => async (dispatch) => {
  dispatch(setBookings(await getData("/bookings")));
};

export const addBooking = (booking) => async (dispatch) => {
  const newBooking = await postData("/bookings", booking);
  dispatch(bookingAdded(newBooking));
  return newBooking;
};

export const cancelBooking = (id) => async (dispatch) => {
  const booking = await putData(`/bookings/${id}/cancel`);
  dispatch(bookingUpdated(booking));
};

export default bookingSlice.reducer;
