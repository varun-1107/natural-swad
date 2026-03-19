// src/pages/OrderPage.jsx
// The order placement page with form and price calculator

import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import OrderForm from "../components/OrderForm";
import { getProducts } from "../services/api";

const DEFAULT_SIZES = [
  { size: "50g", price: 50 },
  { size: "100g", price: 80 },
  { size: "200g", price: 160 },
  { size: "500g", price: 400 },
];

const OrderPage = () => {
  const [products, setProducts] = useState([]);
  const location = useLocation();

  // Live price calculator state — mirrors the form
  const [calcState, setCalcState] = useState({
    size: "100g",
    packets: 1,
    pricePerPacket: 80,
  });

  const totalPrice = calcState.pricePerPacket * calcState.packets;

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data.data || []);
      } catch {
        // If fetch fails, OrderForm will use default sizes
        console.log("Using default product data");
      }
    };
    fetchProducts();
  }, []);

  // Listen for form changes to update the calculator
  // We use a custom event for cross-component communication
  useEffect(() => {
    const handleFormUpdate = (e) => {
      const { packetSize, packets, availableSizes } = e.detail;
      const sizeObj = availableSizes?.find((s) => s.size === packetSize);
      if (sizeObj) {
        setCalcState({
          size: packetSize,
          packets: packets,
          pricePerPacket: sizeObj.price,
        });
      }
    };

    window.addEventListener("orderFormUpdate", handleFormUpdate);
    return () => window.removeEventListener("orderFormUpdate", handleFormUpdate);
  }, []);

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Place Your Order</h1>
          <p>Fill in your details and we'll deliver to your doorstep</p>
        </div>
      </div>

      {/* Order Section */}
      <section className="order-page">
        <div className="container">
          <div className="order-grid">
            {/* Left: Order Form */}
            <div className="order-form-card">
              <h2 className="order-form-title">🛒 Order Details</h2>
              <OrderForm products={products} />
            </div>

            {/* Right: Sidebar */}
            <div className="order-sidebar">
              {/* Price Calculator */}
              <div className="price-calculator">
                <h3>💰 Price Calculator</h3>
                <div className="price-breakdown">
                  <div className="price-row">
                    <span>Packet Size</span>
                    <span>{calcState.size}</span>
                  </div>
                  <div className="price-row">
                    <span>Price per packet</span>
                    <span>₹{calcState.pricePerPacket}</span>
                  </div>
                  <div className="price-row">
                    <span>Number of packets</span>
                    <span>× {calcState.packets}</span>
                  </div>
                </div>
                <div className="price-total-row">
                  <span className="price-total-label">Total</span>
                  <span className="price-total-value">₹{totalPrice}</span>
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="why-us-card">
                <h3>✨ Why Natural Swad?</h3>
                <ul className="why-us-list">
                  <li><span>🌿</span> <span>100% natural, no preservatives</span></li>
                  <li><span>👐</span> <span>Hand-ground traditional recipe</span></li>
                  <li><span>📦</span> <span>Fresh packing on order</span></li>
                  <li><span>🚚</span> <span>Home delivery available</span></li>
                  <li><span>💬</span> <span>Order confirmed via WhatsApp</span></li>
                </ul>
              </div>

              {/* Pricing Reference */}
              <div
                style={{
                  background: "white",
                  borderRadius: "var(--radius-xl)",
                  padding: "var(--spacing-xl)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <h3
                  style={{
                    color: "var(--color-earthy)",
                    marginBottom: "var(--spacing-md)",
                  }}
                >
                  📋 Price List — Garam Masala
                </h3>
                {DEFAULT_SIZES.map((s) => (
                  <div
                    key={s.size}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "0.5rem 0",
                      borderBottom: "1px solid var(--color-border)",
                      fontSize: "0.95rem",
                    }}
                  >
                    <span style={{ fontWeight: "600", color: "var(--color-earthy)" }}>
                      {s.size}
                    </span>
                    <span style={{ color: "var(--color-saffron-dark)", fontWeight: "700" }}>
                      ₹{s.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderPage;
