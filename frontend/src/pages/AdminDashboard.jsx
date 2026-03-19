// src/pages/AdminDashboard.jsx
// Admin panel — password protected

import { useState, useEffect } from "react";
import {
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
  addProduct,
  getProducts,
  updateProduct,
} from "../services/api";

const AdminDashboard = () => {

  // ─── Admin Login ───────────────────────────────────────────────
  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem("ns_admin") === "true"
  );
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  // 🔑 Change this to your own secret password
  const ADMIN_PASSWORD = "naturalswad@2024";

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      sessionStorage.setItem("ns_admin", "true");
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("❌ Wrong password. Try again.");
      setPasswordInput("");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("ns_admin");
    setIsLoggedIn(false);
  };

  // Show login screen if not logged in
  if (!isLoggedIn) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--color-cream)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <div style={{ background: "white", borderRadius: "var(--radius-xl)", padding: "3rem", boxShadow: "var(--shadow-lg)", width: "100%", maxWidth: "420px", textAlign: "center" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🌶️</div>
          <h2 style={{ color: "var(--color-earthy)", marginBottom: "0.5rem" }}>Admin Access</h2>
          <p style={{ color: "var(--color-text-muted)", marginBottom: "2rem", fontSize: "0.9rem" }}>
            Natural Swad — Owner Only
          </p>

          {loginError && (
            <div className="error-message" style={{ marginBottom: "1.5rem" }}>{loginError}</div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ textAlign: "left" }}>
              <label className="form-label">🔑 Admin Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter admin password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                autoFocus
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "0.5rem" }}>
              Login to Dashboard
            </button>
          </form>

          <p style={{ marginTop: "1.5rem", fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
            🔒 This page is restricted to the shop owner only
          </p>
        </div>
      </div>
    );
  }

  return <AdminContent onLogout={handleLogout} />;
};

// ─── Main Dashboard Content ────────────────────────────────────────
const AdminContent = ({ onLogout }) => {
  const [orders,    setOrders]    = useState([]);
  const [products,  setProducts]  = useState([]);
  const [stats,     setStats]     = useState({ totalRevenue: 0, statusCounts: {} });
  const [loading,   setLoading]   = useState(true);
  const [activeTab, setActiveTab] = useState("orders");
  const [message,   setMessage]   = useState({ type: "", text: "" });

  const [newProduct, setNewProduct] = useState({
    name: "", description: "", category: "Masala",
    sizes: [
      { size: "50g",  price: "" },
      { size: "100g", price: "" },
      { size: "200g", price: "" },
      { size: "500g", price: "" },
    ],
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [ordersRes, productsRes] = await Promise.all([getAllOrders(), getProducts()]);
      setOrders(ordersRes.data || []);
      setStats({ totalRevenue: ordersRes.totalRevenue || 0, statusCounts: ordersRes.statusCounts || {}, totalOrders: ordersRes.count || 0 });
      setProducts(productsRes.data || []);
    } catch (err) {
      showMessage("error", "Failed to load dashboard data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 4000);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o)));
      showMessage("success", `Order status updated to ${newStatus}`);
    } catch { showMessage("error", "Failed to update status"); }
  };

  const handleDeleteOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await deleteOrder(orderId);
      setOrders((prev) => prev.filter((o) => o._id !== orderId));
      showMessage("success", "Order deleted successfully");
    } catch { showMessage("error", "Failed to delete order"); }
  };

  const handleSizeChange = (index, field, value) => {
    const updated = [...newProduct.sizes];
    updated[index] = { ...updated[index], [field]: value };
    setNewProduct((prev) => ({ ...prev, sizes: updated }));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const sizesWithNumbers = newProduct.sizes
        .filter((s) => s.price !== "")
        .map((s) => ({ ...s, price: parseFloat(s.price) }));
      if (sizesWithNumbers.length === 0) { showMessage("error", "Please add at least one size with a price"); return; }
      await addProduct({ ...newProduct, sizes: sizesWithNumbers });
      showMessage("success", "Product added successfully! 🎉");
      setNewProduct({ name: "", description: "", category: "Masala", sizes: [{ size: "50g", price: "" }, { size: "100g", price: "" }, { size: "200g", price: "" }, { size: "500g", price: "" }] });
      const productsRes = await getProducts();
      setProducts(productsRes.data || []);
    } catch (err) { showMessage("error", "Failed to add product: " + err.message); }
  };

  const handleToggleAvailability = async (product) => {
    try {
      await updateProduct(product._id, { available: !product.available });
      setProducts((prev) => prev.map((p) => p._id === product._id ? { ...p, available: !p.available } : p));
      showMessage("success", `${product.name} marked as ${!product.available ? "Available" : "Unavailable"}`);
    } catch { showMessage("error", "Failed to update product"); }
  };

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

  if (loading) {
    return (
      <div>
        <div className="admin-header"><div className="container"><h1>Admin Dashboard</h1></div></div>
        <div className="loading-spinner"><div className="spinner"></div><p>Loading dashboard...</p></div>
      </div>
    );
  }

  return (
    <div>
      {/* ─── Header with Logout ───────────────────────── */}
      <div className="admin-header">
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1>🌶️ Admin Dashboard</h1>
            <p>Natural Swad — Order & Product Management</p>
          </div>
          <button
            onClick={onLogout}
            className="btn btn-sm"
            style={{ background: "rgba(255,255,255,0.15)", color: "white", border: "1px solid rgba(255,255,255,0.4)" }}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      <div className="admin-page">
        <div className="container">
          {message.text && (
            <div className={`${message.type}-message`} style={{ marginBottom: "1.5rem" }}>{message.text}</div>
          )}

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-icon">📋</div><div className="stat-value">{stats.totalOrders || 0}</div><div className="stat-label">Total Orders</div></div>
            <div className="stat-card"><div className="stat-icon">💰</div><div className="stat-value">₹{stats.totalRevenue || 0}</div><div className="stat-label">Total Revenue</div></div>
            <div className="stat-card"><div className="stat-icon">⏳</div><div className="stat-value">{stats.statusCounts?.Pending || 0}</div><div className="stat-label">Pending Orders</div></div>
            <div className="stat-card"><div className="stat-icon">✅</div><div className="stat-value">{stats.statusCounts?.Delivered || 0}</div><div className="stat-label">Delivered</div></div>
            <div className="stat-card"><div className="stat-icon">🛒</div><div className="stat-value">{products.length}</div><div className="stat-label">Products</div></div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", background: "white", padding: "0.5rem", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-sm)", width: "fit-content" }}>
            {["orders", "products"].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className="btn"
                style={{ background: activeTab === tab ? "var(--color-saffron)" : "transparent", color: activeTab === tab ? "white" : "var(--color-text-muted)", borderRadius: "var(--radius-md)", padding: "0.5rem 1.25rem", textTransform: "capitalize" }}>
                {tab === "orders" ? `📋 Orders (${orders.length})` : `🌶️ Products`}
              </button>
            ))}
            <button onClick={fetchData} className="btn btn-secondary btn-sm" style={{ marginLeft: "0.5rem" }}>🔄 Refresh</button>
          </div>

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div className="admin-section">
              <div className="admin-section-header"><h2 className="admin-section-title">All Orders</h2></div>
              {orders.length === 0 ? (
                <div className="empty-state"><div className="empty-state-icon">📭</div><h3>No orders yet</h3><p>Orders will appear here once customers place them.</p></div>
              ) : (
                <div className="orders-table-wrapper">
                  <table className="orders-table">
                    <thead>
                      <tr><th>#</th><th>Customer</th><th>Phone</th><th>Product</th><th>Size</th><th>Qty</th><th>Total</th><th>Status</th><th>Date</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                      {orders.map((order, index) => (
                        <tr key={order._id}>
                          <td>{index + 1}</td>
                          <td>
                            <strong>{order.customerName}</strong><br />
                            <small style={{ color: "var(--color-text-muted)", fontSize: "0.78rem" }}>{order.address.substring(0, 30)}...</small>
                          </td>
                          <td><a href={`tel:${order.phone}`} style={{ color: "var(--color-saffron-dark)" }}>{order.phone}</a></td>
                          <td>{order.product}</td>
                          <td>{order.packetSize}</td>
                          <td>{order.packets}</td>
                          <td><strong style={{ color: "var(--color-saffron-dark)" }}>₹{order.totalPrice}</strong></td>
                          <td>
                            <select className="status-select" value={order.status} onChange={(e) => handleStatusChange(order._id, e.target.value)}>
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td style={{ fontSize: "0.8rem", whiteSpace: "nowrap" }}>{formatDate(order.createdAt)}</td>
                          <td>
                            <a href={`https://wa.me/91${order.phone}?text=${encodeURIComponent(`Hello ${order.customerName}! Your Natural Swad order of ${order.product} (${order.packetSize} x ${order.packets}) worth Rs.${order.totalPrice} has been ${order.status}. Thank you!`)}`}
                              target="_blank" rel="noreferrer" className="btn btn-sm" style={{ background: "#25d366", color: "white", marginRight: "0.3rem" }}>💬</a>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDeleteOrder(order._id)}>🗑️</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Products Tab */}
          {activeTab === "products" && (
            <>
              <div className="admin-section">
                <div className="admin-section-header"><h2 className="admin-section-title">Current Products</h2></div>
                {products.length === 0 ? (
                  <p style={{ color: "var(--color-text-muted)" }}>No products yet. Add one below.</p>
                ) : (
                  <div className="orders-table-wrapper">
                    <table className="orders-table">
                      <thead><tr><th>Product Name</th><th>Sizes & Prices</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead>
                      <tbody>
                        {products.map((product) => (
                          <tr key={product._id}>
                            <td><strong>{product.name}</strong><br /><small style={{ color: "var(--color-text-muted)" }}>{product.description?.substring(0, 50)}</small></td>
                            <td><div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>{product.sizes.map((s) => <span key={s.size} className="size-chip">{s.size} — ₹{s.price}</span>)}</div></td>
                            <td>{product.category}</td>
                            <td><span className={`badge ${product.available ? "badge-delivered" : "badge-cancelled"}`}>{product.available ? "Available" : "Unavailable"}</span></td>
                            <td>
                              <button className="btn btn-sm"
                                style={{ background: product.available ? "#fee2e2" : "#dcfce7", color: product.available ? "#dc2626" : "#16a34a" }}
                                onClick={() => handleToggleAvailability(product)}>
                                {product.available ? "Mark Unavailable" : "Mark Available"}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="admin-section">
                <div className="admin-section-header"><h2 className="admin-section-title">➕ Add New Product</h2></div>
                <form onSubmit={handleAddProduct}>
                  <div className="add-product-form">
                    <div className="form-group">
                      <label className="form-label">Product Name *</label>
                      <input type="text" className="form-input" placeholder="e.g., Coriander Powder"
                        value={newProduct.name} onChange={(e) => setNewProduct((p) => ({ ...p, name: e.target.value }))} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Category</label>
                      <input type="text" className="form-input" placeholder="e.g., Masala, Powder"
                        value={newProduct.category} onChange={(e) => setNewProduct((p) => ({ ...p, category: e.target.value }))} />
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Description</label>
                      <textarea className="form-textarea" placeholder="Short description of the product"
                        value={newProduct.description} onChange={(e) => setNewProduct((p) => ({ ...p, description: e.target.value }))} style={{ minHeight: "80px" }} />
                    </div>
                    <div className="full-width">
                      <label className="form-label">Sizes & Prices (leave blank to skip a size)</label>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
                        {newProduct.sizes.map((sizeObj, index) => (
                          <div key={sizeObj.size}>
                            <label style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--color-earthy)", display: "block", marginBottom: "0.3rem" }}>{sizeObj.size} — Price (₹)</label>
                            <input type="number" className="form-input" placeholder="e.g., 50"
                              value={sizeObj.price} onChange={(e) => handleSizeChange(index, "price", e.target.value)} min="1" />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="full-width">
                      <button type="submit" className="btn btn-primary btn-lg">➕ Add Product</button>
                    </div>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
