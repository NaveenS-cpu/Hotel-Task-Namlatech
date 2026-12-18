import { createSlice } from "@reduxjs/toolkit";
import { loadData } from "./storage";

const bookingSlice = createSlice({
  name: "booking",
  initialState: {
    bookings: loadData().bookings || [],
  },
  reducers: {
    addBooking: (state, action) => {
      state.bookings.unshift(action.payload);
    },
    cancelBooking: (state, action) => {
      const booking = state.bookings.find((item) => item.id === action.payload);
      booking.status = "cancelled";
    },
  },
});

export const { addBooking, cancelBooking } = bookingSlice.actions;

export default bookingSlice.reducer;
