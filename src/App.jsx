import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Rider from "./pages/Rider";
import Cart from "./components/Cart"; // 👈 not a page anymore

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  // Dummy add to cart
  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar
        onCartClick={() => setIsCartOpen(true)}
        cartCount={cartItems.length}
      />

      {/* Routes (no /cart here) */}
      <Routes>
        <Route path="/" element={<Home onAddToCart={addToCart} />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/rider" element={<Rider />} />
        <Route
          path="*"
          element={
            <h1 className="text-center text-2xl mt-10">
              404 - Page Not Found
            </h1>
          }
        />
      </Routes>

      {/* Cart Drawer (popup) */}
      {isCartOpen && (
        <Cart
          cartItems={cartItems}
          onClose={() => setIsCartOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
