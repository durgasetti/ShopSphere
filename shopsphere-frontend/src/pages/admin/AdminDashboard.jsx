import { Link } from "react-router-dom";

function AdminDashboard() {

    return (

        <div className="container mt-5 mb-5">

            <div className="mb-4">

                <h2>
                    Admin Dashboard
                </h2>

                <p className="text-muted">
                    Manage your ShopSphere store
                </p>

            </div>


            <div className="row g-4">

                {/* Products */}

                <div className="col-md-4">

                    <Link
                        to="/admin/products"
                        className="text-decoration-none"
                    >

                        <div className="card shadow h-100">

                            <div className="card-body text-center">

                                <h1>
                                    📦
                                </h1>

                                <h4 className="text-dark">
                                    Products
                                </h4>

                                <p className="text-muted mb-0">
                                    Manage products, prices,
                                    stock and specifications
                                </p>

                            </div>

                        </div>

                    </Link>

                </div>


                {/* Categories */}

                <div className="col-md-4">

                    <Link
                        to="/admin/categories"
                        className="text-decoration-none"
                    >

                        <div className="card shadow h-100">

                            <div className="card-body text-center">

                                <h1>
                                    📂
                                </h1>

                                <h4 className="text-dark">
                                    Categories
                                </h4>

                                <p className="text-muted mb-0">
                                    Add, edit and delete
                                    product categories
                                </p>

                            </div>

                        </div>

                    </Link>

                </div>


                {/* Users */}

                <div className="col-md-4">

                    <div className="card shadow h-100">

                        <div className="card-body text-center">

                            <h1>
                                👥
                            </h1>

                            <h4>
                                Users
                            </h4>

                            <p className="text-muted mb-0">
                                User management
                            </p>

                            <span className="badge bg-secondary mt-2">
                                Coming Soon
                            </span>

                        </div>

                    </div>

                </div>


                {/* Orders */}

                <div className="col-md-4">

                    <div className="card shadow h-100">

                        <div className="card-body text-center">

                            <h1>
                                🛒
                            </h1>

                            <h4>
                                Orders
                            </h4>

                            <p className="text-muted mb-0">
                                Manage customer orders
                            </p>

                            <span className="badge bg-secondary mt-2">
                                Coming Soon
                            </span>

                        </div>

                    </div>

                </div>


                {/* AI Analytics */}

                <div className="col-md-4">

                    <div className="card shadow h-100">

                        <div className="card-body text-center">

                            <h1>
                                🤖
                            </h1>

                            <h4>
                                AI Analytics
                            </h4>

                            <p className="text-muted mb-0">
                                AI-powered store analytics
                            </p>

                            <span className="badge bg-secondary mt-2">
                                Coming Soon
                            </span>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;