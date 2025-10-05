import { createSlice } from "@reduxjs/toolkit";
import { loginUser, signupUser } from "../appthunk/authThunk";
import { jwtDecode } from "jwt-decode";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    userId: null,
    token: null,
    role: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.userId = null;
      state.token = null;
      state.role = null;
      state.isAuthenticated = false;
      state.isAdmin = false;
      localStorage.removeItem("authToken");
      localStorage.removeItem("userId");
    },
    loadUserFromToken: (state, action) => {
      const { token, userId } = action.payload;
      try {
        const decoded = jwtDecode(token);
        state.token = token;
        state.userId = parseInt(userId);
        state.role = decoded.role;
        state.isAuthenticated = true;
      } catch (err) {
        console.error("Invalid token", err);
        state.token = null;
        state.userId = null;
        state.role = null;
        state.isAuthenticated = false;
      }
    }
  
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.userId = action.payload.userId;
        state.role = action.payload.role;
        state.isAdmin = action.payload.role=== 'Admin';
        console.log("IsAdmin:", state.isAdmin);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.Token;
        state.userId = action.payload.UserId;
        state.role = action.payload.role;
        localStorage.setItem("authToken", action.payload.Token);
        localStorage.setItem("userId", action.payload.UserId);
      })      
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, loadUserFromToken } = authSlice.actions;
export default authSlice.reducer;
