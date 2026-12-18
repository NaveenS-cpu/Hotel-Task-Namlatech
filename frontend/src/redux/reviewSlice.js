import { createSlice } from "@reduxjs/toolkit";
import { deleteData, getData, postData } from "../api";

const reviewSlice = createSlice({
  name: "review",
  initialState: {
    reviews: [],
  },
  reducers: {
    setReviews: (state, action) => {
      state.reviews = action.payload;
    },
    reviewAdded: (state, action) => {
      state.reviews.unshift(action.payload);
    },
    reviewDeleted: (state, action) => {
      state.reviews = state.reviews.filter((review) => review.id !== action.payload);
    },
  },
});

export const { setReviews, reviewAdded, reviewDeleted } = reviewSlice.actions;

export const loadReviews = () => async (dispatch) => {
  dispatch(setReviews(await getData("/reviews")));
};

export const addReview = (review) => async (dispatch) => {
  dispatch(reviewAdded(await postData("/reviews", review)));
};

export const deleteReview = (id) => async (dispatch) => {
  await deleteData(`/reviews/${id}`);
  dispatch(reviewDeleted(id));
};

export default reviewSlice.reducer;
