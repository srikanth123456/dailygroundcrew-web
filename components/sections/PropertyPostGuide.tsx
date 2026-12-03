"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, PlusCircle, LayoutGrid, Home, Smartphone } from "lucide-react";
import AppImage from "@/components/ui/AppImage";

const STEPS = [
  {
    num: 1,
    icon: Smartphone,
    label: "Open DailyGroundCrew App",
    sub: "Available free on Google Play & App Store",
    accent: "bg-primary text-white",
    ring: "ring-primary/20",
  },
  {
    num: 2,
    icon: LayoutGrid,
    label: 'Tap "Rent & Sale" category',
    sub: 'Find it under Browse Categories on the home screen',
    accent: "bg-secondary text-white",
    ring: "ring-secondary/20",
  },
  {
    num: 3,
    icon: Home,
    label: 'Switch to "Property" tab',
    sub: 'At the top of Rent & Sale — switch from Equipment to Property',
    accent: "bg-purple-600 text-white",
    ring: "ring-purple-400/20",
  },
  {
    num: 4,
    icon: PlusCircle,
    label: 'Tap "+ Add New" → Post Free!',
    sub: "Add photos, price and city — your listing goes live instantly",
    accent: "bg-accent text-primary",
    ring: "ring-amber-400/20",
  },
];

/* ── Mini CSS screens — match the real app UI at small scale ── */
function MiniScreenHome() {
  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-hidden" style={{fontSize:"5px",lineHeight:"1.2"}}>
      <div className="flex justify-between px-2 py-0.5 bg-white text-gray-400" style={{fontSize:"4px"}}>
        <span>9:06</span><span>76%</span>
      </div>
      <div className="flex items-center gap-1 px-2 py-1 bg-white border-b border-gray-100">
        <div className="w-3.5 h-3.5 rounded bg-primary flex items-center justify-center">
          <span className="text-white font-black" style={{fontSize:"3.5px"}}>DGC</span>
        </div>
        <div className="flex-1">
          <p className="font-bold text-primary" style={{fontSize:"5px"}}>DailyGroundCrew</p>
          <p className="text-gray-400" style={{fontSize:"3.5px"}}>📍 Hyderabad</p>
        </div>
        <span style={{fontSize:"8px"}}>🔔</span>
      </div>
      <div className="mx-1.5 mt-1 mb-0.5 bg-white rounded border border-gray-200 px-1 py-0.5 text-gray-400" style={{fontSize:"4px"}}>
        🔍 Search workers, services…
      </div>
      <div className="flex justify-around px-1 py-1 bg-white mb-0.5">
        {[{e:"⛑",l:"Hire Labour"},{e:"📢",l:"Post Job"},{e:"💼",l:"Jobs"},{e:"🏠",l:"Estimate"}].map(c=>(
          <div key={c.l} className="flex flex-col items-center gap-0.5">
            <div className="w-4 h-4 rounded-md bg-gray-100 flex items-center justify-center" style={{fontSize:"7px"}}>{c.e}</div>
            <span className="text-gray-500 text-center" style={{fontSize:"3.5px"}}>{c.l}</span>
          </div>
        ))}
      </div>
      <div className="mx-1.5 mb-1 bg-primary rounded px-1.5 py-0.5 flex items-center justify-between">
        <p className="text-white font-semibold" style={{fontSize:"4.5px"}}>Need workers today?</p>
        <div className="bg-white rounded px-1 py-0.5"><span className="text-primary font-bold" style={{fontSize:"4px"}}>Post Now</span></div>
      </div>
      <div className="px-1.5">
        <p className="font-bold text-gray-800 mb-0.5" style={{fontSize:"5px"}}>Browse Categories</p>
        <div className="grid grid-cols-2 gap-0.5">
          {[{e:"⛑",l:"Find Labour",s:"Daily workers"},{e:"📢",l:"Post Requirement",s:"Get workers"},{e:"📄",l:"Full Contract",s:"House, wall…"},{e:"🚛",l:"Rent & Sale",s:"Equipment",h:true}].map(c=>(
            <div key={c.l} className={`rounded border p-0.5 ${c.h?"border-secondary bg-secondary/10 ring-1 ring-secondary animate-pulse":"border-gray-100 bg-white"}`}>
              <span style={{fontSize:"8px"}}>{c.e}</span>
              <p className={`font-semibold ${c.h?"text-secondary":"text-gray-800"}`} style={{fontSize:"4px"}}>{c.l}</p>
              <p className="text-gray-400" style={{fontSize:"3px"}}>{c.s}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MiniScreenRentSale({ propertyActive }: { propertyActive: boolean }) {
  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-hidden" style={{fontSize:"5px",lineHeight:"1.2"}}>
      <div className="flex justify-between px-2 py-0.5 bg-white text-gray-400" style={{fontSize:"4px"}}>
        <span>9:06</span><span>76%</span>
      </div>
      <div className="flex items-center gap-1 px-2 py-1 bg-white border-b border-gray-100">
        <span className="text-primary font-bold" style={{fontSize:"8px"}}>←</span>
        <p className="flex-1 font-bold text-gray-900 text-center" style={{fontSize:"5.5px"}}>Rent &amp; Sale</p>
        <div className={`rounded px-1 py-0.5 ${propertyActive?"bg-primary/20":"bg-primary animate-pulse"}`}>
          <span className={`font-bold ${propertyActive?"text-primary":"text-white"}`} style={{fontSize:"4px"}}>+ Add New</span>
        </div>
      </div>
      <div className="flex bg-white border-b border-gray-100">
        {[{l:"Equipment",e:"🚛",active:!propertyActive},{l:"Property",e:"🏠",active:propertyActive}].map(t=>(
          <div key={t.l} className={`flex-1 flex items-center justify-center gap-0.5 py-1 border-b-2 ${t.active?"border-primary text-primary bg-primary/5":"border-transparent text-gray-400"}`}>
            <span style={{fontSize:"6px"}}>{t.e}</span>
            <span className="font-semibold" style={{fontSize:"4.5px"}}>{t.l}</span>
            {t.active && t.l==="Property" && <span className="w-1 h-1 rounded-full bg-secondary animate-pulse ml-0.5"/>}
          </div>
        ))}
      </div>
      <div className="mx-1.5 mt-0.5 mb-0.5 bg-white rounded border border-gray-200 px-1 py-0.5 text-gray-400" style={{fontSize:"4px"}}>
        🔍 Search {propertyActive?"property by city…":"equipment by name…"}
      </div>
      {!propertyActive && (
        <div className="flex gap-0.5 px-1.5 mb-0.5 overflow-hidden">
          {["All","JCB","Mixer","Crane"].map((f,i)=>(
            <div key={f} className={`rounded-full px-1 py-0.5 flex-shrink-0 ${i===0?"bg-primary text-white":"bg-white border border-gray-200 text-gray-500"}`} style={{fontSize:"3.5px"}}>{f}</div>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-0.5 px-1.5">
        {(propertyActive
          ? [{t:"2BHK Flat",l:"Hyderabad",p:"₹45L",e:"🏢"},{t:"Plot 200sq",l:"Bangalore",p:"₹28L",e:"🏢"},{t:"Villa 3BHK",l:"Chennai",p:"₹80L",e:"🏢"},{t:"Shop 400sqft",l:"Mumbai",p:"₹35L",e:"🏢"}]
          : [{t:"JCB 3DX",l:"Ahmedabad",p:"₹8K/day",e:"🚜"},{t:"Soil Compact",l:"Bharuch",p:"₹12K/day",e:"🚜"},{t:"Volvo 930",l:"Gujarat",p:"₹9K/day",e:"🚜"},{t:"Mixer 1Ton",l:"Meerut",p:"₹1.2K/day",e:"🚜"}]
        ).map(c=>(
          <div key={c.t} className="bg-white rounded border border-gray-100 p-0.5">
            <div className={`w-full rounded mb-0.5 flex items-center justify-center ${propertyActive?"bg-purple-100":"bg-orange-100"}`} style={{height:"20px"}}>
              <span style={{fontSize:"9px"}}>{c.e}</span>
            </div>
            <p className="font-semibold text-gray-800" style={{fontSize:"4px"}}>{c.t}</p>
            <p className={`font-bold ${propertyActive?"text-secondary":"text-primary"}`} style={{fontSize:"4px"}}>{c.p}</p>
            <p className="text-gray-400" style={{fontSize:"3px"}}>{c.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniScreenAddNew() {
  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-hidden" style={{fontSize:"5px",lineHeight:"1.2"}}>
      <div className="flex justify-between px-2 py-0.5 bg-white text-gray-400" style={{fontSize:"4px"}}>
        <span>9:06</span><span>76%</span>
      </div>
      <div className="flex items-center gap-1 px-2 py-1 bg-white border-b border-gray-100">
        <span className="text-primary font-bold" style={{fontSize:"8px"}}>←</span>
        <p className="flex-1 font-bold text-gray-900 text-center" style={{fontSize:"5.5px"}}>Rent &amp; Sale</p>
        <div className="rounded px-1 py-0.5 bg-primary animate-pulse ring-1 ring-primary/40 ring-offset-1">
          <span className="text-white font-bold" style={{fontSize:"4px"}}>+ Add New</span>
        </div>
      </div>
      <div className="px-1.5 pt-1 space-y-1">
        <p className="font-bold text-gray-800" style={{fontSize:"5.5px"}}>Post Your Property</p>
        <div className="border-2 border-dashed border-secondary/50 rounded-lg flex flex-col items-center justify-center bg-secondary/5" style={{height:"30px"}}>
          <span style={{fontSize:"9px"}}>📷</span>
          <p className="text-secondary font-semibold" style={{fontSize:"3.5px"}}>Add Photos</p>
        </div>
        {[{l:"Property Type",p:"Flat / Plot / Villa…"},{l:"Price (₹)",p:"Enter your price"},{l:"City",p:"Hyderabad…"}].map(f=>(
          <div key={f.l}>
            <p className="text-gray-500" style={{fontSize:"3.5px"}}>{f.l}</p>
            <div className="bg-white border border-gray-200 rounded px-1 py-0.5 text-gray-400" style={{fontSize:"4px"}}>{f.p}</div>
          </div>
        ))}
        <div className="bg-secondary rounded-lg flex items-center justify-center gap-0.5 shadow ring-2 ring-secondary/30 animate-pulse" style={{paddingTop:"4px",paddingBottom:"4px"}}>
          <span style={{fontSize:"7px"}}>🚀</span>
          <span className="text-white font-bold" style={{fontSize:"5px"}}>Post for Free!</span>
        </div>
        <p className="text-center text-green-600 font-semibold" style={{fontSize:"3.5px"}}>✓ Zero commission · Live instantly</p>
      </div>
    </div>
  );
}

export default function PropertyPostGuide() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const startCycle = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActive(a => (a + 1) % STEPS.length);
    }, 2400);
  };

  const goNext = () => { setActive(a => (a + 1) % STEPS.length); startCycle(); };
  const goPrev = () => { setActive(a => (a - 1 + STEPS.length) % STEPS.length); startCycle(); };

  useEffect(() => {
    startCycle();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      ref={sectionRef}
      id="post-property"
      className="section-padding relative overflow-hidden bg-white"
      aria-labelledby="post-property-heading"
    >
      {/* Background — property image with light overlay */}
      <div className="absolute inset-0" aria-hidden>
        <AppImage
          src="/assets/property-buy-rent-sell.png"
          fill
          alt=""
          className="object-cover object-center opacity-10"
          sizes="100vw"
        />
      </div>
      {/* Gradient wash — left white fade, right lighter */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/60" aria-hidden />

      <div className="container-xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left — steps */}
          <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {/* Badge */}
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-secondary/10 border border-secondary/20 text-secondary text-sm font-semibold rounded-full mb-5">
              🏠 Property Ads · 100% Free · No Broker
            </span>

            <h2
              id="post-property-heading"
              className="text-3xl md:text-4xl font-extrabold text-primary leading-tight mb-2"
            >
              Post Your Property Ad
              <span className="block text-secondary mt-1">for Free!</span>
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-6 max-w-sm">
              Sell or rent your plot, flat, villa or shop — zero commission.
              Connect directly with buyers &amp; tenants.
            </p>

            {/* Store buttons — consistent with DownloadApp section */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://play.google.com/store/apps/details?id=com.dailygroundcrew.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-black text-white px-5 py-3 rounded-xl
                           hover:bg-gray-900 transition-colors border border-black/80 shadow-sm"
                aria-label="Get DailyGroundCrew on Google Play"
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7 flex-shrink-0" aria-hidden fill="none">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186A1 1 0 013 21.27V2.734a1 1 0 01.609-.92z" fill="#EA4335"/>
                  <path d="M21.042 10.908l-3.642-2.046L14.652 12l2.748 3.138 3.647-2.047a1 1 0 00-.005-2.183z" fill="#FBBC04"/>
                  <path d="M3.61 1.814L13.792 12 17.4 8.862 5.428 2.184A1 1 0 003.61 1.814z" fill="#4285F4"/>
                  <path d="M3.61 22.186l1.818-.37L17.4 15.138 13.792 12 3.61 22.186z" fill="#34A853"/>
                </svg>
                <div>
                  <p className="text-[10px] text-gray-300 leading-none tracking-wide">GET IT ON</p>
                  <p className="text-base font-bold leading-none mt-0.5">Google Play</p>
                </div>
              </a>

              <a
                href="https://apps.apple.com/app/id6794195520"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-black text-white px-5 py-3 rounded-xl
                           hover:bg-gray-900 transition-colors border border-black/80 shadow-sm"
                aria-label="Download DailyGroundCrew on App Store"
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white flex-shrink-0" aria-hidden>
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div>
                  <p className="text-[10px] text-gray-300 leading-none tracking-wide">DOWNLOAD ON THE</p>
                  <p className="text-base font-bold leading-none mt-0.5">App Store</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right — animated steps + phone mockup */}
          <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

            {/* ── Mobile phone (above steps, hidden on xl+) ── */}
            <div className="xl:hidden flex justify-center mb-4">
              <div className="relative w-36">
                <div className="bg-gray-900 rounded-[1.8rem] p-[4px] shadow-xl">
                  <div className="bg-gray-800 rounded-[1.6rem] p-[3px]">
                    <div className="bg-white rounded-[1.4rem] overflow-hidden" style={{height:260}}>
                      <div key={active} className="h-full animate-fade-in">
                        {active === 0 && <MiniScreenHome />}
                        {active === 1 && <MiniScreenRentSale propertyActive={false} />}
                        {active === 2 && <MiniScreenRentSale propertyActive={true} />}
                        {active === 3 && <MiniScreenAddNew />}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-5 items-start">

              {/* Steps list */}
              <div className="flex-1 space-y-2.5">
                <p className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-3">
                  How to post inside the app
                </p>

                {STEPS.map((step, i) => {
                  const Icon = step.icon;
                  const isActive = active === i;
                  const isDone = i < active;

                  return (
                    <button
                      key={step.num}
                      onClick={() => { setActive(i); startCycle(); }}
                      className={`w-full text-left rounded-2xl border transition-all duration-350
                        ${isActive
                          ? "bg-white shadow-lg border-gray-200 scale-[1.01]"
                          : "bg-gray-50/80 border-gray-100 hover:bg-white hover:border-gray-200 hover:shadow-sm"
                        }
                        ${!isActive ? "hidden lg:flex" : "flex flex-col"}`}
                      aria-label={`Step ${step.num}: ${step.label}`}
                    >
                      <div className="flex items-center gap-3.5 p-3.5">
                        {/* Number / done icon */}
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-sm transition-all duration-300
                            ${isActive
                              ? step.accent + " ring-4 " + step.ring
                              : isDone
                              ? "bg-green-500 text-white"
                              : "bg-gray-200 text-gray-500"
                            }`}
                        >
                          {isDone ? (
                            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden>
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                            </svg>
                          ) : (
                            isActive ? <Icon className="w-4 h-4" aria-hidden /> : step.num
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className={`font-semibold text-sm leading-snug ${isActive ? "text-gray-900" : isDone ? "text-gray-500 line-through" : "text-gray-700"}`}>
                            {step.label}
                          </p>
                          {isActive && (
                            <p className="text-gray-500 text-xs mt-0.5 leading-snug animate-fade-in">
                              {step.sub}
                            </p>
                          )}
                        </div>

                        <ChevronRight
                          className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-secondary" : "text-gray-300"}`}
                          aria-hidden
                        />
                      </div>

                      {/* Progress bar */}
                      {isActive && (
                        <div className="mx-3.5 mb-3 h-1 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-secondary to-primary"
                            style={{ animation: "step-progress 2.4s linear forwards" }}
                          />
                        </div>
                      )}
                    </button>
                  );
                })}

                {/* Mobile: prev/next arrows + dots */}
                <div className="flex lg:hidden items-center justify-between mt-2">
                  <button
                    onClick={goPrev}
                    className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Previous step"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180 text-gray-500" aria-hidden />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {STEPS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setActive(i); startCycle(); }}
                        aria-label={`Go to step ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === active ? "w-6 bg-secondary" : i < active ? "w-3 bg-green-400" : "w-3 bg-gray-200"
                        }`}
                      />
                    ))}
                    <span className="text-gray-400 text-xs ml-1">{active + 1}/{STEPS.length}</span>
                  </div>
                  <button
                    onClick={goNext}
                    className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Next step"
                  >
                    <ChevronRight className="w-4 h-4 text-gray-500" aria-hidden />
                  </button>
                </div>

                {/* Desktop: dots only */}
                <div className="hidden lg:flex items-center gap-2 px-1 pt-1">
                  {STEPS.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === active ? "w-6 bg-secondary" : i < active ? "w-3 bg-green-400" : "w-3 bg-gray-200"
                      }`}
                    />
                  ))}
                  <span className="text-gray-400 text-xs ml-auto">Step {active + 1} / {STEPS.length}</span>
                </div>
              </div>

              {/* Phone mockup — desktop only */}
              <div className="hidden xl:block flex-shrink-0 w-28 relative" aria-hidden>
                <div className="bg-gray-900 rounded-[1.5rem] p-1.5 shadow-2xl">
                  <div className="bg-white rounded-[1.2rem] overflow-hidden" style={{height:240}}>
                    <div key={active} className="h-full animate-fade-in">
                      {active === 0 && <MiniScreenHome />}
                      {active === 1 && <MiniScreenRentSale propertyActive={false} />}
                      {active === 2 && <MiniScreenRentSale propertyActive={true} />}
                      {active === 3 && <MiniScreenAddNew />}
                    </div>
                  </div>
                </div>
                {/* Highlight dot tracking active step */}
                <div
                  className="absolute -right-2 w-3 h-3 rounded-full bg-secondary shadow-lg animate-pulse transition-all duration-500"
                  style={{ top: `${20 + active * 20}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
