import "./ProductCard.css";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

    const { addToCart } = useCart();

    return (
        <Link
            to={`/product/${product.id}`}
            className="product"
        >
            <img
                src={product.image}
                alt={product.name}
            />

            <div className="product-info">

                <p className="brand">
                    {product.brand}
                </p>

                <h3>
                    {product.name}
                </h3>

                <p className="price">
                    ₹{product.price}
                </p>

                <button
                    onClick={(e) => {
                        e.preventDefault();
                        addToCart(product);
                    }}
                >
                    Add to Cart
                </button>

            </div>
        </Link>
    );
}

export default ProductCard;