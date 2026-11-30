import  API_BASE_URL  from "../config/api";
import { useEffect, useState } from "react";
import "./Admin.css";



function Admin() {
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [productsLoading, setProductsLoading] = useState(true);
    const [error, setError] = useState("");
    const [productsError, setProductsError] = useState("");

    const [showAddProduct, setShowAddProduct] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const [productFormError, setProductFormError] = useState("");
    const [savingProduct, setSavingProduct] = useState(false);

    const [imagePreviewError, setImagePreviewError] = useState(false);

    const [selectedOrder, setSelectedOrder] = useState(null);

    const [imageUploading, setImageUploading] = useState(false);
    const [imageUploadError, setImageUploadError] = useState("");

    const [orderSearch, setOrderSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const [newProduct, setNewProduct] = useState({
        productId: "",
        name: "",
        brand: "",
        category: "",
        price: "",
        image: "",
        rating: "",
        description: ""
    });

    const filteredOrders = orders.filter((order) => {
        const search = orderSearch.trim().toLowerCase();

        const matchesSearch =
            order._id.toLowerCase().includes(search) ||
            order.customer.name.toLowerCase().includes(search) ||
            order.customer.email.toLowerCase().includes(search);

        const matchesStatus =
            statusFilter === "All" ||
            order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });
    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
        order => order.status === "Pending"
    ).length;

    const processingOrders = orders.filter(
        order => order.status === "Processing"
    ).length;

    const shippedOrders = orders.filter(
        order => order.status === "Shipped"
    ).length;

    const deliveredOrders = orders.filter(
        order => order.status === "Delivered"
    ).length;

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        window.location.href = "/admin/login";
    };

    async function fetchOrders() {
        try {
            const token = localStorage.getItem("adminToken");

            const response = await fetch(
                `${API_BASE_URL}/api/orders`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.status === 401) {
                localStorage.removeItem("adminToken");
                window.location.href = "/admin/login";
                return;
            }
            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to fetch orders"
                );
            }

            setOrders(data.orders);

        } catch (error) {
            console.error("Failed to fetch orders:", error);
            setError("Unable to load orders.");
        } finally {
            setLoading(false);
        }
    }

    async function fetchProducts() {
        try {
            const response = await fetch(
                `${API_BASE_URL}/api/products`,
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to fetch products"
                );
            }

            setProducts(data);
        } catch (error) {
            console.error(
                "Failed to fetch products:",
                error
            );

            setProductsError(
                "Unable to load products."
            );
        } finally {
            setProductsLoading(false);
        }
    }
    async function deleteProduct(productId) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) {
            return;
        }

        try {
            const token = localStorage.getItem("adminToken");

            const response = await fetch(
                `${API_BASE_URL}/api/products/${productId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.status === 401) {
                localStorage.removeItem("adminToken");
                window.location.href = "/admin/login";
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to delete product"
                );
            }

            // Remove the deleted product from the UI
            setProducts((prevProducts) =>
                prevProducts.filter(
                    (product) => product.productId !== productId
                )
            );
        } catch (error) {
            console.error("Failed to delete product:", error);
            alert("Failed to delete product.");
        }
    }
    function handleEditProduct(product) {
        setEditingProduct(product);

        setNewProduct({
            productId: product.productId,
            name: product.name,
            brand: product.brand,
            category: product.category,
            price: product.price,
            image: product.image,
            rating: product.rating,
            description: product.description
        });

        setShowAddProduct(true);
    }

    async function saveProduct(e) {
        e.preventDefault();

        setProductFormError("");

        const productId = Number(newProduct.productId);
        const price = Number(newProduct.price);
        const rating = Number(newProduct.rating);

        if (!Number.isInteger(productId) || productId <= 0) {
            setProductFormError(
                "Product ID must be a positive whole number."
            );
            return;
        }

        if (!newProduct.name.trim()) {
            setProductFormError("Product name is required.");
            return;
        }

        if (!newProduct.brand.trim()) {
            setProductFormError("Brand is required.");
            return;
        }

        if (!newProduct.category.trim()) {
            setProductFormError("Category is required.");
            return;
        }

        if (!Number.isFinite(price) || price <= 0) {
            setProductFormError(
                "Price must be greater than 0."
            );
            return;
        }

        if (!newProduct.image.trim()) {
            setProductFormError("Image path is required.");
            return;
        }

        if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
            setProductFormError(
                "Rating must be between 0 and 5."
            );
            return;
        }

        if (!newProduct.description.trim()) {
            setProductFormError(
                "Description is required."
            );
            return;
        }

        setSavingProduct(true);

        try {
            const token = localStorage.getItem("adminToken");

            const url = editingProduct
                ? `${API_BASE_URL}/api/products/${editingProduct.productId}`
                : `${API_BASE_URL}/api/products`;

            const method = editingProduct
                ? "PATCH"
                : "POST";

            const response = await fetch(
                url,
                {
                    method,
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        productId,
                        name: newProduct.name.trim(),
                        brand: newProduct.brand.trim(),
                        category: newProduct.category.trim(),
                        price,
                        image: newProduct.image.trim(),
                        rating: newProduct.rating === ""
                            ? 0
                            : rating,
                        description: newProduct.description.trim()
                    })
                }
            );

            const data = await response.json();

            if (response.status === 401) {
                localStorage.removeItem("adminToken");
                window.location.href = "/admin/login";
                return;
            }

            if (response.status === 409) {
                setProductFormError(
                    data.message || "Product ID already exists."
                );
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to save product"
                );
            }

            // Add the newly created product to the UI
            if (editingProduct) {

                setProducts((prevProducts) =>
                    prevProducts.map((product) =>
                        product.productId === editingProduct.productId
                            ? data.product
                            : product
                    )
                );

            } else {

                setProducts((prevProducts) => [
                    ...prevProducts,
                    data.product
                ]);
            }

            // Reset the form
            setNewProduct({
                productId: "",
                name: "",
                brand: "",
                category: "",
                price: "",
                image: "",
                rating: "",
                description: ""
            });

            // Close the form
            setShowAddProduct(false);
            setEditingProduct(null);

        } catch (error) {
            console.error(
                "Failed to save product:",
                error
            );

            setProductFormError(
                error.message || "Failed to save product."
            );
        } finally {
            setSavingProduct(false);
        }
    }
    useEffect(() => {
        fetchOrders();
        fetchProducts();
    }, []);

    async function updateStatus(orderId, status) {
        try {
            const token = localStorage.getItem("adminToken");

            const response = await fetch(
                `${API_BASE_URL}/api/orders/${orderId}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ status })
                }
            );

            const data = await response.json();

            if (response.status === 401) {
                localStorage.removeItem("adminToken");
                window.location.href = "/admin/login";
                return;
            }
            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to update status"
                );
            }

            setOrders(prevOrders =>
                prevOrders.map(order =>
                    order._id === orderId
                        ? data.order
                        : order
                )
            );

        } catch (error) {
            console.error(
                "Failed to update order status:",
                error
            );

            alert("Failed to update order status.");
        }
    }
    async function handleImageUpload(e) {
        const file = e.target.files[0];

        if (!file) {
            return;
        }

        setImageUploadError("");
        setImagePreviewError(false);

        if (!file.type.startsWith("image/")) {
            setImageUploadError("Please select an image file.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setImageUploadError(
                "Image must be smaller than 5 MB."
            );
            return;
        }

        setImageUploading(true);

        try {
            const token = localStorage.getItem("adminToken");

            const formData = new FormData();
            formData.append("image", file);

            const response = await fetch(
                `${API_BASE_URL}/api/products/upload-image`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: formData
                }
            );

            const data = await response.json();

            if (response.status === 401) {
                localStorage.removeItem("adminToken");
                window.location.href = "/admin/login";
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to upload image."
                );
            }

            setNewProduct((prevProduct) => ({
                ...prevProduct,
                image: data.imageUrl
            }));

        } catch (error) {
            console.error(
                "Failed to upload product image:",
                error
            );

            setImageUploadError(
                error.message || "Failed to upload image."
            );
        } finally {
            setImageUploading(false);
        }
    }

    if (loading) {
        return (
            <section className="admin-page">
                <h1>Loading orders...</h1>
            </section>
        );
    }

    if (error) {
        return (
            <section className="admin-page">
                <h1>{error}</h1>
            </section>
        );
    }

    return (
        <main className="admin-page">

            <div className="admin-header">
                <div className="admin-header-top">
                    <p className="admin-eyebrow">
                        SKINFORGE ADMIN
                    </p>

                    <h1>Orders</h1>

                    <p>
                        Manage customer orders and update
                        their status.
                    </p>

                    <button
                        className="admin-logout-button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>

                <div className="admin-stats">

                    <div className="admin-stat total">
                        <span>Total Orders</span>
                        <strong>{totalOrders}</strong>
                    </div>

                    <div className="admin-stat pending">
                        <span>Pending</span>
                        <strong>{pendingOrders}</strong>
                    </div>

                    <div className="admin-stat processing">
                        <span>Processing</span>
                        <strong>{processingOrders}</strong>
                    </div>

                    <div className="admin-stat shipped">
                        <span>Shipped</span>
                        <strong>{shippedOrders}</strong>
                    </div>

                    <div className="admin-stat delivered">
                        <span>Delivered</span>
                        <strong>{deliveredOrders}</strong>
                    </div>

                </div>
            </div>

            <div className="orders-toolbar">
                <input
                    type="text"
                    className="orders-search"
                    placeholder="Search by order ID, name, or email..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                />

                <select
                    className="orders-filter"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                </select>

                <button
                    type="button"
                    className="orders-reset"
                    onClick={() => {
                        setOrderSearch("");
                        setStatusFilter("All");
                    }}
                >
                    Reset
                </button>
            </div>

            {filteredOrders.length === 0 ? (
                <div className="admin-empty">
                    <h2>
                        {orders.length === 0
                            ? "No orders yet"
                            : "No matching orders"}
                    </h2>

                    <p>
                        {orders.length === 0
                            ? "Orders placed through SkinForge will appear here."
                            : "Try changing your search or status filter."}
                    </p>
                </div>
            ) : (

                <div className="orders-table-wrapper">

                    <table className="orders-table">

                        <thead>
                            <tr>
                                <th>Order</th>
                                <th>Customer</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredOrders.map(order => (

                                <tr key={order._id}>

                                    <td>
                                        <span className="order-id">
                                            #{order._id.slice(-8)}
                                        </span>
                                        <button
                                            type="button"
                                            className="view-details-button"
                                            onClick={() => selectedOrder(order)}
                                        >
                                            View Details
                                        </button>
                                    </td>

                                    <td>
                                        <div className="customer-info">
                                            <strong>
                                                {order.customer.name}
                                            </strong>

                                            <span>
                                                {order.customer.email}
                                            </span>

                                            <span>
                                                {order.customer.phone}
                                            </span>
                                        </div>
                                    </td>

                                    <td>
                                        <div className="order-items">

                                            {order.items.map(
                                                (item, index) => (
                                                    <div
                                                        className="admin-item"
                                                        key={`${item.productId}-${index}`}
                                                    >
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                        />

                                                        <div>
                                                            <strong>
                                                                {item.name}
                                                            </strong>

                                                            <span>
                                                                ₹{item.price} ×{" "}
                                                                {item.quantity}
                                                            </span>
                                                        </div>
                                                    </div>
                                                )
                                            )}

                                        </div>
                                    </td>

                                    <td>
                                        <strong>
                                            ₹{order.totalAmount}
                                        </strong>
                                    </td>

                                    <td>
                                        <select
                                            className={`status-select status-${order.status.toLowerCase()}`}
                                            value={order.status}
                                            onChange={(e) =>
                                                updateStatus(
                                                    order._id,
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option value="Pending">
                                                Pending
                                            </option>

                                            <option value="Processing">
                                                Processing
                                            </option>

                                            <option value="Shipped">
                                                Shipped
                                            </option>

                                            <option value="Delivered">
                                                Delivered
                                            </option>
                                        </select>
                                    </td>

                                    <td>
                                        {new Date(
                                            order.createdAt
                                        ).toLocaleDateString()}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

            {selectedOrder && (
                <div className="order-details-overlay">
                    <div className="order-details-modal">
                        <button
                            type="button"
                            className="order-details-close"
                            onClick={() => setSelectedOrder(null)}
                        >
                            ×
                        </button>

                        <h2>Order Details</h2>

                        <p>
                            <strong>Order ID:</strong>{" "}
                            #{selectedOrder._id.slice(-8)}
                        </p>

                        <h3>Customer Information</h3>
                        <p>{selectedOrder.customer.name}</p>
                        <p>{selectedOrder.customer.email}</p>
                        <p>{selectedOrder.customer.phone}</p>

                        <h3>Shipping Address</h3>
                        <p>
                            {selectedOrder.customer.address},{" "}
                            {selectedOrder.customer.city},{" "}
                            {selectedOrder.customer.state} -{" "}
                            {selectedOrder.customer.pincode}
                        </p>

                        <h3>Items</h3>
                        {selectedOrder.items.map((item, index) => (
                            <p key={`${item.productId}-${index}`}>
                                {item.name} — ₹{item.price} × {item.quantity}
                            </p>
                        ))}

                        <h3>Total: ₹{selectedOrder.totalAmount}</h3>
                        <p>
                            <strong>Status:</strong> {selectedOrder.status}
                        </p>

                        <p>
                            <strong>Order Date:</strong>{" "}
                            {new Date(
                                selectedOrder.createdAt
                            ).toLocaleString()}
                        </p>
                    </div>
                </div>
            )}

            <section className="admin-products">

                <div className="admin-products-header">

                    <div>
                        <p className="admin-eyebrow">
                            PRODUCT CATALOG
                        </p>

                        <h2>Products</h2>

                        <p>
                            Manage your SkinForge product catalog.
                        </p>
                    </div>

                    <button
                        className="admin-add-product-button"
                        onClick={() => setShowAddProduct(true)}
                    >
                        + Add Product
                    </button>

                </div>
                {showAddProduct && (
                    <div className="admin-product-form-wrapper">
                        <div className="admin-product-form-header">
                            <div>
                                <p className="admin-eyebrow">
                                    PRODUCT CATALOG
                                </p>
                                <h2>
                                    {editingProduct ? "Edit Product" : "Add Product"}
                                </h2>
                                <p>
                                    {editingProduct
                                        ? "Update your SkinForge product."
                                        : "Add a new product to your SkinForge catalog."}
                                </p>
                            </div>

                            <button
                                className="admin-product-form-close"
                                onClick={() => setShowAddProduct(false)}
                            >
                                ×
                            </button>
                        </div>

                        <form className="admin-product-form"
                            onSubmit={saveProduct}
                        >
                            {productFormError && (
                                <p className="admin-product-form-error">
                                    {productFormError}
                                </p>
                            )}

                            <div className="admin-form-grid">

                                <div className="admin-form-group">
                                    <label>Product ID</label>
                                    <input
                                        type="number"
                                        value={newProduct.productId}
                                        onChange={(e) =>
                                            setNewProduct({
                                                ...newProduct,
                                                productId: e.target.value
                                            })
                                        }
                                        placeholder="e.g. 9"
                                    />
                                </div>

                                <div className="admin-form-group">
                                    <label>Product Name</label>
                                    <input
                                        type="text"
                                        value={newProduct.name}
                                        onChange={(e) =>
                                            setNewProduct({
                                                ...newProduct,
                                                name: e.target.value
                                            })
                                        }
                                        placeholder="Product name"
                                    />
                                </div>

                                <div className="admin-form-group">
                                    <label>Brand</label>
                                    <input
                                        type="text"
                                        value={newProduct.brand}
                                        onChange={(e) =>
                                            setNewProduct({
                                                ...newProduct,
                                                brand: e.target.value
                                            })
                                        }
                                        placeholder="e.g. Apple"
                                    />
                                </div>

                                <div className="admin-form-group">
                                    <label>Category</label>
                                    <input
                                        type="text"
                                        value={newProduct.category}
                                        onChange={(e) =>
                                            setNewProduct({
                                                ...newProduct,
                                                category: e.target.value
                                            })
                                        }
                                        placeholder="e.g. Color"
                                    />
                                </div>

                                <div className="admin-form-group">
                                    <label>Price</label>
                                    <input
                                        type="number"
                                        value={newProduct.price}
                                        onChange={(e) =>
                                            setNewProduct({
                                                ...newProduct,
                                                price: e.target.value
                                            })
                                        }
                                        placeholder="e.g. 499"
                                    />
                                </div>

                                <div className="admin-form-group">
                                    <label>Rating</label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        min="0"
                                        max="5"
                                        value={newProduct.rating}
                                        onChange={(e) =>
                                            setNewProduct({
                                                ...newProduct,
                                                rating: e.target.value
                                            })
                                        }
                                        placeholder="e.g. 4.8"
                                    />
                                </div>

                                <div className="admin-form-group admin-form-full">
                                    <label>Upload Image</label>

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        disabled={imageUploading}
                                    />

                                    {imageUploading && (
                                        <p>
                                            Uploading image...
                                        </p>
                                    )}

                                    {imageUploadError && (
                                        <p className="admin-product-form-error">
                                            {imageUploadError}
                                        </p>
                                    )}
                                    <label>Image Path</label>
                                    <input
                                        type="text"
                                        value={newProduct.image}
                                        onChange={(e) => {
                                            setNewProduct({
                                                ...newProduct,
                                                image: e.target.value
                                            });

                                            setImagePreviewError(false);
                                        }}

                                        placeholder="/images/product.jpg"
                                    />

                                    {newProduct.image.trim() && (
                                        <div className="admin-product-image-preview">
                                            {!imagePreviewError ? (
                                                <img
                                                    src={newProduct.image.trim()}
                                                    alt="Product preview"
                                                    onError={() => {
                                                        console.log("IMAGE FAILED TO LOAD");
                                                        setImagePreviewError(true);
                                                    }}
                                                />
                                            ) : (
                                                <div className="admin-product-image-error">
                                                    Image could not be loaded
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="admin-form-group admin-form-full">
                                    <label>Description</label>
                                    <textarea
                                        value={newProduct.description}
                                        onChange={(e) =>
                                            setNewProduct({
                                                ...newProduct,
                                                description: e.target.value
                                            })
                                        }
                                        placeholder="Describe the product..."
                                        rows="4"
                                    />
                                </div>

                            </div>

                            <div className="admin-product-form-actions">
                                <button
                                    type="button"
                                    className="admin-product-cancel"
                                    onClick={() => {
                                        setShowAddProduct(false);
                                        setEditingProduct(null);
                                    }}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="admin-product-save"
                                    disabled={savingProduct}
                                >
                                    {savingProduct
                                        ? "Saving..."
                                        : editingProduct
                                            ? "Save Changes"
                                            : "Add Product"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}


                {productsLoading ? (
                    <div className="admin-empty">
                        <h2>Loading products...</h2>
                    </div>

                ) : productsError ? (
                    <div className="admin-empty">
                        <h2>{productsError}</h2>
                    </div>

                ) : products.length === 0 ? (
                    <div className="admin-empty">
                        <h2>No products found</h2>

                        <p>
                            Add a product to your SkinForge catalog.
                        </p>
                    </div>

                ) : (

                    <div className="admin-product-grid">

                        {products.map(product => (

                            <article
                                className="admin-product-card"
                                key={product.productId}
                            >

                                <div className="admin-product-image">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />
                                </div>

                                <div className="admin-product-info">

                                    <p className="admin-product-brand">
                                        {product.brand}
                                    </p>

                                    <h3>
                                        {product.name}
                                    </h3>

                                    <p className="admin-product-category">
                                        {product.category}
                                    </p>

                                    <div className="admin-product-bottom">

                                        <strong>
                                            ₹{product.price}
                                        </strong>

                                        <span>
                                            ★ {product.rating}
                                        </span>

                                    </div>

                                    <div className="admin-product-actions">
                                        <button
                                            onClick={() => handleEditProduct(product)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => deleteProduct(product.productId)}
                                        >
                                            Delete
                                        </button>
                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                )}

            </section>

        </main>
    );
}

export default Admin;