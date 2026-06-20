import { Link } from "react-router-dom";
import "./CategoryCircle.scss";

export default function CategoryCircle({ items }) {
  return (
    <ul className="category-circle">
      {items.map((item) => (
        <li key={item.label}>
          <Link to={item.to} className="category-circle__item">
            <span className="category-circle__avatar">
              {item.image ? (
                <img src={item.image} alt="" />
              ) : (
                <span className="category-circle__badge">{item.badge}</span>
              )}
            </span>
            <span className="category-circle__label">{item.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
