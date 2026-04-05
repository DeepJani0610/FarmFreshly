import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartDrawer from "../CartDrawer/CartDrawer";
import "./Navbar.css";

const Navbar = () => {
  const { totalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <span className="logo-leaf">🌿</span>
            <span className="logo-text">FarmFreshly</span>
          </Link>

          {/* Desktop links */}
          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["/ →Home", "/shop →Shop", "/about →About"].map((item) => {
              const [path, label] = item.split("→");
              return (
                <li key={label}>
                  <NavLink
                    to={path.trim()}
                    end={path.trim() === "/"}
                    className={({ isActive }) =>
                      "nav-link" + (isActive ? " active" : "")
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          {/* Right actions */}
          <div className="nav-actions">
            <button
              className="cart-btn"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
              id="cart-toggle-btn"
            >
              <span className="cart-icon">🛒</span>
              <span className="cart-label">Cart</span>
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </button>

            {/* Hamburger */}
            <button
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`ham-line ${menuOpen ? "open" : ""}`} />
              <span className={`ham-line ${menuOpen ? "open" : ""}`} />
              <span className={`ham-line ${menuOpen ? "open" : ""}`} />
            </button>
          </div>
        </div>
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Navbar;
