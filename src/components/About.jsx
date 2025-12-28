import React from "react";

function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container about-grid">
        <div>
          <h2 className="section-title">About Captain Power Electric</h2>
          <p>
            Captain Power Electric is a locally owned and operated electrical company serving
            homeowners and small businesses across the Edmonton area.
          </p>
          <p>
            We focus on clear communication, clean workmanship, and safe, code-compliant installations.
            From small fixes to major upgrades, you always know who is doing the work and what it will cost.
          </p>
        </div>
        <div className="about-list">
          <h3>Why customers choose us</h3>
          <ul>
            <li>Upfront, transparent pricing</li>
            <li>Licensed, insured, and certified electricians</li>
            <li>Respect for your home — we clean up after every job</li>
            <li>Friendly, professional service you can trust</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;