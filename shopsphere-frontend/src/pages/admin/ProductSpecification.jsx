import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getSpecification,
    saveSpecification
} from "../../services/productSpecificationService";

function ProductSpecification() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [specification, setSpecification] = useState({
        processor: "",
        ram: "",
        storage: "",
        gpu: "",
        battery: "",
        cameraMp: "",
        display: "",
        refreshRate: "",
        weight: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSpecification();
    }, [id]);

    const fetchSpecification = async () => {

        try {

            setLoading(true);

            const response = await getSpecification(id);

            console.log(
                "Specification Response:",
                response
            );

            /*
             * Backend returns:
             *
             * {
             *   success: true,
             *   message: "...",
             *   data: {...}
             * }
             *
             * productSpecificationService returns
             * response.data
             */

            const data = response?.data;

            if (data) {

                setSpecification({
                    processor: data.processor || "",
                    ram: data.ram ?? "",
                    storage: data.storage ?? "",
                    gpu: data.gpu || "",
                    battery: data.battery ?? "",
                    cameraMp: data.cameraMp ?? "",
                    display: data.display || "",
                    refreshRate: data.refreshRate ?? "",
                    weight: data.weight ?? ""
                });

            }

        } catch (error) {

            console.log(
                "No existing specification found."
            );

        } finally {

            setLoading(false);

        }

    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        setSpecification({
            ...specification,
            [name]: value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setSaving(true);

            const request = {
                processor:
                    specification.processor,

                ram:
                    specification.ram === ""
                        ? null
                        : Number(specification.ram),

                storage:
                    specification.storage === ""
                        ? null
                        : Number(specification.storage),

                gpu:
                    specification.gpu,

                battery:
                    specification.battery === ""
                        ? null
                        : Number(specification.battery),

                cameraMp:
                    specification.cameraMp === ""
                        ? null
                        : Number(specification.cameraMp),

                display:
                    specification.display,

                refreshRate:
                    specification.refreshRate === ""
                        ? null
                        : Number(specification.refreshRate),

                weight:
                    specification.weight === ""
                        ? null
                        : Number(specification.weight)
            };

            console.log(
                "Saving specification:",
                request
            );

            await saveSpecification(
                id,
                request
            );

            alert(
                "Specification saved successfully!"
            );

        } catch (error) {

            console.error(
                "Save specification error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to save specification."
            );

        } finally {

            setSaving(false);

        }

    };

    if (loading) {

        return (

            <div className="container mt-5">

                <div className="text-center">

                    <h3>
                        Loading specification...
                    </h3>

                </div>

            </div>

        );

    }

    return (

        <div className="container mt-5 mb-5">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>
                    Product Specification
                </h2>

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                        navigate("/admin/products")
                    }
                    disabled={saving}
                >
                    Back to Products
                </button>

            </div>

            <div className="card shadow">

                <div className="card-header bg-dark text-white">

                    <h4 className="mb-0">
                        Technical Specifications
                    </h4>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        {/* Processor */}

                        <div className="mb-3">

                            <label className="form-label">
                                Processor
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="processor"
                                value={
                                    specification.processor
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Example: Intel Core i7-13620H"
                            />

                        </div>

                        {/* RAM + Storage */}

                        <div className="row">

                            <div className="col-md-6">

                                <div className="mb-3">

                                    <label className="form-label">
                                        RAM (GB)
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="ram"
                                        value={
                                            specification.ram
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        min="0"
                                        placeholder="Example: 16"
                                    />

                                </div>

                            </div>

                            <div className="col-md-6">

                                <div className="mb-3">

                                    <label className="form-label">
                                        Storage (GB)
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="storage"
                                        value={
                                            specification.storage
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        min="0"
                                        placeholder="Example: 512"
                                    />

                                </div>

                            </div>

                        </div>

                        {/* GPU */}

                        <div className="mb-3">

                            <label className="form-label">
                                GPU
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="gpu"
                                value={
                                    specification.gpu
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Example: NVIDIA RTX 4060"
                            />

                        </div>

                        {/* Battery */}

                        <div className="mb-3">

                            <label className="form-label">
                                Battery (Wh)
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                name="battery"
                                value={
                                    specification.battery
                                }
                                onChange={
                                    handleChange
                                }
                                min="0"
                                placeholder="Example: 90"
                            />

                        </div>

                        {/* Camera */}

                        <div className="mb-3">

                            <label className="form-label">
                                Camera (MP)
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                name="cameraMp"
                                value={
                                    specification.cameraMp
                                }
                                onChange={
                                    handleChange
                                }
                                min="0"
                                placeholder="Example: 50"
                            />

                        </div>

                        {/* Display */}

                        <div className="mb-3">

                            <label className="form-label">
                                Display
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="display"
                                value={
                                    specification.display
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Example: 15.6 inch Full HD IPS"
                            />

                        </div>

                        {/* Refresh Rate + Weight */}

                        <div className="row">

                            <div className="col-md-6">

                                <div className="mb-3">

                                    <label className="form-label">
                                        Refresh Rate (Hz)
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="refreshRate"
                                        value={
                                            specification.refreshRate
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        min="0"
                                        placeholder="Example: 144"
                                    />

                                </div>

                            </div>

                            <div className="col-md-6">

                                <div className="mb-3">

                                    <label className="form-label">
                                        Weight (kg)
                                    </label>

                                    <input
                                        type="number"
                                        step="0.01"
                                        className="form-control"
                                        name="weight"
                                        value={
                                            specification.weight
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        min="0"
                                        placeholder="Example: 2.30"
                                    />

                                </div>

                            </div>

                        </div>

                        {/* Buttons */}

                        <div className="d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-success"
                                disabled={saving}
                            >

                                {saving
                                    ? "Saving..."
                                    : "Save Specification"}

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

export default ProductSpecification;