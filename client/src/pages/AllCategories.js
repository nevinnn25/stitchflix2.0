import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Home.css"; // Reuse home styles for consistency

const categories = [
    "Men", "Women", "Kids", "Pet", "Electronics",
    "Books", "Garden", "Beauty", "Stationary", "Home Supplies"
];

const AllCategories = () => {
    return (
        <div className="home-container" style={{ paddingTop: "40px" }}>
            <motion.h1
                className="section-title"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                All Categories
            </motion.h1>

            <div className="categories-grid" style={{ maxWidth: "1000px", margin: "0 auto", paddingBottom: "60px" }}>
                {categories.map((cat, index) => (
                    <Link to={`/category/${cat}`} key={cat} className="category-link">
                        <motion.div
                            className="category-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.05, backgroundColor: "var(--secondary-bg)" }}
                        >
                            <h3>{cat}</h3>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default AllCategories;
