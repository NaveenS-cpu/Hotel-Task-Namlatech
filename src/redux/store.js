import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import bookingReducer from "./bookingSlice";
import hotelReducer from "./hotelSlice";
import reviewReducer from "./reviewSlice";
import searchReducer from "./searchSlice";
import { saveData } from "./storage";

const store = configureStore({
  reducer: {
    hotel: hotelReducer,
    auth: authReducer,
    booking: bookingReducer,
    review: reviewReducer,
    search: searchReducer,
  },
});

// save the data in the browser so it stays after refresh
store.subscribe(() => {
  const { hotel, auth, booking, review, search } = store.getState();

  saveData({
    hotels: hotel.hotels,
    users: auth.users,
    currentUserId: auth.currentUserId,
    bookings: booking.bookings,
    reviews: review.reviews,
    trip: search.trip,
  });
});

export default store;
