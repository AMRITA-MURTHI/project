import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import PricingSection from "./components/PricingSection";
import ComparisonTable from "./components/ComparisonTable";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <PricingSection />
      <ComparisonTable />
      <Footer />
    </>
  );
}

export default App;
