import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: JSON.parse(localStorage.getItem('user')) || "null",
    // token: "null",
    isAuthenticated: !!localStorage.getItem('user'),
  },
  reducers: {
    credentialHaal: (state, action) => {
      const { user } = action.payload;
      state.user = user;
    //   state.token = token;
      state.isAuthenticated = true;

      localStorage.setItem("user", JSON.stringify(user));
      console.log('here i m',state.isAuthenticated)
    //   localStorage.setItem("token", token);
    },
    logout: (state) => {
      state.user = "null";
    //   state.token = "null";
      state.isAuthenticated = false;

      //clearing local storage
      localStorage.removeItem("user");
    //   localStorage.removeItem("token");
    },
  },
});

export const { credentialHaal, logout } = authSlice.actions;
export default authSlice.reducer;