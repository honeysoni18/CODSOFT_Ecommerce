import React, { useState } from "react";
import Header from "./components/Header.js";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import HomeScreen from "./components/screens/HomeScreen.js"; 
import SignUpScreen from "./components/screens/SignUpScreen.js";
import LoginScreen from "./components/screens/LoginScreen.js";
import CartScreen from "./components/screens/CartScreen.js";
import ProductScreen from "./components/screens/productscreen.js";
import CategoryScreen from "./components/screens/CategoryScreen";
import PlaceOrderScreen from "./components/screens/PlaceOrderScreen.js";
import CheckoutScreen from "./components/screens/CheckoutScreen.js";
import SearchResultsScreen from "./components/screens/SearchScreen.js";
import OrderDetailsScreen from "./components/screens/OrderDetailsScreen.js";
import MyOrdersScreen from "./components/screens/MyOrdersScreen.js";
import UserProfileScreen from "./components/screens/UserProfileScreen.js";
import Footer from "./components/footer";

const App = () => {
  // ✅ State for selected category
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <div>
      <Router>
        {/* Pass state to Header */}
        <Header
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <Routes>
          {/* Pass selectedCategory to HomeScreen so products are filtered */}
          <Route
            exact
            path="/"
            element={<HomeScreen selectedCategory={selectedCategory} />}
          />
          <Route exact path="/product/:id" element={<ProductScreen />} />
          <Route exact path="/login" element={<LoginScreen />} />
          <Route exact path="/signup" element={<SignUpScreen />} />
          <Route exact path="/cart/:id?" element={<CartScreen />} />
          <Route path="/placeorder" element={<PlaceOrderScreen />} />
          <Route path="/checkout" element={<CheckoutScreen />} />
          <Route path="/search/:keyword" element={<SearchResultsScreen />} />
          <Route path="/order/:id" element={<OrderDetailsScreen />} />
          <Route path="/myorders" element={<MyOrdersScreen />} />
          <Route path="/profile" element={<UserProfileScreen />} />
        </Routes>

        
      </Router>
    </div>
  );
};

export default App;
