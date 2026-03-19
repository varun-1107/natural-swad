// src/components/OrderSummary.jsx
// Shows a review of the order before sending to WhatsApp

import { useNavigate } from "react-router-dom";
import { createOrder, generateWhatsAppURL } from "../services/api";
import { useState } from "react";

const OrderSummary = ({ orderData }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // Save order to MongoDB and open WhatsApp
  const handleConfirm = async () => {
    setLoading(true);
    setError("");

    try {
      // 1. Save order to MongoDB Atlas via backend API
      await createOrder(orderData);
      setSaved(true);

      // 2. Generate WhatsApp URL with order details
      const whatsappURL = generateWhatsAppURL(orderData);

      // 3. Open WhatsApp in a new tab
      window.open(whatsappURL, "_blank");
    } catch (err) {
      console.error("Order save error:", err);
      setError(
        "Could not save your order to our database. Please try again or contact us directly on WhatsApp."
      );

      // Even if save fails, we can still send on WhatsApp
      const whatsappURL = generateWhatsAppURL(orderData);
      window.open(whatsappURL, "_blank");
    } finally {
      setLoading(false);
    }
  };

  // Go back to edit the order
  const handleEdit = () => {
    navigate("/order", { state: { orderData } });
  };

  return (
    <div className="summary-card">
      {/* Card Header */}
      <div className="summary-header">
        <h2>🛒 Order Summary</h2>
        <p>Please review your order before confirming</p>
      </div>

      {/* Card Body */}
      <div className="summary-body">
        {/* Error Message */}
        {error && <div className="error-message">⚠️ {error}</div>}

        {/* Success Message */}
        {saved && (
          <div className="success-message">
            ✅ Order saved! Opening WhatsApp...
          </div>
        )}

        {/* Customer Details Section */}
        <div className="summary-section">
          <div className="summary-section-title">Customer Details</div>
          <div className="summary-detail-row">
            <span className="summary-detail-label">👤 Name</span>
            <span className="summary-detail-value">
              {orderData.customerName}
            </span>
          </div>
          <div className="summary-detail-row">
            <span className="summary-detail-label">📞 Phone</span>
            <span className="summary-detail-value">{orderData.phone}</span>
          </div>
          <div className="summary-detail-row">
            <span className="summary-detail-label">📍 Address</span>
            <span className="summary-detail-value">{orderData.address}</span>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="summary-section">
          <div className="summary-section-title">Product Details</div>
          <div className="summary-detail-row">
            <span className="summary-detail-label">🌶️ Product</span>
            <span className="summary-detail-value">{orderData.product}</span>
          </div>
          <div className="summary-detail-row">
            <span className="summary-detail-label">📦 Packet Size</span>
            <span className="summary-detail-value">{orderData.packetSize}</span>
          </div>
          <div className="summary-detail-row">
            <span className="summary-detail-label">🔢 Packets</span>
            <span className="summary-detail-value">{orderData.packets}</span>
          </div>
          <div className="summary-detail-row">
            <span className="summary-detail-label">💰 Price per packet</span>
            <span className="summary-detail-value">
              ₹{orderData.pricePerPacket}
            </span>
          </div>
        </div>

        {/* Total Price */}
        <div className="summary-total">
          <span className="summary-total-label">Total Amount</span>
          <span className="summary-total-amount">₹{orderData.totalPrice}</span>
        </div>

        <p
          style={{
            marginTop: "1rem",
            fontSize: "0.85rem",
            color: "var(--color-text-muted)",
            textAlign: "center",
          }}
        >
          💬 Clicking "Confirm & Send" will open WhatsApp with your order
          details
        </p>
      </div>

      {/* Action Buttons */}
      <div className="summary-actions">
        {/* Edit Order — go back */}
        <button className="btn btn-secondary" onClick={handleEdit}>
          ✏️ Edit Order
        </button>

        {/* Confirm and send on WhatsApp */}
        <button
          className="btn btn-whatsapp"
          onClick={handleConfirm}
          disabled={loading}
        >
          {loading ? "⏳ Saving..." : "✅ Confirm & Send to WhatsApp"}
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;
