import React from "react";
import PricingCard from "./PricingCard";

const PricingSection = () => {
  return (
    <section className="pricing-section">
      <h1>Affordable Pricing</h1>
      <p>Choose a plan that works best for you.</p>

      <div className="pricing-container">
        <PricingCard
          title="Basic"
          price="₹499"
          features={["1 User", "5 Projects", "Email Support"]}
        />

        <PricingCard
          title="Standard"
          price="₹999"
          popular={true}
          features={["5 Users", "20 Projects", "Priority Support"]}
        />

        <PricingCard
          title="Premium"
          price="₹1499"
          features={[
            "Unlimited Users",
            "Unlimited Projects",
            "24/7 Support",
          ]}
        />
      </div>
    </section>
  );
};

export default PricingSection;
