import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import QuantityStepper from "../../components/QuantityStepper/QuantityStepper";
import { TrashIcon } from "../../components/icons";
import "./Cart.scss";

const SHIPPING = 12;
const TAX_RATE = 0.0825;

export default function Cart() {
  const { lines, subtotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const tax = subtotal * TAX_RATE;
  const shipping = lines.length > 0 ? SHIPPING : 0;
  const total = subtotal + tax + shipping;

  if (lines.length === 0) {
    return (
      <div className="cart cart--empty">
        <h1>Your Cart</h1>
        <p>Your cart is empty right now.</p>
        <Link to="/new-in" className="cart__cta">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart__head">
        <h1>Your Cart</h1>
        <Link to="/new-in">Continue Shopping</Link>
      </div>

      <div className="cart__layout">
        <div className="cart__table">
          <div className="cart__row cart__row--header">
            <span>Product</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Total</span>
            <span />
          </div>

          {lines.map((line) => (
            <div className="cart__row" key={line.key}>
              <div className="cart__product">
                <img src={line.image} alt={line.name} />
                <div>
                  <p>{line.name}</p>
                  <span className="cart__variant">
                    {line.color && `Color: ${line.color}`}
                    {line.color && line.size && " / "}
                    {line.size && `Size: ${line.size}`}
                  </span>
                </div>
              </div>
              <span className="cart__price">${line.price.toFixed(2)}</span>
              <QuantityStepper
                quantity={line.quantity}
                onChange={(q) => updateQuantity(line.key, q)}
              />
              <span className="cart__line-total">
                ${(line.price * line.quantity).toFixed(2)}
              </span>
              <button
                className="cart__remove"
                aria-label={`Remove ${line.name}`}
                onClick={() => removeFromCart(line.key)}
              >
                <TrashIcon />
              </button>
            </div>
          ))}
        </div>

        <aside className="cart__summary">
          <h2>Order Summary</h2>
          <div className="cart__summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart__summary-row">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="cart__summary-row">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="cart__summary-row cart__summary-row--total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="cart__checkout" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>

          <div className="cart__payments">
            <span>VISA</span>
            <span>Mastercard</span>
            <span>AMEX</span>
            <span>PayPal</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
