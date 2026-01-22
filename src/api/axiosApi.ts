import axios from "axios";

// https://medium.com/@ryanmambou/react-axios-building-a-centralized-http-service-for-your-react-application-1bbab184627a
// https://github.com/hassan-kamel/axios-react-query-example/blob/main/src/api/axiosClient.ts
export const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = import.meta.env.VITE_TOKEN;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("404 status: ", error.response);
    if (error.respsonse?.status === 404) {
      window.location.href = "/";
    }
    return Promise.reject(error);
  },
);
