import { createSlice } from "@reduxjs/toolkit";

/*
  Redux AI Slice
  - AI processing lifecycle
  - Extracted CRM data
  - Edit / confirm / save status
*/

const initialState = {
  status: "idle",        // idle | loading | success | error
  data: null,            // AI extracted interaction data
  error: null,
  recordStatus: "draft", // draft | confirmed | saved
  isEditing: false,
};

const aiSlice = createSlice({
  name: "ai",
  initialState,
  reducers: {
    aiStart(state) {
      state.status = "loading";
      state.error = null;
    },

    aiSuccess(state, action) {
      console.log("🟢 [Redux aiSuccess] payload:", action.payload);
      state.status = "success";
      state.data = action.payload;
      state.recordStatus = "draft";
      state.isEditing = false;
    },

    aiFailure(state, action) {
      state.status = "error";
      state.error = action.payload;
    },

    updateAIField(state, action) {
      const { field, value } = action.payload;
      if (state.data) {
        state.data[field] = value;
      }
    },

    toggleEditing(state) {
      state.isEditing = !state.isEditing;
    },

    confirmRecord(state) {
      state.recordStatus = "confirmed";
      state.isEditing = false;
    },

    saveRecord(state) {
      state.recordStatus = "saved";
      state.isEditing = false;
    },

    resetAI(state) {
      return initialState;
    },
  },
});

export const {
  aiStart,
  aiSuccess,
  aiFailure,
  updateAIField,
  toggleEditing,
  confirmRecord,
  saveRecord,
  resetAI,
} = aiSlice.actions;

export default aiSlice.reducer;
