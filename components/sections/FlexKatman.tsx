"use client";

import { useState, useRef, useEffect, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const PRODUCTS = [
  {
    key: "artisan",
    title: "El Yapımı Artisan Lezzetler",
    tag: "özgün reçeteler",
    note: "Her gün kendi mutfağımızda, tamamen doğal yöntemler ve özgün tariflerle hazırlıyoruz.",
    image: "/flex/aromeankara_DVi1H9XDU-N.jpg",
  },
  {
    key: "kalite",
    title: "Kaliteli ve Doğal İçerik",
    tag: "özenli seçim",
    note: "Tatlılardan tuzlulara tüm ürünlerimizde sadece en iyi ve taze malzemeleri kullanıyoruz.",
    image: "/flex/aromeankara_DViaIlnjbfX.jpg",
  },
  {
    key: "tereyagi",
    title: "Gerçek Fransız Tereyağı",
    tag: "eşsiz aroma",
    note: "Kruvasanlarımızın nefis kokusu ve çıtırlığı, özenle seçilmiş Fransız tereyağından geliyor.",
    image: "/flex/aromeankara_DVlTYU7jak0.jpg",
  },
  {
    key: "taze",
    title: "Günlük Taze Üretim",
    tag: "sabahın ilk ışıklarıyla",
    note: "Vitrinimizde yer alan tüm ürünlerimiz, her sabah kendi fırınımızdan taptaze çıkar.",
    image: "/flex/aromeankara_DVmWR4WCK3O_2.jpg",
  },
  {
    key: "usta",
    title: "Usta Ellerden Çıkan Detaylar",
    tag: "ince işçilik",
    note: "Hamurun yoğrulmasından son dokunuşa kadar her aşamada ustalarımızın emeği gizli.",
    image: "/flex/aromeankara_DVmYDK8COvQ.jpg",
  },
  {
    key: "gorsel",
    title: "Görsel ve Lezzet Şöleni",
    tag: "benzersiz deneyim",
    note: "Sadece damağa değil göze de hitap eden, kahvenizin yanına en iyi eşlik eden tatlar.",
    image: "/flex/aromeankara_DVqiL3yjdxa.jpg",
  },
] as const;

function smoothstep(min: number, max: number, value: number) {
  const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return x * x * (3 - 2 * x);
}

function mapRange(value: number, inMin: number, inMax: number, outMin: number, outMax: number) {
  return outMin + (outMax - outMin) * Math.max(0, Math.min(1, (value - inMin) / (inMax - inMin)));
}

const deskConfig = [
  { x: -100, y: -80, r: -15, w: "32%" }, // 0: Top-Left
  { x: 105,  y: 85,  r: 12,  w: "35%" }, // 1: Bottom-Right
  { x: -110, y: 15,  r: -8,  w: "38%" }, // 2: Left-Middle
  { x: 100,  y: -90, r: 15,  w: "33%" }, // 3: Top-Right
  { x: -105, y: 80,  r: -12, w: "34%" }, // 4: Bottom-Left
  { x: 110,  y: -10, r: 10,  w: "36%" }, // 5: Right-Middle
] as const;

const mobConfig = [
  { x: -55, y: -70, r: -12, w: "38%" },
  { x: 60,  y: 80,  r: 10,  w: "42%" },
  { x: -65, y: 15,  r: -8,  w: "44%" },
  { x: 55,  y: -80, r: 12,  w: "39%" },
  { x: -60, y: 75,  r: -10, w: "41%" },
  { x: 65,  y: -10, r: 14,  w: "45%" },
] as const;

export default function FlexKatman() {
  const [disp, setDisp] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [tappedIndex, setTappedIndex] = useState(0);

  const wrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mqMobile = window.matchMedia("(max-width: 767px)");
    const setMob = (event: MediaQueryListEvent | MediaQueryList) => setIsMobile(event.matches);
    setMob(mqMobile);
    mqMobile.addEventListener("change", setMob);

    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setMot = (event: MediaQueryListEvent | MediaQueryList) => setIsReducedMotion(event.matches);
    setMot(mqMotion);
    mqMotion.addEventListener("change", setMot);

    return () => {
      mqMobile.removeEventListener("change", setMob);
      mqMotion.removeEventListener("change", setMot);
    };
  }, []);

  useEffect(() => {
    if (isMobile) return;

    let rafId: number;
    let lastTime = performance.now();
    let displayed = 0;

    const loop = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      const wrap = wrapRef.current;
      if (wrap) {
        const rect = wrap.getBoundingClientRect();
        const target = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
        displayed = isReducedMotion
          ? target
          : displayed + (target - displayed) * (1 - Math.exp(-9 * dt));
        setDisp(displayed);
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [isMobile, isReducedMotion]);

  const p = isMobile ? 1 : disp;

  // Description and board fade
  const descOp = isMobile ? 1 : mapRange(p, 0.06, 0.12, 0, 1);
  const descY = isMobile ? 0 : mapRange(p, 0.06, 0.12, 24, 0);
  const boardOp = isMobile ? 1 : mapRange(p, 0, 0.12, 0, 1);
  const boardY = isMobile ? 0 : mapRange(p, 0, 0.12, 34, 0);

  // Laminas
  const lam1X = mapRange(p, 0.08, 0.28, 0, -24);
  const lam1Y = mapRange(p, 0.08, 0.28, 0, 18);
  const lam1R = mapRange(p, 0.08, 0.28, 0, -7);
  const lam2X = mapRange(p, 0.08, 0.28, 0, 22);
  const lam2Y = mapRange(p, 0.08, 0.28, 0, -14);
  const lam2R = mapRange(p, 0.08, 0.28, 0, 4);
  const lam3R = mapRange(p, 0.08, 0.28, 0, -1);

  // Desktop: scroll focus goes from 0 (first) to length - 1 (last), stopping early at p=0.88
  const focusIndex = isMobile ? tappedIndex : mapRange(p, 0.12, 0.88, 0, PRODUCTS.length - 1);

  const getFocus = (index: number) => {
    const delta = focusIndex - index;
    const absDelta = Math.abs(delta);
    
    const pause = 0.15; // Card stays fully centered
    const travel = 0.60; // Travel duration
    
    if (absDelta <= pause) return 1;
    if (absDelta >= pause + travel) return 0;
    
    const progress = (absDelta - pause) / travel;
    const raw = 1 - progress;
    return raw * raw * (3 - 2 * raw); // smoothstep
  };

  const getCardStyle = (index: number) => {
    const conf = isMobile ? mobConfig[index] : deskConfig[index];
    
    // When focus = 0, it's at the edge (conf.x, conf.y).
    // When focus = 1, it's exactly at the center (0, 0).
    const focus = isMobile ? (tappedIndex === index ? 1 : 0) : getFocus(index);
    
    const x = conf.x * (1 - focus);
    const y = conf.y * (1 - focus);
    const r = conf.r * (1 - focus);
    
    // Staggered reveal scale from 0 to 1 during p = 0 to 0.12
    const revealStart = (index / PRODUCTS.length) * 0.06;
    const revealP = mapRange(p, revealStart, revealStart + 0.06, 0, 1);
    const revealScale = isMobile ? 1 : smoothstep(0, 1, revealP);

    // Scale grows as it comes to center
    const targetScale = 0.60 + (focus * 0.40); // 0.60 at edge, 1.0 at center
    const scale = targetScale * revealScale;

    return {
      width: conf.w,
      focus,
      zIndex: 2 + index + Math.round(focus * 20),
      transform: `translate(-50%, -50%) translate(${x}%, ${y}%) rotate(${r}deg) scale(${scale})`,
    };
  };

  const getTextState = (index: number) => {
    if (isMobile) {
      const isTarget = tappedIndex === index;
      return { opacity: isTarget ? 1 : 0, y: isTarget ? 0 : 20, blur: isTarget ? 0 : 4, events: isTarget ? "auto" : "none" };
    }
    const delta = focusIndex - index;
    const absDelta = Math.abs(delta);
    
    const pause = 0.10;
    const travel = 0.40; // pause + travel = 0.50
    // At exactly 0.50, old text is fully gone, new text is just starting. 0 overlap.
    
    let focus = 0;
    if (absDelta <= pause) focus = 1;
    else if (absDelta < pause + travel) {
      const prog = (absDelta - pause) / travel;
      const raw = 1 - prog;
      focus = raw * raw * (3 - 2 * raw);
    }
    
    // delta > 0: scrolling down, current item leaving. Slides UP (-y).
    // delta < 0: scrolling down, next item arriving. Slides UP from BELOW (+y).
    const sign = delta > 0 ? -1 : 1;
    const y = (1 - focus) * 40 * sign;
    const blur = (1 - focus) * 8;
    
    return { opacity: focus, y, blur, events: focus > 0.5 ? "auto" : "none" };
  };

  // Helper for letter-by-letter reveal that supports natural text wrapping
  const RevealText = ({ text, delay, isItalic, color }: { text: string, delay: number, isItalic?: boolean, color?: string }) => {
    const words = text.split(" ");
    let charIndex = 0;

    return (
      <>
        {words.map((word, wIdx) => {
          const wordNode = (
            <span key={`word-${wIdx}`} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
              {word.split("").map((char, cIdx) => {
                const i = charIndex++;
                const charStart = delay * 0.04 + (i / text.length) * 0.04;
                const charEnd = charStart + 0.04;
                const charP = isMobile ? 1 : mapRange(p, charStart, charEnd, 0, 1);
                const charY = (1 - smoothstep(0, 1, charP)) * 100; 
                const op = charP;
                
                return (
                  <span
                    key={cIdx}
                    style={{
                      display: "inline-flex",
                      overflow: "hidden",
                      verticalAlign: "bottom",
                      paddingBottom: "12px",
                      marginBottom: "-12px",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        opacity: op,
                        transform: `translateY(${charY}%)`,
                        fontStyle: isItalic ? "italic" : "normal",
                        color: color || "inherit",
                        willChange: "transform, opacity",
                      }}
                    >
                      {char}
                    </span>
                  </span>
                );
              })}
            </span>
          );
          
          charIndex++; // account for the space in the absolute char index calculation
          
          if (wIdx < words.length - 1) {
            return [wordNode, <span key={`space-${wIdx}`}> </span>];
          }
          return wordNode;
        })}
      </>
    );
  };

  return (
    <section data-calibration-role="flexanimasyon-katman-root" style={{ background: "var(--light)" }}>
      <div
        ref={wrapRef}
        data-calibration-role="flexanimasyon-katman-scroll-wrap"
        style={{ height: isMobile ? "auto" : "600svh", position: "relative" }}
      >
        <div
          data-calibration-role="flexanimasyon-katman-sticky-scene"
          style={{
            position: isMobile ? "relative" : "sticky",
            top: 0,
            height: isMobile ? "auto" : "100svh",
            overflow: "clip",
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "minmax(280px, 0.82fr) minmax(0, 1.28fr)",
            gap: "clamp(32px, 5vw, 74px)",
            maxWidth: "1220px",
            margin: "0 auto",
            alignItems: "center",
            padding: isMobile ? "72px 18px" : "0 4vw",
          }}
        >
          <div
            data-calibration-role="flexanimasyon-katman-copy"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <h2
              style={{
                fontFamily: "'Fraunces', serif",
                fontWeight: 300,
                lineHeight: 0.98,
                fontSize: isMobile ? "clamp(34px, 11vw, 54px)" : "clamp(44px, 7vw, 88px)",
                color: "var(--ink)",
              }}
            >
              <div>
                <RevealText text="Hamurun katları" delay={0} />
              </div>
              <div>
                <RevealText text="tezgaha" delay={1} isItalic color="var(--accent)" />
                <RevealText text=" açılır." delay={1.5} />
              </div>
            </h2>
            <div style={{ opacity: descOp, transform: `translateY(${descY}px)`, willChange: "opacity, transform" }}>
              <p
                style={{
                  fontFamily: "'Hanken Grotesk', sans-serif",
                  fontSize: "16px",
                  lineHeight: 1.7,
                  color: "var(--muted)",
                }}
              >
                Arome’de her ürün hamurundan kremasına, sosundan son dokunuşuna kadar tek tek hazırlanır.
                Bu sahne, o sabrı ve günlük tazeliği katman katman görünür kılar.
              </p>
              <div style={{ marginTop: "24px" }}>
                <Link
                  href="/menu"
                  className="hover:scale-105"
                  style={{
                    display: "inline-block",
                    padding: "16px 32px",
                    borderRadius: "99px",
                    background: "var(--primary)",
                    color: "var(--light)",
                    fontFamily: "'Hanken Grotesk', sans-serif",
                    fontSize: "13px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    transition: "transform 0.3s ease",
                  }}
                >
                  Menüde gör
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: isMobile ? "18px" : "22px",
              opacity: boardOp,
              transform: `translateY(${boardY}px)`,
            }}
          >
            <div
              data-calibration-role="flexanimasyon-katman-board"
              style={{
                position: "relative",
                width: isMobile ? "100%" : "min(720px, 100%)",
                aspectRatio: isMobile ? "1 / 1.18" : "1.08",
                minHeight: isMobile ? "auto" : "min(68svh, 640px)",
                margin: "0 auto",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: "10% 13%",
                  background: "linear-gradient(90deg, rgba(227,209,193,.90), rgba(246,239,221,.94))",
                  borderRadius: "18px",
                  border: "1px solid rgba(36,28,21,.14)",
                  boxShadow: "0 24px 72px rgba(42,33,25,.14)",
                  transform: `translate(${lam1X}px, ${lam1Y}px) rotate(${lam1R}deg)`,
                  willChange: "transform",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: "10% 13%",
                  background: "rgba(227,209,193,.9)",
                  borderRadius: "18px",
                  border: "1px solid rgba(36,28,21,.14)",
                  boxShadow: "0 24px 72px rgba(42,33,25,.14)",
                  transform: `translate(${lam2X}px, ${lam2Y}px) rotate(${lam2R}deg)`,
                  willChange: "transform",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: "10% 13%",
                  background: "#FFF8E9",
                  borderRadius: "18px",
                  border: "1px solid rgba(36,28,21,.14)",
                  boxShadow: "0 24px 72px rgba(42,33,25,.14)",
                  transform: `rotate(${lam3R}deg)`,
                  willChange: "transform",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "radial-gradient(circle at 50% 50%, rgba(196,134,58,.18) 0%, transparent 60%)",
                  }}
                />
              </div>

              {PRODUCTS.map((product, index) => {
                const style = getCardStyle(index);
                return (
                  <div
                    key={product.key}
                    onClick={() => {
                      if (isMobile) setTappedIndex(index);
                    }}
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      width: style.width,
                      aspectRatio: "4/5",
                      overflow: "clip",
                      border: "8px solid rgba(255,248,233,.95)",
                      boxShadow:
                        style.focus > 0.5
                          ? "0 30px 74px rgba(36,28,21,.30)"
                          : "0 18px 46px rgba(36,28,21,.18)",
                      transform: style.transform,
                      zIndex: style.zIndex,
                      pointerEvents: isMobile ? "auto" : "none",
                      cursor: isMobile ? "pointer" : "default",
                      willChange: "transform",
                      transition: isMobile ? "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), z-index 0.5s" : "none",
                    }}
                  >
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="(max-width: 768px) 50vw, 30vw"
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "40%",
                        background: "linear-gradient(to top, rgba(20,15,10,.66), transparent)",
                        pointerEvents: "none",
                      }}
                    />
                  </div>
                );
              })}
            </div>

            <div
              style={{
                position: "relative",
                width: isMobile ? "100%" : "min(560px, 82%)",
                minHeight: isMobile ? "138px" : "128px",
                margin: isMobile ? "0 auto" : "-8px auto 0",
                padding: "22px 24px",
                borderRadius: "16px",
                background: "rgba(36,28,21,0.035)",
                border: "1px solid rgba(36,28,21,0.08)",
                overflow: "clip",
                opacity: 1, // always visible, internal items fade
              }}
            >
              {PRODUCTS.map((product, index) => {
                const state = getTextState(index);
                return (
                  <div
                    key={product.key}
                    style={{
                      position: "absolute",
                      inset: "22px 24px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      opacity: state.opacity,
                      transform: `translateY(${state.y}px)`,
                      filter: `blur(${state.blur}px)`,
                      pointerEvents: state.events as any,
                      willChange: "opacity, transform, filter",
                      transition: isMobile ? "opacity 0.4s, transform 0.4s, filter 0.4s" : "none",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        fontFamily: "'Hanken Grotesk', sans-serif",
                        color: "var(--accent)",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        fontWeight: 700,
                        marginBottom: "8px",
                      }}
                    >
                      {product.tag}
                    </div>
                    <div
                      style={{
                        fontSize: "24px",
                        fontFamily: "'Fraunces', serif",
                        color: "var(--ink)",
                        marginBottom: "8px",
                        lineHeight: 1.1,
                      }}
                    >
                      {product.title}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontFamily: "'Hanken Grotesk', sans-serif",
                        color: "var(--muted)",
                        lineHeight: 1.5,
                      }}
                    >
                      {product.note}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
