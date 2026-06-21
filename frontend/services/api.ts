import axios from "axios";

const API_URL = "http://localhost:8000";

export const sendMessage = async (
  message: string
) => {
  const response = await axios.post(
    `${API_URL}/api/chat`,
    {
      message,
    }
  );

  return response.data;
};