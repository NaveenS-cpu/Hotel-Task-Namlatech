import { createSlice } from "@reduxjs/toolkit";
import { getData, postData, putData } from "../api";
import { loadData } from "./storage";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    users: [],
    currentUserId: loadData().currentUserId || null,
  },
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload;
    },
    loggedIn: (state, action) => {
      const others = state.users.filter((user) => user.id !== action.payload.id);
      state.users = [...others, action.payload];
      state.currentUserId = action.payload.id;
    },
    userUpdated: (state, action) => {
      state.users = state.users.map((user) =>
        user.id === action.payload.id ? action.payload : user
      );
    },
    logout: (state) => {
      state.currentUserId = null;
    },
  },
});

export const { setUsers, loggedIn, userUpdated, logout } = authSlice.actions;

export const loadUsers = () => async (dispatch) => {
  dispatch(setUsers(await getData("/users")));
};

export const login = (form) => async (dispatch) => {
  const user = await postData("/login", form);
  dispatch(loggedIn(user));
};

export const register = (form) => async (dispatch) => {
  const user = await postData("/register", form);
  dispatch(loggedIn(user));
};

export const toggleSaved = (hotelId) => async (dispatch, getState) => {
  const userId = getState().auth.currentUserId;
  const user = await putData(`/users/${userId}/saved`, { hotelId });
  dispatch(userUpdated(user));
};

export const selectUser = (state) =>
  state.auth.users.find((user) => user.id === state.auth.currentUserId);

export default authSlice.reducer;
