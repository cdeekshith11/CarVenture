import axios from "axios";
export const fetchCarImages = async (carId) => {
  try {
    const response = await fetch(`https://localhost:7140/gateway/CarImage/car/${carId}/images`);
    
    // Check if content-type is JSON
    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      console.warn("Non-JSON response received from image API.");
      return []; // Return empty array for missing images
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("fetchCarImages error:", error);
    return [];
  }
};

export const postCarImage = async (imageData) => {
  await axios.post("https://localhost:7140/gateway/CarImage/add", imageData);
};