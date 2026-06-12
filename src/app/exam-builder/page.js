import Link from "next/link";

export const metadata = { title: "MED EUROPE — Exam Builder" };

export default function ExamBuilderPage() {
  return (
    <div className="p-4 md:p-container-padding-desktop max-w-[1280px] mx-auto">
      <div className="mb-6 md:mb-8">
        <h1 className="text-[24px] md:text-headline-lg lg:text-display-lg font-bold text-on-surface mb-2 md:mb-3">Exam Builder</h1>
        <p className="text-sm md:text-body-lg md:font-body-lg text-on-surface-variant max-w-2xl">Create a custom entrance exam tailored to your target Polish medical school. Select your university, choose subjects, and configure difficulty.</p>
      </div>
      {/* Wizard Steps */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-md text-label-md font-bold">1</div><span className="font-label-md text-label-md text-primary font-bold hidden sm:inline">Select University</span></div>
        <div className="flex-1 h-0.5 bg-outline-variant rounded-full max-w-[60px]" />
        <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-md text-label-md">2</div><span className="font-label-md text-label-md text-on-surface-variant hidden sm:inline">Pick Subjects</span></div>
        <div className="flex-1 h-0.5 bg-outline-variant rounded-full max-w-[60px]" />
        <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-md text-label-md">3</div><span className="font-label-md text-label-md text-on-surface-variant hidden sm:inline">Configure</span></div>
      </div>
      {/* University Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-section-gap">
        {[
          { name: "Medical University of Warsaw", desc: "Top-ranked Polish medical school — Bio + Chem exam", tags: ["Biology", "Chemistry"], active: true },
          { name: "Jagiellonian University", desc: "Kraków — Medical College entrance exam", tags: ["Biology", "Chemistry"], active: false },
          { name: "Medical University of Silesia", desc: "Katowice — Bio + Chem + Physics exam", tags: ["Biology", "Chem", "Physics"], active: false },
        ].map((uni) => (
          <label key={uni.name} className="group cursor-pointer">
            <input className="hide-input" name="exam" type="radio" defaultChecked={uni.active} />
            <div className={`${uni.active ? "bg-primary/5 border-2 border-primary" : "bg-surface-container-lowest border border-outline-variant/20 shadow-ambient hover:shadow-ambient-hover hover:-translate-y-1"} rounded-2xl p-6 transition-all relative overflow-hidden flex flex-col h-full`}>
              <div className={`check-icon absolute top-4 right-4 w-6 h-6 bg-primary rounded-full flex items-center justify-center ${uni.active ? "opacity-100" : "opacity-0"}`}><span className="material-symbols-outlined text-on-primary text-[16px]">check</span></div>
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><span className="material-symbols-outlined text-primary text-2xl">local_hospital</span></div>
              <h3 className={`card-title font-headline-md text-headline-md ${uni.active ? "text-primary font-bold" : "text-on-surface"} mb-2`}>{uni.name}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">{uni.desc}</p>
              <div className="mt-auto flex flex-wrap gap-2">{uni.tags.map((t) => <span key={t} className="px-2 py-1 bg-surface-container-high text-on-surface-variant rounded-md font-label-sm text-label-sm">{t}</span>)}</div>
            </div>
          </label>
        ))}
      </div>
      {/* Configuration Panel */}
      <div className="bg-surface-container-lowest rounded-2xl p-5 md:p-8 border border-outline-variant/20 shadow-ambient mb-8">
        <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Configure Your Exam</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <div><label className="font-label-md text-label-md text-on-surface-variant mb-2 block">Number of Questions</label><select className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"><option>20 Questions</option><option>40 Questions</option><option defaultValue>60 Questions</option><option>100+ Questions</option></select></div>
          <div><label className="font-label-md text-label-md text-on-surface-variant mb-2 block">Difficulty Level</label><select className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"><option defaultValue>Mixed</option><option>Easy</option><option>Medium</option><option>Hard</option></select></div>
          <div><label className="font-label-md text-label-md text-on-surface-variant mb-2 block">Time Limit</label><select className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"><option>No Limit</option><option>30 Minutes</option><option defaultValue>60 Minutes</option><option>90 Minutes</option></select></div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="px-4 py-2 bg-primary text-on-primary rounded-full font-label-sm text-label-sm cursor-pointer">Biology</span>
          <span className="px-4 py-2 bg-primary text-on-primary rounded-full font-label-sm text-label-sm cursor-pointer">Chemistry</span>
          <span className="px-4 py-2 bg-surface-container-low text-on-surface-variant border border-outline-variant/30 rounded-full font-label-sm text-label-sm cursor-pointer hover:border-primary/50 transition-colors">Physics</span>
          <span className="px-4 py-2 bg-surface-container-low text-on-surface-variant border border-outline-variant/30 rounded-full font-label-sm text-label-sm cursor-pointer hover:border-primary/50 transition-colors">Mathematics</span>
        </div>
        <div className="mt-8 flex justify-end">
          <Link href="/practice" className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-md text-label-md font-bold hover:bg-primary/90 transition-all shadow-md flex items-center gap-2 hover:-translate-y-0.5"><span className="material-symbols-outlined text-sm">play_arrow</span> Generate &amp; Start Exam</Link>
        </div>
      </div>
    </div>
  );
}
