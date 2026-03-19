// models/Order.js
// Defines the structure (schema) of a customer order in MongoDB

const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    // ── Customer Info ──────────────────────────────────
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    address: {
      type: String,
      required: [true, "Delivery address is required"],
      trim: true,
    },

    // ── Product Info ───────────────────────────────────
    product: {
      type: String,
      required: [true, "Product name is required"],
    },
    packetSize: {
      type: String,
      required: [true, "Packet size is required"],   // e.g. "100g"
    },
    packets: {
      type: Number,
      required: [true, "Number of packets is required"],
      min: [1, "At least 1 packet required"],
    },
    pricePerPacket: {
      type: Number,
      required: true,                               // Price of one packet
    },
    totalPrice: {
      type: Number,
      required: [true, "Total price is required"],  // packets × pricePerPacket
    },

    // ── Order Status ───────────────────────────────────
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",   // Every new order starts as Pending
    },

    // ── Optional Notes ─────────────────────────────────
    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,       // Auto adds: createdAt, updatedAt
  }
);

module.exports = mongoose.model("Order", orderSchema);