// models/Product.js
// Defines the structure (schema) of a product stored in MongoDB

const mongoose = require("mongoose");

// Sub-schema for each size variant
// Example: { size: "100g", price: 80 }
const sizeSchema = new mongoose.Schema({
  size: {
    type: String,
    required: true,   // "50g" / "100g" / "200g" / "500g"
  },
  price: {
    type: Number,
    required: true,   // Price in Indian Rupees ₹
  },
});

// Main Product Schema
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,           // Removes extra spaces from start/end
    },
    description: {
      type: String,
      default: "Authentic homemade spice blend",
    },
    sizes: {
      type: [sizeSchema],   // Array of { size, price } objects
      required: true,
    },
    image: {
      type: String,
      default: "garam-masala.jpg",  // Image filename stored in frontend/assets
    },
    available: {
      type: Boolean,
      default: true,        // true = in stock, false = out of stock
    },
    category: {
      type: String,
      default: "Masala",
    },
  },
  {
    timestamps: true,       // Auto adds: createdAt, updatedAt
  }
);

module.exports = mongoose.model("Product", productSchema);