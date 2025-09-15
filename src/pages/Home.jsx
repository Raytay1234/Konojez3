import React from "react";
import Hero from "../components/Hero.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/Home.css";

const Home = () => {
  return (
    <>
      <Hero />
      <ProductGrid />
      <Footer />
    </>
  );
};

export default Home;
