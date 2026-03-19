// src/App.jsx
// Root component — sets up React Router navigation

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import OrderPage from "./pages/OrderPage";
import OrderSummaryPage from "./pages/OrderSummaryPage";
import AdminDashboard from "./pages/AdminDashboard";
import "./styles/main.css";

function App() {
  return (
    <Router>
      <div className="page-wrapper">
        {/* Navigation bar — appears on all pages */}
        <Navbar />

        {/* Main content area — changes based on URL */}
        <main>
          <Routes>
            {/* Home Page */}
            <Route path="/" element={<Home />} />

            {/* Products Listing Page */}
            <Route path="/products" element={<Products />} />

            {/* Order Form Page */}
            <Route path="/order" element={<OrderPage />} />

            {/* Order Summary / Review Page */}
            <Route path="/order-summary" element={<OrderSummaryPage />} />

            {/* Admin Dashboard */}
            <Route path="/admin" element={<AdminDashboard />} />

            {/* 404 Fallback */}
            <Route
              path="*"
              element={
                <div style={{ textAlign: "center", padding: "5rem 2rem" }}>
                  <h1 style={{ fontSize: "5rem" }}>🌶️</h1>
                  <h2>Page not found</h2>
                  <p style={{ color: "var(--color-text-muted)", margin: "1rem 0 2rem" }}>
                    Looks like this page doesn't exist yet.
                  </p>
                  <a href="/" className="btn btn-primary">
                    Go to Home
                  </a>
                </div>
              }
            />
          </Routes>
        </main>

        {/* Footer — appears on all pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
