// controllers/productController.js
// All the logic for handling product API requests

const Product = require("../models/Product");

// ─────────────────────────────────────────────────────────────────
// @desc    Get all available products
// @route   GET /api/products
// @access  Public (anyone can view products)
// ─────────────────────────────────────────────────────────────────
const getProducts = async (req, res) => {
  try {
    // Only fetch products that are marked as available (in stock)
    const products = await Product.find({ available: true });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────────────────────────
// @desc    Get a single product by its MongoDB ID
// @route   GET /api/products/:id
// @access  Public
// ─────────────────────────────────────────────────────────────────
const getProductById = async (req, res) => {
  try {
    // req.params.id comes from the URL e.g. /api/products/64abc123
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch product",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────────────────────────
// @desc    Add a new product
// @route   POST /api/products
// @access  Admin only
// ─────────────────────────────────────────────────────────────────
const addProduct = async (req, res) => {
  try {
    const { name, description, sizes, image, available, category } = req.body;

    // Make sure required fields are present
    if (!name || !sizes || sizes.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Product name and at least one size are required",
      });
    }

    // Save the new product to MongoDB
    const product = await Product.create({
      name,
      description,
      sizes,
      image,
      available,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully!",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add product",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────────────────────────
// @desc    Update a product's details (name, price, availability etc.)
// @route   PUT /api/products/:id
// @access  Admin only
// ─────────────────────────────────────────────────────────────────
const updateProduct = async (req, res) => {
  try {
    // findByIdAndUpdate finds by ID and applies req.body as changes
    // { new: true } → return the UPDATED document (not the old one)
    // { runValidators: true } → apply schema validation rules
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully!",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update product",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────────────────────────
// @desc    Delete a product permanently
// @route   DELETE /api/products/:id
// @access  Admin only
// ─────────────────────────────────────────────────────────────────
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
      error: error.message,
    });
  }
};

// Export all functions so routes can use them
module.exports = {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
};