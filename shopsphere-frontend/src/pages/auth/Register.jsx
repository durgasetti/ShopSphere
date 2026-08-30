import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import { registerUser } from "../../services/authService";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await registerUser(user);

            alert(response.message);

            navigate("/");

        } catch (error) {

            console.error(error);

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Registration Failed");
            }

        }
    };

    return (
        <>
            <Navbar />

            <div className="container mt-5" style={{ maxWidth: "500px" }}>

                <div className="card shadow">

                    <div className="card-body">

                        <h2 className="text-center mb-4">
                            Register
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <input
                                type="text"
                                name="firstName"
                                className="form-control mb-3"
                                placeholder="First Name"
                                value={user.firstName}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="lastName"
                                className="form-control mb-3"
                                placeholder="Last Name"
                                value={user.lastName}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                className="form-control mb-3"
                                placeholder="Email"
                                value={user.email}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="password"
                                name="password"
                                className="form-control mb-3"
                                placeholder="Password"
                                value={user.password}
                                onChange={handleChange}
                                required
                            />

                            <button
                                type="submit"
                                className="btn btn-success w-100"
                            >
                                Register
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </>
    );
}

export default Register;