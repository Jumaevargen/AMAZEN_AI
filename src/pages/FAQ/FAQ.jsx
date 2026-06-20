import Accordion, { AccordionItem } from "../../components/Accordion/Accordion";
import { faqItems } from "../../data/catalogData";
import { img } from "../../data/img";
import "./FAQ.scss";

export default function FAQ() {
  return (
    <div className="faq">
      <div className="faq__layout">
        <div className="faq__content">
          <h1>Frequently Asked Questions</h1>
          <p>
            Find quick answers to the most common questions about orders,
            shipping, returns, and more.
          </p>

          <Accordion>
            {faqItems.map((item) => (
              <AccordionItem key={item.question} title={item.question}>
                <p>{item.answer}</p>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="faq__image">
          <img src={img("faq", 600, 700)} alt="Customer carrying shopping bags" />
        </div>
      </div>
    </div>
  );
}
