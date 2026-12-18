import { createSlice } from "@reduxjs/toolkit";
import { deleteData, getData, postData, putData } from "../api";

const hotelSlice = createSlice({
  name: "hotel",
  initialState: {
    hotels: [],
  },
  reducers: {
    setHotels: (state, action) => {
      state.hotels = action.payload;
    },
    hotelAdded: (state, action) => {
      state.hotels.unshift(action.payload);
    },
    hotelUpdated: (state, action) => {
      state.hotels = state.hotels.map((hotel) =>
        hotel.id === action.payload.id ? action.payload : hotel
      );
    },
    hotelDeleted: (state, action) => {
      state.hotels = state.hotels.filter((hotel) => hotel.id !== action.payload);
    },
  },
});

export const { setHotels, hotelAdded, hotelUpdated, hotelDeleted } = hotelSlice.actions;

export const loadHotels = () => async (dispatch) => {
  dispatch(setHotels(await getData("/hotels")));
};

export const addHotel = (hotel) => async (dispatch) => {
  const newHotel = await postData("/hotels", hotel);
  dispatch(hotelAdded(newHotel));
  return newHotel;
};

export const updateHotel = (hotel) => async (dispatch) => {
  const savedHotel = await putData(`/hotels/${hotel.id}`, hotel);
  dispatch(hotelUpdated(savedHotel));
};

export const deleteHotel = (id) => async (dispatch) => {
  await deleteData(`/hotels/${id}`);
  dispatch(hotelDeleted(id));
};

export default hotelSlice.reducer;
