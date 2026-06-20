import { StarIcon } from "../icons";
import "./StarRating.scss";

export default function StarRating({ rating = 0, reviews }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="star-rating">
      <span className="star-rating__stars">
        {stars.map((s) => (
          <StarIcon key={s} fill={s <= Math.round(rating)} />
        ))}
      </span>
      {reviews != null && (
        <span className="star-rating__count">({reviews} reviews)</span>
      )}
    </div>
  );
}
