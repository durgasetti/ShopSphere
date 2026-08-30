import api from "../api/axiosConfig";

// Get product specification
export const getSpecification = async (productId) => {

    const response = await api.get(
        `/products/${productId}/specification`
    );

    return response.data;

};

// Save product specification
export const saveSpecification = async (
    productId,
    specification
) => {

    const response = await api.post(
        `/products/${productId}/specification`,
        specification
    );

    return response.data;

};