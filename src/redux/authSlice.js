import { createSlice } from "@reduxjs/toolkit";
import dummyUsers from "../data/users";
import { loadData } from "./storage";

const data = loadData();

const authSlice = createSlice({
  name: "auth",
  initialState: {
    users: data.users || dummyUsers,
    currentUserId: data.currentUserId || null,
  },
  reducers: {
    register: (state, action) => {
      state.users.push(action.payload);
      state.currentUserId = action.payload.id;
    },
    login: (state, action) => {
      state.currentUserId = action.payload;
    },
    logout: (state) => {
      state.currentUserId = null;
    },
    toggleSaved: (state, action) => {
      const user = state.users.find((item) => item.id === state.currentUserId);
      if (user.saved.includes(action.payload)) {
        user.saved = user.saved.filter((id) => id !== action.payload);
      } else {
        user.saved.push(action.payload);
      }
    },
  },
});

export const { register, login, logout, toggleSaved } = authSlice.actions;

export const selectUser = (state) =>
  state.auth.users.find((user) => user.id === state.auth.currentUserId);

export default authSlice.reducer;
