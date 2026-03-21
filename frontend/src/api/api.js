import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000",
  headers: {
    "Content-Type": "application/json", // important for FastAPI (fixes 422 issues)
  },
});

// Attach JWT automatically
API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");

    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }

    return req;
  },
  (error) => Promise.reject(error)
);

// Optional: Handle token expiration globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("Unauthorized, logging out...");

      localStorage.removeItem("token");

      // redirect to login page
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default API;