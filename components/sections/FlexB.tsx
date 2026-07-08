"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const URUNLER = [
  { no: "01", fotoYon: "sol", ad: "Dubai Çikolatalı Cinnamon Roll", etiket: "CINNAMON ROLL", tanim: "Yoğun çikolata ve tarçının buluştuğu, en çok konuşulan rulomuz.", fiyat: "620 TL", gorsel: "/menu/dubai-cikolatali-cinnamon-roll.jpg" },
  { no: "02", fotoYon: "sol", ad: "Füme Etli & Cheddarlı Kruvasan", etiket: "KRUVASAN", tanim: "Füme dana, kaşar ve cheddar; tereyağlı kat kat hamurun içinde.", fiyat: "590 TL", gorsel: "/menu/fume-etli-cheddarli-kruvasan.jpg" },
  { no: "03", fotoYon: "sağ", ad: "NewYork Roll Kruvasan", etiket: "KRUVASAN", tanim: "İçi Nutella dolu, taze fıstık ya da bademle; New York usulü rulo.", fiyat: "580 TL", gorsel: "/menu/newyork-roll-kruvasan.jpg" },
  { no: "04", fotoYon: "sağ", ad: "Meyveli Tart", etiket: "TART", tanim: "Pastacı kreması üzerine mevsim orman meyveleri, çıtır tart kabuğunda.", fiyat: "550 TL", gorsel: "/menu/meyveli-tart.jpg" },
];

export default function FlexB() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(true); // default true to avoid hydration mismatch

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)",
      reduceMotion: "(prefers-reduced-motion: reduce)"
    }, (context) => {
      // @ts-ignore
      let { isDesktop, isMobile, reduceMotion } = context.conditions;
      
      if (reduceMotion) return;

      rowsRef.current.forEach((row, i) => {
        if (!row) return;
        
        const foto = row.querySelector('.fb-foto');
        const texts = row.querySelectorAll('.fb-text');
        const yon = URUNLER[i].fotoYon;
        
        let startX = isDesktop ? (yon === "sol" ? -40 : 40) : 0;
        let startY = isMobile ? 30 : 0;

        if (foto) {
          gsap.from(foto, {
            x: startX,
            y: startY,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 78%",
              once: true
            }
          });
        }

        if (texts.length > 0) {
          gsap.from(texts, {
            y: 24,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 78%",
              once: true
            }
          });
        }
      });
    });

    ScrollTrigger.refresh();
  }, { scope: sectionRef });

  return (
    <section 
      ref={sectionRef} 
      className="py-24 md:py-32 overflow-hidden" 
      style={{ backgroundColor: "var(--light)" }}
    >
      {/* Section Başlığı */}
      <div className="container mx-auto px-6 text-center mb-16 md:mb-24">
        <p 
          className="text-[10px] tracking-[0.45em] uppercase mb-4 font-bold"
          style={{ fontFamily: "var(--font-sans)", color: "var(--primary)" }}
        >
          MENÜDEN SEÇMELER
        </p>
        <h2 
          style={{ 
            fontFamily: "var(--font-display)", 
            color: "var(--ink)", 
            fontSize: "clamp(2rem, 5.5vw, 4rem)", 
            fontWeight: 300 
          }}
        >
          İmza <em style={{ color: "var(--primary)", fontStyle: "italic" }}>lezzetlerimiz</em>
        </h2>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-12 md:gap-y-16">
          {URUNLER.map((urun, i) => {
            const isLeft = urun.fotoYon === "sol";
            return (
              <div 
                key={urun.no}
                ref={el => { rowsRef.current[i] = el; }}
                className={`flex flex-col ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center w-full`}
                style={{ gap: "clamp(1.5rem, 3vw, 3rem)" }}
              >
                {/* Foto Sütunu */}
                <div 
                  className="fb-foto w-full md:w-[45%]" 
                  style={{
                    position: "relative",
                    aspectRatio: "4 / 5", 
                    overflow: "clip",
                    borderRadius: "1rem"
                  }}
                >
                  <Image 
                    src={urun.gorsel}
                    alt={urun.ad}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width:768px) 100vw, 25vw"
                  />
                </div>

                {/* Metin Sütunu */}
                <div 
                  className="w-full md:w-[55%] flex flex-col justify-center"
                >
                  <div 
                    className="fb-text mb-1"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2rem, 4vw, 3.5rem)",
                      color: "var(--primary)",
                      opacity: 0.08,
                      lineHeight: 1
                    }}
                  >
                    {urun.no}
                  </div>
                  
                  <div 
                    className="fb-text mb-2"
                    style={{
                      fontFamily: "var(--font-sans)",
                      textTransform: "uppercase",
                      letterSpacing: "0.25em",
                      fontSize: "0.6rem",
                      color: "var(--primary)",
                      fontWeight: 700
                    }}
                  >
                    {urun.etiket}
                  </div>
                  
                  <h3 
                    className="fb-text mb-3"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)",
                      color: "var(--ink)",
                      lineHeight: 1.1,
                      fontWeight: 300
                    }}
                  >
                    {urun.ad}
                  </h3>
                  
                  <p 
                    className="fb-text mb-6"
                    style={{
                      fontFamily: "var(--font-sans)",
                      color: "var(--ink)",
                      opacity: 0.72,
                      maxWidth: "100%",
                      lineHeight: 1.5,
                      fontSize: "0.85rem"
                    }}
                  >
                    {urun.tanim}
                  </p>
                  
                  <div className="fb-text flex items-center mt-auto md:mt-0 pt-4 border-t border-[var(--ink)] border-opacity-10">
                    <Link 
                      href="/menu" 
                      className="menu-link flex items-center gap-2"
                      style={{
                        fontFamily: "var(--font-sans)",
                        textTransform: "uppercase",
                        letterSpacing: "0.15em",
                        fontSize: "0.7rem",
                        color: "var(--ink)",
                        fontWeight: 600
                      }}
                    >
                      <span>Menüde gör</span>
                      <span className="menu-link-ok">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
