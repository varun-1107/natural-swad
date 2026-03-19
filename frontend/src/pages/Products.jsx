// src/pages/Products.jsx
// Lists all available products fetched from the backend

import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products from backend when page loads
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data.data || []);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Could not load products. Showing default product.");

        // Fallback: show default Garam Masala even if API fails
        setProducts([
          {
            _id: "default",
            name: "Garam Masala",
            description:
              "Authentic homemade garam masala blend with hand-picked spices. Made fresh with traditional family recipes.",
            sizes: [
              { size: "50g", price: 50 },
              { size: "100g", price: 80 },
              { size: "200g", price: 160 },
              { size: "500g", price: 400 },
            ],
            available: true,
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Our Products</h1>
          <p>Authentic homemade spice blends for your kitchen</p>
        </div>
      </div>

      {/* Products Section */}
      <section className="products-page">
        <div className="container">
          {/* Error warning (still shows products as fallback) */}
          {error && (
            <div className="error-message" style={{ marginBottom: "1.5rem" }}>
              ⚠️ {error}
            </div>
          )}

          {/* Loading State */}
          {loading ? (
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p style={{ color: "var(--color-text-muted)" }}>
                Loading products...
              </p>
            </div>
          ) : products.length === 0 ? (
            // Empty State
            <div className="empty-state">
              <div className="empty-state-icon">🌶️</div>
              <h3>No products available right now</h3>
              <p>Please check back soon!</p>
            </div>
          ) : (
            // Product Grid
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Products;
