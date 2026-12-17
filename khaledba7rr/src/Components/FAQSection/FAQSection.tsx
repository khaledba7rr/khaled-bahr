import { useState } from "react";
import askImg from "../../assets/ask.svg";
import "./FaqSection.scss";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    id: "process",
    question: "Design & Development Process",
    answer:
      "We start by defining requirements, architecture, and UI flow, then move through iterative builds, API integration, testing, and production deployment.",
  },
  {
    id: "refund",
    question: "What is Our Refund Policy",
    answer:
      "Work is delivered in clear milestones. Completed and approved milestones are non-refundable, while any unstarted milestone budget can be settled transparently.",
  },
  {
    id: "timeline",
    question: "Our Processing Time",
    answer:
      "Landing pages and portfolios typically take 1–2 weeks, while full-stack web apps or custom APIs depend on scope and usually range from 3 to 6 weeks.",
  },
  {
    id: "payment",
    question: "How do I Pay and Payment Method",
    answer:
      "Payments are split per milestone via bank transfer, Wise, Payoneer, or agreed invoicing terms before starting each phase.",
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="faq-section">
      {/* الموجة العلوية الفاصلة */}
      <div className="faq-section__wave" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1280 140"
          preserveAspectRatio="none"
        >
          <path
            fill="#F8F7F2"
            opacity="0.3"
            d="M0 51.76c36.21-2.25 77.57-3.58 126.42-3.58 320 0 320 57 640 57 271.15 0 312.58-40.91 513.58-53.4V0H0z"
          />
          <path
            fill="#e6e2d3"
            opacity="0.55"
            d="M0 24.31c43.46-5.69 94.56-9.25 158.42-9.25 320 0 320 89.24 640 89.24 256.13 0 307.28-57.16 481.58-80V0H0z"
          />
          <path
            fill="#ffffff"
            d="M0 0v3.4C28.2 1.6 59.4.59 94.42.59c320 0 320 84.3 640 84.3 285 0 316.17-66.85 545.58-81.49V0z"
          />
        </svg>
      </div>

      <div className="container faq-section__inner">
        <div className="faq-section__grid">
          {/* العمود الأيسر: الأسئلة */}
          <div className="faq-section__col">
            <h3 className="faq-section__title">
              A few things clients
              <br />
              normally ask me
            </h3>

            <div className="accordion">
              {faqItems.map((item) => {
                const isOpen = openId === item.id;

                return (
                  <div
                    key={item.id}
                    className={`accordion__item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="accordion__trigger"
                      aria-expanded={isOpen}
                      onClick={() => handleToggle(item.id)}
                    >
                      <span className="accordion__icon" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                      <span className="accordion__question">
                        {item.question}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="accordion__panel">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="faq-section__media">
            <img src={askImg} alt="Frequently asked questions" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
