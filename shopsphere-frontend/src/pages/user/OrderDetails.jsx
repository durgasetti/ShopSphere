import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
    getOrderById,
    cancelOrder
} from "../../services/orderService";

function OrderDetails() {

    const { orderId } = useParams();

    const navigate = useNavigate();

    const [order, setOrder] = useState(null);

    const [loading, setLoading] = useState(true);

    const [cancelling, setCancelling] = useState(false);


    useEffect(() => {

        fetchOrder();

    }, [orderId]);


    const fetchOrder = async () => {

        try {

            setLoading(true);

            const response =
                await getOrderById(orderId);

            console.log(
                "Order Details Response:",
                response
            );

            if (response?.data) {

                setOrder(response.data);

            } else {

                setOrder(null);

            }

        } catch (error) {

            console.error(
                "Failed to fetch order:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to load order."
            );

            navigate("/test-orders");

        } finally {

            setLoading(false);

        }

    };


    const handleCancelOrder = async () => {

        const confirmed =
            window.confirm(
                `Are you sure you want to cancel Order #${orderId}?`
            );

        if (!confirmed) {
            return;
        }


        try {

            setCancelling(true);

            await cancelOrder(orderId);

            alert(
                "Order cancelled successfully!"
            );

            await fetchOrder();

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

            setCancelling(false);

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
                        Loading order...
                    </h3>

                </div>

            </div>

        );

    }


    if (!order) {

        return (

            <div className="container mt-5">

                <div className="alert alert-danger text-center">

                    Order not found.

                </div>


                <div className="text-center">

                    <Link
                        to="/test-orders"
                        className="btn btn-primary"
                    >

                        Back to My Orders

                    </Link>

                </div>

            </div>

        );

    }


    const orderStatus =
        String(order.status).toUpperCase();


    return (

        <div className="container mt-5 mb-5">

            {/* Header */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="mb-1">

                        Order #{order.orderId}

                    </h2>

                    <p className="text-muted mb-0">

                        Order Details

                    </p>

                </div>


                <Link
                    to="/test-orders"
                    className="btn btn-secondary"
                >

                    Back to Orders

                </Link>

            </div>


            {/* Order Summary */}

            <div className="card shadow mb-4">

                <div className="card-header bg-dark text-white">

                    <h4 className="mb-0">

                        Order Summary

                    </h4>

                </div>


                <div className="card-body">

                    <div className="row">


                        {/* Order ID */}

                        <div className="col-md-3 mb-3">

                            <small className="text-muted">
                                Order ID
                            </small>

                            <h5>
                                #{order.orderId}
                            </h5>

                        </div>


                        {/* Order Date */}

                        <div className="col-md-3 mb-3">

                            <small className="text-muted">
                                Order Date
                            </small>

                            <h5>

                                {order.orderDate
                                    ? new Date(
                                        order.orderDate
                                    ).toLocaleString()
                                    : "N/A"}

                            </h5>

                        </div>


                        {/* Status */}

                        <div className="col-md-3 mb-3">

                            <small className="text-muted">
                                Status
                            </small>

                            <div>

                                <span
                                    className={`badge ${getStatusClass(
                                        order.status
                                    )}`}
                                >

                                    {order.status}

                                </span>

                            </div>

                        </div>


                        {/* Total */}

                        <div className="col-md-3 mb-3">

                            <small className="text-muted">
                                Total Amount
                            </small>

                            <h5 className="text-success">

                                ₹
                                {Number(
                                    order.totalAmount || 0
                                ).toFixed(2)}

                            </h5>

                        </div>

                    </div>

                </div>

            </div>


            {/* Products */}

            <div className="card shadow mb-4">

                <div className="card-header bg-primary text-white">

                    <h4 className="mb-0">

                        Ordered Products

                    </h4>

                </div>


                <div className="card-body">

                    {order.items &&
                    order.items.length > 0 ? (

                        <div className="table-responsive">

                            <table className="table table-bordered table-hover align-middle">

                                <thead className="table-dark">

                                    <tr>

                                        <th>
                                            Product
                                        </th>

                                        <th>
                                            Quantity
                                        </th>

                                        <th>
                                            Unit Price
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
                                                key={`${item.productId}-${index}`}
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
                                                    {Number(
                                                        item.price || 0
                                                    ).toFixed(2)}

                                                </td>


                                                <td>

                                                    ₹
                                                    {Number(
                                                        item.totalPrice || 0
                                                    ).toFixed(2)}

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>


                                <tfoot>

                                    <tr>

                                        <td
                                            colSpan="3"
                                            className="text-end"
                                        >

                                            <strong>
                                                Grand Total:
                                            </strong>

                                        </td>

                                        <td>

                                            <strong className="text-success">

                                                ₹
                                                {Number(
                                                    order.totalAmount || 0
                                                ).toFixed(2)}

                                            </strong>

                                        </td>

                                    </tr>

                                </tfoot>

                            </table>

                        </div>

                    ) : (

                        <p className="text-muted mb-0">

                            No products found for this order.

                        </p>

                    )}

                </div>

            </div>


            {/* Actions */}

            <div className="d-flex justify-content-between">

                <Link
                    to="/products"
                    className="btn btn-primary"
                >

                    Continue Shopping

                </Link>


                {orderStatus !== "CANCELLED" &&
                orderStatus !== "DELIVERED" && (

                    <button
                        className="btn btn-danger"
                        onClick={
                            handleCancelOrder
                        }
                        disabled={cancelling}
                    >

                        {cancelling
                            ? "Cancelling..."
                            : "Cancel Order"}

                    </button>

                )}

            </div>

        </div>

    );

}

export default OrderDetails;