import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import { loginUser } from "../../services/authService";

function Login() {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await loginUser(loginData);

            // Save JWT Token
            localStorage.setItem("token", response.data);

            alert(response.message);

            navigate("/");

        } catch (error) {

            console.error(error);

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Login Failed");
            }

        }
    };

    return (
        <>
            <Navbar />

            <div
                className="container mt-5"
                style={{ maxWidth: "450px" }}
            >

                <div className="card shadow">

                    <div className="card-body">

                        <h2 className="text-center mb-4">
                            Login
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <input
                                type="email"
                                name="email"
                                className="form-control mb-3"
                                placeholder="Email"
                                value={loginData.email}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="password"
                                name="password"
                                className="form-control mb-3"
                                placeholder="Password"
                                value={loginData.password}
                                onChange={handleChange}
                                required
                            />

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                            >
                                Login
                            </button>

                        </form>

                    </div>

                </div>

            </div>
        </>
    );
}

export default Login;