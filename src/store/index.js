import { configureStore } from "@reduxjs/toolkit";
import tariffRequestsReducer from "./slices/tariffRequestsSlice";

const store = configureStore({
  reducer: {
    tariffRequests: tariffRequestsReducer,
  },
});

export default store;
