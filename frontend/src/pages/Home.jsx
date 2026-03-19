// src/pages/Home.jsx
// Landing page for Natural Swad

import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* ─── Hero Section ─────────────────────────────────── */}
      <section className="hero">
        <div className="hero-visual" />
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">🌶️ Homemade · Authentic · Natural</div>
            <h1 className="hero-title">
              Natural <span>Swad</span>
            </h1>
            <p className="hero-tagline kannada-text">
              ಪ್ರತಿ ರುಚಿಯಲ್ಲೂ ಸಂಪ್ರದಾಯ
            </p>
            <p className="hero-description">
              Tradition in every taste. Experience the authentic flavors of
              homemade spice blends crafted with love, using age-old recipes
              passed down through generations.
            </p>
            <div className="hero-buttons">
              <button
                className="btn btn-primary btn-lg"
                onClick={() => navigate("/order")}
              >
                🛒 Order Now
              </button>
              <button
                className="btn btn-secondary btn-lg"
                onClick={() => navigate("/products")}
                style={{ borderColor: "rgba(255,255,255,0.5)", color: "white" }}
              >
                View Products
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features Section ─────────────────────────────── */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Natural Swad?</h2>
            <p className="section-subtitle">Pure, authentic, and made with heart</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌿</div>
              <h3 className="feature-title">100% Natural</h3>
              <p className="feature-text">
                No artificial colors, preservatives, or additives. Just pure
                spices and natural ingredients sourced fresh.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👐</div>
              <h3 className="feature-title">Handcrafted</h3>
              <p className="feature-text">
                Every batch is carefully hand-ground and blended following
                traditional family recipes.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📦</div>
              <h3 className="feature-title">Multiple Sizes</h3>
              <p className="feature-text">
                Available in 50g, 100g, 200g, and 500g packs — perfect for
                every household need.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3 className="feature-title">Home Delivery</h3>
              <p className="feature-text">
                Order online and get fresh spices delivered right to your
                doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured Product — All In One Bafath ─────────── */}
      <section style={{ padding: "5rem 0", background: "white" }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Signature Product</h2>
            <p className="section-subtitle">The one masala for everything — All In One Bafath</p>
          </div>

          <div style={{ display: "flex", gap: "3rem", alignItems: "center", flexWrap: "wrap" }}>

            {/* Product Image */}
            <div style={{ flex: 1, minWidth: "280px", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
              <img
                src="/src/assets/images/bf.jpg"
                alt="All In One Bafath"
                style={{ width: "100%", height: "380px", objectFit: "cover", display: "block" }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              {/* Fallback if image not found */}
              <div style={{ display: "none", height: "380px", background: "linear-gradient(135deg, var(--color-parchment), var(--color-cream))", alignItems: "center", justifyContent: "center", fontSize: "8rem" }}>
                🌶️
              </div>
            </div>

            {/* Product Info */}
            <div style={{ flex: 1.5, minWidth: "280px" }}>
              <div style={{ display: "inline-block", background: "var(--color-parchment)", color: "var(--color-saffron-dark)", padding: "0.3rem 1rem", borderRadius: "var(--radius-full)", fontSize: "0.85rem", fontWeight: "700", marginBottom: "1rem" }}>
                ⭐ Bestseller
              </div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--color-earthy)", marginBottom: "1rem" }}>
                All In One Bafath
              </h3>
              <p style={{ color: "var(--color-text-muted)", lineHeight: "1.8", marginBottom: "1.5rem" }}>
                The ultimate all-purpose coastal masala blend. Perfect for meat, fish, chicken,
                and vegetables — one masala that does it all. Made with hand-picked whole spices
                following a traditional Mangalorean recipe passed down through generations.
              </p>

              {/* Feature badges */}
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                {["🌿 100% Natural", "👐 Handmade", "🐟 Works for Fish", "🍗 Works for Chicken", "🥬 Works for Veggies"].map((tag) => (
                  <span key={tag} style={{ background: "var(--color-cream)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-full)", padding: "0.3rem 0.8rem", fontSize: "0.82rem", fontWeight: "600", color: "var(--color-earthy)" }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Pricing grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.75rem", marginBottom: "1.5rem" }}>
                {[
                  { size: "50g",  price: 60  },
                  { size: "100g", price: 100 },
                  { size: "200g", price: 190 },
                  { size: "500g", price: 450 },
                ].map((item) => (
                  <div key={item.size} style={{ background: "var(--color-parchment)", borderRadius: "var(--radius-md)", padding: "0.75rem", textAlign: "center" }}>
                    <div style={{ fontWeight: "700", color: "var(--color-earthy)" }}>{item.size}</div>
                    <div style={{ color: "var(--color-saffron-dark)", fontWeight: "700", fontSize: "1.1rem" }}>₹{item.price}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <button className="btn btn-primary btn-lg" onClick={() => navigate("/order")}>
                  🛒 Order Now
                </button>
                <button className="btn btn-secondary btn-lg" onClick={() => navigate("/products")}>
                  View All Products
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ───────────────────────────────────── */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--color-saffron), var(--color-saffron-dark))",
          padding: "4rem 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "white", marginBottom: "1rem" }}>
            Ready to experience authentic flavors?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "2rem", fontSize: "1.1rem" }}>
            Place your order today and get it delivered to your home
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              className="btn btn-lg"
              style={{ background: "white", color: "var(--color-saffron-dark)", fontWeight: "700" }}
              onClick={() => navigate("/order")}
            >
              🛒 Order Now
            </button>
            <a
              href="https://wa.me/916361639804"
              target="_blank"
              rel="noreferrer"
              className="btn btn-lg"
              style={{ background: "#25d366", color: "white", fontWeight: "700" }}
            >
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;