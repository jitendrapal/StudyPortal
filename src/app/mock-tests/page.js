import Link from "next/link";

export const metadata = { title: "MED EUROPE — Mock Tests" };

const TESTS = [
  { icon: "local_hospital", iconBg: "bg-secondary-container/20", iconColor: "text-secondary", name: "All Polish Universities: Full Mock", desc: "Biology + Chemistry • 100 Questions", time: "120 mins", diff: "Mixed" },
  { icon: "school", iconBg: "bg-secondary-container/20", iconColor: "text-secondary", name: "Medical University of Warsaw: Entrance Simulation", desc: "Biology + Chemistry • 80 Questions", time: "90 mins", diff: "Medium" },
  { icon: "science", iconBg: "bg-primary/10", iconColor: "text-primary", name: "Chemistry Deep Dive: Organic Focus", desc: "Chemistry Only • 60 Questions", time: "60 mins", diff: "Hard" },
  { icon: "biotech", iconBg: "bg-secondary-container/20", iconColor: "text-secondary", name: "Biology Mastery: Genetics & Cell Biology", desc: "Biology Only • 50 Questions", time: "50 mins", diff: "Medium" },
];

export default function MockTestsPage() {
  return (
    <div className="p-4 md:p-container-padding-desktop max-w-[1280px] mx-auto">
      {/* Hero Banner */}
      <section className="relative bg-surface-container-lowest rounded-2xl p-5 md:p-10 shadow-ambient border border-outline-variant/20 mb-6 md:mb-8 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary-fixed/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-tertiary-fixed/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container/30 text-secondary rounded-full font-label-sm text-label-sm mb-4"><span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span> Week 22</div>
            <h1 className="text-[24px] md:text-headline-lg lg:text-display-lg font-bold text-on-surface mb-2 md:mb-3">Weekly Challenge</h1>
            <p className="text-sm md:text-body-lg md:font-body-lg text-on-surface-variant max-w-lg mb-3 md:mb-4">Mixed Biology &amp; Chemistry — 60 Questions in 90 Minutes.</p>
            <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-6">
              <div className="flex items-center gap-2 font-label-md text-label-md text-on-surface"><span className="material-symbols-outlined text-primary text-sm">timer</span> Time Limit: <span className="text-primary font-bold">90 min</span></div>
              <div className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant"><span className="material-symbols-outlined text-sm">quiz</span> 60 Questions</div>
            </div>
            <Link href="/practice" className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-full font-label-md text-label-md font-bold hover:bg-primary/90 transition-all shadow-md hover:-translate-y-0.5"><span className="material-symbols-outlined text-sm">play_arrow</span> Start Challenge</Link>
          </div>
          <div className="shrink-0 hidden md:block">
            <div className="w-48 h-48 bg-primary/10 rounded-2xl flex flex-col items-center justify-center border border-primary/20"><span className="material-symbols-outlined text-primary text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span><span className="font-headline-md text-headline-md text-primary mt-2 font-bold">Win Badges</span></div>
          </div>
        </div>
      </section>
      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        <div className="lg:col-span-8 flex flex-col gap-3 md:gap-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-headline-md text-headline-md text-on-surface">Available Tests</h2>
            <div className="inline-flex bg-surface-container-high rounded-full p-1 border border-outline-variant/20">
              <button className="px-4 py-1.5 rounded-full bg-surface-container-lowest shadow-sm text-primary font-label-sm text-label-sm font-bold">All</button>
              <button className="px-4 py-1.5 rounded-full text-on-surface-variant font-label-sm text-label-sm hover:text-primary transition-colors">Subject</button>
              <button className="px-4 py-1.5 rounded-full text-on-surface-variant font-label-sm text-label-sm hover:text-primary transition-colors">Full Mock</button>
            </div>
          </div>
          {TESTS.map((test) => (
            <div key={test.name} className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/20 shadow-ambient hover:shadow-ambient-hover hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-4 group cursor-pointer">
              <div className={`w-14 h-14 rounded-xl ${test.iconBg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}><span className={`material-symbols-outlined ${test.iconColor} text-2xl`}>{test.icon}</span></div>
              <div className="flex-1 min-w-0">
                <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors text-[18px] mb-1">{test.name}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">{test.desc}</p>
                <div className="flex flex-wrap gap-3 mt-2 font-label-sm text-label-sm text-on-surface-variant"><span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">timer</span> {test.time}</span><span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">trending_up</span> {test.diff}</span></div>
              </div>
              <Link href="/practice" className="bg-primary/10 text-primary px-4 py-2 rounded-full font-label-sm text-label-sm font-bold hover:bg-primary hover:text-on-primary transition-colors flex items-center gap-1 whitespace-nowrap"><span className="material-symbols-outlined text-[16px]">play_arrow</span> Start</Link>
            </div>
          ))}
          {/* Coming Soon */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/20 border-t-2 border-t-tertiary-container shadow-ambient hover:shadow-ambient-hover hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-4 group cursor-pointer relative overflow-hidden">
            <div className="absolute top-3 right-3 bg-tertiary-container text-on-tertiary-container px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1"><span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span> COMING SOON</div>
            <div className="w-14 h-14 rounded-xl bg-tertiary-container/10 flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-tertiary text-2xl">public</span></div>
            <div className="flex-1 min-w-0">
              <h3 className="font-headline-md text-headline-md text-on-surface text-[18px] mb-1">European Med Schools: Combined Mock</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm">Bio + Chem + Physics • 120 Questions</p>
              <div className="flex flex-wrap gap-3 mt-2 font-label-sm text-label-sm text-on-surface-variant"><span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">timer</span> 150 mins</span><span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">trending_up</span> Hard</span></div>
            </div>
            <span className="bg-tertiary-container/20 text-tertiary px-4 py-2 rounded-full font-label-sm text-label-sm font-bold flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">lock</span> Soon</span>
          </div>
        </div>
        {/* Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/20 shadow-ambient">
            <h3 className="font-headline-md text-headline-md text-on-surface mb-4 flex items-center gap-2"><span className="material-symbols-outlined text-secondary">analytics</span> Quick Stats</h3>
            <div className="grid grid-cols-2 gap-3">
              {[{ v: "5", l: "Tests Available" }, { v: "847", l: "Total Questions" }, { v: "16", l: "Universities" }, { v: "4", l: "Subjects" }].map((s) => (
                <div key={s.l} className="bg-surface-container-low p-4 rounded-xl text-center"><div className="font-headline-lg text-headline-lg text-primary font-bold">{s.v}</div><div className="font-label-sm text-label-sm text-on-surface-variant">{s.l}</div></div>
              ))}
            </div>
          </div>
          <div className="bg-linear-to-br from-surface-variant to-surface-container-high rounded-2xl p-6 border border-outline-variant/20 shadow-sm relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-10"><span className="material-symbols-outlined text-[120px]">edit_note</span></div>
            <h4 className="font-headline-md text-headline-md text-primary mb-2 text-[18px] relative z-10">Custom Practice?</h4>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-4 relative z-10">Build a tailored exam with our Exam Builder.</p>
            <Link href="/exam-builder" className="bg-primary text-on-primary rounded-full px-5 py-2 font-label-sm text-label-sm hover:bg-primary/90 transition-colors shadow-sm relative z-10 inline-block">Build Exam</Link>
          </div>
        </div>
      </div>
      <div className="h-12" />
    </div>
  );
}
