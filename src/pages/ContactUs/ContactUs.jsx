import { useState } from "react";
import { MailIcon, PhoneIcon, PinIcon, ClockIcon } from "../../components/icons";
import "./ContactUs.scss";

export default function ContactUs() {
  const [form, setForm] = useState({ fullName: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setForm({ fullName: "", email: "", subject: "", message: "" });
  }

  return (
    <div className="contact">
      <div className="contact__layout">
        <div className="contact__info">
          <h1>Get in Touch</h1>
          <p>
            We'd love to hear from you. Whether you have a question,
            feedback, or need support, our team is here to help.
          </p>

          <ul className="contact__details">
            <li>
              <MailIcon />
              <div>
                <h3>Email</h3>
                <span>support@amazen.com</span>
              </div>
            </li>
            <li>
              <PhoneIcon />
              <div>
                <h3>Phone</h3>
                <span>+1 (800) 123-4567</span>
              </div>
            </li>
            <li>
              <PinIcon />
              <div>
                <h3>Address</h3>
                <span>123 Fashion Street, New York, NY 10001, USA</span>
              </div>
            </li>
            <li>
              <ClockIcon />
              <div>
                <h3>Hours</h3>
                <span>Mon – Fri: 8AM – 6PM · Sat – Sun: 10AM – 4PM</span>
              </div>
            </li>
          </ul>

          <div className="contact__map" role="img" aria-label="Map showing the AMAZEN store location">
            <PinIcon />
            <span>123 Fashion Street, New York</span>
          </div>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__grid">
            <label>
              Full Name
              <input required value={form.fullName} onChange={(e) => update("fullName", e.target.value)} />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </label>
            <label className="contact__full">
              Subject
              <input required value={form.subject} onChange={(e) => update("subject", e.target.value)} />
            </label>
            <label className="contact__full">
              Message
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
              />
            </label>
          </div>
          <button type="submit">Send Message</button>
          {sent && (
            <p className="contact__confirm" role="status">
              Thanks — we'll get back to you within one business day.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
