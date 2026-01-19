import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import interactionReducer from "./slices/interactionSlice";
import aiReducer from "./slices/aiSlice";
import qmsReducer from "./slices/qmsSlice"; // 👈 NEW (Task-2)

export const store = configureStore({
  reducer: {
    auth: authReducer,
    interaction: interactionReducer,
    ai: aiReducer,
    qms: qmsReducer, // 👈 REGISTERED
  },
  devTools: import.meta.env.MODE !== "production",
});
