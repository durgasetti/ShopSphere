import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getWishlist,
    removeFromWishlist
} from "../../services/wishlistService";

import "./Wishlist.css";

function Wishlist() {

    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {

        loadWishlist();

    }, []);

    const loadWishlist = async () => {

        try {

            const response = await getWishlist();

            setWishlist(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const removeItem = async (productId) => {

        try {

            await removeFromWishlist(productId);

            loadWishlist();

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="wishlist-container">

            <h1>❤️ My Wishlist</h1>

            {

                wishlist.length === 0 ?

                    <h2>No products in wishlist.</h2>

                    :

                    wishlist.map(item => (

                        <div
                            className="wishlist-card"
                            key={item.wishlistId}
                        >

                            <img
                                src={`http://localhost:8080/uploads/${item.imageUrl}`}
                                alt={item.productName}
                            />

                            <div className="wishlist-info">

                                <h2>

                                    {item.productName}

                                </h2>

                                <p>

                                    {item.brand}

                                </p>

                                <h3>

                                    ₹{item.price}

                                </h3>

                            </div>

                            <div className="wishlist-actions">

                                <Link
                                    to={`/products/${item.productId}`}
                                >

                                    View

                                </Link>

                                <button
                                    onClick={() =>
                                        removeItem(item.productId)
                                    }
                                >

                                    Remove

                                </button>

                            </div>

                        </div>

                    ))

            }

        </div>

    );

}

export default Wishlist;