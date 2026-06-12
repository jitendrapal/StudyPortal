"use client";

import Link from "next/link";
import { useState } from "react";

const GRADES = ["H1", "H2", "H3", "H4", "H5", "H6", "H7", "O1–O6"];

export default function OnboardingExamPage() {
  const [selected, setSelected] = useState({});
  const subjects = ["Biology", "Chemistry", "Physics", "Mathematics", "English", "Irish"];

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-4 md:p-8 relative">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-fixed/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-tertiary-fixed/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10 w-full max-w-2xl">
        <div className="flex items-center gap-2 mb-8">
          <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
          <span className="font-headline-md text-headline-md font-bold text-primary">MED EUROPE</span>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-md font-bold text-sm">1</div><span className="font-label-md text-label-md text-primary font-bold hidden sm:inline">LC Grades</span></div>
          <div className="flex-1 h-0.5 bg-outline-variant rounded-full max-w-[80px]" />
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-md text-sm">2</div><span className="font-label-md text-label-md text-on-surface-variant hidden sm:inline">Subjects</span></div>
          <div className="flex-1 h-0.5 bg-outline-variant rounded-full max-w-[80px]" />
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-md text-sm">3</div><span className="font-label-md text-label-md text-on-surface-variant hidden sm:inline">Welcome</span></div>
        </div>

        <h1 className="text-[28px] md:text-headline-lg font-bold text-on-surface mb-3">Enter Your Leaving Certificate Grades</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">We&apos;ll match your grades to Polish medical school entry requirements.</p>

        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/20 shadow-ambient flex flex-col gap-4">
          {subjects.map((subj) => (
            <div key={subj} className="flex items-center justify-between gap-4">
              <span className="font-label-md text-label-md text-on-surface w-28">{subj}</span>
              <div className="flex flex-wrap gap-2 flex-1 justify-end">
                {GRADES.map((g) => (
                  <button key={g} onClick={() => setSelected((s) => ({ ...s, [subj]: g }))} className={`px-3 py-1.5 rounded-full font-label-sm text-label-sm transition-all ${selected[subj] === g ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container-low text-on-surface-variant border border-outline-variant/30 hover:border-primary/50"}`}>{g}</button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between mt-8">
          <Link href="/login" className="px-6 py-3 rounded-full font-label-md text-label-md text-on-surface-variant border border-outline-variant/30 hover:bg-surface-container-low transition-colors">Back</Link>
          <Link href="/onboarding/subjects" className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-md text-label-md font-bold hover:bg-primary/90 transition-all shadow-md flex items-center gap-2">Next <span className="material-symbols-outlined text-sm">arrow_forward</span></Link>
        </div>
      </div>
    </div>
  );
}
