// src/services/api.js
// Central place to make all API calls to the backend
// Using axios for HTTP requests

import axios from "axios";

// Base URL for API — uses Vite proxy in dev, or full URL in production
const API_BASE = "/api";

// Create an axios instance with default settings
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── PRODUCT APIs ─────────────────────────────────────────────

// Fetch all available products
export const getProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

// Fetch a single product by its MongoDB ID
export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Add a new product (admin use)
export const addProduct = async (productData) => {
  const response = await api.post("/products", productData);
  return response.data;
};

// Update product details (admin use)
export const updateProduct = async (id, productData) => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

// Delete a product (admin use)
export const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};

// ─── ORDER APIs ───────────────────────────────────────────────

// Place a new customer order
export const createOrder = async (orderData) => {
  const response = await api.post("/orders", orderData);
  return response.data;
};

// Get all orders (admin dashboard)
export const getAllOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};

// Update order status (admin)
export const updateOrderStatus = async (id, status) => {
  const response = await api.put(`/orders/${id}`, { status });
  return response.data;
};

// Delete an order (admin)
export const deleteOrder = async (id) => {
  const response = await api.delete(`/orders/${id}`);
  return response.data;
};

// ─── WHATSAPP HELPER ─────────────────────────────────────────

// Generate a WhatsApp Click-to-Chat URL with order details
// Owner's number: +91 6361639804
export const generateWhatsAppURL = (orderData) => {
  const {
    customerName,
    phone,
    address,
    product,
    packetSize,
    packets,
    totalPrice,
  } = orderData;

  // Craft a clear, readable message for the shop owner
  const message = `
🌶️ *New Order - Natural Swad*

👤 *Customer Name:* ${customerName}
📞 *Phone:* ${phone}
📍 *Delivery Address:* ${address}

🛒 *Order Details:*
• Product: ${product}
• Packet Size: ${packetSize}
• Number of Packets: ${packets}
• Total Price: ₹${totalPrice}

_Order placed via Natural Swad Website_
  `.trim();

  // Encode the message so it works in a URL
  const encodedMessage = encodeURIComponent(message);

  // WhatsApp Click-to-Chat URL
  return `https://wa.me/916361639804?text=${encodedMessage}`;
};

export default api;
