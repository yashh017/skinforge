import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";

import "./Product.css";

function Product() {

    const { id } = useParams();
    const { addToCart } = useCart();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return (
            <main className="product-page">
                <h1>Product not found</h1>

                <Link to="/shop">
                    Back to Shop
                </Link>
            </main>
        );
    }

    return (
        <main className="product-page">

            <div className="item-container">

                <div className="item-image">
                    <img
                        src={product.image}
                        alt={product.name}
                    />
                </div>

                <div className="item-info">

                    <p className="brand">
                        {product.brand}
                    </p>

                    <h1>{product.name}</h1>

                    <p className="price">
                        ₹{product.price}
                    </p>

                    <p className="description">
                        {product.description}
                    </p>

                    <button
                        className="add-cart-btn"
                        onClick={() => addToCart(product)}
                    >
                        Add to Cart
                    </button>

                    <Link
                        to="/shop"
                        className="back-shop"
                    >
                        ← Back to Shop
                    </Link>

                </div>

            </div>

        </main>
    );
}

export default Product;