import React from "react";

const PricingCard = ({ title, price, features, popular }) => {
  return (
    <div className={`pricing-card ${popular ? "popular" : ""}`}>
      {popular && <span className="badge">Most Popular</span>}
      <h3>{title}</h3>
      <h2>{price} / month</h2>
      <ul>
        {features.map((item, index) => (
          <li key={index}>✓ {item}</li>
        ))}
      </ul>
      <button>Choose Plan</button>
    </div>
  );
};

export default PricingCard;
