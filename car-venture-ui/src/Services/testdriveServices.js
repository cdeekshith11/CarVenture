
import axios from "axios";

export const postTestDrive = async (testDriveData) => {
    try {
        const response = await axios.post("https://localhost:7140/gateway/TestDrive", testDriveData);
        return response.data; 
    } catch (error) {
        console.error("Error in postTestDrive:", error);
        throw error;
    }
};

export const getBookedSlots = async (carId, date) => {
    try {
      const response = await axios.get("https://localhost:7140/gateway/TestDrive/bookedslots", {
        params: { carId, date }
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching booked slots:", error);
      return [];
    }
};

export const getTestDrivesByUserId = async (userId) => {
    const response = await axios.get(`https://localhost:7140/gateway/testdrive/userId?userId=${userId}`);
    return response.data;
};

export const getFrontImageByCarId = async (carId) => {
    const response = await axios.get("https://localhost:7140/gateway/CarImage/car/" + carId + "/front");
    return response.data.imageUrl;
};

export const getCarById = async (carId) => {
  const response = await axios.get(`https://localhost:7140/gateway/Cars/getById:/${carId}`);
  return response.data;
};

export const updateTestDrive = async (testDriveId, updatedData) => {
  const response = await axios.put(
    `https://localhost:7140/gateway/Testdrive/UpdateTestdrie?testdriveId=${testDriveId}`,
    updatedData,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
};

export const cancelTestDrive = async (testDriveId) => {
  try {
    const response = await axios.delete(`https://localhost:7140/gateway/Testdrive/${testDriveId}`);
    return response.data;
  } catch (error) {
    console.error("Error cancelling test drive:", error);
    throw error; // Re-throw to handle in the calling component
  }
};
export const getTestDrives = async () => {
  try {
    const response = await axios.get("https://localhost:7140/gateway/Testdrive/getall");
    return response;
  } catch (error) {
    console.error('Error fetching test drives:', error);
    throw error;
  }
};

export const updateTestDriveStatus = (id, status) => {
  try{
  return axios.patch(`https://localhost:7140/gateway/Testdrive/${id}/status`, { status });
  }
  catch (error) {
    throw error;
  }
};
