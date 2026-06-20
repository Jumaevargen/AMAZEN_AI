import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import StarRating from "../../components/StarRating/StarRating";
import Accordion, { AccordionItem } from "../../components/Accordion/Accordion";
import { HeartIcon } from "../../components/icons";
import { getProductById, products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import "./ProductDetail.scss";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { addToCart } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0]);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="product-detail product-detail--missing">
        <p>We couldn't find that product.</p>
        <Link to="/new-in">Browse New In</Link>
      </div>
    );
  }

  // The mock catalogue has one photo per product — reuse it across the
  // thumbnail rail to demonstrate the gallery interaction.
  const gallery = [product.image, product.image, product.image, product.image];

  function handleAddToCart() {
    addToCart(product, { color: selectedColor, size: selectedSize, quantity: 1 });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-detail">
      <div className="product-detail__container">
        <Breadcrumb
          items={[
            { label: "Home", to: "/" },
            { label: product.gender === "men" ? "Men" : "Women", to: `/${product.gender}` },
            { label: product.category, to: `/${product.gender}/${product.category.toLowerCase()}` },
            { label: product.name },
          ]}
        />

        <div className="product-detail__layout">
          <div className="product-detail__gallery">
            <div className="product-detail__thumbs">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  className={i === activeImage ? "is-active" : ""}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
            <div className="product-detail__main-image">
              {product.isNew && <span className="product-detail__badge">NEW</span>}
              <img src={gallery[activeImage]} alt={product.name} />
            </div>
          </div>

          <div className="product-detail__info">
            <h1>{product.name}</h1>
            <p className="product-detail__price">
              ${product.price.toFixed(2)}
              {product.oldPrice && (
                <span className="product-detail__price-old">
                  ${product.oldPrice.toFixed(2)}
                </span>
              )}
            </p>

            <StarRating rating={product.rating} reviews={product.reviews} />

            <p className="product-detail__description">{product.description}</p>

            {product.colors?.length > 0 && (
              <div className="product-detail__option-group">
                <h3>Color</h3>
                <div className="product-detail__colors">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      style={{ backgroundColor: c }}
                      className={c === selectedColor ? "is-active" : ""}
                      aria-label={c}
                      onClick={() => setSelectedColor(c)}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div className="product-detail__option-group">
                <div className="product-detail__option-head">
                  <h3>Size</h3>
                  <button type="button" className="product-detail__size-guide">
                    Size Guide
                  </button>
                </div>
                <div className="product-detail__sizes">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      className={s === selectedSize ? "is-active" : ""}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="product-detail__actions">
              <button type="button" className="product-detail__add" onClick={handleAddToCart}>
                {added ? "Added!" : "Add to Cart"}
              </button>
              <button
                type="button"
                className={`product-detail__wishlist ${wishlisted ? "is-active" : ""}`}
                onClick={() => setWishlisted((v) => !v)}
              >
                <HeartIcon fill={wishlisted ? "currentColor" : "none"} /> Add to Wishlist
              </button>
            </div>

            {added && (
              <p className="product-detail__toast" role="status">
                Added to your cart.{" "}
                <button type="button" onClick={() => navigate("/cart")}>
                  View cart
                </button>
              </p>
            )}

            <div className="product-detail__usp">
              <span>Free Shipping — On orders over $75</span>
              <span>Easy Returns — 30-day return policy</span>
              <span>Secure Payment — 100% secure checkout</span>
            </div>

            <Accordion>
              <AccordionItem title="Description" defaultOpen>
                <p>{product.description}</p>
              </AccordionItem>
              <AccordionItem title="Material & Care">
                <p>
                  Made from premium materials selected for comfort and
                  durability. Machine wash cold, lay flat to dry, and avoid
                  direct heat for the longest lifespan.
                </p>
              </AccordionItem>
              <AccordionItem title="Shipping & Returns">
                <p>
                  Free standard shipping on orders over $75. Items can be
                  returned within 30 days of delivery, provided tags are
                  still attached.
                </p>
              </AccordionItem>
              <AccordionItem title={`Reviews (${product.reviews})`}>
                <p>
                  Customers rate this piece {product.rating} out of 5 stars on
                  average, citing fit and fabric quality most often.
                </p>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {related.length > 0 && (
          <section className="product-detail__related">
            <h2>You may also like</h2>
            <div className="product-detail__related-grid">
              {related.map((p) => (
                <Link to={`/product/${p.id}`} key={p.id} className="product-detail__related-card">
                  <img src={p.image} alt={p.name} />
                  <p>{p.name}</p>
                  <span>${p.price.toFixed(2)}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
