import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import {
    FaShoppingCart,
    FaHeart,
    FaRobot,
    FaSearch,
    FaUserCircle,
    FaStore
} from "react-icons/fa";

import "../../styles/Navbar.css";
import AIAssistant from "../ai/AIAssistant";

function Navbar() {

    const navigate = useNavigate();

    const [isAIOpen, setIsAIOpen] = useState(false);

    const token = localStorage.getItem("token");

    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/login");

    };

    return (

        <>

            <header className="navbar-wrapper">

                <div className="navbar-top">

                    <div className="navbar-logo">

                        <Link
                            to="/"
                            className="logo"
                        >

                            <FaStore className="logo-icon" />

                            <div>

                                <h3>ShopSphere</h3>

                                <span>Smart Shopping Powered by AI</span>

                            </div>

                        </Link>

                    </div>

                    <div className="navbar-search">

                        <input
                            type="text"
                            placeholder="Search Products, Brands and Categories..."
                        />

                        <button>

                            <FaSearch />

                        </button>

                    </div>

                    <div className="navbar-actions">

                        {/* Wishlist */}

                        <Link
                            to="/wishlist"
                            className="icon-btn"
                            title="Wishlist"
                        >

                            <FaHeart />

                        </Link>

                        {/* Cart */}

                        <Link
                            to="/cart"
                            className="icon-btn cart-btn"
                            title="Cart"
                        >

                            <FaShoppingCart />

                            <span className="cart-badge">

                                3

                            </span>

                        </Link>

                        {/* AI Assistant */}

                        <button
                            className="ai-btn"
                            onClick={() => setIsAIOpen(true)}
                        >

                            <FaRobot />

                            AI Assistant

                        </button>

                        {/* Login / Logout */}

                        {

                            token ?

                                (

                                    <button
                                        className="login-btn"
                                        onClick={handleLogout}
                                    >

                                        <FaUserCircle />

                                        Logout

                                    </button>

                                )

                                :

                                (

                                    <Link
                                        to="/login"
                                        className="login-btn"
                                    >

                                        <FaUserCircle />

                                        Login

                                    </Link>

                                )

                        }

                    </div>

                </div>

                <nav className="menu-bar">

                    <Link to="/">Home</Link>

                    <Link to="/products">Products</Link>

                    <Link to="/wishlist">Wishlist</Link>

                    <Link>Categories</Link>

                    <Link>Today's Deals</Link>

                    <Link>New Arrivals</Link>

                    <Link>Customer Support</Link>

                </nav>

            </header>

            <AIAssistant
                isOpen={isAIOpen}
                onClose={() => setIsAIOpen(false)}
            />

        </>

    );

}

export default Navbar;