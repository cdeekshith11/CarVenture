import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  carId: null,
};

const carSlice = createSlice({
  name: "car",
  initialState,
  reducers: {
    setCarId: (state, action) => {
      state.carId = action.payload;
    },
  },
});

export const { setCarId } = carSlice.actions;
export default carSlice.reducer;
