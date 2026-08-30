import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getProductById,
    updateProduct,
    uploadProductImage
} from "../../services/productService";

import {
    getAllCategories
} from "../../services/categoryService";

function EditProduct() {

    const { id } = useParams();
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

    const [existingImage, setExistingImage] = useState("");

    const [image, setImage] = useState(null);

    const [loading, setLoading] = useState(true);

    const [categoryLoading, setCategoryLoading] = useState(true);

    const [saving, setSaving] = useState(false);


    useEffect(() => {

        fetchProduct();
        fetchCategories();

    }, [id]);


    // Fetch product
    const fetchProduct = async () => {

        try {

            setLoading(true);

            const response =
                await getProductById(id);

            console.log(
                "Product Details:",
                response
            );

            const product =
                response?.data;

            if (!product) {

                alert(
                    "Product not found."
                );

                navigate(
                    "/admin/products"
                );

                return;

            }

            setFormData({

                name:
                    product.name || "",

                description:
                    product.description || "",

                price:
                    product.price || "",

                stockQuantity:
                    product.stockQuantity ?? "",

                brand:
                    product.brand || "",

                categoryId:
                    product.categoryId ||
                    product.category?.id ||
                    ""

            });

            setExistingImage(
                product.imageUrl || ""
            );

        } catch (error) {

            console.error(
                "Failed to fetch product:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to load product."
            );

            navigate(
                "/admin/products"
            );

        } finally {

            setLoading(false);

        }

    };


    // Fetch categories
    const fetchCategories = async () => {

        try {

            setCategoryLoading(true);

            const response =
                await getAllCategories();

            console.log(
                "Categories Response:",
                response
            );

            if (
                Array.isArray(
                    response?.data
                )
            ) {

                setCategories(
                    response.data
                );

            } else if (
                Array.isArray(response)
            ) {

                setCategories(
                    response
                );

            } else {

                setCategories([]);

            }

        } catch (error) {

            console.error(
                "Failed to fetch categories:",
                error
            );

            setCategories([]);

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

        const file =
            e.target.files[0];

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

            setSaving(true);


            const productRequest = {

                name:
                    formData.name,

                description:
                    formData.description,

                price:
                    Number(formData.price),

                stockQuantity:
                    Number(formData.stockQuantity),

                brand:
                    formData.brand,

                categoryId:
                    Number(formData.categoryId)

            };


            console.log(
                "Update Product Request:",
                productRequest
            );


            const response =
                await updateProduct(
                    id,
                    productRequest
                );


            console.log(
                "Product updated:",
                response
            );


            // Upload new image if selected
            if (image) {

                try {

                    await uploadProductImage(
                        id,
                        image
                    );

                } catch (imageError) {

                    console.error(
                        "Image upload failed:",
                        imageError
                    );

                    alert(
                        "Product updated, but image upload failed."
                    );

                    navigate(
                        "/admin/products"
                    );

                    return;

                }

            }


            alert(
                "Product updated successfully!"
            );


            navigate(
                "/admin/products"
            );

        } catch (error) {

            console.error(
                "Update product error:",
                error
            );


            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Failed to update product."
                );

            } else {

                alert(
                    "Failed to update product."
                );

            }

        } finally {

            setSaving(false);

        }

    };


    if (loading) {

        return (

            <div className="container mt-5">

                <div className="text-center">

                    <h3>
                        Loading product...
                    </h3>

                </div>

            </div>

        );

    }


    return (

        <div className="container mt-5 mb-5">

            {/* Header */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>
                    Edit Product
                </h2>


                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                        navigate(
                            "/admin/products"
                        )
                    }
                    disabled={saving}
                >

                    Back to Products

                </button>

            </div>


            {/* Form */}

            <div className="card shadow">

                <div className="card-header bg-dark text-white">

                    <h4 className="mb-0">

                        Edit Product Information

                    </h4>

                </div>


                <div className="card-body">

                    <form
                        onSubmit={
                            handleSubmit
                        }
                    >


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


                        {/* Price + Stock */}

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
                            />

                        </div>


                        {/* Existing Image */}

                        {existingImage && (

                            <div className="mb-4">

                                <label className="form-label">

                                    Current Image

                                </label>


                                <div>

                                    <img
                                        src={`http://localhost:8080/uploads/${existingImage}`}
                                        alt={
                                            formData.name
                                        }
                                        style={{
                                            width: "180px",
                                            height: "180px",
                                            objectFit:
                                                "contain",
                                            border:
                                                "1px solid #ddd",
                                            borderRadius:
                                                "8px",
                                            padding:
                                                "5px"
                                        }}
                                    />

                                </div>

                            </div>

                        )}


                        {/* New Image */}

                        <div className="mb-4">

                            <label className="form-label">

                                Replace Product Image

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

                                        New image selected:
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
                                className="btn btn-primary"
                                disabled={
                                    saving ||
                                    categoryLoading ||
                                    categories.length === 0
                                }
                            >

                                {saving
                                    ? "Updating..."
                                    : "Update Product"}

                            </button>


                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() =>
                                    navigate(
                                        "/admin/products"
                                    )
                                }
                                disabled={saving}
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

export default EditProduct;