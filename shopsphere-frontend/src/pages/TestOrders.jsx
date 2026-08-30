import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getOrders,
    cancelOrder
} from "../services/orderService";

function TestOrders() {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    const [cancellingId, setCancellingId] = useState(null);


    useEffect(() => {

        fetchOrders();

    }, []);


    const fetchOrders = async () => {

        try {

            setLoading(true);

            const response = await getOrders();

            console.log(
                "Orders Response:",
                response
            );

            if (Array.isArray(response?.data)) {

                setOrders(response.data);

            } else if (Array.isArray(response)) {

                setOrders(response);

            } else {

                setOrders([]);

            }

        } catch (error) {

            console.error(
                "Failed to fetch orders:",
                error
            );

            setOrders([]);

        } finally {

            setLoading(false);

        }

    };


    const handleCancelOrder = async (
        orderId
    ) => {

        const confirmed = window.confirm(
            `Are you sure you want to cancel Order #${orderId}?`
        );

        if (!confirmed) {
            return;
        }


        try {

            setCancellingId(orderId);

            await cancelOrder(orderId);

            alert(
                "Order cancelled successfully!"
            );

            await fetchOrders();

        } catch (error) {

            console.error(
                "Cancel order error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to cancel order."
            );

        } finally {

            setCancellingId(null);

        }

    };


    const getStatusClass = (status) => {

        switch (
            String(status).toUpperCase()
        ) {

            case "DELIVERED":
                return "bg-success";

            case "CANCELLED":
                return "bg-danger";

            case "SHIPPED":
                return "bg-primary";

            case "PROCESSING":
                return "bg-warning text-dark";

            case "PENDING":
                return "bg-secondary";

            default:
                return "bg-secondary";

        }

    };


    if (loading) {

        return (

            <div className="container mt-5">

                <div className="text-center">

                    <h3>
                        Loading orders...
                    </h3>

                </div>

            </div>

        );

    }


    return (

        <div className="container mt-5 mb-5">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>
                    My Orders
                </h2>

                <Link
                    to="/products"
                    className="btn btn-primary"
                >
                    Continue Shopping
                </Link>

            </div>


            {orders.length === 0 ? (

                <div className="card shadow">

                    <div className="card-body text-center py-5">

                        <h3>
                            📦
                        </h3>

                        <h4>
                            No Orders Yet
                        </h4>

                        <p className="text-muted">
                            You haven't placed any orders yet.
                        </p>

                        <Link
                            to="/products"
                            className="btn btn-primary"
                        >
                            Start Shopping
                        </Link>

                    </div>

                </div>

            ) : (

                orders.map((order) => (

                    <div
                        className="card shadow mb-4"
                        key={order.orderId}
                    >

                        {/* Order Header */}

                        <div className="card-header">

                            <div className="row align-items-center">

                                <div className="col-md-4">

                                    <strong>
                                        Order #
                                        {order.orderId}
                                    </strong>

                                </div>


                                <div className="col-md-4">

                                    <small className="text-muted">

                                        Order Date:{" "}

                                        {order.orderDate
                                            ? new Date(
                                                order.orderDate
                                            ).toLocaleString()
                                            : "N/A"}

                                    </small>

                                </div>


                                <div className="col-md-4 text-md-end">

                                    <span
                                        className={`badge ${getStatusClass(
                                            order.status
                                        )}`}
                                    >

                                        {order.status}

                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* Order Items */}

                        <div className="card-body">

                            {order.items &&
                            order.items.length > 0 ? (

                                <div className="table-responsive">

                                    <table className="table table-bordered align-middle">

                                        <thead>

                                            <tr>

                                                <th>
                                                    Product
                                                </th>

                                                <th>
                                                    Quantity
                                                </th>

                                                <th>
                                                    Price
                                                </th>

                                                <th>
                                                    Total
                                                </th>

                                            </tr>

                                        </thead>


                                        <tbody>

                                            {order.items.map(
                                                (item, index) => (

                                                    <tr
                                                        key={`${order.orderId}-${item.productId}-${index}`}
                                                    >

                                                        <td>

                                                            <strong>
                                                                {
                                                                    item.productName
                                                                }
                                                            </strong>

                                                        </td>


                                                        <td>
                                                            {
                                                                item.quantity
                                                            }
                                                        </td>


                                                        <td>
                                                            ₹
                                                            {
                                                                item.price
                                                            }
                                                        </td>


                                                        <td>

                                                            ₹
                                                            {
                                                                item.totalPrice
                                                            }

                                                        </td>

                                                    </tr>

                                                )
                                            )}

                                        </tbody>

                                    </table>

                                </div>

                            ) : (

                                <p className="text-muted">
                                    No items found for this order.
                                </p>

                            )}


                            {/* Order Footer */}

                            <div className="d-flex justify-content-between align-items-center mt-3">

                                <h5 className="mb-0">

                                    Total Amount:

                                    <span className="text-success ms-2">

                                        ₹
                                        {
                                            order.totalAmount
                                        }

                                    </span>

                                </h5>


                                <div>

                                    <Link
                                        to={`/orders/${order.orderId}`}
                                        className="btn btn-outline-primary btn-sm me-2"
                                    >

                                        View Details

                                    </Link>


                                    {String(
                                        order.status
                                    ).toUpperCase() !==
                                        "CANCELLED" &&
                                    String(
                                        order.status
                                    ).toUpperCase() !==
                                        "DELIVERED" && (

                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() =>
                                                handleCancelOrder(
                                                    order.orderId
                                                )
                                            }
                                            disabled={
                                                cancellingId ===
                                                order.orderId
                                            }
                                        >

                                            {cancellingId ===
                                            order.orderId
                                                ? "Cancelling..."
                                                : "Cancel Order"}

                                        </button>

                                    )}

                                </div>

                            </div>

                        </div>

                    </div>

                ))

            )}

        </div>

    );

}

export default TestOrders;