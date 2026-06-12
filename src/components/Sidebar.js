"use client";

import Link from "next/link";

const NAV_ITEMS = [
  { icon: "dashboard", label: "Dashboard", route: "/" },
  { icon: "school", label: "Match My Med School", route: "/library" },
  { icon: "menu_book", label: "My Exams", route: "/library" },
  { icon: "account_balance", label: "Polish Med Schools", route: "/library" },
  { icon: "edit_note", label: "Exam Builder", route: "/exam-builder" },
  { icon: "assignment_turned_in", label: "Mock Tests", route: "/mock-tests" },
  { icon: "forum", label: "Community", route: "/community" },
];

export default function Sidebar({ activeRoute, onCloseMobile }) {
  return (
    <>
      {/* Mobile close button */}
      <div className="flex items-center justify-between px-4 pt-5 pb-2 md:hidden">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[26px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
          <span className="text-[20px] font-bold text-primary">MED EUROPE</span>
        </div>
        <button
          className="p-2 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container-high transition-colors active:scale-95"
          onClick={onCloseMobile}
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      {/* Desktop brand */}
      <div className="hidden md:flex items-center gap-3 mb-8 px-2 pt-4">
        <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
        <span className="text-headline-md font-headline-md font-bold text-primary">MED EUROPE</span>
      </div>

      {/* Nav items */}
      <div className="flex-1 flex flex-col gap-1.5 px-3 md:px-2 mt-2 md:mt-0">
        {NAV_ITEMS.map((item, idx) => {
          const isActive = activeRoute === item.route;
          const activeClass = isActive
            ? "bg-primary-container text-on-primary-container font-bold translate-x-1"
            : "text-on-surface-variant hover:bg-surface-container-high hover:translate-x-1";
          const iconStyle = isActive ? { fontVariationSettings: "'FILL' 1" } : {};
          return (
            <Link
              key={idx}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-transform duration-200 active:scale-[0.98] transition-all font-label-md text-label-md ${activeClass}`}
              href={item.route}
              onClick={onCloseMobile}
            >
              <span className="material-symbols-outlined" style={iconStyle}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}

        {/* Pro Access */}
        <Link
          className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl hover:translate-x-1 transition-transform duration-200 active:scale-[0.98] transition-all font-label-md text-label-md group relative overflow-hidden"
          href="/pro"
          onClick={onCloseMobile}
        >
          <div className="absolute inset-0 bg-tertiary/10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
          <span className="material-symbols-outlined text-tertiary">stars</span>
          <span className="text-tertiary font-bold relative z-10">Pro Access</span>
        </Link>
      </div>

      {/* Bottom links */}
      <div className="mt-auto border-t border-outline-variant/30 pt-4 pb-4 px-3 md:px-2 flex flex-col gap-1.5">
        <Link
          className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all font-label-md text-label-md"
          href="/"
          onClick={onCloseMobile}
        >
          <span className="material-symbols-outlined">help</span>
          Help Center
        </Link>
        <Link
          className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-error-container hover:text-on-error-container rounded-xl transition-all font-label-md text-label-md"
          href="/login"
          onClick={onCloseMobile}
        >
          <span className="material-symbols-outlined">logout</span>
          Logout
        </Link>
      </div>
    </>
  );
}
