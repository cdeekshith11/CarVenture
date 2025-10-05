// api/carService.js
import axios from "axios";
export const fetchCars = async () => {
    const response = await fetch('https://localhost:7140/gateway/Cars/'); 
    return await response.json();
  };

  export const postCar = async (carData) => {
    try {
      const response = await axios.post("https://localhost:7140/gateway/Cars/add", carData);
      return response.data; // ✅ RETURN response.data directly
    } catch (error) {
      console.error("Error in postCar:", error);
      throw error;
    }
  };


  export const updateCarPrice = async (carId, finalPrice, token) => {
    try {
      const response = await axios.put(
        `https://localhost:7140/gateway/Cars/update-price/${carId}`,
        { finalPrice: finalPrice },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("updateCarPrice error:", error);
      throw new Error(
        error.response?.data || "Failed to update car price"
      );
    }
  };

  
  export const getCarById = async (id) => {
    const response = await fetch(`https://localhost:7140/gateway/Cars/getById:/${id}`); 
    return await response.json();
  };
    
  export const updateCar = async (carData) => {
    const response = await axios.put(
      `https://localhost:7140/gateway/Cars/UpdateCar/${carData.carId}`,
      carData
    );
    return response.data;
};