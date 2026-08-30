import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import { getProductById } from "../../services/productService";
import { getSpecification } from "../../services/productSpecificationService";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);

    const [specification, setSpecification] = useState(null);

    useEffect(() => {

        fetchProduct();

    }, []);

    const fetchProduct = async () => {

        try {

            const productResponse = await getProductById(id);

            setProduct(productResponse.data);

            try {

                const specificationResponse =
                    await getSpecification(id);

                setSpecification(specificationResponse);

            } catch {

                setSpecification(null);

            }

        } catch (error) {

            console.error(error);

        }

    };

    if (!product) {

        return (

            <>
                <Navbar />

                <div className="container mt-5">

                    <h3>Loading...</h3>

                </div>

            </>

        );

    }

    return (

        <>

            <Navbar />

            <div className="container mt-5 mb-5">

                <div className="row">

                    {/* Product Image */}

                    <div className="col-md-5">

                        <img
                            src={`http://localhost:8080/uploads/${product.imageUrl}`}
                            alt={product.name}
                            className="img-fluid rounded shadow"
                            style={{
                                width: "100%",
                                maxHeight: "500px",
                                objectFit: "contain"
                            }}
                        />

                    </div>

                    {/* Product Details */}

                    <div className="col-md-7">

                        <h2>{product.name}</h2>

                        <h3 className="text-success mt-3">

                            ₹{product.price}

                        </h3>

                        <p className="mt-4">

                            {product.description}

                        </p>

                        <p>

                            <strong>Brand :</strong> {product.brand}

                        </p>

                        <p>

                            <strong>Category :</strong> {product.categoryName}

                        </p>

                        <p>

                            <strong>Stock :</strong> {product.stockQuantity}

                        </p>

                        <button className="btn btn-primary me-2">

                            Add to Cart

                        </button>

                        <button className="btn btn-outline-danger">

                            Wishlist

                        </button>

                        {

                            specification &&

                            <>

                                <hr />

                                <h4 className="mt-4">

                                    📋 Technical Specifications

                                </h4>

                                <table className="table table-bordered mt-3">

                                    <tbody>

                                        <tr>

                                            <th>Processor</th>

                                            <td>{specification.processor}</td>

                                        </tr>

                                        <tr>

                                            <th>RAM</th>

                                            <td>{specification.ram} GB</td>

                                        </tr>

                                        <tr>

                                            <th>Storage</th>

                                            <td>{specification.storage} GB</td>

                                        </tr>

                                        <tr>

                                            <th>GPU</th>

                                            <td>{specification.gpu}</td>

                                        </tr>

                                        <tr>

                                            <th>Battery</th>

                                            <td>{specification.battery} Wh</td>

                                        </tr>

                                        <tr>

                                            <th>Display</th>

                                            <td>{specification.display}</td>

                                        </tr>

                                        <tr>

                                            <th>Refresh Rate</th>

                                            <td>{specification.refreshRate} Hz</td>

                                        </tr>

                                        <tr>

                                            <th>Weight</th>

                                            <td>{specification.weight} kg</td>

                                        </tr>

                                    </tbody>

                                </table>

                                <div className="card mt-4 border-primary shadow-sm">

                                    <div className="card-body">

                                        <h4>

                                            🤖 AI Analysis

                                        </h4>

                                        <ul className="mt-3">

                                            {

                                                specification.processor &&

                                                <li>

                                                    ✅ Powerful processor for multitasking

                                                </li>

                                            }

                                            {

                                                specification.ram >= 16 &&

                                                <li>

                                                    ✅ Excellent for coding and professional work

                                                </li>

                                            }

                                            {

                                                specification.gpu &&

                                                <li>

                                                    ✅ Dedicated graphics card suitable for gaming

                                                </li>

                                            }

                                            {

                                                specification.refreshRate >= 120 &&

                                                <li>

                                                    ✅ Smooth high refresh-rate display

                                                </li>

                                            }

                                            {

                                                specification.battery >= 80 &&

                                                <li>

                                                    ✅ Long battery backup for daily usage

                                                </li>

                                            }

                                            {

                                                specification.weight <= 2 &&

                                                <li>

                                                    ✅ Lightweight and easy to carry

                                                </li>

                                            }

                                        </ul>

                                    </div>

                                </div>

                            </>

                        }

                    </div>

                </div>

            </div>

        </>

    );

}

export default ProductDetails;