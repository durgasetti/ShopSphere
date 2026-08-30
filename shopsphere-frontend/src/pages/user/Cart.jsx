import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart
} from "../../services/cartService";

import { placeOrder } from "../../services/orderService";

function Cart() {

    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([]);

    const [loading, setLoading] = useState(true);

    const [ordering, setOrdering] = useState(false);


    const loadCart = async () => {

        try {

            setLoading(true);

            const response = await getCart();

            setCartItems(
                response.data || []
            );

        } catch (error) {

            console.error(
                "Failed to load cart:",
                error
            );

            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Failed to load cart."
                );

            }

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadCart();

    }, []);


    const handleIncrease = async (item) => {

        try {

            await updateCartItem(
                item.cartItemId,
                item.quantity + 1
            );

            await loadCart();

        } catch (error) {

            console.error(error);

            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Failed to update cart."
                );

            }

        }

    };


    const handleDecrease = async (item) => {

        try {

            if (item.quantity <= 1) {

                await removeCartItem(
                    item.cartItemId
                );

            } else {

                await updateCartItem(
                    item.cartItemId,
                    item.quantity - 1
                );

            }

            await loadCart();

        } catch (error) {

            console.error(error);

            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Failed to update cart."
                );

            }

        }

    };


    const handleRemove = async (
        cartItemId
    ) => {

        try {

            const response =
                await removeCartItem(
                    cartItemId
                );

            alert(
                response.message ||
                "Item removed successfully."
            );

            await loadCart();

        } catch (error) {

            console.error(error);

            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Failed to remove item."
                );

            }

        }

    };


    const handleClear = async () => {

        const confirmed =
            window.confirm(
                "Are you sure you want to clear the cart?"
            );

        if (!confirmed) {
            return;
        }


        try {

            const response =
                await clearCart();

            alert(
                response.message ||
                "Cart cleared successfully."
            );

            await loadCart();

        } catch (error) {

            console.error(error);

            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Failed to clear cart."
                );

            }

        }

    };


    const handleCheckout = async () => {

        if (cartItems.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;

        }


        const confirmed =
            window.confirm(
                "Are you sure you want to place this order?"
            );

        if (!confirmed) {
            return;
        }


        try {

            setOrdering(true);

            const response =
                await placeOrder();

            console.log(
                "Place Order Response:",
                response
            );


            alert(
                response.message ||
                "Order placed successfully!"
            );


            await loadCart();


            // Your current App.jsx uses /test-orders
            navigate(
                "/test-orders"
            );

        } catch (error) {

            console.error(
                "Order placement failed:",
                error
            );


            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Order placement failed."
                );

            } else {

                alert(
                    "Order placement failed."
                );

            }

        } finally {

            setOrdering(false);

        }

    };


    const grandTotal =
        cartItems.reduce(
            (sum, item) =>
                sum +
                Number(item.totalPrice || 0),
            0
        );


    if (loading) {

        return (

            <div className="container mt-5">

                <div className="text-center">

                    <h3>
                        Loading cart...
                    </h3>

                </div>

            </div>

        );

    }


    return (

        <div className="container mt-5 mb-5">

            <h2 className="mb-4 text-center">
                Shopping Cart
            </h2>


            {cartItems.length === 0 ? (

                <div className="alert alert-info text-center">

                    Your cart is empty.

                    <div className="mt-3">

                        <button
                            className="btn btn-primary"
                            onClick={() =>
                                navigate(
                                    "/products"
                                )
                            }
                        >

                            Continue Shopping

                        </button>

                    </div>

                </div>

            ) : (

                <>

                    <div className="table-responsive">

                        <table className="table table-bordered table-hover align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>
                                        Product
                                    </th>

                                    <th>
                                        Price
                                    </th>

                                    <th>
                                        Quantity
                                    </th>

                                    <th>
                                        Total
                                    </th>

                                    <th>
                                        Action
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {cartItems.map(
                                    (item) => (

                                        <tr
                                            key={
                                                item.cartItemId
                                            }
                                        >

                                            <td>
                                                {
                                                    item.productName
                                                }
                                            </td>


                                            <td>
                                                ₹
                                                {Number(
                                                    item.price
                                                ).toFixed(2)}
                                            </td>


                                            <td>

                                                <button
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() =>
                                                        handleDecrease(
                                                            item
                                                        )
                                                    }
                                                    disabled={
                                                        ordering
                                                    }
                                                >

                                                    -

                                                </button>


                                                <span className="mx-3 fw-bold">

                                                    {
                                                        item.quantity
                                                    }

                                                </span>


                                                <button
                                                    className="btn btn-sm btn-success"
                                                    onClick={() =>
                                                        handleIncrease(
                                                            item
                                                        )
                                                    }
                                                    disabled={
                                                        ordering
                                                    }
                                                >

                                                    +

                                                </button>

                                            </td>


                                            <td>

                                                ₹
                                                {Number(
                                                    item.totalPrice
                                                ).toFixed(2)}

                                            </td>


                                            <td>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        handleRemove(
                                                            item.cartItemId
                                                        )
                                                    }
                                                    disabled={
                                                        ordering
                                                    }
                                                >

                                                    Remove

                                                </button>

                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>


                    <div className="text-end mt-4">

                        <h2 className="mb-3">

                            Grand Total :

                            <span className="text-success">

                                {" "}₹
                                {grandTotal.toFixed(2)}

                            </span>

                        </h2>


                        <button
                            className="btn btn-warning me-2"
                            onClick={
                                handleClear
                            }
                            disabled={
                                ordering
                            }
                        >

                            Clear Cart

                        </button>


                        <button
                            className="btn btn-success"
                            onClick={
                                handleCheckout
                            }
                            disabled={
                                ordering
                            }
                        >

                            {ordering
                                ? "Placing Order..."
                                : "Checkout"}

                        </button>

                    </div>

                </>

            )}

        </div>

    );

}

export default Cart;