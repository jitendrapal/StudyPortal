import Link from "next/link";

export const metadata = {
  title: "MED EUROPE — Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-container-padding-desktop flex flex-col gap-6 md:gap-section-gap">
      {/* Hero Section */}
      <section className="relative bg-surface-container-lowest rounded-2xl md:rounded-[16px] border border-outline-variant/20 p-5 md:p-12 ambient-shadow overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container rounded-full text-primary font-label-sm text-label-sm mb-4 md:mb-6">
            <span className="material-symbols-outlined text-[16px]">campaign</span>
            PRO Member | Active
          </div>
          <h1 className="text-[28px] md:text-display-lg font-bold text-on-surface mb-3 md:mb-4 leading-tight">Master Your Medical Education</h1>
          <p className="text-sm md:text-body-lg md:font-body-lg text-on-surface-variant mb-5 md:mb-8">Prepare for entrance exams and match medical schools to your Leaving Certificate grades. Study for Poland, Germany, Czechia, Hungary, Italy, and Latvia.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/library" className="bg-primary text-on-primary px-5 md:px-6 py-2.5 md:py-3 rounded-full font-label-md text-label-md hover:bg-primary/90 transition-colors shadow-sm inline-block">Match My Med School</Link>
            <Link href="/exam-builder" className="bg-surface-container-lowest text-tertiary-container border border-tertiary-container/30 px-6 py-3 rounded-full font-label-md text-label-md hover:bg-tertiary-container/5 transition-colors flex items-center gap-2 inline-flex">
              Exam Builder
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
        <div className="relative z-10 w-full md:w-1/2 flex justify-center mt-8 md:mt-0">
          <img alt="Medical education illustration" className="w-full max-w-md rounded-2xl ambient-shadow object-cover aspect-[4/3]" src="/assets/v1.gif" />
          <div className="absolute top-4 -left-4 bg-surface-container-lowest border border-outline-variant/20 px-4 py-2 rounded-xl ambient-shadow items-center gap-2 animate-pulse hidden sm:flex" style={{ animationDuration: "3s" }}>
            <div className="w-2 h-2 rounded-full bg-tertiary-container" />
            <span className="font-label-md text-label-md text-on-surface">847 Questions</span>
          </div>
          <div className="absolute bottom-8 -right-4 bg-surface-container-lowest border border-outline-variant/20 px-4 py-2 rounded-xl ambient-shadow items-center gap-2 hidden sm:flex">
            <span className="material-symbols-outlined text-primary">local_hospital</span>
            <span className="font-label-md text-label-md text-on-surface">16 Universities</span>
          </div>
        </div>
      </section>

      {/* Platform Stats */}
      <section>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-6">
          {[
            { value: "12", label: "Polish Medical Universities" },
            { value: "4", label: "Veterinary Universities" },
            { value: "847", label: "Practice Questions" },
            { value: "5", label: "Mock Tests" },
          ].map((stat) => (
            <div key={stat.label} className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 p-4 md:p-5 text-center ambient-shadow">
              <div className="text-[24px] md:text-headline-lg font-bold text-primary mb-1">{stat.value}</div>
              <div className="font-label-sm text-label-sm text-on-surface-variant">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Subject Progress Grid */}
      <section>
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">My Exams</h2>
          <Link className="text-primary font-label-md text-label-md hover:underline flex items-center gap-1" href="/library">
            View all <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {[
            { icon: "biotech", name: "Biology", qs: "312 Qs", pct: 72, color: "bg-primary" },
            { icon: "science", name: "Chemistry", qs: "278 Qs", pct: 55, color: "bg-secondary" },
            { icon: "bolt", name: "Physics", qs: "198 Qs", pct: 40, color: "bg-tertiary" },
            { icon: "functions", name: "Mathematics", qs: "59 Qs", pct: 63, color: "bg-primary" },
          ].map((subj) => (
            <Link key={subj.name} href="/library" className="bg-surface-container-lowest rounded-xl md:rounded-[16px] border border-outline-variant/20 p-4 md:p-[24px] ambient-shadow ambient-shadow-hover transition-all group cursor-pointer relative overflow-hidden block">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary-container rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-on-secondary-container text-[20px] md:text-[24px]">{subj.icon}</span>
              </div>
              <h3 className="text-[16px] md:text-headline-md font-semibold md:font-headline-md text-on-surface mb-1 md:mb-2">{subj.name}</h3>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-2 py-1 bg-surface-container-low text-on-surface-variant rounded-md font-label-sm text-label-sm">{subj.qs}</span>
              </div>
              <div className="mb-3">
                <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant mb-1"><span>Progress</span><span>{subj.pct}%</span></div>
                <div className="w-full bg-surface-variant rounded-full h-1.5"><div className={`${subj.color} h-1.5 rounded-full`} style={{ width: `${subj.pct}%` }} /></div>
              </div>
              <div className="mt-auto pt-3 border-t border-outline-variant/10 flex items-center justify-between text-on-surface-variant">
                <span className="font-label-sm text-label-sm">{subj.qs}</span>
                <span className="material-symbols-outlined text-[20px]">chevron_right</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4 md:mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-6">
          {[
            { icon: "edit_note", label: "Exam Builder", href: "/exam-builder", bg: "bg-primary/10", iconColor: "text-primary" },
            { icon: "local_fire_department", label: "Weekly Challenge", href: "/mock-tests", bg: "bg-secondary-container/30", iconColor: "text-secondary" },
            { icon: "school", label: "Match My Med School", href: "/library", bg: "bg-primary/10", iconColor: "text-primary" },
            { icon: "menu_book", label: "Bridge Course", href: "/library", bg: "bg-tertiary-container/20", iconColor: "text-tertiary" },
          ].map((action) => (
            <Link key={action.label} href={action.href} className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 p-5 ambient-shadow ambient-shadow-hover transition-all group cursor-pointer block text-center">
              <div className={`w-12 h-12 mx-auto ${action.bg} rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <span className={`material-symbols-outlined ${action.iconColor}`}>{action.icon}</span>
              </div>
              <h3 className="font-label-md text-label-md text-on-surface">{action.label}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto w-full py-4 md:py-6 bg-surface-container-low border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center text-on-surface-variant font-label-sm text-label-sm px-4 md:px-container-padding-desktop rounded-t-xl">
        <div>&copy; 2024 MED EUROPE. All rights reserved.</div>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link className="hover:text-secondary transition-colors opacity-80 hover:opacity-100" href="#">About</Link>
          <Link className="hover:text-secondary transition-colors opacity-80 hover:opacity-100" href="/pro">Pricing</Link>
          <Link className="hover:text-secondary transition-colors opacity-80 hover:opacity-100" href="#">Contact</Link>
          <Link className="hover:text-secondary transition-colors opacity-80 hover:opacity-100" href="#">Privacy</Link>
        </div>
      </footer>
    </div>
  );
}
