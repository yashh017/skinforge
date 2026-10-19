import "./Navbar.css";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

function Navbar() {

    const { cart } = useCart();
    const [menuOpen, setMenuOpen] = useState(false);

    const cartCount = cart.reduce(
        (total, items) => total + items.quantity,
        0
    );

    return (
        <header>
            <div className="navbar">
                <div className="container">

                    
                    <Link to="/" className="logo-link">
                        SkinForge
                    </Link>

                    <nav className={`nav-links ${menuOpen ? "menu-open" : ""}`}>
                        <Link to="/shop" onClick={() => setMenuOpen(false)}>
                            Shop
                        </Link>

                        <Link to="/about" onClick={() => setMenuOpen(false)}>
                            About
                        </Link>

                        <Link to="/faq" onClick={() => setMenuOpen(false)}>
                            FAQ
                        </Link>

                        <Link to="/contact" onClick={() => setMenuOpen(false)}>
                            Contact
                        </Link>
                    </nav>

                    <div className="actions">

                        <Link to="/cart" className="cart-link">
                            Cart
                            {cartCount > 0 && (
                                <span className="cart-count">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        
                        <a href="#" className="signin">
                            Sign in
                        </a>

                        <Link to="/shop" className="shop-button">
                            Shop now
                        </Link>

                    </div>

                    <div className="mobile-actions">

                        <Link to="/cart" className="cart-link">
                            Cart
                            {cartCount > 0 && (
                                <span className="cart-count">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        <button
                            className="menu-toggle"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle navigation menu"
                        >
                            ☰
                        </button>

                    </div>

                </div>
            </div>
        </header>
    );
}

export default Navbar;