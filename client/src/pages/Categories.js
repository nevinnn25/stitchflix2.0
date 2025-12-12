import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import sampleProducts from "../data/sampleProducts";

const punchlines = [
  "🔥 Hot Deals Every Day!",
  "🛍️ Explore the Latest Trends!",
  "🎁 Special Offers Just for You!",
  "👗 Fashion, Tech, and More!",
  "💰 Save Big, Shop Smart!"
];

const Home = () => {
  const [exploreProducts, setExploreProducts] = useState([]);
  const [currentPunchline, setCurrentPunchline] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPunchline((prev) => (prev + 1) % punchlines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "1100px", margin: "0 auto" }}>

      {/* Banner */}
      <div style={{ marginBottom: "20px", overflow: "hidden", borderRadius: "10px" }}>
        <img
          src="/banner1.jpg"
          alt="StitchFlix Banner"
          style={{
            width: "100%",
            height: "300px",
            objectFit: "cover",
            animation: "slide 10s infinite alternate"
          }}
        />
      </div>

      {/* Punchline */}
      <div style={{
        marginBottom: "20px",
        padding: "15px",
        backgroundColor: "#003f88",      /* Deep Blue */
        color: "white",
        borderRadius: "10px",
        textAlign: "center",
        fontSize: "1.3rem",
        fontWeight: "bold",
      }}>
        {punchlines[currentPunchline]}
      </div>

      <h1 style={{ textAlign: "center", fontSize: "2rem", marginBottom: "15px", color: "var(--button-bg)" }}>
        Welcome to StitchFlix 2.0
      </h1>

      {/* Product Grid */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", justifyContent: "center" }}>
        {exploreProducts.map((p) => (
          <ProductCard key={p.id} product={p} showAddToCart />
        ))}
      </div>

      <style>
        {`
          @keyframes slide {
            0% { transform: translateX(0); }
            50% { transform: translateX(-10px); }
            100% { transform: translateX(0); }
          }
        `}
      </style>
    </div>
  );
};

export default Home;
