"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CONFIG from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

const LOOP = CONFIG.karsilama.donguRenkler;

export default function Karsilama() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef     = useRef<HTMLDivElement>(null);
  const crestRef   = useRef<HTMLDivElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    /* Sürekli, pürüzsüz renk döngüsü (config renkleri arası sine.inOut).
       Renk cross-fade'i hareket değil → reduced-motion'da da çalışsın (kullanıcı istedi). */
    if (crestRef.current) {
      gsap.set(crestRef.current, { backgroundColor: LOOP[0] });
      const tl = gsap.timeline({ repeat: -1 });
      LOOP.forEach((_, i) => {
        tl.to(crestRef.current, {
          backgroundColor: LOOP[(i + 1) % LOOP.length],
          duration: 0.9,
          ease: "sine.inOut",
        });
      });
    }

    /* Belirgin floating — sürekli yukarı-aşağı süzülme (hover scale'den bağımsız) */
    gsap.to(crestRef.current, {
      y: -30,
      duration: 2.1,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    /* Scroll giriş */
    gsap.from(imgRef.current, {
      x: -56, opacity: 0, duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
    });
    gsap.from(textRef.current!.children, {
      y: 36, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out",
      scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
    });
  }, { scope: sectionRef });

  const baslikSatirlar = CONFIG.karsilama.baslik.split("\n");

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-36 px-6"
      style={{ backgroundColor: "var(--light)" }}
    >
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center gap-12 md:gap-20">

        {/* Sol: renk döngülü amblem (arkaplansız, maske) */}
        <div
          ref={imgRef}
          className="w-full md:w-auto flex-shrink-0 flex items-center justify-center"
          style={{ width: "clamp(280px, 40vw, 480px)", aspectRatio: "1 / 1" }}
        >
          <div
            ref={crestRef}
            aria-label={`${CONFIG.marka} amblemi`}
            role="img"
            onMouseEnter={() => gsap.to(crestRef.current, { scale: 1.1, duration: 0.45, ease: "power2.out" })}
            onMouseLeave={() => gsap.to(crestRef.current, { scale: 1, duration: 0.45, ease: "power2.out" })}
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: LOOP[0],
              WebkitMaskImage: "url(/logo/arome-amblem-mask.png)",
              maskImage: "url(/logo/arome-amblem-mask.png)",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />
        </div>

        {/* Sağ: metin */}
        <div ref={textRef} className="flex-1 flex flex-col gap-5">
          <p
            className="text-[10px] tracking-[0.45em] uppercase font-bold"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)" }}
          >
            {CONFIG.karsilama.etiket}
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--ink)",
              fontSize: "clamp(2.6rem, 5.5vw, 5rem)",
              fontWeight: 300,
              lineHeight: 1.1,
            }}
          >
            {baslikSatirlar.map((satir, i) => {
              const isLast = i === baslikSatirlar.length - 1;
              if (isLast && CONFIG.karsilama.vurgu) {
                const oncesi = satir.replace(CONFIG.karsilama.vurgu, "").trim();
                return (
                  <span key={i} className="block">
                    {oncesi}{" "}
                    <em style={{ color: "var(--accent)", fontStyle: "italic" }}>
                      {CONFIG.karsilama.vurgu}
                    </em>
                  </span>
                );
              }
              return <span key={i} className="block">{satir}</span>;
            })}
          </h2>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--muted)",
              fontSize: "1rem",
              lineHeight: 1.75,
              maxWidth: "420px",
            }}
          >
            {CONFIG.karsilama.metin}
          </p>
        </div>

      </div>
    </section>
  );
}
