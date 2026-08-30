import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    createProduct,
    uploadProductImage
} from "../../services/productService";

import {
    getAllCategories
} from "../../services/categoryService";

function AddProduct() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stockQuantity: "",
        brand: "",
        categoryId: ""
    });

    const [categories, setCategories] = useState([]);

    const [image, setImage] = useState(null);

    const [loading, setLoading] = useState(false);

    const [categoryLoading, setCategoryLoading] = useState(true);


    // Load categories
    useEffect(() => {

        fetchCategories();

    }, []);


    const fetchCategories = async () => {

        try {

            setCategoryLoading(true);

            const response = await getAllCategories();

            console.log(
                "Categories Response:",
                response
            );

            if (Array.isArray(response?.data)) {

                setCategories(response.data);

            } else if (Array.isArray(response)) {

                setCategories(response);

            } else {

                setCategories([]);

            }

        } catch (error) {

            console.error(
                "Failed to fetch categories:",
                error
            );

            setCategories([]);

            alert(
                error.response?.data?.message ||
                "Failed to load categories."
            );

        } finally {

            setCategoryLoading(false);

        }

    };


    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

    };


    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (file) {

            setImage(file);

        }

    };


    const handleSubmit = async (e) => {

        e.preventDefault();


        if (!formData.name.trim()) {

            alert(
                "Please enter product name."
            );

            return;

        }


        if (!formData.brand.trim()) {

            alert(
                "Please enter brand."
            );

            return;

        }


        if (
            !formData.price ||
            Number(formData.price) <= 0
        ) {

            alert(
                "Please enter a valid price."
            );

            return;

        }


        if (
            formData.stockQuantity === "" ||
            Number(formData.stockQuantity) < 0
        ) {

            alert(
                "Please enter a valid stock quantity."
            );

            return;

        }


        if (!formData.categoryId) {

            alert(
                "Please select a category."
            );

            return;

        }


        try {

            setLoading(true);


            const productRequest = {

                name: formData.name,

                description: formData.description,

                price: Number(
                    formData.price
                ),

                stockQuantity: Number(
                    formData.stockQuantity
                ),

                brand: formData.brand,

                categoryId: Number(
                    formData.categoryId
                )

            };


            console.log(
                "Product Request:",
                productRequest
            );


            const response =
                await createProduct(
                    productRequest
                );


            console.log(
                "Product created:",
                response
            );


            const createdProduct =
                response.data;


            const productId =
                createdProduct?.id;


            if (!productId) {

                alert(
                    "Product created, but product ID was not returned."
                );

                navigate(
                    "/admin/products"
                );

                return;

            }


            // Upload image after product creation
            if (image) {

                try {

                    await uploadProductImage(
                        productId,
                        image
                    );

                } catch (imageError) {

                    console.error(
                        "Image upload failed:",
                        imageError
                    );

                    alert(
                        "Product created, but image upload failed."
                    );

                    navigate(
                        "/admin/products"
                    );

                    return;

                }

            }


            alert(
                "Product created successfully!"
            );


            navigate(
                "/admin/products"
            );

        } catch (error) {

            console.error(
                "Create product error:",
                error
            );


            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Failed to create product."
                );

            } else {

                alert(
                    "Failed to create product."
                );

            }

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="container mt-5 mb-5">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>
                    Add Product
                </h2>


                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                        navigate(
                            "/admin/products"
                        )
                    }
                >

                    Back to Products

                </button>

            </div>


            <div className="card shadow">

                <div className="card-header bg-dark text-white">

                    <h4 className="mb-0">

                        Product Information

                    </h4>

                </div>


                <div className="card-body">

                    <form onSubmit={handleSubmit}>


                        {/* Product Name */}

                        <div className="mb-3">

                            <label className="form-label">

                                Product Name *

                            </label>


                            <input
                                type="text"
                                className="form-control"
                                name="name"
                                value={
                                    formData.name
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter product name"
                                required
                            />

                        </div>


                        {/* Brand */}

                        <div className="mb-3">

                            <label className="form-label">

                                Brand *

                            </label>


                            <input
                                type="text"
                                className="form-control"
                                name="brand"
                                value={
                                    formData.brand
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter brand"
                                required
                            />

                        </div>


                        {/* Category Dropdown */}

                        <div className="mb-3">

                            <label className="form-label">

                                Category *

                            </label>


                            <select
                                className="form-select"
                                name="categoryId"
                                value={
                                    formData.categoryId
                                }
                                onChange={
                                    handleChange
                                }
                                required
                                disabled={
                                    categoryLoading
                                }
                            >

                                <option value="">

                                    {categoryLoading
                                        ? "Loading categories..."
                                        : "Select a category"}

                                </option>


                                {categories.map(
                                    (category) => (

                                        <option
                                            key={
                                                category.id
                                            }
                                            value={
                                                category.id
                                            }
                                        >

                                            {
                                                category.name
                                            }

                                        </option>

                                    )
                                )}

                            </select>


                            {!categoryLoading &&
                                categories.length === 0 && (

                                    <small className="text-danger">

                                        No categories available.
                                        Please create a category first.

                                    </small>

                                )}

                        </div>


                        {/* Price and Stock */}

                        <div className="row">


                            {/* Price */}

                            <div className="col-md-6">

                                <div className="mb-3">

                                    <label className="form-label">

                                        Price *

                                    </label>


                                    <input
                                        type="number"
                                        className="form-control"
                                        name="price"
                                        value={
                                            formData.price
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="Enter price"
                                        min="0"
                                        step="0.01"
                                        required
                                    />

                                </div>

                            </div>


                            {/* Stock */}

                            <div className="col-md-6">

                                <div className="mb-3">

                                    <label className="form-label">

                                        Stock Quantity *

                                    </label>


                                    <input
                                        type="number"
                                        className="form-control"
                                        name="stockQuantity"
                                        value={
                                            formData.stockQuantity
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="Enter stock"
                                        min="0"
                                        required
                                    />

                                </div>

                            </div>

                        </div>


                        {/* Description */}

                        <div className="mb-3">

                            <label className="form-label">

                                Description

                            </label>


                            <textarea
                                className="form-control"
                                name="description"
                                value={
                                    formData.description
                                }
                                onChange={
                                    handleChange
                                }
                                rows="5"
                                placeholder="Enter product description"
                            />

                        </div>


                        {/* Image */}

                        <div className="mb-4">

                            <label className="form-label">

                                Product Image

                            </label>


                            <input
                                type="file"
                                className="form-control"
                                accept="image/*"
                                onChange={
                                    handleImageChange
                                }
                            />


                            {image && (

                                <div className="mt-2">

                                    <small className="text-success">

                                        Selected:
                                        {" "}
                                        {image.name}

                                    </small>

                                </div>

                            )}

                        </div>


                        {/* Buttons */}

                        <div className="d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-success"
                                disabled={
                                    loading ||
                                    categoryLoading ||
                                    categories.length === 0
                                }
                            >

                                {loading
                                    ? "Creating..."
                                    : "Create Product"}

                            </button>


                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() =>
                                    navigate(
                                        "/admin/products"
                                    )
                                }
                                disabled={loading}
                            >

                                Cancel

                            </button>

                        </div>


                    </form>

                </div>

            </div>

        </div>

    );

}

export default AddProduct;