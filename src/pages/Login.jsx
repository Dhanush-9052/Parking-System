import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {

  const navigate = useNavigate(); // <-- ADD HERE

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      await loginUser(
        email,
        password
      );

      navigate("/dashboard");

    } catch (error) {

      console.error(error);

      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>🚗 Car Parking System</h1>

        <h2>Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p>Don't have an account?</p>

        <Link to="/register">
          Create Account
        </Link>

      </div>

    </div>
  );
}

export default Login;