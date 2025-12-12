import React, { useState, useContext, useEffect } from "react";
import sampleProducts from "../data/sampleProducts";
import ProductCard from "../components/ProductCard";
import { UserContext } from "../context/UserContext";
import "./Recommender.css";

const Recommender = () => {
  const { previousOrders, isLoggedIn } = useContext(UserContext);

  const [category, setCategory] = useState("Men");
  const [season, setSeason] = useState("Summer");
  const [style, setStyle] = useState("Casual");
  const [maxPrice, setMaxPrice] = useState(100);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const trendingProducts = [...sampleProducts].sort((a, b) => b.price - a.price).slice(0, 5);
  const shoppingHabitProducts = [...sampleProducts].filter(() => Math.random() > 0.7).slice(0, 5);

  const [basedOnPreviousOrders, setBasedOnPreviousOrders] = useState([]);
  useEffect(() => {
    if (isLoggedIn && previousOrders.length > 0) {
      const recommended = sampleProducts.filter(
        (product) => !previousOrders.find(order => order.id === product.id) &&
          previousOrders.some(order => order.category === product.category)
      ).slice(0, 5);
      setBasedOnPreviousOrders(recommended);
    }
  }, [previousOrders, isLoggedIn]);

  const handleRecommend = () => {
    setIsLoading(true);
    setHasSearched(true);

    // Simulate AI processing time
    setTimeout(() => {
      const result = sampleProducts.filter((product) => {
        const matchesCategory = category === "All" || product.category === category;
        const matchesPrice = product.price <= maxPrice;
        // Mocking style/season matching as sampleProducts might not have these fields
        // In a real app, we'd check product.season === season etc.
        return matchesCategory && matchesPrice;
      });
      setFilteredProducts(result);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="recommender-container">
      {/* Sidebar Filters */}
      <div className="recommender-sidebar">
        <h2 className="recommender-header">AI Filters</h2>

        <div className="filter-group">
          <label>Category</label>
          <select className="filter-select" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="All">All Categories</option>
            {["Men", "Women", "Kids", "Pet", "Electronics", "Books", "Garden", "Beauty", "Stationary", "Home Supplies"].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Season</label>
          <select className="filter-select" value={season} onChange={e => setSeason(e.target.value)}>
            <option value="Summer">Summer</option>
            <option value="Winter">Winter</option>
            <option value="All">All Seasons</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Style / Vibe</label>
          <select className="filter-select" value={style} onChange={e => setStyle(e.target.value)}>
            <option value="Casual">Casual</option>
            <option value="Formal">Formal</option>
            <option value="Sporty">Sporty</option>
            <option value="Vintage">Vintage</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Max Price: ${maxPrice}</label>
          <input
            type="range"
            min="10"
            max="1000"
            step="10"
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
            className="filter-input"
          />
        </div>

        <button
          className="recommend-btn"
          onClick={handleRecommend}
          disabled={isLoading}
        >
          {isLoading ? "Thinking..." : "Ask AI Recommender"}
        </button>
      </div>

      {/* Main Content */}
      <div className="recommender-main">
        <h1 className="recommender-header">AI Personal Stylist</h1>

        {/* AI Results */}
        <div className="results-section">
          <h2 className="section-title">AI Recommendations</h2>

          {isLoading ? (
            <div className="loading-state">
              <p>🤖 AI is analyzing your preferences...</p>
            </div>
          ) : (
            <div className="products-grid">
              {hasSearched && filteredProducts.length === 0 && (
                <p>No matches found. Try adjusting your filters.</p>
              )}
              {filteredProducts.map(p => <ProductCard key={p.id} product={p} showAddToCart={true} />)}
              {!hasSearched && (
                <p style={{ color: '#7f8c8d' }}>Select your preferences and ask the AI for recommendations!</p>
              )}
            </div>
          )}
        </div>

        {/* Other Sections */}
        {!isLoading && !hasSearched && (
          <>
            <h2 className="section-title">Trending Now</h2>
            <div className="products-grid">
              {trendingProducts.map(p => <ProductCard key={p.id} product={p} showAddToCart={true} />)}
            </div>

            <h2 className="section-title">Based on Shopping Habits</h2>
            <div className="products-grid">
              {shoppingHabitProducts.map(p => <ProductCard key={p.id} product={p} showAddToCart={true} />)}
            </div>

            {isLoggedIn && previousOrders.length > 0 && (
              <>
                <h2 className="section-title">Because You Bought...</h2>
                <div className="products-grid">
                  {basedOnPreviousOrders.length > 0 ? basedOnPreviousOrders.map(p => <ProductCard key={p.id} product={p} showAddToCart={true} />) : <p>No specific history recommendations yet.</p>}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Recommender;
