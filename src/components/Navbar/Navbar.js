import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 shadow-lg p-4 flex justify-between items-center z-50">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md">
          <span className="font-bold text-xl text-orange-500">VKK</span>
        </div>
        <span className="text-white font-bold text-2xl tracking-wider">
          FrozenFoods
        </span>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-6 text-white font-semibold">
        <li>
          <Link to="/" className="hover:text-yellow-200 transition">
            Home
          </Link>
        </li>
        <li>
          <Link to="/products" className="hover:text-yellow-200 transition">
            Products
          </Link>
        </li>
        <li>
          <Link to="/recipes" className="hover:text-yellow-200 transition">
            Recipes
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-yellow-200 transition">
            About
          </Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-yellow-200 transition">
            Contact
          </Link>
        </li>
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden md:flex space-x-4">
        <Link
          to="/login"
          className="bg-white text-orange-500 font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-yellow-100 transition"
        >
          Sign In
        </Link>
        <Link
          to="/signup"
          className="border border-white text-white font-semibold px-4 py-2 rounded-lg hover:bg-white hover:text-orange-500 transition"
        >
          Sign Up
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button onClick={() => setMobileOpen(!mobileOpen)} className="text-white">
          {mobileOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Links */}
      {mobileOpen && (
        <div className="absolute top-full left-0 w-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 md:hidden flex flex-col items-center py-4 space-y-4 text-white font-semibold">
          <Link to="/" onClick={() => setMobileOpen(false)} className="hover:text-yellow-200 transition">
            Home
          </Link>
          <Link to="/products" onClick={() => setMobileOpen(false)} className="hover:text-yellow-200 transition">
            Products
          </Link>
          <Link to="/recipes" onClick={() => setMobileOpen(false)} className="hover:text-yellow-200 transition">
            Recipes
          </Link>
          <Link to="/about" onClick={() => setMobileOpen(false)} className="hover:text-yellow-200 transition">
            About
          </Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)} className="hover:text-yellow-200 transition">
            Contact
          </Link>
          <div className="flex flex-col space-y-2 mt-2">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="bg-white text-orange-500 font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-yellow-100 transition text-center"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              onClick={() => setMobileOpen(false)}
              className="border border-white text-white font-semibold px-4 py-2 rounded-lg hover:bg-white hover:text-orange-500 transition text-center"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
