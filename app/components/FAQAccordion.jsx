"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export const FAQAccordion = ({ faqs }) => {
  const [openId, setOpenId] = useState(null);
  return (
    <div className="w-full">
      {faqs.map((faq) => (
        <div key={faq.id} className="border-b border-gold/40 py-5">
          <h3 className="text-xl font-medium">
            <button
              className="w-full flex items-center justify-between gap-4 text-left text-xl font-medium cursor-pointer"
              onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              aria-expanded={openId === faq.id}
            >
              {faq.question}
              {openId === faq.id ? <Minus /> : <Plus />}
            </button>
          </h3>
          {openId === faq.id && (
            <p className="mt-3 text-ivory/80 leading-relaxed">{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
};
