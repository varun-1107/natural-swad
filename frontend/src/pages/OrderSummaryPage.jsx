// src/pages/OrderSummaryPage.jsx
// Shown after the user fills the form — they review before sending to WhatsApp

import { useLocation, useNavigate } from "react-router-dom";
import OrderSummary from "../components/OrderSummary";

const OrderSummaryPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get order data passed from OrderForm via React Router state
  const orderData = location.state?.orderData;

  // If someone opens this page directly without order data, redirect them
  if (!orderData) {
    return (
      <div>
        <div className="page-header">
          <div className="container">
            <h1>Order Summary</h1>
          </div>
        </div>
        <section className="summary-page">
          <div className="container">
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <h3>No order found</h3>
              <p>Please fill in the order form first.</p>
              <br />
              <button
                className="btn btn-primary"
                onClick={() => navigate("/order")}
              >
                Go to Order Form
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Review Your Order</h1>
          <p>Confirm details before sending to WhatsApp</p>
        </div>
      </div>

      {/* Summary Section */}
      <section className="summary-page">
        <div className="container">
          <OrderSummary orderData={orderData} />
        </div>
      </section>
    </div>
  );
};

export default OrderSummaryPage;
