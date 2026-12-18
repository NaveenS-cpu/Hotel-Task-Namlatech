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

// hotels, users, bookings and reviews come from the server,
// only the logged in user and the trip dates are kept in the browser
store.subscribe(() => {
  const { auth, search } = store.getState();

  saveData({
    currentUserId: auth.currentUserId,
    trip: search.trip,
  });
});

export default store;
