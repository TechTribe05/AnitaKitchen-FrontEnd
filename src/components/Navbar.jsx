import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaShoppingCart, FaUser, FaMotorcycle, FaBox } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";

function Navbar({ onCartClick, cartCount }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const baseStyle =
    "flex items-center gap-1 px-3 py-1 text-sm rounded-md transition";
  const activeStyle = "bg-black text-white";
  const inactiveStyle = "text-gray-700 hover:bg-gray-100";

  // Handle login/signup
  const handleAuth = (e) => {
    e.preventDefault();

    if (isSignup) {
      const firstname = e.target.firstname.value;
      const lastname = e.target.lastname.value;
      const email = e.target.email.value;
      const phone = e.target.phone.value;
      const password = e.target.password.value;

      setUser({ firstname, lastname, email, phone, password });
      setIsLoggedIn(true);
      setIsSignup(false);
      setShowModal(false);
    } else {
      const username = e.target.username.value;
      const password = e.target.password.value;

      if (
        user &&
        user.firstname.toLowerCase() === username.toLowerCase() &&
        user.password === password
      ) {
        setIsLoggedIn(true);
        setShowModal(false);
      } else {
        alert("Invalid credentials. Please signup first.");
        setIsSignup(true);
      }
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md px-[120px] py-3 flex items-center justify-between z-50">
        {/* Logo */}
        <div className="text-xl font-bold text-red-600">Anita's Kitchen</div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>

        {/* Links */}
        <ul
          className={`md:flex md:items-center md:gap-4 absolute md:static left-0 w-full md:w-auto bg-white md:bg-transparent px-[20px] md:px-0 py-4 md:py-0 transition-all duration-300 ${
            isOpen ? "top-16" : "top-[-490px]"
          }`}
        >
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/orders"
              className={({ isActive }) =>
                `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
              }
            >
              <FaBox size={14} /> Orders
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
              }
            >
              <FaUser size={14} /> Profile
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/rider"
              className={({ isActive }) =>
                `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
              }
            >
              <FaMotorcycle size={14} /> Rider
            </NavLink>
          </li>

          {/* ✅ FIXED: Cart button now opens popup instead of routing */}
          <li>
            <button
              onClick={onCartClick}
              className={`${baseStyle} ${inactiveStyle} relative`}
            >
              <FaShoppingCart size={14} /> Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </li>

          {/* Auth button */}
          <li>
            {!isLoggedIn ? (
              <button
                onClick={() => setShowModal(true)}
                className="bg-black text-white px-3 py-1 rounded"
              >
                Login
              </button>
            ) : (
              <button
                onClick={() => setIsLoggedIn(false)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Logout
              </button>
            )}
          </li>
        </ul>
      </nav>

      {/* Modal (Login / Signup) */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-[350px] shadow-lg">
            <h2 className="text-lg font-bold mb-4 text-center">
              {isSignup ? "Signup" : "Login"}
            </h2>
            <form onSubmit={handleAuth} className="flex flex-col gap-3">
              {isSignup ? (
                <>
                  <input type="text" name="firstname" placeholder="First Name" className="border px-2 py-1 rounded" required />
                  <input type="text" name="lastname" placeholder="Last Name" className="border px-2 py-1 rounded" required />
                  <input type="email" name="email" placeholder="Email" className="border px-2 py-1 rounded" required />
                  <input type="tel" name="phone" placeholder="Phone Number" className="border px-2 py-1 rounded" required />
                  <input type="password" name="password" placeholder="Password" className="border px-2 py-1 rounded" required />
                </>
              ) : (
                <>
                  <input type="text" name="username" placeholder="Username" className="border px-2 py-1 rounded" required />
                  <input type="password" name="password" placeholder="Password" className="border px-2 py-1 rounded" required />
                </>
              )}

              <button type="submit" className="bg-black text-white px-3 py-2 rounded">
                {isSignup ? "Signup" : "Login"}
              </button>
            </form>
            <p
              onClick={() => setIsSignup(!isSignup)}
              className="mt-3 text-sm text-blue-600 underline cursor-pointer text-center"
            >
              {isSignup ? "Already have an account? Login" : "Don’t have an account? Signup"}
            </p>
            <button
              onClick={() => setShowModal(false)}
              className="mt-4 w-full bg-gray-300 text-black px-3 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
