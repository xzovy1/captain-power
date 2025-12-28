import React from "react";

const services = [
  {
    title: "Residential, Commercial and Industrial Wiring & Repairs",
    description:
      "Troubleshooting, new installs, lighting upgrades, and code corrections for your home, office or business.",
    icon: "🏠",
  },
  {
    title: "Panel Upgrades",
    description:
      "Modernize old panels, increase capacity, and improve safety with professional upgrades and replacements.",
    icon: "📦",
  },
  {
    title: "Lighting Design & Installation",
    description:
      "Indoor, outdoor, and landscape lighting to improve comfort, security, and curb appeal.",
    icon: "💡",
  },
  {
    title: "EV Charger Installation",
    description:
      "Home EV charger installation with proper load calculations and permits.",
    icon: "🚗",
  },
  {
    title: "Surge Protection",
    description:
      "Whole-home surge protection to keep your electronics and appliances safe.",
    icon: "⚡",
  },
  {
    title: "24/7 Emergency Service",
    description:
      "Fast response for power loss, burning smells, tripped breakers, and other urgent issues.",
    icon: "🕒",
  },
];

function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          Captain Power Electric delivers safe, code-compliant electrical solutions tailored to your home or small business.
        </p>
        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;