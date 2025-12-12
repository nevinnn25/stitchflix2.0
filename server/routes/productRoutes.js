const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET /api/products  -> all products (with optional ?limit= and ?search=)
router.get("/", async (req, res) => {
  try {
    const { limit, search } = req.query;
    const q = search
      ? { name: { $regex: search, $options: "i" } }
      : {};
    const query = Product.find(q);
    if (limit) query.limit(parseInt(limit));
    const products = await query.exec();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/category/:name  -> products by category
router.get("/category/:name", async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.name });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products  -> add single product (body: JSON product)
router.post("/", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
