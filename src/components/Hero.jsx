import React from "react";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1>
            Reliable, Safe, and Professional Electrical Services
          </h1>
          <p>
            Captain Power Electric provides trusted residential and light commercial electrical services.
            From panel upgrades to emergency repairs, we keep your power on and your home safe.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary">
              Request a Free Quote
            </a>
            <a href="#services" className="btn-secondary">
              View Services
            </a>
          </div>
          <p className="hero-meta">
            Licensed & Insured • 24/7 Emergency Support • Serving Greater Edmonton Area
          </p>
        </div>
        <div className="hero-card">
          <h2>Need help now?</h2>
          <p>Call our emergency line for immediate assistance.</p>
          <a href="tel:+16045551234" className="hero-phone">
            (604) 555-1234
          </a>
          <p className="hero-hours">Available 24 hours a day, 7 days a week.</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;