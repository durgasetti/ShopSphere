import { BrowserRouter, Routes, Route } from "react-router-dom";

import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

/* ================= USER ================= */

import Home from "./pages/user/Home";
import Products from "./pages/user/Products";
import ProductDetails from "./pages/user/ProductDetails";
import Cart from "./pages/user/Cart";
import Wishlist from "./pages/user/Wishlist";
import OrderDetails from "./pages/user/OrderDetails";

/* ================= AUTH ================= */

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

/* ================= TEST ================= */

import TestCart from "./pages/TestCart";
import TestOrders from "./pages/TestOrders";

/* ================= ADMIN ================= */

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminCategories from "./pages/admin/AdminCategories";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";
import ProductSpecification from "./pages/admin/ProductSpecification";
import Addresses from "./pages/user/Addresses";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* ================= USER ================= */}

                <Route element={<UserLayout />}>

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/products"
                        element={<Products />}
                    />

                    <Route
                        path="/products/:id"
                        element={<ProductDetails />}
                    />

                    <Route
                        path="/cart"
                        element={<Cart />}
                    />

<Route
    path="/addresses"
    element={<Addresses />}
/>

                    <Route
                        path="/wishlist"
                        element={<Wishlist />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    <Route
                        path="/test-cart"
                        element={<TestCart />}
                    />

                    <Route
                        path="/test-orders"
                        element={<TestOrders />}
                    />

                    {/* Order Details */}

                    <Route
                        path="/orders/:orderId"
                        element={<OrderDetails />}
                    />

                </Route>


                {/* ================= ADMIN ================= */}

                <Route
                    path="/admin"
                    element={<AdminLayout />}
                >

                    {/* Admin Dashboard */}

                    <Route
                        index
                        element={<AdminDashboard />}
                    />


                    {/* Admin Products */}

                    <Route
                        path="products"
                        element={<AdminProducts />}
                    />


                    {/* Admin Categories */}

                    <Route
                        path="categories"
                        element={<AdminCategories />}
                    />


                    {/* Add Product */}

                    <Route
                        path="products/add"
                        element={<AddProduct />}
                    />


                    {/* Edit Product */}

                    <Route
                        path="products/:id/edit"
                        element={<EditProduct />}
                    />


                    {/* Product Specifications */}

                    <Route
                        path="products/:id/specification"
                        element={<ProductSpecification />}
                    />

                </Route>

            </Routes>

        </BrowserRouter>

    );

}

export default App;