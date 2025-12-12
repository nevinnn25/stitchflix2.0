import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import sampleProducts from "../data/sampleProducts";
import ProductCard from "../components/ProductCard";
import "./Home.css";

const testimonials = [
  { id: 1, name: "Sarah J.", text: "Absolutely love the quality! 😍", sticker: "💖" },
  { id: 2, name: "Mike T.", text: "Fastest delivery ever. 🚀", sticker: "🔥" },
  { id: 3, name: "Emily R.", text: "The fit is just perfect. ✨", sticker: "👗" },
  { id: 4, name: "David K.", text: "Customer service was amazing! 💯", sticker: "🤝" },
  { id: 5, name: "Jessica L.", text: "My new favorite store. ❤️", sticker: "🛍️" },
];

const HomePage = () => {
  // Mock data for different sections
  const trendingProducts = sampleProducts.slice(0, 4);
  const newArrivals = sampleProducts.slice(4, 8);
  const dealsProducts = sampleProducts.slice(2, 6);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">Elevate Your Style</h1>
          <p className="hero-subtitle">
            Curated fashion that speaks to your soul. Discover the latest trends today.
          </p>
          <Link to="/categories">
            <motion.button
              className="hero-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Shop Collection
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Trending Now */}
      <motion.section
        className="section-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="section-header">
          <h2 className="section-title">🔥 Trending Now</h2>
          <Link to="/category/Women" className="view-all">View All →</Link>
        </div>
        <div className="product-grid">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </motion.section>

      {/* New Arrivals */}
      <motion.section
        className="section-container bg-secondary"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="section-header">
          <h2 className="section-title">✨ New Arrivals</h2>
          <Link to="/category/Men" className="view-all">View All →</Link>
        </div>
        <div className="product-grid">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </motion.section>

      {/* Top Categories */}
      <motion.section
        className="categories-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <h2 className="section-title center">🏆 Top Categories</h2>
        <div className="categories-grid">
          {["Men", "Women", "Kids", "Electronics"].map((cat, index) => (
            <Link to={`/category/${cat}`} key={cat} className="category-link">
              <motion.div
                className="category-card"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h3>{cat}</h3>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* Deals of the Week */}
      <motion.section
        className="section-container deals-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="section-header">
          <h2 className="section-title">⚡ Deals of the Week</h2>
          <div className="timer-badge">Ends in 24h!</div>
        </div>
        <div className="product-grid">
          {dealsProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </motion.section>

      {/* Dynamic Comments Section */}
      <section className="comments-section">
        <h2 className="section-title center">Customer Love</h2>
        <div className="testimonial-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[index].id}
              className="testimonial-card"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              <div className="sticker">{testimonials[index].sticker}</div>
              <p className="testimonial-text">"{testimonials[index].text}"</p>
              <h4 className="testimonial-name">- {testimonials[index].name}</h4>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title center">Why StitchFlix 2.0?</h2>
          <p className="about-text">
            We bring you the latest fashion trends, handpicked collections, and
            premium quality products — all in one place. Shop with confidence and
            enjoy seamless delivery across the country.
          </p>
        </motion.div>
      </section>

    </div>
  );
};

export default HomePage;
