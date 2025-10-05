// carImageServices.js
import axios from "axios";

export const uploadImageToCloudinary = async (imageFile) => {
  const formData = new FormData();
  formData.append("file", imageFile);
  formData.append("upload_preset", "CarVenture"); // Replace with your Cloudinary preset
  formData.append("cloud_name", "dyhei8n5c"); // Replace with your Cloudinary cloud name

  const response = await axios.post(
    "https://api.cloudinary.com/v1_1/dyhei8n5c/image/upload", 
    formData
  );

  return {
    imageName: imageFile.name,
    imageUrl: response.data.secure_url,
  };
};
