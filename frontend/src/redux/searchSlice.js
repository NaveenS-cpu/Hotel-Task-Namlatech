import { createSlice } from "@reduxjs/toolkit";
import { addDays, getToday } from "../utils/dates";
import { loadData } from "./storage";

const today = getToday();
const savedTrip = loadData().trip;

const newTrip = {
  checkIn: addDays(today, 1),
  checkOut: addDays(today, 2),
  guests: 2,
};

const emptyFilters = {
  text: "",
  types: [],
  minPrice: "",
  maxPrice: "",
  minRating: 0,
  amenities: [],
  sort: "newest",
};

const searchSlice = createSlice({
  name: "search",
  initialState: {
    trip: savedTrip && savedTrip.checkIn >= today ? savedTrip : newTrip,
    filters: emptyFilters,
    page: 1,
  },
  reducers: {
    setTrip: (state, action) => {
      state.trip = { ...state.trip, ...action.payload };
      if (state.trip.checkOut <= state.trip.checkIn) {
        state.trip.checkOut = addDays(state.trip.checkIn, 1);
      }
      state.page = 1;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.page = 1;
    },
    clearFilters: (state) => {
      state.filters = emptyFilters;
      state.page = 1;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
  },
});

export const { setTrip, setFilters, clearFilters, setPage } = searchSlice.actions;

export default searchSlice.reducer;
