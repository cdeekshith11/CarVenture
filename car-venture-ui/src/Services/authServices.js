import axios from "axios";

const API_URL = "https://localhost:7140/gateway/Account";

const login = async (email, password) => {
  try {
    const res = await axios.post(`${API_URL}/login`, { email, password });
    console.log("Login response:", res);
    return res.data;
  } catch (error) {
    console.error("Login error:", error);

    if (error.response) {
      // Server responded with a status other than 2xx
      throw new Error(error.response.data?.error || "Login failed. Please check your credentials.");
    } else if (error.request) {
      // Request was made but no response received
      throw new Error("No response from server. Please try again later.");
    } else {
      // Something else happened
      throw new Error("An unexpected error occurred during login.");
    }
  }
};


const signup = async ({ name, email, password, phone }) => {
  try {
    console.log("API Called");
    const res = await axios.post(`${API_URL}/register`, {
      UserName: name,
      Email: email,
      Password: password,
      PhoneNumber: phone
    });
    console.log("Response:", res.data);
    return res.data;
  } catch (error) {
    console.error("Signup error:", error);

    // Optional: Customize the error message
    if (error.response) {
      // Server responded with a status other than 2xx
      throw new Error(error.response.data?.error || "Registration failed");
    } else if (error.request) {
      // Request was made but no response received
      throw new Error("No response from server. Please try again later.");
    } else {
      // Something else happened
      throw new Error("An unexpected error occurred.");
    }
  }
};


const authService = {
  login,
  signup,
};

export default authService;
