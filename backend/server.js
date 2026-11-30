const crypto = require("crypto");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");

require("dotenv").config();

const { v2: cloudinary } = require("cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

const Order = require("./models/Order");
const Product = require("./models/Product");
const Admin = require("./models/Admin");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// =========================
// MongoDB Connection
// =========================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected!");

    app.listen(PORT, () => {
      console.log(`SkinForge backend running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  });

// =========================
// Home Route
// =========================

app.get("/", (req, res) => {
  res.json({
    message: "SkinForge backend is running!",
  });
});

app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const admin = await Admin.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!admin) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordMatch = await bcrypt.compare(password, admin.password);

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        adminId: admin._id,
        email: admin.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    res.json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error("Admin login failed:", error);

    res.status(500).json({
      message: "Admin login failed",
    });
  }
});

// =========================
// Admin Authentication
// =========================

const authenticateAdmin = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.admin = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

app.post(
  "/api/products/upload-image",
  authenticateAdmin,
  upload.single("image"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: "Image file is required",
        });
      }

      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: "skinforge/products",
            resource_type: "image",
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          },
        );

        uploadStream.end(req.file.buffer);
      });

      res.status(201).json({
        message: "Image uploaded successfully",
        imageUrl: result.secure_url,
      });
    } catch (error) {
      console.error("Failed to upload product image:", error);

      res.status(500).json({
        message: "Failed to upload product image",
      });
    }
  },
);

// =========================
// Get All Products
// =========================

app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ productId: 1 });

    res.json(products);
  } catch (error) {
    console.error("Failed to fetch products:", error);

    res.status(500).json({
      message: "Failed to fetch products",
    });
  }
});

// =========================
// Create Product
// =========================

app.post("/api/products", authenticateAdmin, async (req, res) => {
  try {
    const {
      productId,
      name,
      brand,
      category,
      price,
      image,
      rating,
      description,
    } = req.body;

    if (
      productId === undefined ||
      !name ||
      !brand ||
      !category ||
      price === undefined ||
      !image ||
      !description
    ) {
      return res.status(400).json({
        message: "All required product fields must be provided",
      });
    }

    const existingProduct = await Product.findOne({ productId });

    if (existingProduct) {
      return res.status(409).json({
        message: "Product ID already exists",
      });
    }

    const product = await Product.create({
      productId,
      name,
      brand,
      category,
      price,
      image,
      rating: rating ?? 0,
      description,
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Failed to create product:", error);

    res.status(500).json({
      message: "Failed to create product",
    });
  }
});

// =========================
// Update Product
// =========================

app.patch("/api/products/:productId", authenticateAdmin, async (req, res) => {
  try {
    const { name, brand, category, price, image, rating, description } =
      req.body;

    const updatedProduct = await Product.findOneAndUpdate(
      {
        productId: Number(req.params.productId),
      },
      {
        name,
        brand,
        category,
        price,
        image,
        rating,
        description,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Failed to update product:", error);

    res.status(500).json({
      message: "Failed to update product",
    });
  }
});

// =========================
// Delete Product
// =========================

app.delete("/api/products/:productId", authenticateAdmin, async (req, res) => {
  try {
    const deletedProduct = await Product.findOneAndDelete({
      productId: Number(req.params.productId),
    });

    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product deleted successfully",
      product: deletedProduct,
    });
  } catch (error) {
    console.error("Failed to delete product:", error);

    res.status(500).json({
      message: "Failed to delete product",
    });
  }
});

// =========================
// Create Order
// =========================

app.post("/api/orders", async (req, res) => {
  try {
    const { customer, items } = req.body;

    // Validate basic order data

    if (!customer || !items || !Array.isArray(items)) {
      return res.status(400).json({
        message: "Invalid order data",
      });
    }

    // Build trusted order items
    // using products stored in MongoDB

    const trustedItems = [];

    for (const item of items) {
      const product = await Product.findOne({
        productId: Number(item.productId),
      });

      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }

      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity <= 0) {
        throw new Error(`Invalid quantity for product ${product.productId}`);
      }

      trustedItems.push({
        productId: product.productId,
        name: product.name,
        price: product.price,
        quantity: quantity,
        image: product.image,
      });
    }

    // Calculate total using
    // MongoDB prices

    const totalAmount = trustedItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    // Create order

    const confirmationToken = crypto.randomBytes(32).toString("hex");

    const confirmationTokenHash = crypto
      .createHash("sha256")
      .update(confirmationToken)
      .digest("hex");

    const order = new Order({
      customer,
      items: trustedItems,
      totalAmount,
      confirmationTokenHash,
    });

    // Save order

    const savedOrder = await order.save();

    res.status(201).json({
      message: "Order created successfully",
      order: {
        _id: savedOrder._id,
        totalAmount: savedOrder.totalAmount,
        status: savedOrder.status,
      },
      confirmationToken,
    });
  } catch (error) {
    console.error("Order creation failed:", error);

    res.status(400).json({
      message: error.message || "Failed to create order",
    });
  }
});

// =========================
// Get All Orders
// =========================

app.get("/api/orders", authenticateAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.json({
      orders,
    });
  } catch (error) {
    console.error("Failed to fetch orders:", error);

    res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
});

// =========================
// Update Order Status
// =========================

app.patch(
  "/api/orders/:orderId/status",
  authenticateAdmin,
  async (req, res) => {
    try {
      const { status } = req.body;

      const allowedStatuses = ["Pending", "Processing", "Shipped", "Delivered"];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid order status",
        });
      }

      const updatedOrder = await Order.findByIdAndUpdate(
        req.params.orderId,
        { status },
        {
          new: true,
          runValidators: true,
        },
      );

      if (!updatedOrder) {
        return res.status(404).json({
          message: "Order not found",
        });
      }

      res.json({
        message: "Order status updated",
        order: updatedOrder,
      });
    } catch (error) {
      console.error("Failed to update order status:", error);

      res.status(500).json({
        message: "Failed to update order status",
      });
    }
  },
);

// Get order confirmation for a customer
app.get("/api/orders/:orderId/confirmation", async (req, res) => {
  try {
    const { orderId } = req.params;
    const { token } = req.query;

    if (
      !mongoose.isValidObjectId(orderId) ||
      typeof token !== "string" ||
      !/^[a-f0-9]{64}$/i.test(token)
    ) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const order = await Order.findOne({
      _id: orderId,
      confirmationTokenHash: tokenHash,
    }).select("_id items totalAmount status createdAt");

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.set("Cache-Control", "no-store");

    return res.json({
      order,
    });
  } catch (error) {
    console.error("Order confirmation lookup failed:", error.message);

    return res.status(500).json({
      message: "Failed to load order confirmation",
    });
  }
});
// =========================
// Get Single Order
// =========================

app.get("/api/orders/:orderId", authenticateAdmin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json({
      order,
    });
  } catch (error) {
    console.error("Failed to fetch order:", error);

    res.status(500).json({
      message: "Failed to fetch order",
    });
  }
});
