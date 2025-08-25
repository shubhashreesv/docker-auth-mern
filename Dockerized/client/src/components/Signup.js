import React, { useState } from "react";
import { Link } from "react-router-dom";

const SignUp = () => {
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
    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "Signup failed");
      return;
    }

    setError("");
    alert("Account created successfully!");
    setEmail("");
    setPassword("");
  } catch (err) {
    setError("Something went wrong. Please try again.");
  }
};


  return (
    <div
      className="flex justify-center items-center min-h-screen px-4"
      style={{
        backgroundImage: "url('/images/bg-2.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Left Info Section */}
      <div className="hidden lg:flex flex-1 justify-center items-center">
        <div className="bg-black bg-opacity-50 px-10 py-12 rounded-2xl text-center shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out max-w-md">
          <h2 className="text-4xl font-bold text-white">Join Us!</h2>
          <p className="mt-4 text-lg text-gray-200">Already have an account?</p>
          <Link
            to="/Login"
            className="mt-3 inline-block text-blue-400 hover:text-blue-200 font-semibold"
          >
            Click here to log in
          </Link>
        </div>
      </div>

      {/* Right Signup Form */}
      <div className="flex-1 flex justify-center items-center">
        <div className="bg-black bg-opacity-60 w-full max-w-md px-8 py-10 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out">
          <h2 className="text-3xl font-bold text-center text-white">Sign Up</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-gray-300 mb-1">Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-gray-300 mb-1">Password</label>
              <input
                type="password"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>

            {/* Error Message */}
            {error && <p className="text-red-400 text-sm">{error}</p>}

            {/* Signup Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Sign Up
              </button>
            </div>
          </form>

          {/* Extra link */}
          <p className="text-gray-300 text-sm text-center mt-4">
            By signing up, you agree to our{" "}
            <span className="text-blue-400 hover:underline cursor-pointer">
              Terms & Privacy Policy
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
