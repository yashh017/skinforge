import  API_BASE_URL  from "../config/api";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import "./Checkout.css";
import { useNavigate } from "react-router-dom";

function Checkout() {

    const navigate = useNavigate();

    const {
        cart,
        getCartTotal,
        setCart
    } = useCart();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: ""
    });

    function handleChange(event) {

        const { id, value } = event.target;

        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const orderData = {
            customer: {
                name: event.target.name.value,
                email: event.target.email.value,
                phone: event.target.phone.value,
                address: event.target.address.value,
                city: event.target.city.value,
                state: event.target.state.value,
                pincode: event.target.pincode.value
            },

            items: cart.map(item => ({
                productId: item.id,
                quantity: item.quantity
            }))
        };

        try {
            const response = await fetch(`${API_BASE_URL}/api/orders`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(orderData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to place order");
            }

            console.log("Order saved:", data.order);

            setCart([]);

            navigate(
                `/order-confirmation/${data.order._id}?token=${data.confirmationToken}`
            );

        } catch (error) {
            console.error("Order failed:", error);

            alert("Something went wrong while placing your order.");
        }
    }

    if (cart.length === 0) {
        return (
            <section className="checkout-page">

                <div className="checkout-form">

                    <h2>Your cart is empty</h2>

                    <p>
                        Add some products before proceeding to checkout.
                    </p>

                    <button
                        className="place-order-btn"
                        onClick={() => navigate("/shop")}
                    >
                        Go to Shop
                    </button>

                </div>

            </section>
        );
    }

    return (
        <section className="checkout-page">

            <div className="checkout-form">

                <h2>Checkout</h2>

                <form onSubmit={handleSubmit}>

                    <label htmlFor="name">
                        Name
                    </label>

                    <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />


                    <label htmlFor="email">
                        Email
                    </label>

                    <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />


                    <label htmlFor="phone">
                        Phone
                    </label>

                    <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />


                    <label htmlFor="address">
                        Address
                    </label>

                    <input
                        type="text"
                        id="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />


                    <label htmlFor="city">
                        City
                    </label>

                    <input
                        type="text"
                        id="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />


                    <label htmlFor="state">
                        State
                    </label>

                    <input
                        type="text"
                        id="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                    />


                    <label htmlFor="pincode">
                        Pincode
                    </label>

                    <input
                        type="text"
                        id="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        required
                    />


                    <button
                        type="submit"
                        className="place-order-btn"
                    >
                        Place Order
                    </button>

                </form>

            </div>


            <div className="order-summary">

                <h2>Your Order</h2>

                {cart.map(item => (

                    <div
                        className="checkout-item"
                        key={item.id}
                    >

                        <img
                            src={item.image}
                            alt={item.name}
                        />

                        <div>

                            <h3>
                                {item.name}
                            </h3>

                            <p>
                                ₹{item.price} × {item.quantity}
                            </p>

                        </div>

                    </div>

                ))}


                <div className="checkout-total">

                    <span>
                        Total
                    </span>

                    <span>
                        ₹{getCartTotal()}
                    </span>

                </div>

            </div>

        </section>
    );
}

export default Checkout;