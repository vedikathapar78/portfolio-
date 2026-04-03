import React, { useState } from "react";


const plans = {
  Static: {
    title: "Design Make this Page",
    subtitle: "Static Website",
    price: "₹2,999",
    note: "one-time payment",
    desc: "Perfect for individuals and small businesses who need a clean, fast, and professional static website with no backend complexity.",
    features: [
      "1 Page Design",
      "HTML & CSS",
      "Responsive Design",
      "Content Upload",
      "Basic SEO Setup",
      "Cross Browser Support",
      "1 Revision Round",
      "Delivery in 3 Days",
    ],
  },
  Standard: {
    title: "Design Make this Page",
    subtitle: "Elementor / CMS",
    price: "₹4,999",
    note: "one-time payment",
    desc: "Making this the first true generator on the Internet. It uses a dictionary & plugin Development for a fully dynamic experience.",
    features: [
      "1 Page with Elementor",
      "Multipage Elementor",
      "Design Customization",
      "Design Figma",
      "Responsive Design",
      "MAintaine Design",
      "Content Upload",
      "Content Upload",
    ],
  },
  Premium: {
    title: "Design Make this Page",
    subtitle: "Full Stack / React",
    price: "₹9,999",
    note: "one-time payment",
    desc: "A complete premium solution for businesses that need a full-featured web application built with modern technologies and best practices.",
    features: [
      "Full React App",
      "Backend Integration",
      "Database Setup",
      "Admin Dashboard",
      "SEO Optimised",
      "Performance Tuned",
      "Unlimited Revisions",
      "30 Days Support",
    ],
  },
};

const CheckIcon = () => (
  <svg className="pricing-check" viewBox="0 0 20 20" fill="none">
    <path
      d="M4 10l4.5 4.5L16 6"
      stroke="#E84343"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Pricing = () => {
  const [active, setActive] = useState("Standard");
  const [animKey, setAnimKey] = useState(0);

  const plan = plans[active];

  const handleTab = (tab) => {
    setActive(tab);
    setAnimKey((k) => k + 1);
  };

  return (
    <section className="pricing-section">
      {/* Left */}
      <div className="pricing-left">
        <span className="pricing-label">Pricing</span>
        <h2 className="pricing-heading">
          My <em>Pricing</em>
        </h2>
      </div>

      {/* Right */}
      <div className="pricing-right">
        {/* Recommended badge above Standard tab */}
        <div className="pricing-recommended">Recommended</div>

        {/* Tab switcher */}
        <div className="pricing-tabs">
          {Object.keys(plans).map((tab) => (
            <button
              key={tab}
              className={`pricing-tab ${active === tab ? "active" : ""}`}
              onClick={() => handleTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Card */}
        <div className="pricing-card" key={animKey}>
          {/* Top: title + price */}
          <div className="pricing-card-top">
            <div>
              <p className="pricing-card-title">{plan.title}</p>
              <p className="pricing-card-subtitle">{plan.subtitle}</p>
            </div>
            <div className="pricing-price-box">
              <span className="pricing-price">{plan.price}</span>
              <span className="pricing-price-note">{plan.note}</span>
            </div>
          </div>

          {/* Description */}
          <p className="pricing-desc">{plan.desc}</p>

          {/* Features */}
          <div className="pricing-features">
            {plan.features.map((f, i) => (
              <div className="pricing-feature" key={i}>
                <CheckIcon />
                {f}
              </div>
            ))}
          </div>

          {/* CTA */}
          <button className="pricing-cta">Get Started Now</button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;