// services/TransactionService.js
import axios from "axios";

const API_URL = "https://localhost:7140/gateway/transactions";

const createTransaction = async (data, token) => {
  try {
    const response = await axios.post(`${API_URL}/CreateTransaction`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("CreateTransaction error:", error);
    throw new Error(
      error.response?.data || "Failed to create transaction"
    );
  }
};


const getSellTransactionByCarId = async (carId, token) => {
  try {
    const response = await axios.get(`${API_URL}/GetSellTransactionByCarId/${carId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("getSellTransactionByCarId error:", error);
    throw new Error(
      error.response?.data || "Failed to fetch sell transaction by Car ID"
    );
  }
};


const updateTransaction = async (transactionId, updateData, token) => {
  try {
    const response = await axios.put(
      `${API_URL}/UpdateTransaction/${transactionId}`,
      updateData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("updateTransaction error:", error);
    throw new Error(
      error.response?.data || "Failed to update transaction"
    );
  }
};

const getTransactionsByUserId = async (userId, token) => {
  try {
    const response = await axios.get(`${API_URL}/GetByUserId/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("getTransactionsByUserId error:", error);
    throw new Error(
      error.response?.data || "Failed to fetch transactions by User ID"
    );
  }
};


const updateReviewAndRating = async (transactionId, updateReviewDTO, token) => {
  try {
    const response = await axios.put(
      `${API_URL}/UpdateReview/${transactionId}`,
      updateReviewDTO,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("updateReviewAndRating error:", error);
    throw new Error(
      error.response?.data || "Failed to update review and rating"
    );
  }
};


const getAllTransactions = async (token) => {
  const response = await axios.get(`${API_URL}/GetAllTransactions`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const getBuyerAndSellerByCarId = async (carId, token) => {
  try {
    const response = await axios.get(
      `${API_URL}/GetBuyerAndSellerByCarId/${carId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data; // should be { buyerId, buyerTransactionId, sellerId, sellerTransactionId }
  } catch (error) {
    console.error("getBuyerAndSellerByCarId error:", error);
    throw new Error(
      error.response?.data || "Failed to fetch buyer and seller info by Car ID"
    );
  }
};




export default {
  createTransaction,
  getSellTransactionByCarId,
  updateTransaction,
  getTransactionsByUserId,
  updateReviewAndRating,
  getAllTransactions,
  getBuyerAndSellerByCarId
  
};
