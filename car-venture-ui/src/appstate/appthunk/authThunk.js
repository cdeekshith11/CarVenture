import { createAsyncThunk } from "@reduxjs/toolkit";
import {jwtDecode} from "jwt-decode";
import authService from "../../Services/authServices";

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await authService.login(email, password);
      const token = response.Token;
      const userId = response.UserId;
      
      const decoded = jwtDecode(token);
      const role = decoded.role;
      localStorage.setItem("authToken", token);
      localStorage.setItem("userId", userId);
      console.log("Role of the User :");
      console.log(role);
      return { token, userId, role };
    } catch (error) {
      return rejectWithValue(error.response?.data || "Login failed");
    }
  }
);

export const signupUser = createAsyncThunk(
  "auth/signup",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await authService.signup(userData);
      return { message: "Signup successful" }; // Or just: return response;
    } catch (error) {
      return rejectWithValue(error.message || "Signup failed");
    }
  }
);

