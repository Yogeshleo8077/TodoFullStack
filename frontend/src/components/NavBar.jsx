import React from "react";
import { Link, useNavigate } from "react-router-dom";

const NavBar = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / App Name */}
        <h1 className="text-xl font-bold text-white tracking-wide cursor-pointer">
          Todo App
        </h1>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {!token && (
            <>
              <Link
                to="/login"
                className="text-white hover:text-indigo-200 transition font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-white text-indigo-600 px-4 py-1.5 rounded-lg font-semibold hover:bg-indigo-100 transition"
              >
                Register
              </Link>
            </>
          )}

          {token && (
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg font-semibold transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
