import axios from "axios";

// إعداد عنوان الخادم (backend)
const api = axios.create({
  baseURL: "http://localhost:5000/api", // عنوان الخادم والمنفذ
});

export default api;
