const mongoose = require("mongoose");
const Product = require("./models/product");
const sampleProducts = require("./data/sampleProducts");

// Connect to MongoDB (using the same URI as server.js)
mongoose.connect('mongodb://127.0.0.1:27017/stitchflix', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.log('❌ MongoDB connection error:', err));

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(sampleProducts);
    console.log("✅ Products Imported Successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error importing data:", error);
    process.exit(1);
  }
};

importData();
