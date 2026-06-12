"use client";

import { usePathname } from "next/navigation";
import { useState, useCallback } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import MobileBottomNav from "./MobileBottomNav";

const FULLSCREEN_ROUTES = ["/practice", "/checkout", "/login", "/onboarding"];
const ROUTE_TITLES = {
  "/": "",
  "/library": "My Exams",
  "/community": "Community Forum",
  "/pro": "Subscriptions",
  "/exam-builder": "Exam Builder",
  "/mock-tests": "Mock Tests",
  "/profile": "",
};

export default function LayoutShell({ children }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isFullscreen = FULLSCREEN_ROUTES.some((r) => pathname.startsWith(r));

  const toggleSidebar = useCallback(() => setSidebarOpen((o) => !o), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  const pageTitle = ROUTE_TITLES[pathname] || "";

  if (isFullscreen) {
    return (
      <div className="flex-1 overflow-y-auto h-screen">
        <div className="page-enter">{children}</div>
      </div>
    );
  }

  return (
    <div className="flex w-full h-full flex-1 min-h-0">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-on-surface/40 backdrop-blur-xs z-60 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:relative
          top-0 left-0 h-full
          w-72 md:w-64
          bg-surface border-r border-outline-variant/30 shadow-lg md:shadow-md
          z-70 md:z-40
          shrink-0
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "sidebar-open" : "sidebar-closed"} md:translate-x-0
        `}
      >
        <Sidebar activeRoute={pathname} onCloseMobile={closeSidebar} />
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col overflow-hidden relative min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-50 flex justify-between items-center w-full px-4 md:px-gutter h-14 md:h-16 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm transition-all duration-200">
          <Header pageTitle={pageTitle} onToggleSidebar={toggleSidebar} />
        </header>

        {/* Page Content Area */}
        <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
          <div className="page-enter">{children}</div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav pathname={pathname} />
    </div>
  );
}
