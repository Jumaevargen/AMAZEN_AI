import { useState } from "react";
import { PlusIcon, MinusIcon } from "../icons";
import "./Accordion.scss";

export function AccordionItem({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`accordion-item ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="accordion-item__header"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{title}</span>
        {open ? <MinusIcon /> : <PlusIcon />}
      </button>
      {open && <div className="accordion-item__body">{children}</div>}
    </div>
  );
}

export default function Accordion({ children }) {
  return <div className="accordion">{children}</div>;
}
