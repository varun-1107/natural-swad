// src/components/OrderForm.jsx
// The main order form where customers fill in their details

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// Default pricing for Garam Masala (used as fallback)
const DEFAULT_SIZES = [
  { size: "50g", price: 50 },
  { size: "100g", price: 80 },
  { size: "200g", price: 160 },
  { size: "500g", price: 400 },
];

const OrderForm = ({ products = [] }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Check if we came here from a product page with a pre-selected product
  const preSelected = location.state?.selectedProduct;

  // Form state — all the customer's inputs
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
    product: preSelected?.name || "Garam Masala",
    packetSize: "100g",
    packets: 1,
  });

  // Available sizes for the selected product
  const [availableSizes, setAvailableSizes] = useState(
    preSelected?.sizes || DEFAULT_SIZES
  );

  // Current price per packet based on selected size
  const [pricePerPacket, setPricePerPacket] = useState(80);

  // Calculate total price whenever packets or size changes
  const totalPrice = pricePerPacket * formData.packets;

  // When the selected product changes, update sizes
  useEffect(() => {
    if (products.length > 0) {
      const found = products.find((p) => p.name === formData.product);
      if (found) {
        setAvailableSizes(found.sizes);
        // Set price for default size
        const defaultSize = found.sizes.find(
          (s) => s.size === formData.packetSize
        );
        if (defaultSize) setPricePerPacket(defaultSize.price);
      }
    }
  }, [formData.product, products]);

  // When packet size changes, update the price per packet
  useEffect(() => {
    const sizeObj = availableSizes.find((s) => s.size === formData.packetSize);
    if (sizeObj) {
      setPricePerPacket(sizeObj.price);
    }
  }, [formData.packetSize, availableSizes]);

  // Handle any input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "packets" ? parseInt(value) || 1 : value,
    }));
  };

  // Validate form before submitting
  const validateForm = () => {
    if (!formData.customerName.trim()) return "Please enter your name";
    if (!formData.phone.trim()) return "Please enter your phone number";
    if (formData.phone.length < 10) return "Please enter a valid phone number";
    if (!formData.address.trim()) return "Please enter your delivery address";
    if (formData.packets < 1) return "Please enter at least 1 packet";
    return null; // No errors
  };

  // Handle form submission — go to summary page
  const handleSubmit = (e) => {
    e.preventDefault();

    const error = validateForm();
    if (error) {
      alert(error);
      return;
    }

    // Navigate to the order summary page with all the order data
    navigate("/order-summary", {
      state: {
        orderData: {
          ...formData,
          pricePerPacket,
          totalPrice,
        },
      },
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Customer Name */}
      <div className="form-group">
        <label className="form-label" htmlFor="customerName">
          👤 Your Name
        </label>
        <input
          id="customerName"
          name="customerName"
          type="text"
          className="form-input"
          placeholder="Enter your full name"
          value={formData.customerName}
          onChange={handleChange}
          required
        />
      </div>

      {/* Phone Number */}
      <div className="form-group">
        <label className="form-label" htmlFor="phone">
          📞 Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className="form-input"
          placeholder="Enter your 10-digit phone number"
          value={formData.phone}
          onChange={handleChange}
          maxLength={10}
          required
        />
      </div>

      {/* Delivery Address */}
      <div className="form-group">
        <label className="form-label" htmlFor="address">
          📍 Delivery Address
        </label>
        <textarea
          id="address"
          name="address"
          className="form-textarea"
          placeholder="House No., Street, Area, City, PIN code"
          value={formData.address}
          onChange={handleChange}
          required
        />
      </div>

      {/* Product Selection */}
      <div className="form-group">
        <label className="form-label" htmlFor="product">
          🌶️ Product
        </label>
        <select
          id="product"
          name="product"
          className="form-select"
          value={formData.product}
          onChange={handleChange}
        >
          {/* Show fetched products or default Garam Masala */}
          {products.length > 0 ? (
            products.map((p) => (
              <option key={p._id} value={p.name}>
                {p.name}
              </option>
            ))
          ) : (
            <option value="Garam Masala">Garam Masala</option>
          )}
        </select>
      </div>

      {/* Packet Size */}
      <div className="form-group">
        <label className="form-label" htmlFor="packetSize">
          📦 Packet Size
        </label>
        <select
          id="packetSize"
          name="packetSize"
          className="form-select"
          value={formData.packetSize}
          onChange={handleChange}
        >
          {availableSizes.map((sizeObj) => (
            <option key={sizeObj.size} value={sizeObj.size}>
              {sizeObj.size} — ₹{sizeObj.price}
            </option>
          ))}
        </select>
      </div>

      {/* Number of Packets */}
      <div className="form-group">
        <label className="form-label" htmlFor="packets">
          🔢 Number of Packets
        </label>
        <input
          id="packets"
          name="packets"
          type="number"
          className="form-input"
          min="1"
          max="50"
          value={formData.packets}
          onChange={handleChange}
          required
        />
      </div>

      {/* Submit Button */}
      <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%" }}>
        Review Order →
      </button>
    </form>
  );
};

export default OrderForm;
