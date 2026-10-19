import { Link } from "react-router-dom";
import { products } from "../data/products";

import "./Home.css";

function Home() {

    const featuredProducts = products.slice(0, 5);

    return (
        <main>

            {/* HERO */}

            <section className="hero">

                <div className="hero-container">

                    <h1>
                        Skins that feel engineered
                    </h1>

                    <p>
                        Precision-cut, residue-free skins for the
                        phones, laptops and cameras you actually use.
                        Retail or wholesale — built for both.
                    </p>

                    <div className="hero-btn">

                        <Link
                            to="/shop"
                            className="shop-the-collection-btn"
                        >
                            Shop the Collection
                        </Link>

                        <button className="retailer-btn">
                            Become a retailer
                        </button>

                    </div>

                </div>

                <div className="hero-image">

                    <img
                        src="/images/Iphone13Carbon.jpg"
                        alt="iPhone Carbon Skin"
                    />

                </div>

            </section>


            {/* NEW ARRIVALS */}

            <section className="new-arrival">

                <div className="feature-heading">
                    <h1 className="style-feature-heading">
                        Arrivals
                    </h1>
                </div>

                <div className="feature-heading-content">
                    Hand-picked finishes shipping now.
                </div>

            </section>


            <section className="display-new-arrival">

                <div className="skin-list">

                    {featuredProducts.map(product => (

                        <Link
                            to={`/product/${product.id}`}
                            className="product"
                            key={product.id}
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

                            </div>

                        </Link>

                    ))}

                </div>

            </section>


            {/* RETAILER */}

            <section className="become-retailer">

                <div className="retailer-text">

                    <h4>
                        For Retailers
                    </h4>

                    <h1>
                        Wholesale pricing.
                        Zero MOQ headaches.
                    </h1>

                    <p>
                        Get instant access to our wholesale catalog
                        once your shop is verified. Bulk pricing,
                        dedicated support, and invoice downloads —
                        built in.
                    </p>

                    <button className="collection2-btn">
                        Apply Now
                    </button>

                </div>


                <div className="retailer-stats">

                    <div className="stat-card">
                        <h1 className="card-heading">
                            Up to 50%
                        </h1>

                        <p className="card-para">
                            off MRP for verified retailers
                        </p>
                    </div>


                    <div className="stat-card">
                        <h1 className="card-heading">
                            24 hr
                        </h1>

                        <p className="card-para">
                            average approval time
                        </p>
                    </div>


                    <div className="stat-card">
                        <h1 className="card-heading">
                            6+
                        </h1>

                        <p className="card-para">
                            supported brands
                        </p>
                    </div>


                    <div className="stat-card">
                        <h1 className="card-heading">
                            GST
                        </h1>

                        <p className="card-para">
                            invoicing included
                        </p>
                    </div>

                </div>

            </section>

        </main>
    );
}

export default Home;