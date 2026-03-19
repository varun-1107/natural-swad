// routes/productRoutes.js
// Connects URLs to their controller functions for products

const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// Route: /api/products
// GET  → fetch all products
// POST → add a new product (admin)
router.route("/").get(getProducts).post(addProduct);

// Route: /api/products/:id
// GET    → fetch single product by ID
// PUT    → update product by ID (admin)
// DELETE → delete product by ID (admin)
router
  .route("/:id")
  .get(getProductById)
  .put(updateProduct)
  .delete(deleteProduct);

module.exports = router;