import axios from "axios";

const API_URL = "http://localhost:8080/api/wishlist";

const getAuthHeader = () => {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

export const addToWishlist = async (productId) => {

    const response = await axios.post(
        `${API_URL}/${productId}`,
        {},
        getAuthHeader()
    );

    return response.data;
};

export const getWishlist = async () => {

    const response = await axios.get(
        API_URL,
        getAuthHeader()
    );

    return response.data;
};

export const removeFromWishlist = async (productId) => {

    const response = await axios.delete(
        `${API_URL}/${productId}`,
        getAuthHeader()
    );

    return response.data;
};