import { Link } from "react-router-dom";
import { ChevronRightIcon } from "../icons";
import "./Breadcrumb.scss";

export default function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span className="breadcrumb__item" key={item.label}>
            {isLast || !item.to ? (
              <span className="breadcrumb__current">{item.label}</span>
            ) : (
              <Link to={item.to}>{item.label}</Link>
            )}
            {!isLast && <ChevronRightIcon className="breadcrumb__sep" />}
          </span>
        );
      })}
    </nav>
  );
}
