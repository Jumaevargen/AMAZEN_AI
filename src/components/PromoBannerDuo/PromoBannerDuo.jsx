import { Link } from "react-router-dom";
import "./PromoBannerDuo.scss";

export default function PromoBannerDuo({ banners }) {
  return (
    <div className="promo-duo">
      {banners.map((banner) => (
        <Link
          to={banner.to}
          key={banner.title}
          className="promo-duo__card"
          style={{ backgroundImage: `url(${banner.image})` }}
        >
          <div className="promo-duo__overlay" />
          <div className="promo-duo__content">
            <h3>{banner.title}</h3>
            <p>{banner.subtitle}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
