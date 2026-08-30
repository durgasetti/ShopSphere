import { Link } from "react-router-dom";
import {
    FaHeart,
    FaShoppingCart,
    FaStar,
    FaEye
} from "react-icons/fa";

import { addToCart } from "../../services/cartService";
import { addToWishlist } from "../../services/wishlistService";

import "../../styles/ProductCard.css";

function ProductCard({ product }) {

    const handleAddToCart = async (e) => {

        e.preventDefault();

        try {

            const response = await addToCart(product.id, 1);

            alert(response.message);

        } catch (error) {

            console.error(error);

            if (error.response) {

                alert(error.response.data.message);

            } else {

                alert("Failed to add product to cart.");

            }

        }

    };

    const handleWishlist = async (e) => {

        e.preventDefault();

        e.stopPropagation();

        try {

            const response = await addToWishlist(product.id);

            alert(response.message);

        } catch (error) {

            console.error(error);

            if (error.response) {

                alert(error.response.data.message);

            } else {

                alert("Failed to add product to wishlist.");

            }

        }

    };

    return (

        <div className="product-card">

            <div
                className="wishlist-btn"
                onClick={handleWishlist}
            >
                <FaHeart />
            </div>

            <div className="discount-badge">
                10% OFF
            </div>

            <Link
                to={`/products/${product.id}`}
                className="product-link"
            >

                <div className="product-image">

                    <img
                        src={
                            product.imageUrl
                                ? `http://localhost:8080/uploads/${product.imageUrl}`
                                : "/placeholder-product.png"
                        }
                        alt={product.name}
                        onError={(e) => {
                            e.target.src = "/placeholder-product.png";
                        }}
                    />

                </div>

                <div className="product-content">

                    <div className="rating">

                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />

                        <span>4.8</span>

                    </div>

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                    <div className="price-section">

                        <span className="price">

                            ₹{product.price}

                        </span>

                        <span className="old-price">

                            ₹99,999

                        </span>

                    </div>

                    <span className="delivery">

                        🚚 Free Delivery

                    </span>

                </div>

            </Link>

            <div className="product-buttons">

                <button
                    className="cart-btn"
                    onClick={handleAddToCart}
                >

                    <FaShoppingCart />

                    &nbsp;Add to Cart

                </button>

                <Link
                    to={`/products/${product.id}`}
                    className="view-btn"
                >

                    <FaEye />

                </Link>

            </div>

        </div>

    );

}

export default ProductCard;