import React, { useState } from "react";
import emailjs from "emailjs-com";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }


  function handleSubmit(e) {
    e.preventDefault();
  
    emailjs
      .send(
        "service_sga9w1m",
        "template_4f8fxmu",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        },
        "4PBduGGpHsFTOtrTo"
      )
      .then(() => {
        alert("Message sent! We'll get back to you soon.");
        setForm({ name: "", email: "", phone: "", message: "" });
      })
      .catch((err) => {
        console.error(err);
        alert("Something went wrong. Please try again.");
      });
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container contact-grid">
        <div>
          <h2 className="section-title">Request a Free Quote</h2>
          <p>
            Tell us a bit about your project or issue and we’ll get back to you
            as soon as possible.
          </p>
          <ul className="contact-details">
            <li><strong>Phone:</strong> (604) 555-1234</li>
            <li><strong>Email:</strong> info@captainpowerelectric.com</li>
            <li><strong>Service area:</strong> Greater Edmonton Area, AB</li>
          </ul>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Phone
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </label>
          <label>
            How can we help?
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              required
            />
          </label>
          <button type="submit" className="btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;