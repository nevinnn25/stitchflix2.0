import React from "react";
import { motion } from "framer-motion";
import { useShop } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const { addToCart, addToWishlist, isInWishlist, removeFromWishlist } = useShop();
  const isWishlisted = isInWishlist(product.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <motion.div
        className="product-card"
        whileHover={{ y: -10, scale: 1.02 }}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
        style={{
          background: "var(--card-bg, #fff)",
          borderRadius: "15px",
          overflow: "hidden",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          height: "100%"
        }}
      >
        <div className="image-container" style={{ position: "relative", overflow: "hidden", height: "250px" }}>
          <motion.img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />
          <motion.button
            className="wishlist-btn"
            onClick={handleWishlistClick}
            whileTap={{ scale: 0.8 }}
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              background: "rgba(255,255,255,0.8)",
              border: "none",
              borderRadius: "50%",
              width: "35px",
              height: "35px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1.2rem",
              color: isWishlisted ? "red" : "#ccc",
              zIndex: 2
            }}
          >
            {isWishlisted ? "❤️" : "🤍"}
          </motion.button>
        </div>

        <div className="product-info" style={{ padding: "15px", flex: 1, display: "flex", flexDirection: "column" }}>
          <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem", fontWeight: "600" }}>{product.name}</h3>
          <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "1.2rem", fontWeight: "bold", color: "var(--accent-color, #ff4081)" }}>
              ${product.price}
            </span>
            <motion.button
              onClick={handleAddToCart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "var(--text-color, #333)",
                color: "#fff",
                border: "none",
                padding: "8px 15px",
                borderRadius: "20px",
                cursor: "pointer",
                fontSize: "0.9rem"
              }}
            >
              Add to Cart
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
