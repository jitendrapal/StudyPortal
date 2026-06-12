import Link from "next/link";

export const metadata = { title: "MED EUROPE — Profile" };

export default function ProfilePage() {
  return (
    <div className="max-w-7xl mx-auto space-y-4 md:space-y-6 p-4 md:p-container-padding-desktop">
      {/* Profile Header */}
      <section className="bg-surface-container-lowest rounded-2xl p-6 md:p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] border border-outline-variant/20 flex flex-col md:flex-row items-center md:items-start gap-6 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative w-20 h-20 md:w-32 md:h-32 shrink-0">
          <img alt="User profile avatar" className="w-full h-full object-cover rounded-full border-4 border-surface shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAwWEZwQ1rFyO9jI2OP8PcxATOA9NFk_7PiL3YCAgqu4IVTyBF7K6jutGQF6YLUYM0S355iNZqcYMDrfjLPmxrK8p3M2gL-0uzxIUJt1wgW5qaBHgZTRxZNNX6-0f54xm5ntnIwqd8-QMEeQt4Lxk3GY0zhdDw1iRBPS0WYE17gkgsvG4cd5TwQZSy1fFlWeVRgwQIEd-Wssh5r8n_42M5lW-tKbPENtI-0-MFGbz0Ou471AsHSdpmU0E5Xp9D8pVovpH19xZ1agA" />
          <div className="absolute bottom-1 right-1 bg-surface-container-lowest p-1 rounded-full shadow-sm cursor-pointer hover:bg-surface-container-high transition-colors"><span className="material-symbols-outlined text-outline text-sm">edit</span></div>
        </div>
        <div className="flex-1 text-center md:text-left flex flex-col justify-center h-full pt-2">
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Student Profile</h1>
            <span className="inline-flex items-center gap-1 bg-tertiary-container/30 text-tertiary px-3 py-1 rounded-full font-label-sm text-label-sm border border-tertiary/20 w-fit mx-auto md:mx-0"><span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span> PRO Member | Active</span>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant flex items-center justify-center md:justify-start gap-2"><span className="material-symbols-outlined text-sm">calendar_month</span> Joined September 2024</p>
        </div>
        <div className="flex gap-3 md:self-center mt-4 md:mt-0">
          <button className="bg-primary hover:bg-primary/90 text-on-primary px-6 py-2 rounded-full font-label-md text-label-md transition-transform active:scale-95 shadow-sm">Edit Profile</button>
          <button className="bg-secondary-container/50 hover:bg-secondary-container text-on-secondary-container px-4 py-2 rounded-full font-label-md text-label-md transition-colors">Share</button>
        </div>
      </section>

      {/* Stats & Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <section className="md:col-span-2 grid grid-cols-2 gap-3 md:gap-4">
          {[
            { icon: "assignment", label: "Questions Solved", value: "523", iconBg: "bg-primary-container/20", iconColor: "text-primary" },
            { icon: "track_changes", label: "Accuracy", value: "76", suffix: "%", iconBg: "bg-secondary-container/30", iconColor: "text-secondary" },
            { icon: "local_fire_department", label: "Study Streak", value: "8", suffix: "Days", iconBg: "bg-tertiary-container/20", iconColor: "text-tertiary" },
            { icon: "school", label: "Top Match", value: "Warsaw 98%", iconBg: "bg-surface-variant", iconColor: "text-on-surface", small: true },
          ].map((s) => (
            <div key={s.label} className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] border border-outline-variant/20 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center gap-3 mb-3"><div className={`p-2 ${s.iconBg} rounded-xl`}><span className={`material-symbols-outlined ${s.iconColor}`} style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span></div><span className="font-label-md text-label-md text-on-surface-variant">{s.label}</span></div>
              {s.small ? (
                <div className="text-[16px] md:text-headline-md font-bold text-on-surface">{s.value}</div>
              ) : (
                <div className="flex items-baseline gap-1"><div className="text-[28px] md:text-display-lg font-bold text-on-surface">{s.value}</div>{s.suffix && <span className="text-lg md:text-headline-md font-semibold text-outline">{s.suffix}</span>}</div>
              )}
            </div>
          ))}
        </section>
        <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] border border-outline-variant/20 flex flex-col">
          <div className="flex justify-between items-center mb-6"><h2 className="font-headline-md text-headline-md text-on-surface">Earned Badges</h2><button className="text-primary font-label-sm text-label-sm hover:underline">View All</button></div>
          <div className="flex-1 flex flex-col justify-center gap-5">
            {[
              { icon: "local_hospital", color: "text-primary", bg: "bg-primary-container/20 border-primary/10", title: "Med Scholar", desc: "Completed 100 biology questions" },
              { icon: "local_fire_department", color: "text-tertiary", bg: "bg-tertiary-container/20 border-tertiary/10", title: "7-Day Streak", desc: "Consistency is key!" },
              { icon: "science", color: "text-secondary", bg: "bg-secondary-container/30 border-secondary/10", title: "Chemistry Ace", desc: "Top 10% in Chemistry mocks" },
            ].map((b) => (
              <div key={b.title} className="flex items-center gap-4 p-2 hover:bg-surface-container-high rounded-xl transition-colors cursor-pointer group">
                <div className={`w-12 h-12 rounded-full ${b.bg} flex items-center justify-center border group-hover:scale-110 transition-transform`}><span className={`material-symbols-outlined ${b.color}`} style={{ fontVariationSettings: "'FILL' 1" }}>{b.icon}</span></div>
                <div><p className="font-label-md text-label-md text-on-surface">{b.title}</p><p className="font-label-sm text-label-sm text-outline">{b.desc}</p></div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Performance & Activity */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <section className="md:col-span-2 bg-surface-container-lowest rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] border border-outline-variant/20 flex flex-col">
          <div className="flex justify-between items-center mb-6"><h2 className="font-headline-md text-headline-md text-on-surface">Performance Trend</h2><select className="bg-surface-container-high border-none rounded-lg text-label-sm font-label-sm text-on-surface py-1 pl-3 pr-8 focus:ring-1 focus:ring-primary"><option>Last 30 Days</option><option>Last 3 Months</option></select></div>
          <div className="flex-1 relative min-h-[200px] w-full mt-4 flex items-end">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-6"><div className="border-b border-outline-variant/20 w-full h-0" /><div className="border-b border-outline-variant/20 w-full h-0" /><div className="border-b border-outline-variant/20 w-full h-0" /><div className="border-b border-outline-variant/20 w-full h-0" /></div>
            <svg className="w-full h-full absolute inset-0 pb-6 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100"><defs><linearGradient id="chartGrad" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#00685f" stopOpacity="0.2" /><stop offset="100%" stopColor="#00685f" stopOpacity="0" /></linearGradient></defs><path d="M0,80 Q10,70 20,75 T40,50 T60,60 T80,30 T100,20 L100,100 L0,100 Z" fill="url(#chartGrad)" /><path d="M0,80 Q10,70 20,75 T40,50 T60,60 T80,30 T100,20" fill="none" stroke="#00685f" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /><circle cx="40" cy="50" fill="#ffffff" r="2" stroke="#00685f" strokeWidth="1.5" /><circle cx="80" cy="30" fill="#ffffff" r="2" stroke="#00685f" strokeWidth="1.5" /><circle cx="100" cy="20" fill="#ffffff" r="2" stroke="#00685f" strokeWidth="1.5" /></svg>
            <div className="absolute bottom-0 w-full flex justify-between text-[10px] text-outline font-label-sm"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] border border-outline-variant/20">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { icon: "biotech", name: "Cell Biology Quiz", time: "Today, 10:30 AM", score: "82%" },
              { icon: "science", name: "Organic Chemistry Mock", time: "Yesterday", score: "71%" },
              { icon: "assignment_turned_in", name: "Warsaw Entrance Mock", time: "3 days ago", score: "78%" },
            ].map((a, i) => (
              <div key={a.name} className={`flex items-center justify-between ${i < 2 ? "pb-4 border-b border-outline-variant/20" : ""}`}>
                <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center"><span className="material-symbols-outlined text-sm text-on-surface-variant">{a.icon}</span></div><div><p className="font-label-md text-label-md text-on-surface">{a.name}</p><p className="font-label-sm text-label-sm text-outline">{a.time}</p></div></div>
                <span className="font-label-md text-label-md text-primary font-bold">{a.score}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Pro Section */}
      <section className="bg-surface-container-lowest rounded-2xl p-1 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] border-2 border-tertiary/30 relative overflow-hidden group">
        <div className="absolute inset-0 bg-linear-to-r from-tertiary/5 via-surface to-tertiary/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative bg-surface-container-lowest/80 backdrop-blur-sm rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4 text-center md:text-left"><div className="w-12 h-12 rounded-full bg-tertiary/10 flex items-center justify-center shrink-0 mx-auto md:mx-0"><span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span></div><div><h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-2 justify-center md:justify-start">Advanced Analytics <span className="bg-tertiary text-on-tertiary text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider">Pro</span></h3><p className="font-body-md text-body-md text-on-surface-variant mt-1 max-w-xl">Unlock deep-dive insights into your weak areas, university match analysis, and personalized study paths.</p></div></div>
          <Link href="/pro" className="shrink-0 bg-tertiary hover:bg-tertiary/90 text-on-tertiary px-6 py-3 rounded-full font-label-md text-label-md transition-transform active:scale-95 shadow-md flex items-center gap-2"><span className="material-symbols-outlined text-sm">rocket_launch</span> Upgrade to Pro</Link>
        </div>
      </section>
      <div className="h-12" />
    </div>
  );
}
