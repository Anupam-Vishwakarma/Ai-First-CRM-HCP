import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchQMSSummary } from "../../api/qms";

/*
  QMS Redux Slice
  ----------------
  - Fetches dynamic QMS analytics from backend
  - Stores aggregated quality metrics
  - No hardcoded values
*/

// ---------------- ASYNC THUNK ----------------
export const loadQMSSummary = createAsyncThunk(
  "qms/loadSummary",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchQMSSummary();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// ---------------- INITIAL STATE ----------------
const initialState = {
  loading: false,
  error: null,
  summary: null, // backend-driven QMS object
};

// ---------------- SLICE ----------------
const qmsSlice = createSlice({
  name: "qms",
  initialState,
  reducers: {
    resetQMS(state) {
      state.loading = false;
      state.error = null;
      state.summary = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadQMSSummary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadQMSSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload;
      })
      .addCase(loadQMSSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load QMS data";
      });
  },
});

export const { resetQMS } = qmsSlice.actions;

export default qmsSlice.reducer;
