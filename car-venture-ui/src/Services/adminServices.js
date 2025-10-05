import axios from "axios";
export const updateCarStatus = async (carId, stockStatus) => {
    return axios.put(`https://localhost:7140/gateway/Cars/update-status/${carId}`, {
      stockStatus: stockStatus
    });
  };
  