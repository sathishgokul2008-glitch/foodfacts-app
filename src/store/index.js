import { configureStore } from "@reduxjs/toolkit";
import savedReducer from "./savedSlice";

const store = configureStore({
  reducer: {
    saved: savedReducer,
  },
});

store.subscribe(() => {
  try {
    localStorage.setItem(
      "foodfacts-saved",
      JSON.stringify(store.getState().saved.items)
    );
  } catch (err) {
    console.log("LocalStorage error:", err);
  }
});

export default store;