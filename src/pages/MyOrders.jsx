import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE_URL from "../config/api";
import "./MyOrders.css";

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("skinforgeCustomerToken");

    if (!token) {
      navigate("/sign-in", { replace: true });
      return;
    }

    async function fetchOrders() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/customers/orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("skinforgeCustomerToken");
          navigate("/sign-in", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Unable to load your orders.");
        }

        setOrders(Array.isArray(data.orders) ? data.orders : []);
      } catch (err) {
        setError(err.message || "Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [navigate]);

  if (loading) {
    return (
      <section className="my-orders-page">
        <h1>My Orders</h1>
        <p>Loading your orders...</p>
      </section>
    );
  }

  return (
    <section className="my-orders-page">
      <h1>My Orders</h1>

      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}

      {!error && orders.length === 0 && (
        <div className="empty-orders">
          <p>You don't have any orders linked to this account yet.</p>
          <Link to="/shop">Start shopping</Link>
        </div>
      )}

      {orders.length > 0 && (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order._id}>
              <div className="order-card-header">
                <div>
                  <h2>Order #{order._id}</h2>
                  <p>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : "Date unavailable"}
                  </p>
                </div>

                <strong>{order.status || "Pending"}</strong>
              </div>

              <div className="order-items">
                {(order.items || []).map((item, index) => (
                  <div
                    className="order-item"
                    key={`${item.productId}-${index}`}
                  >
                    {item.image && <img src={item.image} alt={item.name} />}

                    <div>
                      <h3>{item.name}</h3>
                      <p>
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="order-total">
                <strong>Total:</strong> ₹{order.totalAmount}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default MyOrders;
