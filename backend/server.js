// server.js
// Main entry point for the Natural Swad backend server

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB Atlas
connectDB();

// Create Express app
const app = express();

// ─── Middleware ─────────────────────────────────────────────────
// Parse incoming JSON requests (so req.body works)
app.use(express.json());

// Allow requests from the React frontend (CORS)
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ─── Routes ─────────────────────────────────────────────────────
// Health check — open http://localhost:5000 in browser to test
app.get("/", (req, res) => {
  res.json({
    message: "🌶️ Natural Swad API is running!",
    tagline: "ಪ್ರತಿ ರುಚಿಯಲ್ಲೂ ಸಂಪ್ರದಾಯ",
    endpoints: {
      products: "/api/products",
      orders: "/api/orders",
    },
  });
});

// Product routes → handles /api/products
app.use("/api/products", productRoutes);

// Order routes → handles /api/orders
app.use("/api/orders", orderRoutes);

// ─── Auto Seed ──────────────────────────────────────────────────
// Automatically adds Garam Masala to DB on very first run
const seedInitialData = async () => {
  const Product = require("./models/Product");
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.create({
        name: "Garam Masala",
        description:
          "Authentic homemade garam masala blend with hand-picked spices. Made fresh with traditional family recipes passed down through generations.",
        sizes: [
          { size: "50g",  price: 50  },
          { size: "100g", price: 80  },
          { size: "200g", price: 160 },
          { size: "500g", price: 400 },
        ],
        image: "garam-masala.jpg",
        available: true,
        category: "Masala",
      });
      console.log("✅ Initial product seeded: Garam Masala");
    }
  } catch (err) {
    console.error("Seeding error:", err.message);
  }
};
seedInitialData();

// ─── Error Middleware ────────────────────────────────────────────
// Must be placed AFTER all routes
app.use(notFound);
app.use(errorHandler);

// ─── Start Server ────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Natural Swad Server running on port ${PORT}`);
  console.log(`🌶️  Visit:        http://localhost:${PORT}`);
  console.log(`📦 Products API: http://localhost:${PORT}/api/products`);
  console.log(`📋 Orders API:   http://localhost:${PORT}/api/orders\n`);
});