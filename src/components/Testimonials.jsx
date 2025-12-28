import React from "react";

const testimonials = [
  {
    name: "Sarah M.",
    text: "Captain Power Electric was fantastic. They upgraded our panel and added pot lights — everything was done on time and on budget.",
  },
  {
    name: "Jason L.",
    text: "Fast response when we lost power in half the house. They diagnosed the problem quickly and explained everything clearly.",
  },
  {
    name: "Nina R.",
    text: "Professional, tidy, and respectful. I felt very comfortable having them work in our home.",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <p className="testimonial-text">“{t.text}”</p>
              <p className="testimonial-name">— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;