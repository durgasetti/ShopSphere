import { useEffect, useState } from "react";

import {
    getAddresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress
} from "../../services/addressService";


const emptyAddress = {

    fullName: "",
    phoneNumber: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    defaultAddress: false

};


function Addresses() {

    const [addresses, setAddresses] = useState([]);

    const [form, setForm] = useState(
        emptyAddress
    );

    const [editingId, setEditingId] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);


    useEffect(() => {

        loadAddresses();

    }, []);


    const loadAddresses = async () => {

        try {

            setLoading(true);

            const response =
                await getAddresses();

            console.log(
                "Addresses Response:",
                response
            );

            setAddresses(
                response?.data || []
            );

        } catch (error) {

            console.error(
                "Failed to load addresses:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to load addresses."
            );

        } finally {

            setLoading(false);

        }

    };


    const handleChange = (e) => {

        const {
            name,
            value,
            type,
            checked
        } = e.target;

        setForm({

            ...form,

            [name]:
                type === "checkbox"
                    ? checked
                    : value

        });

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setSaving(true);

            if (editingId) {

                await updateAddress(
                    editingId,
                    form
                );

                alert(
                    "Address updated successfully!"
                );

            } else {

                await addAddress(form);

                alert(
                    "Address added successfully!"
                );

            }

            setForm(emptyAddress);

            setEditingId(null);

            await loadAddresses();

        } catch (error) {

            console.error(
                "Address save error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to save address."
            );

        } finally {

            setSaving(false);

        }

    };


    const handleEdit = (address) => {

        setEditingId(address.id);

        setForm({

            fullName:
                address.fullName || "",

            phoneNumber:
                address.phoneNumber || "",

            addressLine1:
                address.addressLine1 || "",

            addressLine2:
                address.addressLine2 || "",

            city:
                address.city || "",

            state:
                address.state || "",

            postalCode:
                address.postalCode || "",

            country:
                address.country || "India",

            defaultAddress:
                address.defaultAddress || false

        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };


    const handleCancelEdit = () => {

        setEditingId(null);

        setForm(emptyAddress);

    };


    const handleDelete = async (
        addressId
    ) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this address?"
            );

        if (!confirmed) {
            return;
        }

        try {

            await deleteAddress(
                addressId
            );

            alert(
                "Address deleted successfully!"
            );

            await loadAddresses();

        } catch (error) {

            console.error(
                "Delete address error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to delete address."
            );

        }

    };


    const handleSetDefault = async (
        addressId
    ) => {

        try {

            await setDefaultAddress(
                addressId
            );

            alert(
                "Default address updated successfully!"
            );

            await loadAddresses();

        } catch (error) {

            console.error(
                "Default address error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to update default address."
            );

        }

    };


    return (

        <div className="container mt-5 mb-5">

            <h2 className="mb-4">
                My Addresses
            </h2>


            {/* ================= ADDRESS FORM ================= */}

            <div className="card shadow mb-5">

                <div className="card-header bg-dark text-white">

                    <h4 className="mb-0">

                        {editingId
                            ? "Edit Address"
                            : "Add New Address"}

                    </h4>

                </div>


                <div className="card-body">

                    <form
                        onSubmit={
                            handleSubmit
                        }
                    >

                        <div className="row">

                            {/* Full Name */}

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Full Name *
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="fullName"
                                    value={
                                        form.fullName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            {/* Phone */}

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Phone Number *
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="phoneNumber"
                                    value={
                                        form.phoneNumber
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            {/* Address Line 1 */}

                            <div className="col-12 mb-3">

                                <label className="form-label">
                                    Address Line 1 *
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="addressLine1"
                                    value={
                                        form.addressLine1
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            {/* Address Line 2 */}

                            <div className="col-12 mb-3">

                                <label className="form-label">
                                    Address Line 2
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="addressLine2"
                                    value={
                                        form.addressLine2
                                    }
                                    onChange={
                                        handleChange
                                    }
                                />

                            </div>


                            {/* City */}

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    City *
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="city"
                                    value={
                                        form.city
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            {/* State */}

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    State *
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="state"
                                    value={
                                        form.state
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            {/* Postal Code */}

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Postal Code *
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="postalCode"
                                    value={
                                        form.postalCode
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            {/* Country */}

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Country *
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="country"
                                    value={
                                        form.country
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            {/* Default */}

                            <div className="col-md-6 mb-3 d-flex align-items-center">

                                <div className="form-check mt-4">

                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="defaultAddress"
                                        name="defaultAddress"
                                        checked={
                                            form.defaultAddress
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                    <label
                                        className="form-check-label"
                                        htmlFor="defaultAddress"
                                    >

                                        Set as default address

                                    </label>

                                </div>

                            </div>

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
                                    ? "Update Address"
                                    : "Add Address"}

                        </button>


                        {editingId && (

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={
                                    handleCancelEdit
                                }
                            >

                                Cancel

                            </button>

                        )}

                    </form>

                </div>

            </div>


            {/* ================= SAVED ADDRESSES ================= */}

            <h3 className="mb-4">
                Saved Addresses
            </h3>


            {loading ? (

                <div className="text-center">

                    <h4>
                        Loading addresses...
                    </h4>

                </div>

            ) : addresses.length === 0 ? (

                <div className="alert alert-info text-center">

                    You don't have any saved addresses yet.

                </div>

            ) : (

                <div className="row">

                    {addresses.map(
                        (address) => (

                            <div
                                className="col-md-6 mb-4"
                                key={
                                    address.id
                                }
                            >

                                <div
                                    className={`card h-100 shadow ${
                                        address.defaultAddress
                                            ? "border-success"
                                            : ""
                                    }`}
                                >

                                    <div className="card-body">

                                        <div className="d-flex justify-content-between align-items-start">

                                            <h5>

                                                {
                                                    address.fullName
                                                }

                                            </h5>


                                            {address.defaultAddress && (

                                                <span className="badge bg-success">

                                                    Default

                                                </span>

                                            )}

                                        </div>


                                        <p className="mb-1">

                                            📞{" "}

                                            {
                                                address.phoneNumber
                                            }

                                        </p>


                                        <p className="mb-1">

                                            {
                                                address.addressLine1
                                            }

                                        </p>


                                        {address.addressLine2 && (

                                            <p className="mb-1">

                                                {
                                                    address.addressLine2
                                                }

                                            </p>

                                        )}


                                        <p className="mb-1">

                                            {
                                                address.city
                                            }
                                            ,{" "}
                                            {
                                                address.state
                                            }

                                        </p>


                                        <p className="mb-1">

                                            {
                                                address.postalCode
                                            }
                                            ,{" "}
                                            {
                                                address.country
                                            }

                                        </p>


                                        <div className="mt-3">

                                            <button
                                                className="btn btn-primary btn-sm me-2"
                                                onClick={() =>
                                                    handleEdit(
                                                        address
                                                    )
                                                }
                                            >

                                                Edit

                                            </button>


                                            <button
                                                className="btn btn-danger btn-sm me-2"
                                                onClick={() =>
                                                    handleDelete(
                                                        address.id
                                                    )
                                                }
                                            >

                                                Delete

                                            </button>


                                            {!address.defaultAddress && (

                                                <button
                                                    className="btn btn-outline-success btn-sm"
                                                    onClick={() =>
                                                        handleSetDefault(
                                                            address.id
                                                        )
                                                    }
                                                >

                                                    Set Default

                                                </button>

                                            )}

                                        </div>

                                    </div>

                                </div>

                            </div>

                        )
                    )}

                </div>

            )}

        </div>

    );

}


export default Addresses;