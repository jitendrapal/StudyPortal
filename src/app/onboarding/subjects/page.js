"use client";

import Link from "next/link";
import { useState } from "react";

const SUBJECTS = [
  { icon: "biotech", name: "Biology", topics: ["Cell Biology", "Genetics", "Human Physiology", "Ecology"] },
  { icon: "science", name: "Chemistry", topics: ["Organic", "Inorganic", "Biochemistry", "Physical"] },
  { icon: "bolt", name: "Physics", topics: ["Mechanics", "Waves", "Electromagnetism", "Thermodynamics"] },
  { icon: "functions", name: "Mathematics", topics: ["Algebra", "Calculus", "Probability", "Geometry"] },
];

export default function OnboardingSubjectsPage() {
  const [selectedSubjects, setSelectedSubjects] = useState(["Biology", "Chemistry"]);
  const [selectedTopics, setSelectedTopics] = useState(["Cell Biology", "Genetics", "Organic"]);

  const toggleSubject = (name) => {
    setSelectedSubjects((s) => s.includes(name) ? s.filter((x) => x !== name) : [...s, name]);
  };
  const toggleTopic = (name) => {
    setSelectedTopics((s) => s.includes(name) ? s.filter((x) => x !== name) : [...s, name]);
  };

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
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-label-md font-bold text-sm"><span className="material-symbols-outlined text-sm">check</span></div><span className="font-label-md text-label-md text-primary hidden sm:inline">LC Grades</span></div>
          <div className="flex-1 h-0.5 bg-primary rounded-full max-w-[80px]" />
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-md font-bold text-sm">2</div><span className="font-label-md text-label-md text-primary font-bold hidden sm:inline">Subjects</span></div>
          <div className="flex-1 h-0.5 bg-outline-variant rounded-full max-w-[80px]" />
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-md text-sm">3</div><span className="font-label-md text-label-md text-on-surface-variant hidden sm:inline">Welcome</span></div>
        </div>

        <h1 className="text-[28px] md:text-headline-lg font-bold text-on-surface mb-3">Choose Your Exam Subjects</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">Select the subjects and topics you want to focus on. You can always change this later.</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {SUBJECTS.map((s) => {
            const isActive = selectedSubjects.includes(s.name);
            return (
              <button key={s.name} onClick={() => toggleSubject(s.name)} className={`p-4 rounded-xl border-2 text-center transition-all ${isActive ? "border-primary bg-primary/5" : "border-outline-variant/30 hover:border-primary/50 bg-surface-container-lowest"}`}>
                <span className={`material-symbols-outlined text-2xl ${isActive ? "text-primary" : "text-on-surface-variant"}`}>{s.icon}</span>
                <div className={`font-label-md text-label-md mt-2 ${isActive ? "text-primary font-bold" : "text-on-surface"}`}>{s.name}</div>
              </button>
            );
          })}
        </div>

        {/* Topic Tags */}
        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/20 shadow-ambient mb-8">
          <h3 className="font-label-md text-label-md text-on-surface-variant mb-4">Select specific topics:</h3>
          <div className="flex flex-wrap gap-2">
            {SUBJECTS.filter((s) => selectedSubjects.includes(s.name)).flatMap((s) => s.topics).map((topic) => {
              const isActive = selectedTopics.includes(topic);
              return (
                <button key={topic} onClick={() => toggleTopic(topic)} className={`px-4 py-2 rounded-full font-label-sm text-label-sm transition-all ${isActive ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface-variant border border-outline-variant/30 hover:border-primary/50"}`}>{topic}</button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-between">
          <Link href="/onboarding/exam" className="px-6 py-3 rounded-full font-label-md text-label-md text-on-surface-variant border border-outline-variant/30 hover:bg-surface-container-low transition-colors">Back</Link>
          <Link href="/onboarding/welcome" className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-md text-label-md font-bold hover:bg-primary/90 transition-all shadow-md flex items-center gap-2">Continue <span className="material-symbols-outlined text-sm">arrow_forward</span></Link>
        </div>
      </div>
    </div>
  );
}
