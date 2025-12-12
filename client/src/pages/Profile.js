import React, { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { motion } from "framer-motion";
import "./Profile.css";

const Profile = () => {
  const {
    isLoggedIn,
    toggleLogin,
    homeAddress,
    setHomeAddress,
    pickupAddress,
    setPickupAddress,
    coupons,
    previousOrders,
  } = useContext(UserContext);

  const [activeTab, setActiveTab] = useState("details");

  // Mock data for new sections
  const [messages] = useState([
    { id: 1, from: "Support", text: "Your order #1234 has been shipped!", date: "2023-10-25" },
    { id: 2, from: "Promo", text: "New winter collection is here.", date: "2023-10-20" },
  ]);

  const [reviews] = useState([
    { id: 1, product: "Classic Denim Jacket", rating: 5, comment: "Love the fit!", date: "2023-09-15" },
    { id: 2, product: "Summer Dress", rating: 4, comment: "Nice fabric.", date: "2023-08-10" },
  ]);

  const [userDetails, setUserDetails] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 890"
  });

  const handleDetailsChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const handleUpdateAddress = (type) => {
    const current = type === "home" ? homeAddress : pickupAddress;
    const newAddress = prompt(`Enter your ${type} address:`, current);
    if (newAddress !== null) {
      if (type === "home") setHomeAddress(newAddress);
      else setPickupAddress(newAddress);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "details":
        return (
          <div className="profile-section">
            <h2>User Details</h2>
            <form className="user-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" name="name" value={userDetails.name} onChange={handleDetailsChange} />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" value={userDetails.email} onChange={handleDetailsChange} />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" value={userDetails.phone} onChange={handleDetailsChange} />
              </div>
              <button className="save-btn">Save Changes</button>
            </form>
          </div>
        );
      case "home-address":
        return (
          <div className="profile-section">
            <h2>Home Address</h2>
            <div className="address-card">
              <p>{homeAddress || "No home address set."}</p>
              <button onClick={() => handleUpdateAddress("home")}>Edit Address</button>
            </div>
          </div>
        );
      case "pickup-address":
        return (
          <div className="profile-section">
            <h2>Pickup Address</h2>
            <div className="address-card">
              <p>{pickupAddress || "No pickup address set."}</p>
              <button onClick={() => handleUpdateAddress("pickup")}>Edit Address</button>
            </div>
          </div>
        );
      case "orders":
        return (
          <div className="profile-section">
            <h2>Buying History & Orders</h2>
            {previousOrders.length > 0 ? (
              <ul className="order-list">
                {previousOrders.map((order, index) => (
                  <li key={index} className="order-item">
                    <div className="order-header">
                      <span>Order #{1000 + index}</span>
                      <span className="order-status">Delivered</span>
                    </div>
                    <div className="order-details">
                      <p>{order.name} - ${order.price}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No previous orders found.</p>
            )}
          </div>
        );
      case "coupons":
        return (
          <div className="profile-section">
            <h2>Your Coupons</h2>
            <div className="coupon-grid">
              {coupons.map((coupon, index) => (
                <div key={index} className="coupon-card">
                  <span className="coupon-code">{coupon}</span>
                  <span className="coupon-desc">Save on your next order!</span>
                </div>
              ))}
            </div>
          </div>
        );
      case "messages":
        return (
          <div className="profile-section">
            <h2>Messages</h2>
            <ul className="message-list">
              {messages.map((msg) => (
                <li key={msg.id} className="message-item">
                  <div className="msg-header">
                    <strong>{msg.from}</strong>
                    <span>{msg.date}</span>
                  </div>
                  <p>{msg.text}</p>
                </li>
              ))}
            </ul>
          </div>
        );
      case "reviews":
        return (
          <div className="profile-section">
            <h2>Personal Reviews</h2>
            <ul className="review-list">
              {reviews.map((review) => (
                <li key={review.id} className="review-item">
                  <h4>{review.product}</h4>
                  <div className="stars">{"⭐".repeat(review.rating)}</div>
                  <p>"{review.comment}"</p>
                  <span className="review-date">{review.date}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      default:
        return null;
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="profile-login-prompt">
        <h1>Please Log In</h1>
        <p>Access your profile to manage orders, addresses, and more.</p>
        <button onClick={toggleLogin} className="login-btn-large">Log In / Sign Up</button>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <aside className="profile-sidebar">
        <div className="user-summary">
          <div className="avatar">👤</div>
          <h3>{userDetails.name}</h3>
        </div>
        <nav className="profile-nav">
          <button className={activeTab === "details" ? "active" : ""} onClick={() => setActiveTab("details")}>User Details</button>
          <button className={activeTab === "home-address" ? "active" : ""} onClick={() => setActiveTab("home-address")}>Home Address</button>
          <button className={activeTab === "pickup-address" ? "active" : ""} onClick={() => setActiveTab("pickup-address")}>Pickup Address</button>
          <button className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>Your Orders</button>
          <button className={activeTab === "coupons" ? "active" : ""} onClick={() => setActiveTab("coupons")}>Coupons</button>
          <button className={activeTab === "messages" ? "active" : ""} onClick={() => setActiveTab("messages")}>Messages</button>
          <button className={activeTab === "reviews" ? "active" : ""} onClick={() => setActiveTab("reviews")}>Personal Reviews</button>
          <button onClick={toggleLogin} className="logout-btn">Logout</button>
        </nav>
      </aside>
      <main className="profile-content">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </main>
    </div>
  );
};

export default Profile;
