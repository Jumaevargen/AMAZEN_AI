import { Link } from "react-router-dom";
import { img } from "../../data/img";
import "./NotFound.scss";

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found__text">
        <span className="not-found__code">404</span>
        <h1>Page Not Found</h1>
        <p>Oops! The page you're looking for couldn't be found.</p>
        <Link to="/">Back to Home</Link>
      </div>
      <div className="not-found__image">
        <img src={img("404-rack", 600, 600)} alt="Clothing rack" />
      </div>
    </div>
  );
}
