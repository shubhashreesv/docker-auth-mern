import React, { useState } from "react";
import "./Login.css";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Both fields are required!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        // ❌ invalid credentials or server error
        setError(data.message || "Invalid credentials!");
        return;
      }

      // ✅ Login success
      localStorage.setItem("token", data.token); // save JWT token
      setError("");
      alert("Login successful!");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen px-4"
      style={{
        backgroundImage: "url('/images/bg-1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Left Info Section */}
      <div className="hidden lg:flex flex-1 justify-center items-center">
        <div className="bg-black bg-opacity-50 px-10 py-12 rounded-2xl text-center shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out max-w-md">
          <h2 className="text-4xl font-bold text-white">Welcome!</h2>
          <p className="mt-4 text-lg text-gray-200">Don’t have an account?</p>
          <Link
            to="/Signup"
            className="mt-3 inline-block text-blue-400 hover:text-blue-200 font-semibold"
          >
            Click here to create one
          </Link>
        </div>
      </div>

      {/* Right Login Form */}
      <div className="flex-1 flex justify-center items-center">
        <div className="bg-black bg-opacity-60 px-10 py-12 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out w-full max-w-md">
          <h2 className="text-3xl font-bold text-center text-white">Login</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Email Input */}
            <div className="flex items-center space-x-3">
              <img src="/images/mail.png" alt="Mail Icon" className="w-6 h-6" />
              <input
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>

            {/* Password Input */}
            <div className="flex items-center space-x-3">
              <img
                src="/images/padlock.png"
                alt="Password Icon"
                className="w-6 h-6"
              />
              <input
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>

            {/* Error Message */}
            {error && <p className="text-red-400 text-sm">{error}</p>}

            {/* Login Button */}
            <div className="flex justify-center">
              <button
                className="w-full bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                type="submit"
              >
                Login
              </button>
            </div>
          </form>

          {/* Extra links */}
          <p className="text-gray-300 text-sm text-center mt-4">
            Forgot your password?{" "}
            <span className="text-blue-400 hover:underline cursor-pointer">
              Reset here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
