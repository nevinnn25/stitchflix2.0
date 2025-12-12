import React, { useState } from "react";
import sampleProducts from "../data/sampleProducts";
import ProductCard from "./ProductCard";

const RecommenderForm = () => {
  const [category, setCategory] = useState("Men");
  const [priceRange, setPriceRange] = useState("100");
  const [season, setSeason] = useState("All");
  const [recommended, setRecommended] = useState([]);

  const handleRecommend = () => {
    const filtered = sampleProducts.filter((p) => {
      const priceCheck = p.price <= parseInt(priceRange);
      const categoryCheck = category === "All" || p.category === category;
      return priceCheck && categoryCheck;
    });
    setRecommended(filtered.slice(0, 10));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "'Arial', sans-serif", backgroundColor: "#fdf6e3", color: "#4b3b2a" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "20px" }}>Product Recommender</h1>
      <div className="recommender-form">
        <label>Category:</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Men</option>
          <option>Women</option>
          <option>Kids</option>
          <option>Pet</option>
          <option>Electronics</option>
          <option>Books</option>
          <option>Garden</option>
          <option>Beauty</option>
          <option>Stationary</option>
          <option>Home Supplies</option>
        </select>

        <label>Max Price ($):</label>
        <input type="number" value={priceRange} onChange={(e) => setPriceRange(e.target.value)} />

        <button onClick={handleRecommend}>Recommend</button>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginTop: "20px" }}>
        {recommended.map((product) => (
          <ProductCard key={product.id} product={product} showAddToCart={true} />
        ))}
      </div>
    </div>
  );
};

export default RecommenderForm;
