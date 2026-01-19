import { createSlice } from "@reduxjs/toolkit";

/*
  Redux Auth Slice
  ----------------
  - Single source of truth for authentication
  - Used across the app (NO Context)
  - LocalStorage-based session for demo/assignment
*/

const initialState = {
  user: null,
  loading: false,
  error: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authStart(state) {
      state.loading = true;
      state.error = null;
    },

    authSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },

    authFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },

    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },

    restoreSession(state, action) {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
      state.loading = false;
    },
  },
});

export const {
  authStart,
  authSuccess,
  authFailure,
  logout,
  restoreSession,
} = authSlice.actions;

export default authSlice.reducer;
