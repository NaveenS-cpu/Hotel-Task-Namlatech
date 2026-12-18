import { createSlice } from "@reduxjs/toolkit";
import dummyReviews from "../data/reviews";
import { loadData } from "./storage";

const reviewSlice = createSlice({
  name: "review",
  initialState: {
    reviews: loadData().reviews || dummyReviews,
  },
  reducers: {
    addReview: (state, action) => {
      state.reviews.unshift(action.payload);
    },
    deleteReview: (state, action) => {
      state.reviews = state.reviews.filter((review) => review.id !== action.payload);
    },
  },
});

export const { addReview, deleteReview } = reviewSlice.actions;

export default reviewSlice.reducer;
