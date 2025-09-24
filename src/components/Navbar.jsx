import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">🍴 FoodieHub</Link>
      </div>

      <div className="nav-links">
        <Link to="/cart">🛒 Cart {cartCount}</Link>
        <Link to="/account">👤 Account</Link>
      </div>
    </nav>
  );
}

export default Navbar;