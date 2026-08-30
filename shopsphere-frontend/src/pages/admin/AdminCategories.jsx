import { useEffect, useState } from "react";
import {
    createCategory,
    getAllCategories,
    updateCategory,
    deleteCategory
} from "../../services/categoryService";

function AdminCategories() {

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);

    const [editingId, setEditingId] = useState(null);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {

        try {

            setLoading(true);

            const response = await getAllCategories();

            console.log(
                "Categories Response:",
                response
            );

            if (response?.data) {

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

        } finally {

            setLoading(false);

        }

    };

    const clearForm = () => {

        setName("");
        setDescription("");
        setEditingId(null);

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!name.trim()) {

            alert("Please enter category name.");

            return;

        }

        try {

            setSaving(true);

            const categoryData = {
                name: name.trim(),
                description: description.trim()
            };

            if (editingId) {

                await updateCategory(
                    editingId,
                    categoryData
                );

                alert(
                    "Category updated successfully!"
                );

            } else {

                await createCategory(
                    categoryData
                );

                alert(
                    "Category created successfully!"
                );

            }

            clearForm();

            await fetchCategories();

        } catch (error) {

            console.error(
                "Category save error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to save category."
            );

        } finally {

            setSaving(false);

        }

    };

    const handleEdit = (category) => {

        setEditingId(category.id);

        setName(category.name || "");

        setDescription(
            category.description || ""
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

    const handleDelete = async (
        id,
        categoryName
    ) => {

        const confirmed = window.confirm(
            `Are you sure you want to delete "${categoryName}"?`
        );

        if (!confirmed) {
            return;
        }

        try {

            await deleteCategory(id);

            alert(
                "Category deleted successfully!"
            );

            if (editingId === id) {
                clearForm();
            }

            await fetchCategories();

        } catch (error) {

            console.error(
                "Delete category error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to delete category."
            );

        }

    };

    return (

        <div className="container mt-5 mb-5">

            {/* Header */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>
                    Category Management
                </h2>

            </div>


            {/* Category Form */}

            <div className="card shadow mb-5">

                <div className="card-header bg-dark text-white">

                    <h4 className="mb-0">

                        {editingId
                            ? "Edit Category"
                            : "Add Category"}

                    </h4>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        {/* Name */}

                        <div className="mb-3">

                            <label className="form-label">

                                Category Name *

                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={name}
                                onChange={(e) =>
                                    setName(
                                        e.target.value
                                    )
                                }
                                placeholder="Example: Laptops"
                                required
                            />

                        </div>


                        {/* Description */}

                        <div className="mb-3">

                            <label className="form-label">

                                Description

                            </label>

                            <textarea
                                className="form-control"
                                rows="4"
                                value={description}
                                onChange={(e) =>
                                    setDescription(
                                        e.target.value
                                    )
                                }
                                placeholder="Enter category description"
                            />

                        </div>


                        {/* Buttons */}

                        <button
                            type="submit"
                            className="btn btn-success me-2"
                            disabled={saving}
                        >

                            {saving
                                ? "Saving..."
                                : editingId
                                    ? "Update Category"
                                    : "Add Category"}

                        </button>


                        {editingId && (

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={clearForm}
                                disabled={saving}
                            >

                                Cancel

                            </button>

                        )}

                    </form>

                </div>

            </div>


            {/* Category List */}

            <div className="card shadow">

                <div className="card-header bg-primary text-white">

                    <h4 className="mb-0">
                        All Categories
                    </h4>

                </div>

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-bordered table-hover align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>
                                        ID
                                    </th>

                                    <th>
                                        Name
                                    </th>

                                    <th>
                                        Description
                                    </th>

                                    <th>
                                        Actions
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {loading ? (

                                    <tr>

                                        <td
                                            colSpan="4"
                                            className="text-center"
                                        >

                                            Loading categories...

                                        </td>

                                    </tr>

                                ) : categories.length > 0 ? (

                                    categories.map(
                                        (category) => (

                                            <tr
                                                key={
                                                    category.id
                                                }
                                            >

                                                <td>
                                                    {
                                                        category.id
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        category.name
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        category.description ||
                                                        "No description"
                                                    }
                                                </td>

                                                <td>

                                                    <button
                                                        className="btn btn-primary btn-sm me-2"
                                                        onClick={() =>
                                                            handleEdit(
                                                                category
                                                            )
                                                        }
                                                    >

                                                        Edit

                                                    </button>

                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() =>
                                                            handleDelete(
                                                                category.id,
                                                                category.name
                                                            )
                                                        }
                                                    >

                                                        Delete

                                                    </button>

                                                </td>

                                            </tr>

                                        )
                                    )

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="4"
                                            className="text-center"
                                        >

                                            No Categories Found

                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminCategories;