import { Routes, Route } from "react-router-dom";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Product from "./pages/Product";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./Contact";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/product/:id" element={<Product />} />
                <Route path="/about" element={<About />} />
                <Route path="/FAQ" element={<FAQ />} />   
                <Route path="/Contact" element={<Contact />} />

                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />
                <Route path="/admin"
                    element={
                        <ProtectedAdminRoute>
                            <Admin />
                        </ProtectedAdminRoute>
                    }
                />             
                <Route
                    path="/checkout"
                    element={<Checkout />}
                />
                <Route path="/order-confirmation/:orderId"
                    element={<OrderConfirmation />}/>
            </Routes>

            <Footer />
        </>
    );
}

export default App;