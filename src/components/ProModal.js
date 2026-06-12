"use client";

import Link from "next/link";

export default function ProModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-on-surface/50 backdrop-blur-sm p-4" onClick={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className="bg-surface-container-lowest rounded-2xl p-6 md:p-8 max-w-md w-full shadow-xl border border-outline-variant/20 relative animate-fade-in-up">
        <button onClick={onClose} className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined">close</span></button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-tertiary-container/20 rounded-full mb-4">
            <span className="material-symbols-outlined text-tertiary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Unlock MED EUROPE Pro</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Get full access to all premium features</p>
        </div>

        <div className="flex flex-col gap-3 mb-6">
          {[
            { icon: "quiz", text: "847+ Practice Questions" },
            { icon: "school", text: "University Matching Algorithm" },
            { icon: "menu_book", text: "Bridge & Anatomy Courses" },
            { icon: "psychology", text: "AI-Powered Study Insights" },
            { icon: "assignment_turned_in", text: "5 Full Mock Tests" },
          ].map((f) => (
            <div key={f.text} className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              <span className="font-body-md text-body-md text-on-surface">{f.text}</span>
            </div>
          ))}
        </div>

        <Link href="/pro" onClick={onClose} className="w-full bg-primary text-on-primary py-3 rounded-full font-label-md text-label-md font-bold text-center hover:bg-primary/90 transition-colors shadow-md block">View Plans & Pricing</Link>
        <p className="text-center font-label-sm text-label-sm text-on-surface-variant mt-3">Starting from €19/month</p>
      </div>
    </div>
  );
}
