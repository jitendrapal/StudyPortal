"use client";

import Link from "next/link";

export default function Header({ pageTitle, onToggleSidebar }) {
  return (
    <>
      {/* Mobile: Hamburger + Brand */}
      <div className="flex items-center gap-3 md:hidden">
        <button
          className="p-1.5 -ml-1 text-on-surface-variant hover:text-primary transition-colors rounded-lg hover:bg-surface-container-high active:scale-95"
          onClick={onToggleSidebar}
        >
          <span className="material-symbols-outlined text-[24px]">menu</span>
        </button>
        <Link href="/" className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-primary text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
          <span className="text-[18px] font-bold text-primary">MED EUROPE</span>
        </Link>
      </div>

      {/* Desktop: Page title or spacer */}
      <div className="hidden md:block flex-1">
        {pageTitle && (
          <span className="font-label-md text-label-md text-on-surface-variant">{pageTitle}</span>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        <div className="relative hidden sm:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
          <input
            className="pl-10 pr-4 py-2 bg-surface-container-high border-none rounded-full text-label-md font-label-md text-on-surface focus:ring-2 focus:ring-primary w-48 md:w-64 transition-all"
            placeholder="Search..."
            type="text"
          />
        </div>
        <button className="sm:hidden p-2 text-on-surface-variant hover:text-primary transition-colors active:scale-95 rounded-full hover:bg-surface-container-high">
          <span className="material-symbols-outlined text-[22px]">search</span>
        </button>
        <button className="p-2 text-on-surface-variant hover:text-primary transition-colors active:scale-95 rounded-full hover:bg-surface-container-high relative">
          <span className="material-symbols-outlined text-[22px]">notifications</span>
        </button>
        <button className="hidden md:flex p-2 text-on-surface-variant hover:text-primary transition-colors active:scale-95 rounded-full hover:bg-surface-container-high">
          <span className="material-symbols-outlined text-[22px]">settings</span>
        </button>
        <Link href="/profile" className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant/30 overflow-hidden cursor-pointer block shrink-0">
          <img
            alt="User avatar"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmidn5tebwtzQ5PnplSds23WYFQ9UN9gMosA7hfw1hRd175Aih4qq_Chl2i2lCq-RYKlxk8gTSMvSOy_Jekly8HTz8ruwPX__ICmpKNkjmuQE65uex7dgxSBO7WorotsrNOMlbejY6R_ixJ6fYOo-JP3AsersYcV6WMU2yYF5MgfqBDeBunhfVaxrQ7yOKPrxwNabsXpPFFtDFOIlg2-vX9V5tw1oc8SLs_nEgkjbrHhB6Jyqk1x43FktGBySRJWbzwtTwKepm7zE"
          />
        </Link>
      </div>
    </>
  );
}
