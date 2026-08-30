import api from "../api/axiosConfig";

export const getCart = async () => {
    const response = await api.get("/cart");
    return response.data;
};

export const addToCart = async (productId, quantity = 1) => {
    const response = await api.post("/cart/add", {
        productId,
        quantity
    });

    return response.data;
};

export const updateCartItem = async (cartItemId, quantity) => {

    const response = await api.put(
        `/cart/${cartItemId}?quantity=${quantity}`
    );

    return response.data;
};

export const removeCartItem = async (cartItemId) => {
    const response = await api.delete(`/cart/${cartItemId}`);
    return response.data;
};

export const clearCart = async () => {
    const response = await api.delete("/cart/clear");
    return response.data;
};