import React from "react";


const clients = [
  {
    name: "Vinod Daggar",
    logo: <div className="logo-ms">FXO </div>
  },
  {
    name: "Gunjan Aggarwal",
    logo: (
      <div className="logo-jes">
        <div className="logo-jes-main">RSSH</div>
        <div className="logo-jes-sub">Skin and Hair care </div>;
      </div>
    ),
  },
  {
    name: "Ankit Sahu",
    logo: (
      <div className="logo-handcrafted">
        <div className="logo-hc-icon">MDU</div>
        <div className="logo-hc-text">
          Ambulance
        </div>
      </div>
    ),
  },
  {
    name: "Radha Kholiya",
    logo: (
      <div className="logo-studio">
        IHR <span>International human rights</span>
      </div>
    ),
  },
  {
    name: "Harsh Choudhary",
    logo: <div className="logo-ms">HC</div>
  },
  {
    name: "Saurabh MUndal",
    logo: (
      <div className="logo-fashion">
        M/S Work
      </div>
    ),
  },
  {
    name: "Garima",
    logo: (
      <div className="logo-studio">
      Party Shop
      </div>
    ),
  },
  {
    name: "Deelip Kuman",
    logo: (
      <div className="logo-jes">
        <div className="logo-jes-main">SF</div>
        <div className="logo-jes-sub">Suryanvansh Foundation </div>
      </div>
    ),
  },
];

const marqueeNames = [
 "Vinod Kumar", "Rs Skin care and Hair Treatment","Meducare", "International Human rights", "Rastra news24", "ms works"
 
];

const PopularClients = () => {
  // Duplicate for seamless loop
  const doubled = [...marqueeNames, ...marqueeNames];

  return (
    <section className="clients-section">
      {/* Header */}
      <div className="clients-header">
        <p className="clients-label">Popular Clients</p>
        <h2 className="clients-heading">
          Awesome <em>Clients</em>
        </h2>
        <p className="clients-subtext">
          Trusted by businesses across the globe — from startups to established brands.
        </p>
      </div>

      {/* Client Cards Grid */}
      <div className="clients-grid">
        {clients.map((client, i) => (
          <div className="client-card" key={i}>
            <div className="client-logo">{client.logo}</div>
            <p className="client-name">{client.name}</p>
          </div>
        ))}
      </div>

      {/* Scrolling Marquee Strip */}
      <div className="clients-marquee-wrapper">
        <div className="clients-marquee">
          {doubled.map((name, i) => (
            <span className="marquee-item" key={i}>
              {name}
              <span className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularClients;