import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    getAllProducts,
    deleteProduct
} from "../../services/productService";

function AdminProducts() {

    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {

        try {

            setLoading(true);

            const response = await getAllProducts();

            console.log("Products Response:", response);

            if (response?.data?.content) {

                setProducts(response.data.content);

            } else if (response?.content) {

                setProducts(response.content);

            } else if (Array.isArray(response)) {

                setProducts(response);

            } else {

                setProducts([]);

            }

        } catch (error) {

            console.error("Failed to fetch products:", error);

            if (error.response) {
                console.error(
                    "Server response:",
                    error.response.data
                );
            }

            setProducts([]);

        } finally {

            setLoading(false);

        }

    };

    const handleDelete = async (id, name) => {

        const confirmed = window.confirm(
            `Are you sure you want to delete "${name}"?`
        );

        if (!confirmed) {
            return;
        }

        try {

            await deleteProduct(id);

            alert("Product deleted successfully!");

            fetchProducts();

        } catch (error) {

            console.error(
                "Delete product error:",
                error
            );

            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Failed to delete product."
                );

            } else {

                alert("Failed to delete product.");

            }

        }

    };

    return (

        <div className="container mt-5 mb-5">

            {/* Header */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>
                    Product Management
                </h2>

                <button
                    className="btn btn-success"
                    onClick={() =>
                        navigate("/admin/products/add")
                    }
                >
                    + Add Product
                </button>

            </div>


            {/* Product Table */}

            <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                    <thead className="table-dark">

                        <tr>

                            <th>ID</th>

                            <th>Image</th>

                            <th>Name</th>

                            <th>Brand</th>

                            <th>Price</th>

                            <th>Stock</th>

                            <th>Actions</th>

                        </tr>

                    </thead>


                    <tbody>

                        {loading ? (

                            <tr>

                                <td
                                    colSpan="7"
                                    className="text-center"
                                >
                                    Loading products...
                                </td>

                            </tr>

                        ) : products.length > 0 ? (

                            products.map((product) => (

                                <tr
                                    key={product.id}
                                >

                                    {/* ID */}

                                    <td>
                                        {product.id}
                                    </td>


                                    {/* Image */}

                                    <td>

                                        {product.imageUrl ? (

                                            <img
                                                src={`http://localhost:8080/uploads/${product.imageUrl}`}
                                                alt={product.name}
                                                width="60"
                                                height="60"
                                                style={{
                                                    objectFit: "contain"
                                                }}
                                            />

                                        ) : (

                                            <span className="text-muted">
                                                No image
                                            </span>

                                        )}

                                    </td>


                                    {/* Name */}

                                    <td>
                                        {product.name}
                                    </td>


                                    {/* Brand */}

                                    <td>
                                        {product.brand}
                                    </td>


                                    {/* Price */}

                                    <td>
                                        ₹{product.price}
                                    </td>


                                    {/* Stock */}

                                    <td>
                                        {product.stockQuantity}
                                    </td>


                                    {/* Actions */}

                                    <td>

                                        <button
                                            className="btn btn-primary btn-sm me-2"
                                            onClick={() =>
                                                navigate(
                                                    `/admin/products/${product.id}/edit`
                                                )
                                            }
                                        >
                                            Edit
                                        </button>


                                        <button
                                            className="btn btn-danger btn-sm me-2"
                                            onClick={() =>
                                                handleDelete(
                                                    product.id,
                                                    product.name
                                                )
                                            }
                                        >
                                            Delete
                                        </button>


                                        <Link
                                            className="btn btn-warning btn-sm"
                                            to={`/admin/products/${product.id}/specification`}
                                        >
                                            Specifications
                                        </Link>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="7"
                                    className="text-center"
                                >
                                    No Products Found
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );
}

export default AdminProducts;