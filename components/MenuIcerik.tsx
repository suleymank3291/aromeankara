"use client";

import { useState, useRef, useLayoutEffect } from "react";
import Image from "next/image";
import { MENU } from "@/lib/menu";
import gsap from "gsap";

function UrunKart({ urun }: { urun: any }) {
  return (
    <div 
      className="group relative flex flex-col overflow-clip rounded-[18px] transition-all duration-300 hover:-translate-y-1"
      style={{
        backgroundColor: "#FBF7EF",
        boxShadow: "0 10px 25px -5px rgba(42,33,25,0.15)",
        height: "100%",
      }}
    >
      {/* Görsel Alanı (4:3) */}
      <div style={{ aspectRatio: "4/3", position: "relative", overflow: "hidden" }}>
        {urun.gorsel ? (
          <Image 
            src={urun.gorsel} 
            alt={urun.ad} 
            fill 
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div 
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-4"
            style={{
              background: `conic-gradient(var(--cream-yellow) 90deg, transparent 90deg 180deg, var(--cream-yellow) 180deg 270deg, transparent 270deg)`,
              backgroundSize: "24px 24px",
              backgroundColor: "var(--ink)",
            }}
          >
             <div className="bg-black/40 backdrop-blur-sm p-3 rounded-xl border border-white/10">
               <span style={{ fontFamily: "var(--font-display)", color: "var(--light)", fontSize: "1.2rem", fontStyle: "italic" }}>
                 {urun.ad}
               </span>
             </div>
          </div>
        )}
        
        {urun.yeni && (
          <div 
            className="absolute top-4 left-4 rounded-full px-3 py-1"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <span style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", fontSize: "0.6rem", fontWeight: 800, letterSpacing: "0.15em" }}>
              YENİ
            </span>
          </div>
        )}
      </div>

      {/* İçerik Alanı */}
      <div className="p-6 flex flex-col flex-1">
        <h3 
          className="mb-2"
          style={{ fontFamily: "var(--font-display)", color: "var(--ink)", fontSize: "1.15rem", lineHeight: 1.2, fontWeight: 400 }}
        >
          {urun.ad}
        </h3>
        
        {/* line-clamp-2 and fixed line-height to reserve space even if empty */}
        <p 
          className="line-clamp-2 mb-6"
          style={{ 
            fontFamily: "var(--font-sans)", 
            color: "var(--muted)", 
            fontSize: "0.9rem", 
            lineHeight: 1.5,
            minHeight: "3rem", // 2 lines
          }}
        >
          {urun.aciklama}
        </p>

        {/* Fiyat dibe pinli */}
        <div className="mt-auto">
          <span 
            style={{ fontFamily: "var(--font-sans)", color: "var(--accent)", fontSize: "1.1rem", fontWeight: 700 }}
          >
            {urun.fiyat}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function MenuIcerik() {
  const [state, setState] = useState({
    activeIdx: 0,
    prevIdx: -1,
    animating: false,
  });

  const panelRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLDivElement>(null);

  const handleTabClick = (idx: number) => {
    if (state.animating || idx === state.activeIdx) return;
    window.history.replaceState(null, "", `#${MENU[idx].ad}`);
    setState(prev => ({
      activeIdx: idx,
      prevIdx: prev.activeIdx,
      animating: true
    }));
  };

  useLayoutEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        const decoded = decodeURIComponent(hash);
        const idx = MENU.findIndex(k => k.ad === decoded);
        if (idx !== -1 && idx !== state.activeIdx) {
          setState(prev => ({ ...prev, activeIdx: idx, prevIdx: prev.activeIdx === idx ? -1 : prev.activeIdx, animating: prev.activeIdx !== idx }));
        }
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [state.activeIdx]);

  useLayoutEffect(() => {
    if (!state.animating || state.prevIdx === -1) return;
    
    const dir = state.activeIdx > state.prevIdx ? 1 : -1;
    const currentEl = currentRef.current;
    const prevEl = prevRef.current;
    const panelEl = panelRef.current;
    
    if (!currentEl || !prevEl || !panelEl) return;

    // Get heights
    const prevHeight = prevEl.offsetHeight;
    const currentHeight = currentEl.offsetHeight;

    // Set panel height explicitly for animation
    gsap.set(panelEl, { height: prevHeight });

    const tl = gsap.timeline({
      onComplete: () => {
        setState(prev => ({ ...prev, prevIdx: -1, animating: false }));
        gsap.set(panelEl, { height: "auto" }); // clear fixed height
      }
    });

    const offScreenX = window.innerWidth;

    // Set initial positions
    gsap.set(currentEl, { x: offScreenX * dir, autoAlpha: 1 });
    gsap.set(prevEl, { x: 0, position: "absolute", top: 0, left: 0, width: "100%", zIndex: 0 });
    gsap.set(currentEl, { position: "relative", zIndex: 1 });
    
    tl.to(panelEl, { height: currentHeight, duration: 0.6, ease: "power3.inOut" }, 0);
    tl.to(prevEl, { x: -offScreenX * dir, duration: 0.6, ease: "power3.inOut" }, 0);
    tl.to(currentEl, { x: 0, duration: 0.6, ease: "power3.inOut" }, 0);

  }, [state.activeIdx, state.prevIdx, state.animating]);

  const tabsWrapperRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useLayoutEffect(() => {
    if (!tabsWrapperRef.current || !indicatorRef.current) return;
    const buttons = tabsWrapperRef.current.querySelectorAll("button[role='tab']");
    const activeBtn = buttons[state.activeIdx] as HTMLButtonElement;
    
    if (activeBtn) {
      if (isFirstRender.current) {
        gsap.set(indicatorRef.current, {
          x: activeBtn.offsetLeft,
          width: activeBtn.offsetWidth
        });
        isFirstRender.current = false;
      } else {
        gsap.to(indicatorRef.current, {
          x: activeBtn.offsetLeft,
          width: activeBtn.offsetWidth,
          duration: 0.5,
          ease: "power3.out"
        });
      }
    }
  }, [state.activeIdx]);

  return (
    <>
      <div className="pt-32 pb-12 px-6 flex flex-col items-center text-center max-w-4xl mx-auto">
        <p className="text-[10px] tracking-[0.45em] uppercase font-bold mb-4" style={{ fontFamily: "var(--font-sans)", color: "var(--primary)" }}>
          MENÜ
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--ink)", fontSize: "clamp(3.5rem, 8vw, 6rem)", fontWeight: 300, lineHeight: 1 }}>
          menümüz
        </h1>
        <p className="mt-6 text-[0.95rem] tracking-[0.05em]" style={{ fontFamily: "var(--font-sans)", color: "var(--muted)" }}>
          el yapımı · günlük taze · Çayyolu
        </p>
      </div>

      {/* Tabs */}
      <div className="container mx-auto px-6 mb-12">
        <div 
          ref={tabsWrapperRef}
          className="flex gap-2 justify-start md:justify-center overflow-x-auto no-scrollbar py-2 relative" 
          style={{ scrollSnapType: "x mandatory" }}
        >
          {/* Sliding Indicator */}
          <div 
            ref={indicatorRef}
            style={{
              position: "absolute",
              top: 8,
              bottom: 8,
              left: 0,
              backgroundColor: "rgba(74, 52, 35, 1)",
              borderRadius: "999px",
              zIndex: 0,
              pointerEvents: "none"
            }}
          />

          {MENU.map((kat, i) => (
            <button 
              key={kat.ad}
              onClick={() => handleTabClick(i)}
              style={{
                scrollSnapAlign: "center",
                fontFamily: "var(--font-sans)",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "12px 24px",
                borderRadius: "999px",
                whiteSpace: "nowrap",
                transition: "color 0.3s",
                backgroundColor: "transparent",
                color: state.activeIdx === i ? "var(--light)" : "var(--muted)",
                pointerEvents: state.animating ? "none" : "auto",
                position: "relative",
                zIndex: 1
              }}
              className={state.activeIdx !== i ? "hover:bg-black/5" : ""}
              aria-selected={state.activeIdx === i}
              role="tab"
            >
              {kat.ad}
            </button>
          ))}
        </div>
      </div>

      {/* Panel Wrapper */}
      <div 
        ref={panelRef}
        className="container mx-auto px-4 md:px-6 mb-24 max-w-7xl relative"
      >
        {MENU.map((kat, i) => {
          if (i !== state.activeIdx && i !== state.prevIdx) return null;
          
          const isCurrent = i === state.activeIdx;
          
          return (
            <div
              key={kat.ad}
              ref={isCurrent ? currentRef : prevRef}
              style={{
                position: isCurrent ? "relative" : "absolute",
                top: 0,
                left: 0,
                width: "100%",
                minHeight: "70vh",
                display: "flex",
                flexDirection: "column",
                backgroundColor: "var(--accent)",
                borderRadius: "2rem",
                padding: "clamp(1.25rem, 4vw, 2.75rem)",
                boxShadow: "0 25px 50px -12px rgba(42, 33, 25, 0.4)",
              }}
            >
              <div 
                className={`w-full grid gap-6 md:gap-8 ${kat.urunler.length === 1 ? 'justify-center grid-cols-1 md:grid-cols-1 max-w-sm mx-auto my-auto' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}
                style={{ alignItems: "stretch" }}
              >
                {kat.urunler.map(urun => (
                   <UrunKart key={urun.slug} urun={urun} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
