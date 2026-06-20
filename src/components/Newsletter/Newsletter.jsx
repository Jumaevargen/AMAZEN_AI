import { useState } from "react";
import "./Newsletter.scss";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="newsletter">
      <h2 className="newsletter__title">Be the first to know</h2>
      <p className="newsletter__subtitle">
        Sign up for updates, new arrivals and insider-only offers.
      </p>

      <form className="newsletter__form" onSubmit={handleSubmit}>
        <input
          type="email"
          required
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email address"
        />
        <button type="submit">Subscribe</button>
      </form>

      {submitted && (
        <p className="newsletter__confirm" role="status">
          You're on the list — welcome to AMAZEN.
        </p>
      )}
    </section>
  );
}
