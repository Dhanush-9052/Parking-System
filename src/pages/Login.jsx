import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { FaEnvelope, FaLock, FaParking } from "react-icons/fa";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await loginUser(email, password);
      navigate("/dashboard");
    } catch (error) {
      alert("Invalid Email or Password");
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-100 p-6 relative overflow-hidden">

    {/* Background */}
    <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-200 blur-3xl opacity-30"></div>
    <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-cyan-200 blur-3xl opacity-30"></div>

    {/* Top Right Dots */}
    <div className="absolute top-10 right-10 grid grid-cols-4 gap-3 opacity-70">
      {Array.from({ length: 16 }).map((_, i) => (
        <span key={i} className="w-2 h-2 rounded-full bg-blue-300"></span>
      ))}
    </div>

    {/* Bottom Left Dots */}
    <div className="absolute bottom-10 left-10 grid grid-cols-4 gap-3 opacity-70">
      {Array.from({ length: 16 }).map((_, i) => (
        <span key={i} className="w-2 h-2 rounded-full bg-blue-300"></span>
      ))}
    </div>

    {/* Login Card */}
    <div className="relative w-full max-w-lg rounded-3xl border border-white bg-white/90 backdrop-blur-md shadow-[0_25px_80px_rgba(15,23,42,0.18)] p-10">

      {/* Logo */}
      <div className="flex justify-center mb-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 shadow-lg flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
            <FaParking className="text-white text-3xl" />
          </div>
        </div>
      </div>

      {/* Heading */}
      <h1 className="text-center text-5xl font-bold text-slate-800">
        Welcome Back
      </h1>

      <p className="mt-2 mb-8 text-center text-gray-500">
        Sign in to continue to Smart Parking
      </p>

      <form onSubmit={handleLogin} className="space-y-5">

        {/* Email */}
        <div className="relative">
          <FaEnvelope
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            autoComplete="off"
            style={{
              paddingLeft: "52px",
              paddingRight: "16px",
              height: "54px",
            }}
            className="block w-full rounded-xl border border-gray-300 bg-gray-50 text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <FaLock
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="off"
            style={{
              paddingLeft: "52px",
              paddingRight: "16px",
              height: "54px",
            }}
            className="block w-full rounded-xl border border-gray-300 bg-gray-50 text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          className="w-full h-14 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
        >
          Login
        </button>

      </form>

      <div className="flex items-center my-8">
        <div className="flex-1 h-px bg-gray-300"></div>
        <span className="mx-4 text-sm text-gray-400">OR</span>
        <div className="flex-1 h-px bg-gray-300"></div>
      </div>

      <div className="text-center">
        <span className="text-gray-500">
          Don't have an account?
        </span>

        <Link
          to="/register"
          className="ml-2 font-semibold text-blue-600 hover:text-blue-700 hover:underline"
        >
          Create Account →
        </Link>
      </div>

    </div>
  </div>
);
}

export default Login;