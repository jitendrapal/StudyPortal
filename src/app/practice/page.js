"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";

const MOCK_QUESTIONS = [
  { id: 1, subject: "Physics: Mechanics", text: "A block of mass m = 2.0 kg is placed on a frictionless incline that makes an angle of θ = 30° with the horizontal. A force F is applied parallel to the incline, pushing the block upwards. If the block accelerates up the incline at 1.5 m/s², what is the magnitude of the applied force F? (Assume g = 9.8 m/s²)", options: ["A) 9.8 N", "B) 12.8 N", "C) 15.4 N", "D) 19.6 N"] },
  { id: 2, subject: "Physics: Mechanics", text: "A projectile is launched with an initial velocity of 50 m/s at an angle of 60° above the horizontal. What is the maximum height reached by the projectile? (Assume g = 9.8 m/s²)", options: ["A) 95.7 m", "B) 63.8 m", "C) 127.6 m", "D) 31.9 m"] },
  { id: 3, subject: "Physics: Mechanics", text: "Two blocks of masses 3 kg and 5 kg are connected by a light inextensible string passing over a smooth pulley. Find the acceleration of the system.", options: ["A) 2.45 m/s²", "B) 3.27 m/s²", "C) 1.63 m/s²", "D) 4.9 m/s²"] },
  { id: 4, subject: "Physics: Mechanics", text: "A car of mass 1000 kg is moving on a circular track of radius 50 m at a speed of 20 m/s. What is the centripetal force acting on the car?", options: ["A) 4000 N", "B) 8000 N", "C) 2000 N", "D) 10000 N"] },
  { id: 5, subject: "Physics: Mechanics", text: "A spring with a spring constant of 200 N/m is compressed by 0.1 m. What is the potential energy stored in the spring?", options: ["A) 1 J", "B) 2 J", "C) 0.5 J", "D) 10 J"] },
  { id: 6, subject: "Physics: Mechanics", text: "A ball is thrown vertically upward with a velocity of 20 m/s. How long does it take to reach the maximum height?", options: ["A) 1.02 s", "B) 2.04 s", "C) 3.06 s", "D) 4.08 s"] },
  { id: 7, subject: "Physics: Mechanics", text: "The coefficient of static friction between a box and a horizontal surface is 0.4. If the box has a mass of 25 kg, what is the maximum horizontal force that can be applied before the box starts to move?", options: ["A) 49 N", "B) 98 N", "C) 147 N", "D) 196 N"] },
  { id: 8, subject: "Physics: Mechanics", text: "A uniform rod of length L and mass M is pivoted at one end. What is the moment of inertia about the pivot?", options: ["A) ML²/12", "B) ML²/3", "C) ML²/2", "D) ML²/4"] },
  { id: 9, subject: "Physics: Mechanics", text: "An object of mass 5 kg is moving with a velocity of 10 m/s. A force is applied bringing it to rest in 2 seconds. What is the magnitude of the force?", options: ["A) 10 N", "B) 25 N", "C) 50 N", "D) 100 N"] },
  { id: 10, subject: "Physics: Mechanics", text: "A satellite orbits the Earth at a height where the acceleration due to gravity is g/4. The height of the satellite above the Earth's surface is (R = radius of Earth):", options: ["A) R", "B) 2R", "C) R/2", "D) 3R"] },
  { id: 11, subject: "Physics: Mechanics", text: "Two forces of 5 N and 12 N act at right angles to each other. What is the magnitude of the resultant force?", options: ["A) 7 N", "B) 17 N", "C) 13 N", "D) 10 N"] },
  { id: 12, subject: "Physics: Mechanics", text: "A block of mass m = 2.0 kg is placed on a frictionless incline that makes an angle of θ = 30° with the horizontal. If the block accelerates up at 1.5 m/s², what is F? (g = 9.8 m/s²)", options: ["A) 9.8 N", "B) 12.8 N", "C) 15.4 N", "D) 19.6 N"] },
  { id: 13, subject: "Physics: Mechanics", text: "A wheel of radius 0.5 m starts from rest and accelerates uniformly at 2 rad/s². What is the angular velocity after 5 seconds?", options: ["A) 5 rad/s", "B) 10 rad/s", "C) 2.5 rad/s", "D) 20 rad/s"] },
  { id: 14, subject: "Physics: Mechanics", text: "The work done by a force F = (3î + 4ĵ) N in displacing an object through d = (2î + 3ĵ) m is:", options: ["A) 6 J", "B) 12 J", "C) 18 J", "D) 24 J"] },
  { id: 15, subject: "Physics: Mechanics", text: "A body of mass 2 kg moving at 6 m/s collides with a stationary body of mass 4 kg. If the collision is perfectly inelastic, what is the velocity after collision?", options: ["A) 1 m/s", "B) 2 m/s", "C) 3 m/s", "D) 4 m/s"] },
  { id: 16, subject: "Physics: Mechanics", text: "The escape velocity from the surface of a planet of mass M and radius R is:", options: ["A) √(GM/R)", "B) √(2GM/R)", "C) √(GM/2R)", "D) 2√(GM/R)"] },
  { id: 17, subject: "Physics: Mechanics", text: "A simple pendulum has a time period of 2 s. If its length is increased by a factor of 4, the new time period will be:", options: ["A) 2 s", "B) 4 s", "C) 8 s", "D) 1 s"] },
  { id: 18, subject: "Physics: Mechanics", text: "A body is projected at an angle of 45° with the horizontal. Its range is R. What is the maximum height?", options: ["A) R/2", "B) R/4", "C) R/8", "D) R"] },
  { id: 19, subject: "Physics: Mechanics", text: "A 500 g ball is dropped from a height of 20 m. What is its kinetic energy just before hitting the ground? (g = 10 m/s²)", options: ["A) 50 J", "B) 100 J", "C) 200 J", "D) 10 J"] },
  { id: 20, subject: "Physics: Mechanics", text: "What is the dimensional formula for torque?", options: ["A) [MLT⁻²]", "B) [ML²T⁻²]", "C) [ML²T⁻¹]", "D) [M²LT⁻²]"] },
  { id: 21, subject: "Physics: Mechanics", text: "A solid sphere rolls without slipping down an incline. What fraction of its total kinetic energy is rotational?", options: ["A) 1/2", "B) 2/7", "C) 2/5", "D) 1/3"] },
  { id: 22, subject: "Physics: Mechanics", text: "A lift is accelerating upward at 2 m/s². The apparent weight of a 60 kg person inside the lift is:", options: ["A) 588 N", "B) 708 N", "C) 468 N", "D) 600 N"] },
  { id: 23, subject: "Physics: Mechanics", text: "A particle undergoes SHM with amplitude 5 cm and frequency 4 Hz. What is the maximum velocity of the particle?", options: ["A) 20π cm/s", "B) 40π cm/s", "C) 10π cm/s", "D) 80π cm/s"] },
  { id: 24, subject: "Physics: Mechanics", text: "Two identical springs of spring constant k are connected in parallel. The effective spring constant is:", options: ["A) k/2", "B) k", "C) 2k", "D) 4k"] },
  { id: 25, subject: "Physics: Mechanics", text: "A body moves along a straight line with uniform acceleration. If it covers 20 m in the 5th second, what distance does it cover in the 10th second?", options: ["A) 30 m", "B) 35 m", "C) 40 m", "D) 45 m"] },
  { id: 26, subject: "Physics: Mechanics", text: "The moment of inertia of a solid disc about an axis through its centre is MR²/2. What is it about a tangent in the plane of the disc?", options: ["A) MR²", "B) 5MR²/4", "C) 3MR²/2", "D) 3MR²/4"] },
  { id: 27, subject: "Physics: Mechanics", text: "A bullet of mass 10 g moving at 400 m/s penetrates 10 cm into a wooden block. The average retarding force is:", options: ["A) 4000 N", "B) 8000 N", "C) 16000 N", "D) 2000 N"] },
  { id: 28, subject: "Physics: Mechanics", text: "In a head-on elastic collision between two bodies of equal mass, if one is initially at rest, after collision:", options: ["A) Both move with half the initial velocity", "B) The first comes to rest and the second moves with the initial velocity", "C) Both move with the initial velocity", "D) Both come to rest"] },
  { id: 29, subject: "Physics: Mechanics", text: "The gravitational potential energy of a body at height h above the Earth's surface is (mass of body = m, radius of Earth = R):", options: ["A) -mgh", "B) mgh", "C) -GMm/(R+h)", "D) GMm/(R+h)"] },
  { id: 30, subject: "Physics: Mechanics", text: "A particle moves in a circle of radius 10 cm with a constant speed of 5 m/s. What is its centripetal acceleration?", options: ["A) 25 m/s²", "B) 50 m/s²", "C) 250 m/s²", "D) 500 m/s²"] },
];

function loadJsPDF() {
  return new Promise((resolve, reject) => {
    if (typeof window !== "undefined" && window.jspdf) { resolve(window.jspdf.jsPDF); return; }
    const script = document.createElement("script");
    script.src = "https://unpkg.com/jspdf@2.5.2/dist/jspdf.umd.min.js";
    script.onload = () => { if (window.jspdf) resolve(window.jspdf.jsPDF); else reject(new Error("jsPDF failed")); };
    script.onerror = () => reject(new Error("Failed to load jsPDF"));
    document.head.appendChild(script);
  });
}

export default function PracticePage() {
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [dlState, setDlState] = useState("idle"); // idle | loading | done
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => { if (t <= 0) { clearInterval(intervalRef.current); return 0; } return t - 1; });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const timerStr = `${Math.floor(timeLeft / 60)}:${(timeLeft % 60).toString().padStart(2, "0")}`;

  const generatePDF = useCallback(async () => {
    setDlState("loading");
    try {
      const jsPDF = await loadJsPDF();
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pw = doc.internal.pageSize.getWidth(), ph = doc.internal.pageSize.getHeight(), m = 20, cw = pw - m * 2;
      let y = 0;
      doc.setFillColor(0, 104, 95); doc.rect(0, 0, pw, 4, "F");
      y = 60; doc.setFont("helvetica", "bold"); doc.setFontSize(32); doc.setTextColor(17, 28, 45);
      doc.text("MED EUROPE", pw / 2, y, { align: "center" });
      y += 16; doc.setFontSize(14); doc.setTextColor(0, 104, 95); doc.text("MOCK TEST PAPER", pw / 2, y, { align: "center" });
      y += 20; doc.setDrawColor(0, 104, 95); doc.setLineWidth(0.5); doc.line(m + 40, y, pw - m - 40, y);
      y += 16; doc.setFont("helvetica", "normal"); doc.setFontSize(13); doc.setTextColor(61, 73, 71);
      doc.text("Subject: Biology — Cell Biology", pw / 2, y, { align: "center" });
      y += 10; doc.text("Total Questions: 30  |  Duration: 45 Minutes", pw / 2, y, { align: "center" });
      y += 10; doc.setFontSize(10); doc.text(`Generated: ${new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`, pw / 2, y, { align: "center" });
      y += 24; doc.setFillColor(240, 243, 255); doc.roundedRect(m, y, cw, 50, 3, 3, "F");
      doc.setFontSize(11); doc.setFont("helvetica", "bold"); doc.setTextColor(17, 28, 45); doc.text("Instructions:", m + 6, y + 10);
      doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(61, 73, 71);
      ["1. Each question carries equal marks.", "2. There is no negative marking.", "3. Choose the most appropriate answer.", "4. Write answers on a separate sheet."].forEach((l, i) => doc.text(l, m + 6, y + 20 + i * 7));
      doc.setFontSize(8); doc.setTextColor(150, 150, 150); doc.text("MED EUROPE — Master Your Medical Education", pw / 2, ph - 10, { align: "center" });
      doc.addPage(); y = 20;
      const drawH = () => { doc.setFillColor(0, 104, 95); doc.rect(0, 0, pw, 3, "F"); doc.setFontSize(9); doc.setFont("helvetica", "bold"); doc.setTextColor(0, 104, 95); doc.text("MED EUROPE Mock Test — Biology: Cell Biology", m, 12); doc.setFont("helvetica", "normal"); doc.setTextColor(150, 150, 150); doc.text(`Page ${doc.internal.getNumberOfPages() - 1}`, pw - m, 12, { align: "right" }); doc.setDrawColor(220, 220, 220); doc.setLineWidth(0.3); doc.line(m, 15, pw - m, 15); };
      drawH(); y = 22;
      MOCK_QUESTIONS.forEach((q, idx) => {
        const ql = doc.splitTextToSize(`Q${q.id}. ${q.text}`, cw - 8), eh = ql.length * 5 + 4 * 7 + 14;
        if (y + eh > ph - 20) { doc.addPage(); drawH(); y = 22; }
        doc.setFillColor(0, 104, 95); doc.roundedRect(m, y, 8, 6, 1, 1, "F"); doc.setFontSize(8); doc.setFont("helvetica", "bold"); doc.setTextColor(255, 255, 255); doc.text(`${q.id}`, m + 4, y + 4.2, { align: "center" });
        doc.setFontSize(8); doc.setFont("helvetica", "normal"); doc.setTextColor(0, 104, 95); doc.text(q.subject, m + 11, y + 4.2); y += 10;
        doc.setFont("helvetica", "normal"); doc.setFontSize(10.5); doc.setTextColor(30, 30, 30); ql.forEach((l) => { doc.text(l, m + 2, y); y += 5; }); y += 3;
        q.options.forEach((o) => { doc.setFillColor(245, 247, 250); doc.roundedRect(m + 4, y - 3.5, cw - 8, 6.5, 1.5, 1.5, "F"); doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50); doc.text(o, m + 8, y); y += 8; }); y += 6;
        if (idx < MOCK_QUESTIONS.length - 1 && y < ph - 30) { doc.setDrawColor(230, 230, 230); doc.setLineWidth(0.2); doc.line(m + 10, y - 3, pw - m - 10, y - 3); }
      });
      y += 10; if (y > ph - 30) { doc.addPage(); y = 30; }
      doc.setFontSize(10); doc.setFont("helvetica", "bold"); doc.setTextColor(0, 104, 95); doc.text("— End of Question Paper —", pw / 2, y, { align: "center" });
      y += 8; doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(120, 120, 120); doc.text("Generated by MED EUROPE • medeurope.com", pw / 2, y, { align: "center" });
      doc.save("MED_EUROPE_Mock_Test_Biology.pdf");
      setDlState("done"); setTimeout(() => setDlState("idle"), 2000);
    } catch (err) { console.error("PDF generation failed:", err); alert("Failed to generate PDF."); setDlState("idle"); }
  }, []);

  const dlIcon = dlState === "loading" ? "hourglass_top" : dlState === "done" ? "check_circle" : "download";
  const dlText = dlState === "loading" ? "Generating..." : dlState === "done" ? "Downloaded!" : "Download";

  return (
    <>
      {/* TopAppBar */}
      <header className="bg-surface/80 backdrop-blur-md fixed top-0 w-full h-14 md:h-16 z-50 border-b border-outline-variant/30 shadow-sm flex items-center justify-between px-3 md:px-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-headline-md text-headline-md font-bold text-primary">MED EUROPE</Link>
          <div className="hidden md:flex items-center gap-2 bg-surface-container-low px-3 py-1 rounded-full border border-outline-variant/30">
            <span className="material-symbols-outlined text-secondary text-sm">local_fire_department</span>
            <span className="font-label-md text-label-md text-on-surface-variant">5 Day Streak</span>
          </div>
        </div>
        <div className="flex items-center gap-3 md:gap-4">
          <button onClick={generatePDF} disabled={dlState === "loading"} className="flex items-center gap-1.5 bg-primary/10 hover:bg-primary hover:text-on-primary text-primary px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-label-md text-label-md font-bold text-sm md:text-[14px] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 border border-primary/20 hover:border-primary">
            <span className="material-symbols-outlined text-[20px] md:text-[24px]">{dlIcon}</span>
            <span className="hidden sm:inline">{dlText}</span>
          </button>
          <div className="flex items-center gap-1.5 md:gap-2 bg-surface-container-high px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-label-md text-label-md text-primary font-bold text-sm md:text-[14px]">
            <span className="material-symbols-outlined text-[20px] md:text-[24px]">timer</span>
            <span>{timerStr}</span>
          </div>
          <Link href="/pro" className="hidden md:flex bg-tertiary-container text-on-tertiary px-4 py-2 rounded-full font-label-md text-label-md items-center gap-2 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-sm">star</span> Upgrade to Pro
          </Link>
          <Link href="/library" className="text-on-surface-variant hover:text-primary transition-colors active:scale-95 flex items-center gap-1 md:gap-2 p-1">
            <span className="font-label-md text-label-md hidden md:block">Exit Practice</span>
            <span className="material-symbols-outlined text-[22px]">close</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 md:pt-24 pb-20 md:pb-24 px-3 md:px-container-padding-desktop max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8">
        <div className="lg:col-span-8 flex flex-col gap-4 md:gap-6">
          <div className="bg-surface-container-lowest rounded-2xl md:rounded-[16px] border border-[#F1F5F9] shadow-ambient p-4 md:p-6 flex flex-col gap-4 md:gap-6 h-full">
            <div className="flex justify-between items-center border-b border-outline-variant/10 pb-4">
              <div className="flex items-center gap-3"><span className="bg-surface-container-high text-primary px-3 py-1 rounded-full font-label-sm text-label-sm">Question 12 of 30</span><span className="text-on-surface-variant font-label-md text-label-md">Biology: Cell Biology</span></div>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-1" title="Report Issue"><span className="material-symbols-outlined text-lg">flag</span></button>
            </div>
            <div className="font-body-lg text-body-lg text-on-surface">
              <p className="mb-4">A block of mass <span className="font-semibold italic">m</span> = 2.0 kg is placed on a frictionless incline that makes an angle of <span className="font-semibold italic">θ</span> = 30° with the horizontal. A force <span className="font-semibold italic">F</span> is applied parallel to the incline, pushing the block upwards. If the block accelerates up the incline at 1.5 m/s², what is the magnitude of the applied force <span className="font-semibold italic">F</span>? (Assume g = 9.8 m/s²)</p>
              <div className="my-6 bg-surface-container-low rounded-lg p-4 flex justify-center items-center border border-outline-variant/20">
                <div className="w-full max-w-sm h-48 bg-surface-variant rounded flex items-center justify-center text-on-surface-variant font-label-md relative overflow-hidden" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuALFwqK_wujV6q0sX1JYcgWJmq_tEYIEVhqqBw1FaOZGMcvOQfL7MpUtnc7VCKwj66UjgBvxwasCXnmX3blGKhaM8dv5YWtMWnei4cb_I57OMpjYnqbbcaAr18tuptFVN3WNPQKFQFvfxvTbbb3Y3NKSCbGvHSsAruo7gBK73mJBrXj2H1QQA1-durovKDSrShY7NofVipLjn9jvG0dekATMJm3rJ8cst33Mk0Kww4zKNGVuH2jw_fBQEVlFPG2fEZ1lGPfYLc75UU')", backgroundSize: "cover", backgroundPosition: "center" }}></div>
              </div>
            </div>
            <div className="flex flex-col gap-3 mt-auto">
              {[
                { letter: "A", value: "9.8 N", selected: false },
                { letter: "B", value: "12.8 N", selected: true },
                { letter: "C", value: "15.4 N", selected: false },
                { letter: "D", value: "19.6 N", selected: false },
              ].map((opt) => (
                <label key={opt.letter} className={`group relative flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${opt.selected ? "border-2 border-primary bg-primary/5" : "border border-outline-variant/30 hover:border-primary/50 bg-surface-container-lowest hover:bg-surface-container-low/50"}`}>
                  <input className="peer sr-only" name="q12" type="radio" defaultChecked={opt.selected} />
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-label-md transition-colors ${opt.selected ? "border-primary bg-primary text-on-primary" : "border-outline-variant peer-checked:border-primary peer-checked:bg-primary text-on-surface-variant peer-checked:text-on-primary"}`}>{opt.letter}</div>
                  <span className={`font-body-md text-body-md text-on-surface ${opt.selected ? "font-semibold" : "peer-checked:font-semibold"}`}>{opt.value}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-[16px] border border-[#F1F5F9] border-t-[2px] border-t-tertiary-container shadow-ambient p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-tertiary-container text-on-tertiary px-3 py-1 rounded-bl-lg font-label-sm text-label-sm font-bold flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">star</span> PRO</div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-4 flex items-center gap-2"><span className="material-symbols-outlined text-primary">psychology</span> Pro Insights</h3>
            <div className="flex flex-col gap-4">
              <button className="w-full flex items-center justify-between p-3 rounded-lg border border-outline-variant/20 hover:bg-surface-container-low transition-colors text-left group">
                <div className="flex items-center gap-3"><div className="bg-surface-variant text-primary p-2 rounded-md group-hover:bg-primary group-hover:text-on-primary transition-colors"><span className="material-symbols-outlined">play_circle</span></div><div><div className="font-label-md text-label-md text-on-surface">Video Solution</div><div className="font-label-sm text-label-sm text-on-surface-variant">2 mins detailed breakdown</div></div></div>
                <span className="material-symbols-outlined text-outline-variant">lock</span>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg border border-tertiary-container/30 bg-tertiary-fixed/30 hover:bg-tertiary-fixed/50 transition-colors text-left">
                <div className="flex items-center gap-3"><div className="text-tertiary"><span className="material-symbols-outlined">lightbulb</span></div><div className="font-label-md text-label-md text-tertiary-container">Show AI Hint</div></div>
              </button>
              <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/10">
                <div className="font-label-md text-label-md text-on-surface mb-2 flex items-center gap-2"><span className="material-symbols-outlined text-sm text-secondary">functions</span> Key Formulas</div>
                <div className="font-body-md text-body-md text-on-surface-variant font-mono text-sm bg-surface-container-highest p-2 rounded">ΣF = ma<br />F_g|| = mg·sin(θ)</div>
              </div>
            </div>
          </div>

          {/* Navigator */}
          <div className="bg-surface-container-lowest rounded-[16px] border border-[#F1F5F9] shadow-ambient p-6 flex-grow flex flex-col">
            <div className="flex justify-between items-center mb-4"><h3 className="font-headline-md text-headline-md text-on-surface text-lg">Navigator</h3><div className="font-label-sm text-label-sm text-on-surface-variant">11/30 Answered</div></div>
            <div className="flex gap-4 mb-4 font-label-sm text-label-sm text-on-surface-variant justify-center">
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-primary/20 border border-primary/50" /> Answered</div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-outline-variant/20 border border-outline-variant/50" /> Unseen</div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-surface-container-highest border-2 border-primary" /> Current</div>
            </div>
            <div className="grid grid-cols-5 gap-2 overflow-y-auto max-h-[240px] pr-2">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => {
                const answered = [1, 2, 3, 5, 6, 7, 8, 10, 11].includes(n);
                const current = n === 12;
                let cls = "h-10 rounded-md font-label-md transition-colors ";
                if (current) cls += "bg-surface border-2 border-primary text-primary font-bold shadow-sm";
                else if (answered) cls += "bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20";
                else if (n <= 12) cls += "border border-outline-variant text-on-surface-variant hover:bg-surface-container-low";
                else cls += "bg-surface-container-low/50 text-on-surface-variant/70 hover:bg-surface-container-low";
                return <button key={n} className={cls}>{n}</button>;
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 w-full bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant/20 shadow-[0_-4px_20px_-4px_rgba(0,0,0,0.05)] z-40 p-3 md:p-4">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
          <div className="flex gap-2">
            <button className="px-4 md:px-6 py-2.5 md:py-3 rounded-full font-label-md text-label-md text-sm md:text-[14px] border border-outline-variant hover:bg-surface-container-low text-on-surface-variant transition-colors flex items-center gap-1.5 md:gap-2"><span className="material-symbols-outlined text-sm">arrow_back</span> <span className="hidden sm:inline">Previous</span><span className="sm:hidden">Prev</span></button>
            <button className="px-4 md:px-6 py-2.5 md:py-3 rounded-full font-label-md text-label-md border border-outline-variant hover:bg-surface-container-low text-on-surface-variant transition-colors hidden sm:block">Skip</button>
          </div>
          <div className="flex gap-2 md:gap-3">
            <button className="px-5 md:px-8 py-2.5 md:py-3 rounded-full font-label-md text-label-md text-sm md:text-[14px] bg-primary text-on-primary hover:bg-primary/90 transition-colors flex items-center gap-1.5 md:gap-2 font-bold shadow-md hover:-translate-y-0.5 transform duration-200">Submit <span className="hidden sm:inline">Answer</span> <span className="material-symbols-outlined text-sm">check_circle</span></button>
            <button className="px-4 md:px-6 py-2.5 md:py-3 rounded-full font-label-md text-label-md text-sm md:text-[14px] bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors flex items-center gap-1.5 md:gap-2">Next <span className="material-symbols-outlined text-sm">arrow_forward</span></button>
          </div>
        </div>
      </div>
    </>
  );
}
