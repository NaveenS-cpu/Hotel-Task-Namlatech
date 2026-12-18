import { createSlice } from "@reduxjs/toolkit";
import dummyHotels from "../data/hotels";
import { loadData } from "./storage";

const hotelSlice = createSlice({
  name: "hotel",
  initialState: {
    hotels: loadData().hotels || dummyHotels,
  },
  reducers: {
    addHotel: (state, action) => {
      state.hotels.unshift(action.payload);
    },
    updateHotel: (state, action) => {
      state.hotels = state.hotels.map((hotel) =>
        hotel.id === action.payload.id ? action.payload : hotel
      );
    },
    deleteHotel: (state, action) => {
      state.hotels = state.hotels.filter((hotel) => hotel.id !== action.payload);
    },
  },
});

export const { addHotel, updateHotel, deleteHotel } = hotelSlice.actions;

export default hotelSlice.reducer;
