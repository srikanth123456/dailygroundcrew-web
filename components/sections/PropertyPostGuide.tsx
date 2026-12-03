"use client";
import { useEffect, useRef, useState } from "react";
import { Home, ChevronRight, PlusCircle, LayoutGrid } from "lucide-react";

const STEPS = [
  {
    num: 1,
    icon: Home,
    label: "Open DailyGroundCrew App",
    sub: "Available free on Play Store & App Store",
    color: "bg-primary text-white",
    ring: "ring-primary/30",
  },
  {
    num: 2,
    icon: LayoutGrid,
    label: 'Go to "Rent & Sale"',
    sub: "Find it in Browse Categories on the home screen",
    color: "bg-secondary text-white",
    ring: "ring-secondary/30",
  },
  {
    num: 3,
    icon: Home,
    label: 'Select "Property" tab',
    sub: 'Switch from Equipment to the Property tab at the top',
    color: "bg-purple-600 text-white",
    ring: "ring-purple-400/30",
  },
  {
    num: 4,
    icon: PlusCircle,
    label: "Tap Add New → Post Free!",
    sub: "Add photos, price, city and your listing goes live instantly",
    color: "bg-accent text-primary",
    ring: "ring-accent/40",
  },
];

export default function PropertyPostGuide() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive(a => (a + 1) % STEPS.length);
    }, 2200);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="post-property"
      className="section-padding relative overflow-hidden"
      aria-labelledby="post-property-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary opacity-95" aria-hidden />
      <div className="absolute inset-0 bg-dots opacity-10" aria-hidden />

      <div className="container-xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left — copy */}
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {/* Badge */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/20 border border-accent/40 text-accent text-sm font-semibold rounded-full mb-5">
              🏠 Property Ads · 100% Free
            </span>

            <h2
              id="post-property-heading"
              className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4"
            >
              Post Your Property Ad
              <span className="block text-accent mt-1">for Free!</span>
            </h2>
            <p className="text-white/75 text-base md:text-lg leading-relaxed mb-6 max-w-md">
              Rent or sell your plot, flat, villa or commercial space — no broker,
              no commission. Reach genuine buyers and tenants directly from the app.
            </p>

            {/* Store buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://play.google.com/store/apps/details?id=com.dailygroundcrew.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white text-primary font-bold px-5 py-3 rounded-xl hover:bg-gray-50 transition-colors shadow-lg"
                aria-label="Download DailyGroundCrew on Google Play"
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 flex-shrink-0" aria-hidden>
                  <path d="M3.609 1.814L13.792 12 3.61 22.186A1 1 0 013 21.27V2.734a1 1 0 01.609-.92z" fill="#EA4335"/>
                  <path d="M21.042 10.908l-3.642-2.046L14.652 12l2.748 3.138 3.647-2.047a1 1 0 00-.005-2.183z" fill="#FBBC04"/>
                  <path d="M3.61 1.814L13.792 12 17.4 8.862 5.428 2.184A1 1 0 003.61 1.814z" fill="#4285F4"/>
                  <path d="M3.61 22.186l1.818-.37L17.4 15.138 13.792 12 3.61 22.186z" fill="#34A853"/>
                </svg>
                Google Play
              </a>
              <a
                href="https://apps.apple.com/app/id6794195520"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white text-primary font-bold px-5 py-3 rounded-xl hover:bg-gray-50 transition-colors shadow-lg"
                aria-label="Download DailyGroundCrew on App Store"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-primary flex-shrink-0" aria-hidden>
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                App Store
              </a>
            </div>
          </div>

          {/* Right — animated steps */}
          <div
            className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <p className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-4">
              How to post inside the app
            </p>

            <div className="space-y-3">
              {STEPS.map((step, i) => {
                const Icon = step.icon;
                const isActive = active === i;
                const isDone = i < active;
                return (
                  <button
                    key={step.num}
                    onClick={() => {
                      setActive(i);
                      if (intervalRef.current) clearInterval(intervalRef.current);
                      intervalRef.current = setInterval(() => setActive(a => (a + 1) % STEPS.length), 2200);
                    }}
                    className={`w-full text-left rounded-2xl border transition-all duration-400 cursor-pointer
                      ${isActive
                        ? "bg-white shadow-xl border-transparent scale-[1.02]"
                        : "bg-white/10 border-white/20 hover:bg-white/15"
                      }`}
                    aria-label={`Step ${step.num}: ${step.label}`}
                  >
                    <div className="flex items-center gap-4 p-4">
                      {/* Step number circle */}
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-sm transition-all duration-300
                          ${isActive ? step.color + " ring-4 " + step.ring : isDone ? "bg-green-500 text-white" : "bg-white/20 text-white/60"}`}
                      >
                        {isDone ? (
                          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden>
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                          </svg>
                        ) : (
                          step.num
                        )}
                      </div>

                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        <p className={`font-bold text-sm transition-colors ${isActive ? "text-gray-900" : "text-white"}`}>
                          {step.label}
                        </p>
                        {isActive && (
                          <p className="text-gray-500 text-xs mt-0.5 leading-snug animate-fade-in">
                            {step.sub}
                          </p>
                        )}
                      </div>

                      {/* Arrow */}
                      <ChevronRight
                        className={`w-4 h-4 flex-shrink-0 transition-colors ${isActive ? "text-gray-400" : "text-white/40"}`}
                        aria-hidden
                      />
                    </div>

                    {/* Progress bar on active step */}
                    {isActive && (
                      <div className="mx-4 mb-3 h-1 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-secondary to-primary"
                          style={{ animation: "step-progress 2.2s linear forwards" }}
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* After all steps */}
            <div className="mt-4 flex items-center gap-2 px-1">
              <div className="flex gap-1.5">
                {STEPS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === active ? "w-6 bg-accent" : i < active ? "w-3 bg-green-400" : "w-3 bg-white/30"
                    }`}
                  />
                ))}
              </div>
              <span className="text-white/50 text-xs ml-auto">
                Step {active + 1} of {STEPS.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
