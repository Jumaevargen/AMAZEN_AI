import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Checkout.scss";

const STEPS = ["Shipping", "Payment", "Review"];
const SHIPPING_FEE = 12;
const TAX_RATE = 0.0825;

export default function Checkout() {
  const { lines, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
    phone: "",
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [placed, setPlaced] = useState(false);

  const tax = subtotal * TAX_RATE;
  const shipping = lines.length > 0 ? SHIPPING_FEE : 0;
  const total = subtotal + tax + shipping;

  function updateShipping(field, value) {
    setShippingInfo((prev) => ({ ...prev, [field]: value }));
  }

  function updatePayment(field, value) {
    setPaymentInfo((prev) => ({ ...prev, [field]: value }));
  }

  function handleContinue(e) {
    e.preventDefault();
    setStep((s) => Math.min(3, s + 1));
  }

  function handlePlaceOrder() {
    setPlaced(true);
    clearCart();
  }

  if (placed) {
    return (
      <div className="checkout checkout--success">
        <h1>Thank you — your order is confirmed.</h1>
        <p>A confirmation has been sent to {shippingInfo.email || "your email"}.</p>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="checkout checkout--empty">
        <h1>Checkout</h1>
        <p>Your cart is empty, so there's nothing to check out yet.</p>
        <button onClick={() => navigate("/new-in")}>Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="checkout__layout">
        <div className="checkout__main">
          <ol className="checkout__steps">
            {STEPS.map((label, i) => (
              <li key={label} className={step === i + 1 ? "is-active" : step > i + 1 ? "is-done" : ""}>
                <span>{i + 1}.</span> {label}
              </li>
            ))}
          </ol>

          {step === 1 && (
            <form className="checkout__form" onSubmit={handleContinue}>
              <h2>Shipping Information</h2>
              <div className="checkout__grid">
                <label>
                  Full Name
                  <input
                    required
                    value={shippingInfo.fullName}
                    onChange={(e) => updateShipping("fullName", e.target.value)}
                  />
                </label>
                <label>
                  Email
                  <input
                    required
                    type="email"
                    value={shippingInfo.email}
                    onChange={(e) => updateShipping("email", e.target.value)}
                  />
                </label>
                <label className="checkout__full">
                  Address
                  <input
                    required
                    value={shippingInfo.address}
                    onChange={(e) => updateShipping("address", e.target.value)}
                  />
                </label>
                <label>
                  City
                  <input
                    required
                    value={shippingInfo.city}
                    onChange={(e) => updateShipping("city", e.target.value)}
                  />
                </label>
                <label>
                  State / Province
                  <input
                    value={shippingInfo.state}
                    onChange={(e) => updateShipping("state", e.target.value)}
                  />
                </label>
                <label>
                  ZIP / Postal Code
                  <input
                    required
                    value={shippingInfo.zip}
                    onChange={(e) => updateShipping("zip", e.target.value)}
                  />
                </label>
                <label>
                  Country
                  <select
                    value={shippingInfo.country}
                    onChange={(e) => updateShipping("country", e.target.value)}
                  >
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>Kyrgyzstan</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Phone Number
                  <input
                    value={shippingInfo.phone}
                    onChange={(e) => updateShipping("phone", e.target.value)}
                  />
                </label>
              </div>
              <button type="submit" className="checkout__continue">
                Continue to Payment
              </button>
            </form>
          )}

          {step === 2 && (
            <form className="checkout__form" onSubmit={handleContinue}>
              <h2>Payment</h2>
              <div className="checkout__grid">
                <label className="checkout__full">
                  Name on Card
                  <input
                    required
                    value={paymentInfo.cardName}
                    onChange={(e) => updatePayment("cardName", e.target.value)}
                  />
                </label>
                <label className="checkout__full">
                  Card Number
                  <input
                    required
                    placeholder="0000 0000 0000 0000"
                    value={paymentInfo.cardNumber}
                    onChange={(e) => updatePayment("cardNumber", e.target.value)}
                  />
                </label>
                <label>
                  Expiry Date
                  <input
                    required
                    placeholder="MM/YY"
                    value={paymentInfo.expiry}
                    onChange={(e) => updatePayment("expiry", e.target.value)}
                  />
                </label>
                <label>
                  CVC
                  <input
                    required
                    placeholder="123"
                    value={paymentInfo.cvc}
                    onChange={(e) => updatePayment("cvc", e.target.value)}
                  />
                </label>
              </div>
              <div className="checkout__form-actions">
                <button type="button" className="checkout__back" onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="submit" className="checkout__continue">
                  Review Order
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="checkout__form">
              <h2>Review Your Order</h2>
              <div className="checkout__review-block">
                <h3>Ship to</h3>
                <p>
                  {shippingInfo.fullName}, {shippingInfo.address},{" "}
                  {shippingInfo.city} {shippingInfo.state} {shippingInfo.zip},{" "}
                  {shippingInfo.country}
                </p>
              </div>
              <div className="checkout__review-block">
                <h3>Payment</h3>
                <p>Card ending in {paymentInfo.cardNumber.slice(-4) || "----"}</p>
              </div>
              <div className="checkout__form-actions">
                <button type="button" className="checkout__back" onClick={() => setStep(2)}>
                  Back
                </button>
                <button type="button" className="checkout__continue" onClick={handlePlaceOrder}>
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="checkout__summary">
          <h2>Order Summary</h2>
          {lines.map((line) => (
            <div className="checkout__summary-item" key={line.key}>
              <img src={line.image} alt={line.name} />
              <div>
                <p>{line.name}</p>
                <span>Qty {line.quantity}</span>
              </div>
              <span className="checkout__summary-price">
                ${(line.price * line.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          <div className="checkout__summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="checkout__summary-row">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="checkout__summary-row">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="checkout__summary-row checkout__summary-row--total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
