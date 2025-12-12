import React, { createContext, useState } from "react";

// Create context
export const UserContext = createContext();

// Create provider
export const UserProvider = ({ children }) => {
  // Login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // User addresses
  const [homeAddress, setHomeAddress] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");

  // Coupons
  const [coupons, setCoupons] = useState(["WELCOME10", "FREESHIP"]);

  // Previous orders
  const [previousOrders, setPreviousOrders] = useState([]);

  // Toggle login/logout
  const toggleLogin = () => setIsLoggedIn(!isLoggedIn);

  return (
    <UserContext.Provider
      value={{
        isLoggedIn,
        toggleLogin,
        homeAddress,
        setHomeAddress,
        pickupAddress,
        setPickupAddress,
        coupons,
        previousOrders,
        setPreviousOrders,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
