import api from "../api/axiosConfig";

// Get all addresses
export const getAddresses = async () => {

    const response = await api.get("/addresses");

    return response.data;

};


// Add address
export const addAddress = async (address) => {

    const response = await api.post(
        "/addresses",
        address
    );

    return response.data;

};


// Update address
export const updateAddress = async (
    addressId,
    address
) => {

    const response = await api.put(
        `/addresses/${addressId}`,
        address
    );

    return response.data;

};


// Delete address
export const deleteAddress = async (
    addressId
) => {

    const response = await api.delete(
        `/addresses/${addressId}`
    );

    return response.data;

};


// Set default address
export const setDefaultAddress = async (
    addressId
) => {

    const response = await api.put(
        `/addresses/${addressId}/default`
    );

    return response.data;

};