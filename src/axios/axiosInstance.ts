import axios from "axios";

const baseUrl = import.meta.env.VITE_BASEURL;

const axiosInstance = axios.create({
  baseURL: baseUrl,
  timeout: 20000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const tempToken = sessionStorage.getItem("S_T");
    const token = localStorage.getItem("Access_C");
    const authToken = tempToken || token;

    if (authToken) {
      config.headers.authorization = `Bearer ${authToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error || {};
    const message = response?.data?.message;

    if (
      response?.status === 401 ||
      message === "Session expired. Please log in again." ||
      message === "Token has expired"
    ) {
      // localStorage.removeItem("Access_C");
      // window.location.reload();
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
