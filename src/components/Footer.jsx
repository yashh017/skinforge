import "./Footer.css";

function Footer() {
    return (
        <footer>
            <div className="master-footer">

                <div className="about-footer">
                    <a href="/" className="footer-logo">
                        SkinForge
                    </a>

                    <p>
                        Precision-cut premium skins for the devices you love.
                        Designed in India.
                    </p>
                </div>

                <div className="shop-footer">
                    <h3 className="content">Shop</h3>

                    <nav className="footer-links">
                        <a href="/shop">Mobile Skins</a>
                        <a href="/shop">Laptop Skins</a>
                        <a href="/shop">Accessories</a>
                    </nav>
                </div>

                <div className="business-footer">
                    <h3 className="content">Business</h3>

                    <nav className="footer-links">
                        <a href="#">Become a Retailer</a>
                        <a href="/about">About Us</a>
                        <a href="/contact">Contact</a>
                    </nav>
                </div>

                <div className="legal-footer">
                    <h3 className="content">Legal</h3>

                    <nav className="footer-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms & Conditions</a>
                        <a href="/faq">FAQ</a>
                    </nav>
                </div>

            </div>
        </footer>
    );
}

export default Footer;