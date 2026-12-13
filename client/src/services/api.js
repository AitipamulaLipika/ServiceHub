import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const data = error.response?.data;
        error.userMessage =
            data?.message ||
            (error.response
                ? "The request could not be completed."
                : "Unable to reach ServiceHub. Check your connection and try again.");
        error.fieldErrors = Object.fromEntries(
            (data?.errors || [])
                .filter(({ field, message }) => field && message)
                .map(({ field, message }) => [field, message])
        );
        return Promise.reject(error);
    }
);

export default api;
