import { setCarId } from "../appslicer/carSlice"; 
import { createAsyncThunk } from "@reduxjs/toolkit";

export const storeCarId = createAsyncThunk(
  "carId/storeCarId",
  async (carId, thunkAPI) => {
    thunkAPI.dispatch(setCarId(carId)); 
    return carId;
  }
);
