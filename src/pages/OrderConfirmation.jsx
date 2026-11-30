import  API_BASE_URL  from "../config/api";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./OrderConfirmation.css";

function OrderConfirmation() {
    const { orderId } = useParams();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchOrder() {
            try {
                const token = new URLSearchParams(
                    window.location.search
                ).get("token");

                if (!token) {
                    throw new Error("Invalid order confirmation link");
                }

                const response = await fetch(
                    `${API_BASE_URL}/api/orders/${orderId}/confirmation?token=${encodeURIComponent(token)}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch order");
                }

                setOrder(data.order);
            } catch (error) {
                console.error("Failed to fetch order:", error);
                setError("Unable to load your order.");
            } finally {
                setLoading(false);
            }
        }

        fetchOrder();
    }, [orderId]);

    if (loading) {
        return (
            <section className="confirmation-page">
                <div className="confirmation-card">
                    <h1>Loading your order...</h1>
                </div>
            </section>
        );
    }

    if (error || !order) {
        return (
            <section className="confirmation-page">
                <div className="confirmation-card">
                    <h1>Order Not Found</h1>
                    <p>{error}</p>

                    <Link
                        to="/shop"
                        className="continue-shopping-btn"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="confirmation-page">
            <div className="confirmation-card">

                <div className="success-icon">✓</div>

                <h1>Order Placed Successfully!</h1>

                <p>
                    Thank you for shopping with SkinForge.
                </p>

                <div className="order-details">

                    <p>
                        <strong>Order ID:</strong>{" "}
                        {order._id}
                    </p>

                    <p>
                        <strong>Status:</strong>{" "}
                        {order.status}
                    </p>

                    <p>
                        <strong>Total:</strong>{" "}
                        ₹{order.totalAmount}
                    </p>

                </div>

                <h3>Items</h3>

                <div className="confirmation-items">
                    {order.items.map((item) => (
                        <div
                            className="confirmation-item"
                            key={item.productId}
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                            />

                            <div>
                                <h4>{item.name}</h4>

                                <p>
                                    ₹{item.price} × {item.quantity}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <Link
                    to="/shop"
                    className="continue-shopping-btn"
                >
                    Continue Shopping
                </Link>

            </div>
        </section>
    );
}

export default OrderConfirmation;