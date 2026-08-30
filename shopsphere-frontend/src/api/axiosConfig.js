import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Attach JWT only to protected requests
api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        // Do NOT send JWT for public product/category GET requests
        const isPublicRequest =
            config.method?.toLowerCase() === "get" &&
            (
                config.url?.startsWith("/products") ||
                config.url?.startsWith("/categories")
            );

        if (token && !isPublicRequest) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;