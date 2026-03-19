// controllers/orderController.js
// All the logic for handling order API requests

const Order = require("../models/Order");

// ─────────────────────────────────────────────────────────────────
// @desc    Place a new customer order
// @route   POST /api/orders
// @access  Public (customers place orders)
// ─────────────────────────────────────────────────────────────────
const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      phone,
      address,
      product,
      packetSize,
      packets,
      pricePerPacket,
      totalPrice,
      notes,
    } = req.body;

    // Validate — all required fields must be present
    if (!customerName || !phone || !address || !product || !packetSize || !packets || !totalPrice) {
      return res.status(400).json({
        success: false,
        message: "All fields are required to place an order",
      });
    }

    // Save the new order to MongoDB
    const order = await Order.create({
      customerName,
      phone,
      address,
      product,
      packetSize,
      packets,
      pricePerPacket,
      totalPrice,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully! 🎉",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to place order",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────────────────────────
// @desc    Get all orders — for Admin Dashboard
// @route   GET /api/orders
// @access  Admin
// ─────────────────────────────────────────────────────────────────
const getAllOrders = async (req, res) => {
  try {
    // Get all orders, newest first
    const orders = await Order.find().sort({ createdAt: -1 });

    // Add up all order prices to get total revenue
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

    // Count how many orders are in each status
    const statusCounts = {
      Pending:   orders.filter((o) => o.status === "Pending").length,
      Confirmed: orders.filter((o) => o.status === "Confirmed").length,
      Shipped:   orders.filter((o) => o.status === "Shipped").length,
      Delivered: orders.filter((o) => o.status === "Delivered").length,
      Cancelled: orders.filter((o) => o.status === "Cancelled").length,
    };

    res.status(200).json({
      success: true,
      count: orders.length,
      totalRevenue,
      statusCounts,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────────────────────────
// @desc    Update the status of an order
// @route   PUT /api/orders/:id
// @access  Admin
// ─────────────────────────────────────────────────────────────────
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // Only allow valid status values
    const validStatuses = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${validStatuses.join(", ")}`,
      });
    }

    // Find the order by ID and update its status
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }   // Return the updated order document
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: `Order status updated to ${status}`,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update order status",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────────────────────────
// @desc    Delete an order permanently
// @route   DELETE /api/orders/:id
// @access  Admin
// ─────────────────────────────────────────────────────────────────
const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete order",
      error: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
};