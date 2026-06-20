import { PlusIcon, MinusIcon } from "../icons";
import "./QuantityStepper.scss";

export default function QuantityStepper({ quantity, onChange, min = 1, max = 99 }) {
  function decrease() {
    onChange(Math.max(min, quantity - 1));
  }

  function increase() {
    onChange(Math.min(max, quantity + 1));
  }

  return (
    <div className="qty-stepper">
      <button type="button" onClick={decrease} aria-label="Decrease quantity">
        <MinusIcon />
      </button>
      <span aria-live="polite">{quantity}</span>
      <button type="button" onClick={increase} aria-label="Increase quantity">
        <PlusIcon />
      </button>
    </div>
  );
}
