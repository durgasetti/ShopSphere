import api from "../api/axiosConfig";

// Get all products
// Admin: newest products first
export const getAllProducts = async () => {
    const response = await api.get("/products", {
        params: {
            page: 0,
            size: 10,
            sortBy: "id",
            direction: "desc"
        }
    });

    return response.data;
};

// Get product by ID
export const getProductById = async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
};

// Create product
export const createProduct = async (productData) => {
    const response = await api.post("/products", productData);
    return response.data;
};

// Update product
export const updateProduct = async (id, productData) => {
    const response = await api.put(`/products/${id}`, productData);
    return response.data;
};

// Delete product
export const deleteProduct = async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
};

// Upload product image
export const uploadProductImage = async (id, file) => {
    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(
        `/products/${id}/image`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );

    return response.data;
};