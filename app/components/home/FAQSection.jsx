import { faqs } from "@/data/faqs";
import { FAQAccordion } from "../FAQAccordion";

export const FAQSection = () => {
  return (
    <section className="bg-navy text-ivory px-6 md:px-16 lg:px-24 py-16">
      <h2 className="text-3xl md:text-5xl font-light mb-10">
        Frequently Asked Questions
      </h2>
      <FAQAccordion faqs={faqs} />
    </section>
  );
};
