import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoginModal from "./LoginModal";
import sampleProducts from "../data/sampleProducts";
import { useShop } from "../context/ShopContext";
import "./Navbar.css";

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("login"); // "login" or "signup"

  const [isListening, setIsListening] = useState(false);

  const navigate = useNavigate();
  const { toggleCart, cartItems } = useShop();

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim()) {
      const results = sampleProducts.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5); // Limit to 5 results
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/category/${searchQuery}`);
      setSearchQuery("");
      setSearchResults([]);
      setSearchOpen(false);
    }
  };

  const handleVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("Voice search is not supported in this browser.");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      handleSearchSubmit(); // Auto-submit after voice input
    };

    recognition.start();
  };

  const handleResultClick = (product) => {
    navigate(`/category/${product.category}`);
    setSearchQuery("");
    setSearchResults([]);
    setSearchOpen(false);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-mode", !darkMode);
  };

  const openModal = (mode) => {
    setModalMode(mode);
    setIsModalOpen(true);
  };

  return (
    <>
      <nav className={`navbar ${darkMode ? "dark" : ""}`}>
        <div className="navbar-container">
          <div className="navbar-left">
            <Link to="/" className="logo">
              StitchFlix 2.0
            </Link>
            <ul className="nav-links">
              <li><Link to="/">Home</Link></li>
              <li className="dropdown">
                <span>Categories ▾</span>
                <div className="mega-menu">
                  <div className="mega-menu-content">
                    <div className="mega-column">
                      <h3>Men</h3>
                      <ul>
                        <li><Link to="/category/Men">Shirts</Link></li>
                        <li><Link to="/category/Men">Pants</Link></li>
                        <li><Link to="/category/Men">Shoes</Link></li>
                        <li><Link to="/category/Men">Accessories</Link></li>
                        <li><Link to="/category/Men" className="view-all-link">View All Men</Link></li>
                      </ul>
                    </div>
                    <div className="mega-column">
                      <h3>Women</h3>
                      <ul>
                        <li><Link to="/category/Women">Dresses</Link></li>
                        <li><Link to="/category/Women">Tops</Link></li>
                        <li><Link to="/category/Women">Bags</Link></li>
                        <li><Link to="/category/Women">Skincare</Link></li>
                        <li><Link to="/category/Women" className="view-all-link">View All Women</Link></li>
                      </ul>
                    </div>
                    <div className="mega-column">
                      <h3>Kids</h3>
                      <ul>
                        <li><Link to="/category/Kids">Toys</Link></li>
                        <li><Link to="/category/Kids">Clothes</Link></li>
                        <li><Link to="/category/Kids">Shoes</Link></li>
                        <li><Link to="/category/Kids" className="view-all-link">View All Kids</Link></li>
                      </ul>
                    </div>
                    <div className="mega-column">
                      <h3>More Categories</h3>
                      <ul>
                        <li><Link to="/category/Pet">Pet</Link></li>
                        <li><Link to="/category/Electronics">Electronics</Link></li>
                        <li><Link to="/category/Books">Books</Link></li>
                        <li><Link to="/category/Garden">Garden</Link></li>
                        <li><Link to="/category/Beauty">Beauty</Link></li>
                        <li><Link to="/category/Stationary">Stationary</Link></li>
                        <li><Link to="/category/Home Supplies">Home Supplies</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
              <li><Link to="/about">About</Link></li>
              <li>
                <Link to="/recommender" className="brain-link" title="AI Recommender">
                  <span role="img" aria-label="brain">🧠</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="navbar-right">
            <div className={`search-container ${searchOpen ? "active" : ""}`}>
              <button
                className="search-toggle"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                🔍
              </button>
              <form
                className="search-form"
                onSubmit={handleSearchSubmit}
              >
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <button
                  type="button"
                  className={`voice-search-btn ${isListening ? "listening" : ""}`}
                  onClick={handleVoiceSearch}
                  title="Voice Search"
                >
                  🎤
                </button>
                {searchResults.length > 0 && (
                  <ul className="search-results">
                    {searchResults.map((product) => (
                      <li key={product.id} onClick={() => handleResultClick(product)}>
                        <img src={product.image} alt={product.name} className="result-thumb" />
                        <span>{product.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </form>
            </div>

            <Link to="/profile" className="nav-btn icon-btn" title="Profile">
              👤
            </Link>

            <button className="nav-btn icon-btn" onClick={toggleCart} title="Cart">
              🛒
              {cartItems.length > 0 && <span className="cart-badge">{cartItems.length}</span>}
            </button>

            <button className="mode-toggle" onClick={toggleDarkMode}>
              {darkMode ? "☀️" : "🌙"}
            </button>

            <div className="auth-buttons">
              <button className="auth-btn login" onClick={() => openModal("login")}>Log In</button>
              <button className="auth-btn signup" onClick={() => openModal("signup")}>Sign Up</button>
            </div>
          </div>
        </div>
      </nav>

      <LoginModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={modalMode}
        setMode={setModalMode}
      />
    </>
  );
}

export default Navbar;
