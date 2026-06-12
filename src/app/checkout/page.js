import Link from "next/link";

export const metadata = { title: "MED EUROPE — Checkout" };

export default function CheckoutPage() {
  return (
    <div className="bg-linear-to-br from-surface to-surface-container-low min-h-screen flex flex-col">
      <header className="w-full h-16 flex items-center justify-between px-container-padding-mobile md:px-container-padding-desktop border-b border-outline-variant/30 bg-surface/80 backdrop-blur-xl z-50 sticky top-0">
        <Link href="/" className="font-headline-md text-headline-md font-bold text-primary flex items-center gap-2"><span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span> MED EUROPE</Link>
        <Link className="text-secondary font-label-md text-label-md flex items-center gap-1 hover:text-primary transition-colors" href="/pro"><span className="material-symbols-outlined text-[18px]">arrow_back</span> Back to Pricing</Link>
      </header>
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 md:px-container-padding-desktop py-6 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-gutter items-start">
          {/* Order Summary */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24 order-2 lg:order-1">
            <div className="bg-surface-container-lowest rounded-2xl p-5 md:p-6 shadow-sm border border-surface-variant relative overflow-hidden group hover:-translate-y-0.5 transition-transform duration-300">
              <div className="absolute top-0 left-0 w-full h-1 bg-tertiary" />
              <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Order Summary</h2>
              <div className="flex justify-between items-start mb-6"><div><div className="flex items-center gap-2 mb-1"><h3 className="font-body-lg text-body-lg font-bold">MED EUROPE Pro</h3><span className="bg-tertiary-container text-on-tertiary-container font-label-sm text-label-sm px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm"><span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> Annual</span></div><p className="font-body-md text-body-md text-on-surface-variant">12 months premium access</p></div><span className="font-body-lg text-body-lg font-bold">&euro;348</span></div>
              <div className="w-full h-px bg-outline-variant/30 my-4" />
              <div className="flex flex-col gap-3 font-body-md text-body-md"><div className="flex justify-between text-on-surface-variant"><span>Subtotal</span><span>&euro;348.00</span></div><div className="flex justify-between text-on-surface-variant"><span>VAT (23%)</span><span>&euro;80.04</span></div></div>
              <div className="w-full h-px bg-outline-variant/30 my-4" />
              <div className="flex justify-between items-center font-headline-md text-headline-md text-on-surface"><span>Total</span><span className="text-primary">&euro;428.04</span></div>
              <div className="mt-8 flex items-center justify-center gap-2 text-secondary font-label-sm text-label-sm bg-surface-container py-3 rounded-xl border border-outline-variant/20"><span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span> Secure 256-bit SSL Encrypted Checkout</div>
            </div>
          </div>
          {/* Payment */}
          <div className="lg:col-span-7 flex flex-col gap-4 md:gap-6 order-1 lg:order-2">
            <div className="mb-1 md:mb-2"><h1 className="text-[24px] md:text-headline-lg font-bold text-on-surface mb-1 md:mb-2">Payment Details</h1><p className="font-body-md text-body-md text-on-surface-variant text-sm md:text-[16px]">Choose your preferred payment method to complete the upgrade.</p></div>
            <div className="flex flex-col gap-3">
              <label className="group relative flex flex-col bg-surface-container-lowest border-2 border-primary rounded-2xl p-5 cursor-pointer shadow-sm transition-all overflow-hidden"><div className="absolute inset-0 bg-primary/5 pointer-events-none" /><div className="flex items-center justify-between w-full relative z-10"><div className="flex items-center gap-4"><div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center"><div className="w-3 h-3 bg-primary rounded-full" /></div><div className="flex flex-col"><span className="font-label-md text-label-md font-bold text-on-surface">Credit / Debit Card</span><span className="font-label-sm text-label-sm text-on-surface-variant">Visa, Mastercard, Amex</span></div></div><span className="material-symbols-outlined text-[24px] text-primary">credit_card</span></div><div className="mt-4 pt-4 border-t border-outline-variant/30 pl-10 relative z-10"><div className="flex flex-col gap-3"><label className="font-label-sm text-label-sm text-on-surface-variant">Card Number</label><div className="flex flex-col sm:flex-row gap-3"><input className="flex-1 w-full bg-surface rounded-xl border border-outline-variant px-4 py-3 font-body-md text-body-md focus:outline-none focus:border-primary focus:ring-4 focus:ring-secondary-container/30 transition-all placeholder:text-outline" placeholder="4242 4242 4242 4242" type="text" /><button className="bg-secondary-container/30 text-primary font-label-md text-label-md px-6 py-3 rounded-full hover:bg-secondary-container/50 transition-colors whitespace-nowrap border border-primary/20">Verify</button></div></div></div></label>
              <label className="group relative flex flex-col bg-surface-container-lowest border border-surface-variant rounded-2xl p-5 cursor-pointer hover:shadow-md hover:border-outline-variant transition-all"><div className="flex items-center justify-between w-full"><div className="flex items-center gap-4"><div className="w-6 h-6 rounded-full border-2 border-outline-variant group-hover:border-primary/50 transition-colors" /><div className="flex flex-col"><span className="font-label-md text-label-md font-bold text-on-surface">PayPal</span><span className="font-label-sm text-label-sm text-on-surface-variant">Fast &amp; secure checkout</span></div></div><span className="material-symbols-outlined text-[24px] text-on-surface-variant opacity-60">account_balance_wallet</span></div></label>
              <label className="group relative flex flex-col bg-surface-container-lowest border border-surface-variant rounded-2xl p-5 cursor-pointer hover:shadow-md hover:border-outline-variant transition-all"><div className="flex items-center justify-between w-full"><div className="flex items-center gap-4"><div className="w-6 h-6 rounded-full border-2 border-outline-variant group-hover:border-primary/50 transition-colors" /><div className="flex flex-col"><span className="font-label-md text-label-md font-bold text-on-surface">Bank Transfer</span><span className="font-label-sm text-label-sm text-on-surface-variant">Direct bank transfer (SEPA)</span></div></div><span className="material-symbols-outlined text-[24px] text-on-surface-variant opacity-60">account_balance</span></div></label>
            </div>
            <div className="mt-8">
              <button className="w-full bg-primary text-on-primary font-body-lg text-body-lg font-bold py-4 rounded-full flex justify-center items-center gap-2 hover:bg-on-primary-fixed-variant hover:-translate-y-1 transition-all duration-200 shadow-[0_8px_16px_-4px_rgba(0,104,95,0.3)] active:scale-[0.98]"><span className="material-symbols-outlined">lock_open</span> Pay &euro;428.04 Now</button>
              <p className="text-center font-label-sm text-label-sm text-on-surface-variant mt-6 px-4">By proceeding, you agree to MED EUROPE&apos;s <a className="text-primary hover:underline" href="#">Terms of Service</a> and acknowledge our <a className="text-primary hover:underline" href="#">Privacy Policy</a>.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
