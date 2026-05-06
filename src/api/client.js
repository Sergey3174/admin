import axios from "axios";
// import { logoutUser } from "../Auth/authStorage";

export const API_BASE_URL = "http://185.80.234.165:5212";

let isLoggingOut = false;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = token;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // if (error?.response?.status === 401 && !isLoggingOut) {
    //   isLoggingOut = true;
    //   logoutUser();
    // }

    return Promise.reject(error);
  },
);

export default apiClient;
