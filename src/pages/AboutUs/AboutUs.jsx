import { Link } from "react-router-dom";
import { img } from "../../data/img";
import "./AboutUs.scss";

const stats = [
  { value: "2018", label: "Founded" },
  { value: "50+", label: "Countries" },
  { value: "500K+", label: "Happy Customers" },
  { value: "1000+", label: "Styles" },
];

const values = [
  {
    title: "Quality",
    description: "We source premium materials and back every piece with careful construction.",
  },
  {
    title: "Sustainability",
    description: "We care about the planet and work toward a lighter footprint every season.",
  },
  {
    title: "Customer First",
    description: "Your satisfaction is our top priority, from fit to delivery to support.",
  },
  {
    title: "Community",
    description: "We're building a stronger community of confident, style-forward people.",
  },
];

export default function AboutUs() {
  return (
    <div className="about">
      <section className="about__intro">
        <div className="about__intro-text">
          <h1>About AMAZEN</h1>
          <p>
            At AMAZEN, we believe fashion is more than what you wear — it's
            how you express yourself. Our mission is to empower individuals
            through timeless style, quality pieces, and exceptional service.
          </p>
          <Link to="/new-in" className="about__cta">
            Our Story
          </Link>
        </div>
        <div className="about__intro-image">
          <img src={img("about-us", 700, 520)} alt="Two AMAZEN team members" />
        </div>
      </section>

      <section className="about__stats">
        {stats.map((s) => (
          <div key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      <section className="about__values">
        <h2>Our Values</h2>
        <div className="about__values-grid">
          {values.map((v) => (
            <div key={v.title} className="about__value-card">
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
