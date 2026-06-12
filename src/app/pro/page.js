"use client";

import Link from "next/link";
import { useState } from "react";

const FAQ_ITEMS = [
  { q: "Can I switch between plans?", a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle." },
  { q: "Is there a free trial?", a: "We offer a 7-day free trial for all new Pro subscribers. Cancel anytime during the trial and you won't be charged." },
  { q: "What happens when my subscription ends?", a: "You'll retain access to all free features. Your progress, stats, and bookmarks are never lost." },
  { q: "Do you support student discounts?", a: "Yes, contact us with your valid student ID for a 20% discount on annual plans." },
];

export default function ProPlansPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-container-padding-desktop">
      {/* Hero */}
      <section className="text-center mb-6 md:mb-section-gap relative overflow-hidden rounded-2xl bg-linear-to-br from-surface to-surface-container-low p-6 md:p-16 border border-outline-variant/20">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-primary-fixed/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-tertiary-fixed/10 rounded-full blur-3xl pointer-events-none" />
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-tertiary-container text-on-tertiary rounded-full font-label-sm text-label-sm mb-4 md:mb-6 relative z-10"><span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> Upgrade to Pro</div>
        <h1 className="text-[28px] md:text-display-lg font-bold text-on-surface mb-3 md:mb-4 relative z-10">Supercharge Your Exam Prep</h1>
        <p className="text-sm md:text-body-lg md:font-body-lg text-on-surface-variant max-w-xl mx-auto relative z-10">Unlock 847+ questions, university matching, AI-powered insights, Bridge &amp; Anatomy courses, and the full MED EUROPE experience.</p>
      </section>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-section-gap">
        {/* Monthly */}
        <div className="bg-surface-container-lowest rounded-2xl p-6 md:p-8 shadow-ambient border border-outline-variant/20 flex flex-col">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-1">Monthly</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">Flexible, cancel anytime</p>
          <div className="flex items-baseline gap-1 mb-6"><span className="text-display-lg font-bold text-on-surface">&euro;29</span><span className="text-on-surface-variant font-body-md text-body-md">/month</span></div>
          <ul className="flex flex-col gap-3 mb-8 flex-1">
            {["847+ Practice Questions", "5 Full Mock Tests", "University Matching", "Community Access"].map((f) => (
              <li key={f} className="flex items-start gap-3"><span className="material-symbols-outlined text-primary text-sm mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span><span className="font-body-md text-body-md text-on-surface">{f}</span></li>
            ))}
          </ul>
          <Link href="/checkout" className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface-variant py-3 rounded-full font-label-md text-label-md text-center hover:bg-surface-container-high transition-colors block">Choose Monthly</Link>
        </div>
        {/* Annual */}
        <div className="relative bg-surface-container-lowest rounded-2xl p-6 md:p-8 shadow-ambient border-2 border-primary flex flex-col">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-tertiary-container text-on-tertiary px-4 py-1 rounded-full font-label-sm text-label-sm font-bold shadow-sm">Best Value — Save 35%</div>
          <h3 className="font-headline-md text-headline-md text-on-surface mb-1 mt-2">Annual</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">Best value for dedicated students</p>
          <div className="flex items-baseline gap-1 mb-1"><span className="text-display-lg font-bold text-primary">&euro;19</span><span className="text-on-surface-variant font-body-md text-body-md">/month</span></div>
          <p className="font-label-sm text-label-sm text-on-surface-variant mb-6">&euro;228/year, billed annually</p>
          <ul className="flex flex-col gap-3 mb-8 flex-1">
            {["Everything in Monthly, plus:", "Bridge Course Access", "Anatomy Course Access", "AI-Powered Insights", "Priority Support", "Early Access to New Features"].map((f, i) => (
              <li key={f} className="flex items-start gap-3"><span className={`material-symbols-outlined text-sm mt-0.5 ${i === 0 ? "text-tertiary" : "text-primary"}`} style={{ fontVariationSettings: "'FILL' 1" }}>{i === 0 ? "star" : "check_circle"}</span><span className={`font-body-md text-body-md ${i === 0 ? "text-tertiary font-bold" : "text-on-surface"}`}>{f}</span></li>
            ))}
          </ul>
          <Link href="/checkout" className="w-full bg-primary text-on-primary py-3 rounded-full font-label-md text-label-md font-bold text-center hover:bg-primary/90 transition-colors shadow-md block">Choose Annual — Save 35%</Link>
        </div>
      </div>

      {/* FAQ */}
      <section className="mb-6 md:mb-section-gap">
        <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-6 md:mb-8">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-3 max-w-2xl mx-auto">
          {FAQ_ITEMS.map((item, idx) => (
            <div key={idx} className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 overflow-hidden transition-all shadow-sm">
              <button className="w-full px-6 py-4 flex justify-between items-center text-left group" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span className="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors">{item.q}</span>
                <span className={`material-symbols-outlined text-outline transition-transform duration-300 ${openFaq === idx ? "rotate-180" : ""}`}>expand_more</span>
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-4 font-body-md text-body-md text-on-surface-variant border-t border-outline-variant/10 pt-3">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>
      <div className="h-12" />
    </div>
  );
}
