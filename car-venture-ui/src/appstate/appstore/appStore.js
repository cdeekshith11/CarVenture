import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../appslicer/authSlice";
import carReducer from "../appslicer/carSlice";
const appStore = configureStore({
  reducer: {
    auth: authReducer,
    car: carReducer,
  },
  devTools: true,
});

export default appStore;
