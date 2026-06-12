"use client";

import Link from "next/link";

const NAV_ITEMS = [
  { icon: "dashboard", label: "Home", route: "/" },
  { icon: "menu_book", label: "Library", route: "/library" },
  { icon: "edit_note", label: "Builder", route: "/exam-builder" },
  { icon: "assignment_turned_in", label: "Tests", route: "/mock-tests" },
  { icon: "person", label: "Profile", route: "/profile" },
];

export default function MobileBottomNav({ pathname }) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-lowest/95 backdrop-blur-xl border-t border-outline-variant/30 shadow-[0_-2px_12px_rgba(0,0,0,0.06)] flex items-center justify-around h-16 px-1 mobile-bottom-nav">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.route;
        return (
          <Link
            key={item.route}
            href={item.route}
            className={`mobile-nav-item flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl transition-colors min-w-[56px] ${isActive ? "active" : ""}`}
          >
            <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
            <span className="text-[10px] font-semibold">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
