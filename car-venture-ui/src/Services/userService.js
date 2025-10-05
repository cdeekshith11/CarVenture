import axios from "axios";

const API_URL = "https://localhost:7140/gateway/user";

export const getUserById = async (userId, token) => {
  try {
    const res = await axios.get(`${API_URL}/GetUserById/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  } catch (error) {
    console.error("GetUserById error:", error);
    throw handleError(error);
  }
};

const updateUserAddress = async (userId, newAddress, token) => {
  try {
    const res = await axios.put(
      `${API_URL}/UpdateAddress/${userId}`,
      { address: newAddress },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    console.log("Address updated:", res.data);
    return res.data;
  } catch (error) {
    console.error("UpdateUserAddress error:", error);
    throw handleError(error);
  }
};

const handleError = (error) => {
  if (error.response) {
    return new Error(error.response.data || "Server error");
  } else if (error.request) {
    return new Error("No response from server.");
  } else {
    return new Error("Unexpected error occurred.");
  }
};

const userService = {
  getUserById,
  updateUserAddress,
};

export default userService;
