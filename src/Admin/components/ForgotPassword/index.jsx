import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Password reset instructions sent to your email!");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-400 via-blue-300 to-teal-700">

      <div className="w-full max-w-lg bg-white shadow-xl rounded-2xl p-10">
        
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <img
            src="https://img.freepik.com/premium-vector/ecommerce-shopping-cart-icon_1178600-10498.jpg?semt=ais_hybrid&w=740&q=80"
            alt="logo"
            className="h-30"
          />
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-3">
          Forgot your password?
        </h2>

        <p className="text-center text-gray-600 mb-8 text-sm">
          We’ll email instructions on how to reset it
        </p>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <input
              type="email"
              placeholder="your-email@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 
              focus:border-blue-500 focus:ring-2 focus:ring-blue-300 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gray-800 text-white font-semibold py-3 rounded-lg hover:bg-black transition"
          >
            Email password reset
          </button>
        </form>

        {/* Footer Links */}
        <div className="flex justify-center gap-4 text-xs text-gray-500 mt-6">
          <Link to="#" className="hover:underline">Help</Link>
          <Link to="#" className="hover:underline">Privacy</Link>
          <Link to="#" className="hover:underline">Terms</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
