import Link from "next/link";

export const metadata = { title: "MED EUROPE — My Exams" };

export default function LibraryPage() {
  return (
    <div className="px-4 md:px-container-padding-desktop py-6 md:py-8">
      <div className="mb-6 md:mb-section-gap">
        <h2 className="text-[24px] md:text-display-lg font-bold md:font-display-lg text-on-surface mb-4 md:mb-6">My Exams</h2>
        <div className="inline-flex bg-surface-container-high rounded-full p-1 border border-outline-variant/20 shadow-sm overflow-x-auto max-w-full">
          <button className="px-6 py-2.5 rounded-full bg-surface-container-lowest shadow-sm text-primary font-label-md text-label-md font-bold whitespace-nowrap">All Subjects</button>
          <button className="px-6 py-2.5 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest/50 transition-colors font-label-md text-label-md whitespace-nowrap">Biology</button>
          <button className="px-6 py-2.5 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest/50 transition-colors font-label-md text-label-md whitespace-nowrap">Chemistry</button>
          <button className="px-6 py-2.5 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest/50 transition-colors font-label-md text-label-md whitespace-nowrap">Physics</button>
          <button className="px-6 py-2.5 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest/50 transition-colors font-label-md text-label-md whitespace-nowrap">Mathematics</button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-gutter">
        {/* Left Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 space-y-6">
          <div className="bg-surface-container-lowest rounded-2xl border border-surface-variant p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] sticky top-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline-md text-headline-md text-on-surface">Subject Info</h3>
            </div>
            {[
              { icon: "biotech", color: "text-primary", dotColor: "bg-primary", name: "Biology (312 Qs)", topics: ["Cell Biology", "Genetics", "Human Physiology", "Plant Biology", "Ecology & Evolution"] },
              { icon: "science", color: "text-secondary", dotColor: "bg-secondary", name: "Chemistry (278 Qs)", topics: ["Organic Chemistry", "Inorganic", "Biochemistry", "Physical Chemistry", "Lab Techniques"] },
              { icon: "bolt", color: "text-tertiary", dotColor: "bg-tertiary", name: "Physics (198 Qs)", topics: ["Mechanics", "Waves & Optics", "Electromagnetism", "Thermodynamics", "Modern Physics"] },
            ].map((subj, idx) => (
              <div key={subj.name} className={idx > 0 ? "mb-6 border-t border-outline-variant/30 pt-6" : "mb-6"}>
                <h4 className="font-label-md text-label-md text-on-surface-variant mb-3 uppercase tracking-wider flex items-center gap-2">
                  <span className={`material-symbols-outlined ${subj.color} text-[18px]`}>{subj.icon}</span> {subj.name}
                </h4>
                <div className="space-y-2">
                  {subj.topics.map((t) => (
                    <div key={t} className="flex items-center gap-3 group">
                      <div className={`w-2 h-2 rounded-full ${subj.dotColor}`} />
                      <span className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>
        {/* Right: Exam Topic Cards */}
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
          {[
            { icon: "biotech", iconColor: "text-primary", name: "Cell Biology", subject: "Biology", qs: 64, status: "72%", statusBg: "bg-primary-container/10 text-primary-container border border-primary-container/20", statusIcon: "check_circle", actionIcon: "arrow_forward" },
            { icon: "science", iconColor: "text-secondary", name: "Organic Chemistry", subject: "Chemistry", qs: 58, status: "In Progress", statusBg: "bg-surface-container-high text-on-surface-variant", statusIcon: "pending", actionIcon: "play_arrow", progress: 55 },
            { icon: "genetics", iconColor: "text-primary-container", name: "Genetics", subject: "Biology", qs: 72, status: "Not Started", statusBg: "bg-surface-container text-on-surface-variant border border-outline-variant/20", statusIcon: null, actionIcon: "add" },
            { icon: "bolt", iconColor: "text-tertiary", name: "Mechanics", subject: "Physics", qs: 42, status: "40%", statusBg: "bg-surface-container text-on-surface-variant border border-outline-variant/20", statusIcon: null, actionIcon: "play_arrow" },
          ].map((card) => (
            <Link key={card.name} href="/practice" className="bg-surface-container-lowest rounded-2xl border border-surface-variant p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-md transition-all duration-300 relative group cursor-pointer flex flex-col h-full block">
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center ${card.iconColor}`}><span className="material-symbols-outlined">{card.icon}</span></div>
                <span className={`px-3 py-1 ${card.statusBg} rounded-full font-label-sm text-label-sm flex items-center gap-1`}>
                  {card.statusIcon && <span className="material-symbols-outlined text-[14px]">{card.statusIcon}</span>}
                  {card.status}
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2 group-hover:text-primary transition-colors line-clamp-2">{card.name}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">{card.subject} &bull; {card.qs} Questions</p>
              {card.progress && (
                <div className="mb-4">
                  <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant mb-1"><span>{Math.round(card.qs * card.progress / 100)} / {card.qs} Completed</span><span>{card.progress}%</span></div>
                  <div className="w-full bg-surface-variant rounded-full h-1.5"><div className="bg-secondary h-1.5 rounded-full" style={{ width: `${card.progress}%` }} /></div>
                </div>
              )}
              <div className="mt-auto pt-4 border-t border-outline-variant/20 flex justify-between items-center">
                <div className="flex items-center gap-2 text-on-surface-variant"><span className="material-symbols-outlined text-[18px]">format_list_numbered</span><span className="font-label-sm text-label-sm">{card.qs} Questions</span></div>
                <span className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors"><span className="material-symbols-outlined">{card.actionIcon}</span></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
