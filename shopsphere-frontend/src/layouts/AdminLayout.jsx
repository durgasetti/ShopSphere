import { Link, Outlet } from "react-router-dom";

function AdminLayout() {

    return (

        <div className="d-flex">

            <div
                style={{
                    width: "250px",
                    minHeight: "100vh",
                    background: "#1E293B",
                    color: "white",
                    padding: "20px"
                }}
            >

                <h2 className="mb-4">

                    ShopSphere

                </h2>

                <hr />

                <div className="d-grid gap-3">

                    <Link
                        className="btn btn-dark"
                        to="/admin"
                    >

                        Dashboard

                    </Link>

                    <Link
                        className="btn btn-dark"
                        to="/admin/products"
                    >

                        Products

                    </Link>

                    <Link
                        className="btn btn-dark"
                        to="#"
                    >

                        Categories

                    </Link>

                    <Link
                        className="btn btn-dark"
                        to="#"
                    >

                        Orders

                    </Link>

                    <Link
                        className="btn btn-dark"
                        to="#"
                    >

                        Users

                    </Link>

                    <Link
                        className="btn btn-dark"
                        to="#"
                    >

                        AI Analytics

                    </Link>

                </div>

            </div>

            <div
                style={{
                    flex: 1,
                    padding: "30px"
                }}
            >

                <Outlet />

            </div>

        </div>

    );

}

export default AdminLayout;