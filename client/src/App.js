import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Categories from "./pages/Categories";
import AllCategories from "./pages/AllCategories";
import Home from "./pages/Home";

import About from "./pages/About";
import Recommender from "./pages/Recommender";
import { ShopProvider } from "./context/ShopContext";
import { ProductProvider } from "./context/ProductContext";

import CartSidebar from "./components/CartSidebar";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProductManagement from "./pages/admin/ProductManagement";
import UserManagement from "./pages/admin/UserManagement";
import OrderManagement from "./pages/admin/OrderManagement";

function Layout({ children }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="App">
      {!isAdminRoute && <Navbar />}
      {!isAdminRoute && <CartSidebar />}
      {children}
    </div>
  );
}

function App() {
  return (
    <ShopProvider>
      <ProductProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/recommender" element={<Recommender />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/categories" element={<AllCategories />} />
              <Route path="/category/:categoryName" element={<Categories />} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/products" element={<ProductManagement />} />
              <Route path="/admin/users" element={<UserManagement />} />
              <Route path="/admin/orders" element={<OrderManagement />} />
            </Routes>
          </Layout>
        </Router>
      </ProductProvider>
    </ShopProvider>
  );
}

export default App;
