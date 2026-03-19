// src/components/ProductCard.jsx

import { useNavigate } from "react-router-dom";

// Map product names to their image files
const productImages = {
  "Chicken Sukka Masala": "/src/assets/images/ch.jpg",
  "All In One Bafath": "/src/assets/images/bf.jpg",
  "Fish Fry Masala": "/src/assets/images/fh.jpg",
  "Garam Masala": "/src/assets/images/ch.jpg",
};

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleOrderClick = () => {
    navigate("/order", { state: { selectedProduct: product } });
  };

  // Get image for this product, or fall back to emoji
  const imageSrc = productImages[product.name];

  return (
    <div className="product-card">
      {/* Product Image */}
      <div className="product-image-wrapper">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={product.name}
            className="product-image"
            onError={(e) => {
              // If image fails to load, hide it and show emoji
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
        ) : null}
        <div
          className="product-image-placeholder"
          style={{ display: imageSrc ? "none" : "flex" }}
        >
          🌶️
        </div>

        {product.available && (
          <div className="product-available-badge">In Stock</div>
        )}
      </div>

      {/* Product Info */}
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">
          {product.description || "Authentic homemade spice blend"}
        </p>

        <div className="product-sizes">
          {product.sizes.map((sizeObj) => (
            <div key={sizeObj.size} className="size-chip">
              {sizeObj.size} — <span>₹{sizeObj.price}</span>
            </div>
          ))}
        </div>

        <button
          className="btn btn-primary"
          style={{ width: "100%" }}
          onClick={handleOrderClick}
          disabled={!product.available}
        >
          {product.available ? "🛒 Order Now" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
