import api from "../api/axiosConfig";

export const placeOrder = async () => {
    const response = await api.post("/orders/place");
    return response.data;
};

export const getOrders = async () => {
    const response = await api.get("/orders");
    return response.data;
};

export const getOrderById = async (orderId) => {
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
};

export const cancelOrder = async (orderId) => {
    const response = await api.delete(`/orders/${orderId}`);
    return response.data;
};