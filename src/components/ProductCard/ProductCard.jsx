import { useState } from "react";
import { Link } from "react-router-dom";
import { HeartIcon } from "../icons";
import "./ProductCard.scss";

export default function ProductCard({ product }) {
  const [wishlisted, setWishlisted] = useState(false);
  const hasDiscount = product.oldPrice && product.oldPrice > product.price;
  const discountPct = hasDiscount
    ? Math.round(100 - (product.price / product.oldPrice) * 100)
    : null;

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Link to={`/product/${product.id}`} className="product-card__image-link">
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>

        <div className="product-card__badges">
          {product.isNew && <span className="product-card__badge product-card__badge--new">NEW</span>}
          {hasDiscount && (
            <span className="product-card__badge product-card__badge--sale">-{discountPct}%</span>
          )}
        </div>

        <button
          type="button"
          className={`product-card__wishlist ${wishlisted ? "is-active" : ""}`}
          aria-pressed={wishlisted}
          aria-label="Add to wishlist"
          onClick={() => setWishlisted((v) => !v)}
        >
          <HeartIcon fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <Link to={`/product/${product.id}`} className="product-card__name">
        {product.name}
      </Link>

      <div className="product-card__price-row">
        <span className="product-card__price">${product.price.toFixed(2)}</span>
        {hasDiscount && (
          <span className="product-card__price-old">${product.oldPrice.toFixed(2)}</span>
        )}
      </div>
    </article>
  );
}
