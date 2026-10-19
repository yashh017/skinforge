import { useCart } from "../context/CartContext";
import "./Cart.css";
import { Link } from "react-router-dom";

function Cart() {

    const {
        cart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        getCartTotal
    } = useCart();

    return (
        <section className="cart-page">

            <h1>Your Cart</h1>

            {cart.length === 0 ? (
                <div className="empty-cart">
                    <p>Your cart is empty.</p>
                </div>
            ) : (
                <>
                    {/* CART ITEMS */}
                    <div className="cart-items">

                        {cart.map(item => (
                            <div className="cart-item" key={item.id}>

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className="cart-item-info">

                                    <h3>{item.name}</h3>

                                    <p className="cart-brand">
                                        {item.brand}
                                    </p>

                                    <p className="cart-price">
                                        ₹{item.price}
                                    </p>

                                    <div className="quantity">

                                        <button
                                            onClick={() =>
                                                decreaseQuantity(item.id)
                                            }
                                        >
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                increaseQuantity(item.id)
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() =>
                                            removeFromCart(item.id)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>

                    {/* ORDER SUMMARY GOES HERE */}
                    <div className="cart-summary">

                        <h2>Order Summary</h2>

                        <div className="cart-summary-row">
                            <span>Total</span>
                            <span>₹{getCartTotal()}</span>
                        </div>

                        <Link to="/checkout"
                            className="checkout-btn">
                            Proceed to Checkout
                        </Link>

                    </div>

                </>
            )}

        </section>
    );
}

export default Cart;