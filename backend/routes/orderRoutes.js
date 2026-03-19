// routes/orderRoutes.js
// Connects URLs to their controller functions for orders

const express = require("express");
const router = express.Router();

const {
  createOrder,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");

// Route: /api/orders
// GET  → get all orders (admin dashboard)
// POST → place a new order (customer)
router.route("/").get(getAllOrders).post(createOrder);

// Route: /api/orders/:id
// PUT    → update order status (admin)
// DELETE → delete order (admin)
router.route("/:id").put(updateOrderStatus).delete(deleteOrder);

module.exports = router;