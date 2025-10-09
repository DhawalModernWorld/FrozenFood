import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home/Home";
import Products from "./pages/Products/Products";
import ProductExplore from "./pages/ProductExplore/ProductExplore";
import Orders from "./pages/Orders/Orders";
import Users from "./pages/Users/Users";
import Recipes from "./pages/Recipes/Recipes";
import About from "./pages/About/About";        
import Contact from "./pages/Contact/Contact";  
import Login from "./pages/Login/Login";        // ✅ Sign In page
import Signup from "./pages/Signup/Signup";     // ✅ Sign Up page

// Components
import Navbar from "./components/Navbar/Navbar";

// Styles
import "./index.css";

function App() {
  const [user, setUser] = useState(null); // logged-in user state

  return (
    <Router>
      <Navbar />
      <div className="pt-24 min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductExplore />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/users" element={<Users />} />
          <Route path="/recipes" element={<Recipes user={user} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />       {/* Sign In route */}
          <Route path="/signup" element={<Signup />} />     {/* Sign Up route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
