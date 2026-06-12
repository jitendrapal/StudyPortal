import Link from "next/link";

export const metadata = { title: "MED EUROPE — Community" };

export default function CommunityPage() {
  return (
    <div className="p-4 md:p-container-padding-desktop max-w-[1280px] w-full mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-6 md:mb-section-gap">
        <div><h1 className="text-[24px] md:text-headline-lg font-bold text-on-surface mb-1 md:mb-2">Community</h1><p className="font-body-md text-body-md text-on-surface-variant max-w-2xl text-sm md:text-[16px]">Connect with fellow medical school applicants, share study tips, and get advice from current students.</p></div>
        <button className="bg-primary text-on-primary rounded-full px-6 py-3 font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap"><span className="material-symbols-outlined text-[20px]">add_circle</span> Post a Question</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        <div className="lg:col-span-8 flex flex-col gap-3 md:gap-4">
          <div className="flex flex-wrap gap-2 mb-2">
            {["All Topics", "Biology", "Chemistry", "University Tips"].map((t, i) => (
              <button key={t} className={`px-4 py-1.5 rounded-full font-label-sm text-label-sm ${i === 0 ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-lowest text-on-surface-variant border border-outline-variant/50 hover:border-primary/50 hover:text-primary transition-all"}`}>{t}</button>
            ))}
          </div>
          {/* Thread 1 */}
          <article className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-ambient hover:shadow-ambient-hover hover:-translate-y-[2px] transition-all duration-300 group cursor-pointer">
            <div className="flex items-start justify-between gap-4 mb-3"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-primary-container/30 flex items-center justify-center text-primary font-bold text-sm">AM</div><div className="flex flex-col"><span className="font-label-sm text-label-sm text-on-surface">Aoife M.</span><span className="text-[11px] text-on-surface-variant">Warsaw Applicant &bull; 3 hours ago</span></div></div><span className="px-2.5 py-1 rounded-full bg-[#f0fdf4] text-[#166534] text-[11px] font-semibold tracking-wide border border-[#bbf7d0]">Biology</span></div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2 group-hover:text-primary transition-colors text-[20px]">Help with enzyme kinetics and Krebs cycle?</h3>
            <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-4">I&apos;ve been working through the 2023 Medical University of Warsaw past papers and finding the enzyme kinetics and Krebs cycle questions really difficult. Does anyone have good resources or tips?</p>
            <div className="flex items-center gap-6 mt-4 border-t border-outline-variant/20 pt-4"><button className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors"><span className="material-symbols-outlined text-[20px]">arrow_upward</span><span className="font-label-md text-label-md">38</span></button><div className="flex items-center gap-1.5 text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">forum</span><span className="font-label-md text-label-md">14 Replies</span></div></div>
          </article>
          {/* Thread 2 */}
          <article className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-ambient hover:shadow-ambient-hover hover:-translate-y-[2px] transition-all duration-300 group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-tertiary-container" />
            <div className="absolute top-4 right-4"><span className="px-2 py-0.5 rounded-sm bg-tertiary-container text-on-tertiary text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1"><span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> AMA</span></div>
            <div className="flex items-start justify-between gap-4 mb-3 mt-1"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold text-sm">CO</div><div className="flex flex-col"><span className="font-label-sm text-label-sm text-on-surface">Ciarán O&apos;B.</span><span className="text-[11px] text-on-surface-variant">Gdańsk Student &bull; 1 day ago</span></div></div><span className="px-2.5 py-1 rounded-full bg-[#eff6ff] text-[#1e40af] text-[11px] font-semibold tracking-wide border border-[#bfdbfe] mr-16">University Life</span></div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2 group-hover:text-primary transition-colors text-[20px]">AMA: Finished first year at Medical University of Gdańsk</h3>
            <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-4">Just finished my first year at the Medical University of Gdańsk English Division! Happy to answer questions about exams, accommodation, cost of living, or anything else.</p>
            <div className="flex items-center gap-6 mt-4 border-t border-outline-variant/20 pt-4"><button className="flex items-center gap-1.5 text-primary font-medium transition-colors"><span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>arrow_upward</span><span className="font-label-md text-label-md">127</span></button><div className="flex items-center gap-1.5 text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">forum</span><span className="font-label-md text-label-md">46 Replies</span></div></div>
          </article>
          {/* Thread 3 */}
          <article className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-ambient hover:shadow-ambient-hover hover:-translate-y-[2px] transition-all duration-300 group cursor-pointer">
            <div className="flex items-start justify-between gap-4 mb-3"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-tertiary-container/20 text-tertiary flex items-center justify-center font-bold text-sm">SK</div><div className="flex flex-col"><span className="font-label-sm text-label-sm text-on-surface">Siobhán K.</span><span className="text-[11px] text-on-surface-variant">Kraków Applicant &bull; Yesterday</span></div></div><span className="px-2.5 py-1 rounded-full bg-[#fef2f2] text-[#991b1b] text-[11px] font-semibold tracking-wide border border-[#fecaca]">Chemistry</span></div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2 group-hover:text-primary transition-colors text-[20px]">How difficult is organic chemistry on the Jagiellonian entrance exam?</h3>
            <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-4">Can anyone who&apos;s taken the Jagiellonian entrance exam share how difficult the organic chemistry reactions and nomenclature questions were? I&apos;m trying to gauge how deep I need to study.</p>
            <div className="flex items-center gap-6 mt-4 border-t border-outline-variant/20 pt-4"><button className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors"><span className="material-symbols-outlined text-[20px]">arrow_upward</span><span className="font-label-md text-label-md">22</span></button><div className="flex items-center gap-1.5 text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">forum</span><span className="font-label-md text-label-md">9 Replies</span></div></div>
          </article>
        </div>
        {/* Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-ambient"><h4 className="font-label-md text-label-md font-bold text-on-surface mb-3">Search Discussions</h4><div className="relative"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">search</span><input className="w-full pl-10 pr-4 py-2.5 bg-surface rounded-xl border border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-secondary-container/30 outline-none transition-all font-body-md text-body-md text-on-surface placeholder:text-outline-variant" placeholder="Keywords, universities..." type="text" /></div></div>
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-ambient"><h4 className="font-label-md text-label-md font-bold text-on-surface mb-4 flex items-center gap-2"><span className="material-symbols-outlined text-secondary text-[20px]">trending_up</span> Top Contributors</h4>
            <ul className="flex flex-col gap-4">
              {[{ init: "CO", name: "Ciarán O'B.", pts: 142, bg: "bg-secondary-container text-on-secondary-container" }, { init: "AM", name: "Aoife M.", pts: 98, bg: "bg-primary-container/30 text-primary" }, { init: "SK", name: "Siobhán K.", pts: 85, bg: "bg-tertiary-container/20 text-tertiary" }].map((c) => (
                <li key={c.name} className="flex items-center justify-between"><div className="flex items-center gap-3"><div className={`w-8 h-8 rounded-full ${c.bg} flex items-center justify-center font-bold text-sm`}>{c.init}</div><span className="font-body-md text-body-md text-on-surface text-sm">{c.name}</span></div><span className="text-xs font-bold text-secondary bg-secondary-container/20 px-2 py-0.5 rounded-full">{c.pts} pts</span></li>
              ))}
            </ul>
          </div>
          <div className="bg-linear-to-br from-surface-variant to-surface-container-high rounded-2xl p-6 border border-outline-variant/20 shadow-sm relative overflow-hidden"><div className="absolute -right-4 -bottom-4 opacity-10"><span className="material-symbols-outlined text-[120px]">local_hospital</span></div><h4 className="font-headline-md text-headline-md text-primary mb-2 text-[18px] relative z-10">Need a structured plan?</h4><p className="font-body-md text-body-md text-on-surface-variant text-sm mb-4 relative z-10">Our Pro Exam Builder creates customized practice tests for your target university.</p><Link href="/pro" className="bg-tertiary-container text-on-tertiary rounded-full px-5 py-2 font-label-sm text-label-sm hover:opacity-90 transition-opacity shadow-sm relative z-10 inline-block">Explore Pro</Link></div>
        </div>
      </div>
    </div>
  );
}
