import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const sendContactMessage = async ({ name, email, message }) => {
  const response = await axios.post(`${API_BASE_URL}/api/contact`, {
    name,
    email,
    message,
  });

  return response.data;
};

export default sendContactMessage;