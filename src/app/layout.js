import "./globals.css";
import LayoutShell from "@/components/LayoutShell";
import SplashScreen from "@/components/SplashScreen";

export const metadata = {
  title: "MED EUROPE — Master Your Medical Education",
  description:
    "MED EUROPE prepares students for European medical school entrance exams and matches universities to your Leaving Certificate grades. Study for Poland, Germany, Czechia, Hungary, Italy, and Latvia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <head>
        {/* Geist Font */}
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link crossOrigin="" href="https://fonts.gstatic.com" rel="preconnect" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Material Symbols */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface font-body-md antialiased overflow-hidden flex flex-col h-screen">
        <SplashScreen />
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
