import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slices/CounterSlice";
export const counterStore = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
