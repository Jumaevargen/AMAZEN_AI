import { Link } from "react-router-dom";
import "./Hero.scss";

export default function Hero({
  eyebrow,
  title,
  subtitle,
  image,
  primaryCta,
  secondaryCta,
  align = "left",
  size = "lg",
}) {
  return (
    <section
      className={`hero hero--${align} hero--${size}`}
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="hero__overlay" />
      <div className="hero__content">
        {eyebrow && <p className="hero__eyebrow">{eyebrow}</p>}
        <h1 className="hero__title">{title}</h1>
        {subtitle && <p className="hero__subtitle">{subtitle}</p>}

        {(primaryCta || secondaryCta) && (
          <div className="hero__ctas">
            {primaryCta && (
              <Link to={primaryCta.to} className="hero__cta hero__cta--primary">
                {primaryCta.label}
              </Link>
            )}
            {secondaryCta && (
              <Link to={secondaryCta.to} className="hero__cta hero__cta--secondary">
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
