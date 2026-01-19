import { createSlice } from "@reduxjs/toolkit";

/*
  Redux Interaction Slice
  -----------------------
  - Stores CRM interaction history
  - Tracks selected interaction for edit
  - Pure UI + state layer (backend handled separately)
*/

const initialState = {
  history: [],            // Saved CRM interactions
  selectedRecord: null,   // Currently selected interaction
};

const interactionSlice = createSlice({
  name: "interaction",
  initialState,
  reducers: {
    setHistory(state, action) {
      state.history = action.payload;
    },

    addInteraction(state, action) {
      state.history.unshift(action.payload);
    },

    selectInteraction(state, action) {
      state.selectedRecord = action.payload;
    },

    updateSelectedInteraction(state, action) {
      const updated = action.payload;
      state.selectedRecord = updated;

      const index = state.history.findIndex(
        (item) => item.id === updated.id
      );

      if (index !== -1) {
        state.history[index] = updated;
      }
    },

    clearInteractions(state) {
      state.history = [];
      state.selectedRecord = null;
    },
  },
});

export const {
  setHistory,
  addInteraction,
  selectInteraction,
  updateSelectedInteraction,
  clearInteractions,
} = interactionSlice.actions;

export default interactionSlice.reducer;
