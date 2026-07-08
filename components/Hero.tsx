"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import CONFIG from "@/lib/config";

gsap.registerPlugin();

/* ─── Placeholder slide renkleri — görsel eklenince kaldırılır ─── */
const SLIDES =
  CONFIG.hero.gorseller.length > 0
    ? CONFIG.hero.gorseller
    : CONFIG.hero.placeholderRenkler;

const isPlaceholder = CONFIG.hero.gorseller.length === 0;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef     = useRef<HTMLHeadingElement>(null);

  const [current, setCurrent] = useState(0);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [ready, setReady] = useState(false);

  const total      = SLIDES.length;
  const touchStart = useRef(0);
  const wheelLock  = useRef(false);

  const goNext = () => setCurrent((p) => (p + 1) % total);
  const goPrev = () => setCurrent((p) => (p - 1 + total) % total);

  useEffect(() => {
    const iv = setInterval(goNext, 4000);
    const t  = setTimeout(() => setReady(true), 120);
    return () => { clearInterval(iv); clearTimeout(t); };
  }, []);

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
    if (wheelLock.current) return;
    if (e.deltaX > 40)       { goNext(); wheelLock.current = true; setTimeout(() => { wheelLock.current = false; }, 700); }
    else if (e.deltaX < -40) { goPrev(); wheelLock.current = true; setTimeout(() => { wheelLock.current = false; }, 700); }
  };

  useGSAP(() => {
    gsap.from(titleRef.current, { y: 60, opacity: 0, duration: 1.2, delay: 0.35, ease: "power3.out" });
  }, { scope: containerRef });

  const lines = CONFIG.hero.baslik.split("\n");

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ backgroundColor: "#1A1816" }}
      onWheel={handleWheel}
      onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const diff = touchStart.current - e.changedTouches[0].clientX;
        if (diff > 50) goNext();
        else if (diff < -50) goPrev();
      }}
    >
      {/* Slaytlar — görsel veya renk bloğu */}
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          {isPlaceholder ? (
            /* Placeholder renk bloğu */
            <div className="absolute inset-0" style={{ backgroundColor: slide }} />
          ) : (
            /* Gerçek görsel */
            <Image
              src={slide}
              alt={CONFIG.marka}
              fill
              priority={i === 0}
              className="object-cover object-center"
            />
          )}
        </div>
      ))}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* İçerik */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        style={{ marginTop: "-4vh" }}
      >
        {/* Ana başlık */}
        <h1
          ref={titleRef}
          className="leading-[1.05] tracking-tight"
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            color: "#ffffff",
            fontSize: "clamp(3.2rem, 9vw, 8.5rem)",
            fontWeight: 300,
          }}
        >
          {lines.map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </h1>

        {/* Daire CTA */}
        <a
          href="/menu"
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
          className="mt-12 w-28 h-28 md:w-32 md:h-32 rounded-full flex items-center justify-center text-[9px] tracking-[0.2em] uppercase font-bold"
          style={{
            fontFamily: "var(--font-sans)",
            border: "1.5px solid rgba(255,255,255,0.6)",
            backgroundColor: ctaHovered ? "var(--primary)" : "transparent",
            borderColor: ctaHovered ? "var(--primary)" : "rgba(255,255,255,0.6)",
            color: "#ffffff",
            transform: ctaHovered ? "scale(1.08)" : "scale(1)",
            transition: "background-color 0.45s, transform 0.45s, border-color 0.45s, opacity 0.9s 1.2s",
            opacity: ready ? 1 : 0,
            textAlign: "center",
            lineHeight: 1.5,
            letterSpacing: "0.18em",
          }}
        >
          {CONFIG.hero.buton}
        </a>
      </div>

      {/* Slayt göstergesi */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="rounded-full transition-all duration-400"
            style={{
              width: i === current ? "22px" : "7px",
              height: "7px",
              backgroundColor: i === current ? "#ffffff" : "rgba(255,255,255,0.3)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
