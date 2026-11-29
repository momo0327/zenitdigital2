"use client";

import Link from "next/link";
import "./FaqPage.css";

/* The questions live here rather than in the markup so the homepage section
   and this page can stay in step. */
const FAQS = [
  {
    q: "What can you help us build?",
    a: "Mobile apps, customer-facing websites, e-commerce stores, and custom web platforms. We can shape the product from the start or join an existing team to solve a specific challenge.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Absolutely. We can work alongside your designers, developers, and product team, or take responsibility for a complete project. We agree on roles, communication, and decisions together.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the scope. A focused website may take several weeks; a custom app or platform usually needs longer. We start with a clear discovery phase and agree on a realistic plan before building.",
  },
  {
    q: "How do you approach pricing?",
    a: "We shape the scope around your goals and budget, then provide a clear proposal. For evolving products, an ongoing partnership can make more sense than a fixed project. We’ll work out the right fit together.",
  },
  {
    q: "What happens after launch?",
    a: "We can continue with maintenance, improvements, and new features. You’ll also receive the documentation and handover your team needs to feel confident using and managing the product.",
  },
  {
    q: "Who owns the work once it is done?",
    a: "You do. The code, the designs and the accounts are yours, handed over in full at the end of the engagement. Nothing is locked to us.",
  },
  {
    q: "How do we get started?",
    a: "Tell us what you have in mind — a rough idea is enough. We’ll talk it through, agree on the shape of the first phase, and go from there.",
  },
];

export default function FaqPage() {
  return (
    <section className="faq-page" aria-labelledby="faq-page-title">
      <div className="container">
        <h1 id="faq-page-title" className="faq-page__title">
          Questions.{" "}
          <span>Answered as plainly as we can.</span>
        </h1>

        {/* .faq scopes the shared pill styling from styles.css. */}
        <div className="faq faq-page__items">
          <div className="faq-items">
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>

        <p className="faq-page__footer">
          Still wondering about something?{" "}
          <Link href="/contact">Let’s talk about it.</Link>
        </p>
      </div>
    </section>
  );
}
