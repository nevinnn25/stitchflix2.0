import React, { useEffect, useState } from "react";
import { fetchProducts } from "./api";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "serif" }}>
      <h1>👜 StitchFlix 2.0</h1>
      <h3>Explore our classic collections ✨</h3>
      <button
        onClick={() => window.location.reload()}
        style={{
          padding: "10px 20px",
          backgroundColor: "#b5a27f",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Explore
      </button>

      <div style={{ marginTop: "30px" }}>
        {products.length === 0 ? (
          <p>Loading products...</p>
        ) : (
          <ul>
            {products.map((p) => (
              <li key={p._id}>
                <strong>{p.name}</strong> — ${p.price}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
