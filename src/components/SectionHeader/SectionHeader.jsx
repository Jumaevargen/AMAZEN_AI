import { Link } from "react-router-dom";
import { ChevronRightIcon } from "../icons";
import "./SectionHeader.scss";

export default function SectionHeader({ title, viewAllTo }) {
  return (
    <div className="section-header">
      <h2 className="section-header__title">{title}</h2>
      {viewAllTo && (
        <Link to={viewAllTo} className="section-header__view-all">
          View all <ChevronRightIcon />
        </Link>
      )}
    </div>
  );
}
