import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProductGrid from "./pages/ProductGrid.jsx";
import Fashion from "./pages/Fashion.jsx";
import WeightLoss from "./pages/WeightLoss.jsx";
import Checkout from "./pages/Checkout.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-20"> {/* Push content below fixed navbar */}
        <Routes>
          <Route path="/" element={<ProductGrid />} />
          <Route path="/products" element={<ProductGrid />} />
          <Route path="/fashion" element={<Fashion />} />
          <Route path="/weight-loss" element={<WeightLoss />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}
