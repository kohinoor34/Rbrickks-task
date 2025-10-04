import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default axios.create({
  baseURL: BASE_URL,
});
