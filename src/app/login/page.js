import Link from "next/link";

export const metadata = { title: "MED EUROPE — Login" };

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-stretch bg-surface relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-primary-fixed/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-tertiary-fixed/10 rounded-full blur-3xl pointer-events-none" />
      {/* Left: Illustration */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-linear-to-br from-primary/5 to-surface-container-low relative px-12">
        <div className="relative z-10 text-center max-w-md">
          <img alt="Student studying" className="rounded-2xl shadow-xl mb-8 w-full aspect-[4/3] object-cover" src="/assets/student-studying.png" />
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-3">Master Your Medical Education</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">847 Questions &bull; 16 Universities &bull; 5 Mock Tests</p>
          <div className="flex justify-center gap-4 mt-6">
            <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-xl shadow-sm border border-outline-variant/20"><span className="material-symbols-outlined text-primary text-sm">local_hospital</span><span className="font-label-sm text-label-sm text-on-surface">12 Med Schools</span></div>
            <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-xl shadow-sm border border-outline-variant/20"><span className="material-symbols-outlined text-tertiary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span><span className="font-label-sm text-label-sm text-on-surface">4.8★ Rating</span></div>
          </div>
        </div>
      </div>
      {/* Right: Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 md:px-16 py-12 relative z-10">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-6 md:mb-8"><span className="material-symbols-outlined text-primary text-2xl md:text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span><span className="text-[24px] md:text-headline-lg font-bold text-primary">MED EUROPE</span></div>
          <h1 className="text-[28px] md:text-[36px] font-bold text-on-surface mb-2 md:mb-3 leading-tight">Welcome Back</h1>
          <p className="text-sm md:text-body-lg md:font-body-lg text-on-surface-variant mb-6 md:mb-8">Sign in to continue your medical education journey, or create a new account.</p>
          <div className="flex flex-col gap-3 mb-6">
            <button className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-xl px-6 py-3 font-label-md text-label-md text-on-surface flex items-center justify-center gap-3 hover:bg-surface-container-low hover:border-primary/30 transition-all active:scale-[0.98]"><svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"></path><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path></svg> Continue with Google</button>
            <button className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-xl px-6 py-3 font-label-md text-label-md text-on-surface flex items-center justify-center gap-3 hover:bg-surface-container-low hover:border-primary/30 transition-all active:scale-[0.98]"><span className="text-xl">📧</span> Continue with Email</button>
          </div>
          <div className="flex items-center gap-4 my-6"><div className="flex-1 h-px bg-outline-variant/40" /><span className="font-label-sm text-label-sm text-on-surface-variant">or sign in with email</span><div className="flex-1 h-px bg-outline-variant/40" /></div>
          <form className="flex flex-col gap-4">
            <div><label className="font-label-sm text-label-sm text-on-surface-variant mb-1.5 block">Email Address</label><input className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-xl px-4 py-3 font-body-md text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-outline-variant" placeholder="you@email.com" type="email" /></div>
            <div><label className="font-label-sm text-label-sm text-on-surface-variant mb-1.5 block">Password</label><input className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-xl px-4 py-3 font-body-md text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-outline-variant" placeholder="••••••••" type="password" /></div>
            <div className="flex items-center justify-between"><label className="flex items-center gap-2 cursor-pointer"><input className="rounded border-outline text-primary focus:ring-primary w-4 h-4" type="checkbox" /><span className="font-label-sm text-label-sm text-on-surface-variant">Remember me</span></label><a className="font-label-sm text-label-sm text-primary hover:underline" href="#">Forgot password?</a></div>
            <Link href="/onboarding/exam" className="w-full bg-primary text-on-primary px-6 py-3.5 rounded-full font-label-md text-label-md font-bold hover:bg-primary/90 transition-all shadow-md hover:-translate-y-0.5 active:scale-[0.98] mt-2 text-center block">Get Started</Link>
          </form>
          <p className="text-center font-label-sm text-label-sm text-on-surface-variant mt-6">Don&apos;t have an account? <Link className="text-primary font-bold hover:underline" href="/onboarding/exam">Create one free</Link></p>
        </div>
      </div>
    </div>
  );
}
