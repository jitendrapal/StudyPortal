import Link from "next/link";

export const metadata = { title: "MED EUROPE — Welcome" };

export default function OnboardingWelcomePage() {
  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-4 md:p-8 relative bg-grid-pattern">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-fixed/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-tertiary-fixed/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10 w-full max-w-xl text-center">
        <div className="flex items-center justify-center gap-2 mb-10">
          <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
          <span className="text-headline-lg font-headline-lg font-bold text-primary">MED EUROPE</span>
        </div>

        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center animate-fade-in-up">
          <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
        </div>

        <h1 className="text-[28px] md:text-display-lg font-bold text-on-surface mb-3 animate-fade-in-up delay-100">You&apos;re All Set!</h1>
        <p className="text-sm md:text-body-lg md:font-body-lg text-on-surface-variant mb-10 animate-fade-in-up delay-200">Your MED EUROPE profile has been configured. Here&apos;s a summary of your setup:</p>

        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/20 shadow-ambient text-left mb-8 animate-fade-in-up delay-300">
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "local_hospital", label: "Focus", value: "Polish Med Schools" },
              { icon: "biotech", label: "Subjects", value: "Biology, Chemistry" },
              { icon: "school", label: "Top Match", value: "Warsaw (98%)" },
              { icon: "stars", label: "Account", value: "PRO Active" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-[20px]">{item.icon}</span>
                </div>
                <div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">{item.label}</div>
                  <div className="font-label-md text-label-md text-on-surface font-bold">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Link href="/" className="bg-primary text-on-primary px-10 py-3.5 rounded-full font-label-md text-label-md font-bold hover:bg-primary/90 transition-all shadow-md hover:-translate-y-0.5 inline-flex items-center gap-2 animate-fade-in-up delay-400">
          Go to Dashboard <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      </div>
    </div>
  );
}
