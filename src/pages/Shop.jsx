import API_BASE_URL from "../config/api";
import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import "./Shop.css";
import { useCart } from "../context/CartContext";

function Shop() {
    const { cart } = useCart();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchKeyword, setSearchKeyword] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedBrand, setSelectedBrand] = useState("All");
    const [sortOption, setSortOption] = useState("newest");

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/products`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to fetch products"
                    );
                }

                setProducts(
                    data.map(product => ({
                        ...product,
                        id: product.productId
                    }))
                );

            } catch (error) {
                console.error("Failed to fetch products:", error);
                setError("Unable to load products.");
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    let filteredProducts = products.filter(product => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchKeyword.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesBrand =
            selectedBrand === "All" ||
            product.brand === selectedBrand;

        return matchesSearch && matchesCategory && matchesBrand;
    });

    if (sortOption === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (loading) {
        return (
            <section className="shop-page">
                <h2>Loading products...</h2>
            </section>
        );
    }

    if (error) {
        return (
            <section className="shop-page">
                <h2>{error}</h2>
            </section>
        );
    }

    return (
        <main>

            <section className="shop-hero">
                <h1>Shop</h1>
                <p>Choose the perfect skin for your device.</p>
            </section>

            <section className="toolbar">

                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchKeyword}
                        onChange={(e) =>
                            setSearchKeyword(e.target.value)
                        }
                    />
                </div>

                <p className="product-count">
                    {filteredProducts.length} Products
                </p>

                <div className="sort-box">
                    <select
                        value={sortOption}
                        onChange={(e) =>
                            setSortOption(e.target.value)
                        }
                    >
                        <option value="newest">Newest</option>
                        <option value="low-high">
                            Price: Low to High
                        </option>
                        <option value="high-low">
                            Price: High to Low
                        </option>
                    </select>
                </div>

            </section>

            <section className="main-shop">

                <div className="catalog">

                    <h4 className="catalog-subheading">
                        Category
                    </h4>

                    <div className="catalog-list category-list">

                        <button
                            className={`catalog-btn ${
                                selectedCategory === "All"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                setSelectedCategory("All")
                            }
                        >
                            All
                        </button>

                        <button
                            className={`catalog-btn ${
                                selectedCategory === "Accessories"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                setSelectedCategory("Accessories")
                            }
                        >
                            Accessories
                        </button>

                        <button
                            className={`catalog-btn ${
                                selectedCategory === "Carbon Series"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                setSelectedCategory("Carbon Series")
                            }
                        >
                            Carbon Series
                        </button>

                        <button
                            className={`catalog-btn ${
                                selectedCategory === "Color"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                setSelectedCategory("Color")
                            }
                        >
                            Color
                        </button>

                    </div>

                    <h4 className="catalog-subheading">
                        Brands
                    </h4>

                    <div className="catalog-list brand-list">

                        <button
                            className={`catalog-btn ${
                                selectedBrand === "All"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                setSelectedBrand("All")
                            }
                        >
                            All
                        </button>

                        <button
                            className={`catalog-btn ${
                                selectedBrand === "Apple"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                setSelectedBrand("Apple")
                            }
                        >
                            Apple
                        </button>

                        <button
                            className={`catalog-btn ${
                                selectedBrand === "Google"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                setSelectedBrand("Google")
                            }
                        >
                            Google
                        </button>

                        <button
                            className={`catalog-btn ${
                                selectedBrand === "Nothing"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                setSelectedBrand("Nothing")
                            }
                        >
                            Nothing
                        </button>

                    </div>

                </div>

                <div className="product-grid">

                    {filteredProducts.length === 0 ? (
                        <div className="no-products">
                            <h2>No products found</h2>
                            <p>
                                Try another search or change your filters.
                            </p>
                        </div>
                    ) : (
                        filteredProducts.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))
                    )}

                </div>

            </section>

        </main>
    );
}

export default Shop;