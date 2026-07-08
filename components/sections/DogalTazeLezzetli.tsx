"use client";

import { useEffect, useRef } from "react";

const KELIMELER = ["el yapımı.", "taze.", "lezzetli."] as const;
const FOTOLAR = [
  "/menu/sade-kruvasan.jpg",
  "/menu/orman-meyveli-cinnamon-roll.jpg",
  "/menu/dubai-cikolatali-cinnamon-roll.jpg",
] as const;

const PENCERELER: ReadonlyArray<readonly [number, number]> = [
  [0.28, 0.18],
  [0.61, 0.18],
];
const LAMBDA = 9;

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function easeInOut(v: number) {
  return v * v * (3 - 2 * v);
}

function sahneDurumu(p: number) {
  for (let i = PENCERELER.length - 1; i >= 0; i--) {
    const [baslangic, uzunluk] = PENCERELER[i];
    if (p < baslangic || p >= baslangic + uzunluk) continue;

    const ham = clamp01((p - baslangic) / uzunluk);
    return {
      current: i,
      incoming: i + 1,
      opacity: easeInOut(ham),
      ham,
      geciste: true,
    };
  }

  let durak = 0;
  for (let i = 0; i < PENCERELER.length; i++) {
    const [baslangic, uzunluk] = PENCERELER[i];
    if (p >= baslangic + uzunluk) durak = i + 1;
  }

  return {
    current: durak,
    incoming: Math.min(durak + 1, KELIMELER.length - 1),
    opacity: 0,
    ham: 0,
    geciste: false,
  };
}

function kelimeKatmaniGuncelle(el: HTMLSpanElement | null, index: number) {
  if (!el || el.dataset.kelimeIndex === String(index)) return;

  el.dataset.kelimeIndex = String(index);
  el.textContent = KELIMELER[index];
  el.style.backgroundImage = `url("${FOTOLAR[index]}")`;
}

function medyaKatmaniGuncelle(el: HTMLDivElement | null, index: number) {
  if (!el || el.dataset.medyaIndex === String(index)) return;

  el.dataset.medyaIndex = String(index);
  el.style.backgroundImage = `url("${FOTOLAR[index]}")`;
}

export default function DogalTazeLezzetli() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const currentWordRef = useRef<HTMLSpanElement>(null);
  const incomingWordRef = useRef<HTMLSpanElement>(null);
  const currentMediaRef = useRef<HTMLDivElement>(null);
  const incomingMediaRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const azHareket = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let p = 0;
    let sonT = performance.now();
    let raf = 0;
    let ilkFrame = true;

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);

      const dt = Math.min(0.1, (t - sonT) / 1000);
      sonT = t;

      const rect = wrapper.getBoundingClientRect();
      const mesafe = rect.height - window.innerHeight;
      const hedef = mesafe > 0 ? clamp01(-rect.top / mesafe) : 0;

      if (azHareket || ilkFrame) {
        p = hedef;
        ilkFrame = false;
      } else {
        p += (hedef - p) * (1 - Math.exp(-LAMBDA * dt));
      }

      const durum = sahneDurumu(p);
      const opacity = azHareket ? Math.round(durum.opacity) : durum.opacity;
      const reveal = azHareket ? (opacity ? 0 : 100) : (1 - durum.ham) * 100;
      const mediaInY = -28 * (1 - opacity);
      const mediaOutY = 18 * opacity;
      const wordInY = 30 * (1 - opacity);
      const wordOutY = -22 * opacity;

      kelimeKatmaniGuncelle(currentWordRef.current, durum.current);
      kelimeKatmaniGuncelle(incomingWordRef.current, durum.incoming);
      medyaKatmaniGuncelle(currentMediaRef.current, durum.current);
      medyaKatmaniGuncelle(incomingMediaRef.current, durum.incoming);

      if (currentWordRef.current) {
        currentWordRef.current.style.opacity = String(1 - opacity);
        currentWordRef.current.style.transform = azHareket
          ? "translate3d(0, -50%, 0)"
          : `translate3d(0, calc(-50% + ${wordOutY}px), 0) scale(${1 - 0.035 * opacity})`;
        currentWordRef.current.style.clipPath = azHareket ? "" : `inset(0 0 ${opacity * 54}% 0 round 22px)`;
      }

      if (incomingWordRef.current) {
        incomingWordRef.current.style.opacity = String(opacity);
        incomingWordRef.current.style.transform = azHareket
          ? "translate3d(0, -50%, 0)"
          : `translate3d(0, calc(-50% + ${wordInY}px), 0) scale(${0.96 + 0.04 * opacity})`;
        incomingWordRef.current.style.clipPath = azHareket ? "" : `inset(${reveal}% 0 0 0 round 22px)`;
      }

      if (currentMediaRef.current) {
        currentMediaRef.current.style.opacity = String(1 - opacity * 0.72);
        currentMediaRef.current.style.transform = azHareket
          ? ""
          : `translate3d(0, ${mediaOutY}px, 0) scale(${1.02 + 0.025 * opacity})`;
      }

      if (incomingMediaRef.current) {
        incomingMediaRef.current.style.opacity = String(opacity);
        incomingMediaRef.current.style.transform = azHareket
          ? ""
          : `translate3d(0, ${mediaInY}px, 0) scale(${1.08 - 0.05 * opacity})`;
        incomingMediaRef.current.style.clipPath = azHareket ? "" : `inset(0 0 ${reveal}% 0 round 34px)`;
      }

      if (panelRef.current) {
        panelRef.current.style.transform = azHareket
          ? ""
          : `translate3d(0, ${durum.geciste ? Math.sin(durum.ham * Math.PI) * -8 : 0}px, 0) scale(${1 - Math.sin(durum.ham * Math.PI) * 0.012})`;
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={wrapperRef} className="relative" style={{ height: "300svh" }}>
      <section
        className="sticky top-0 flex items-center justify-center"
        style={{ height: "100svh", overflow: "clip", backgroundColor: "var(--light)" }}
      >
        <style>{`
          .dtl-stage {
            position: relative;
            width: min(92vw, 1120px);
            min-height: clamp(320px, 54vw, 560px);
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .dtl-media-card {
            position: absolute;
            inset: clamp(0.8rem, 2.2vw, 1.5rem) 0;
            border-radius: clamp(1.8rem, 4vw, 3rem);
            overflow: clip;
            background-size: cover;
            background-position: center;
            box-shadow: 0 28px 78px rgba(42, 33, 25, 0.24);
            transform-origin: center;
            will-change: opacity, transform, clip-path;
          }

          .dtl-media-card::after {
            content: "";
            position: absolute;
            inset: 0;
            background:
              linear-gradient(90deg, rgba(36, 28, 21, 0.22), rgba(36, 28, 21, 0.04) 45%, rgba(36, 28, 21, 0.26)),
              linear-gradient(0deg, rgba(246, 239, 221, 0.12), rgba(246, 239, 221, 0.12));
          }

          .dtl-word-panel {
            position: relative;
            z-index: 3;
            width: min(84vw, 930px);
            min-height: clamp(150px, 22vw, 245px);
            border-radius: clamp(1.25rem, 3vw, 2.15rem);
            background: rgba(255, 248, 233, 0.95);
            border: 1px solid rgba(42, 33, 25, 0.08);
            box-shadow:
              0 26px 70px rgba(42, 33, 25, 0.18),
              inset 0 1px 0 rgba(255, 255, 255, 0.7);
            overflow: clip;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: clamp(1.2rem, 3vw, 2.25rem);
            will-change: transform;
          }

          .dtl-photo-word {
            display: block;
            width: 100%;
            font-family: var(--font-display);
            font-style: italic;
            font-weight: 800;
            line-height: 0.92;
            letter-spacing: -0.018em;
            white-space: nowrap;
            text-align: center;
            background-size: cover;
            background-position: center;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            -webkit-text-fill-color: transparent;
            font-size: clamp(3rem, 18vw, 5rem);
            will-change: opacity, transform, clip-path;
          }

          @media (min-width: 768px) {
            .dtl-photo-word { font-size: clamp(5rem, 13vw, 12rem); }
          }

          @supports not ((-webkit-background-clip: text) or (background-clip: text)) {
            .dtl-photo-word {
              background-image: none !important;
              color: var(--accent) !important;
              -webkit-text-fill-color: var(--accent) !important;
            }
          }
        `}</style>

        <p
          className="absolute left-0 right-0 text-center uppercase"
          style={{
            top: "clamp(2rem, 7svh, 4rem)",
            zIndex: 5,
            fontFamily: "var(--font-sans)",
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.45em",
            color: "var(--primary)",
          }}
        >
          HER LOKMADA
        </p>

        <div className="dtl-stage" aria-live="polite">
          <div
            ref={currentMediaRef}
            className="dtl-media-card"
            style={{ backgroundImage: `url("${FOTOLAR[0]}")`, opacity: 1, transform: "translate3d(0, 0, 0) scale(1.02)" }}
            aria-hidden
          />
          <div
            ref={incomingMediaRef}
            className="dtl-media-card"
            style={{ backgroundImage: `url("${FOTOLAR[1]}")`, opacity: 0, transform: "translate3d(0, -28px, 0) scale(1.08)", clipPath: "inset(0 0 100% 0 round 34px)" }}
            aria-hidden
          />

          <div ref={panelRef} className="dtl-word-panel">
            <span
              ref={currentWordRef}
              className="dtl-photo-word absolute inset-x-0 top-1/2"
              style={{ backgroundImage: `url("${FOTOLAR[0]}")`, opacity: 1, transform: "translate3d(0, -50%, 0)" }}
            >
              {KELIMELER[0]}
            </span>
            <span
              ref={incomingWordRef}
              className="dtl-photo-word absolute inset-x-0 top-1/2"
              style={{ backgroundImage: `url("${FOTOLAR[1]}")`, opacity: 0, transform: "translate3d(0, calc(-50% + 30px), 0) scale(0.96)", clipPath: "inset(100% 0 0 0 round 22px)" }}
              aria-hidden
            >
              {KELIMELER[1]}
            </span>
          </div>
        </div>

        <p
          className="absolute left-0 right-0 mx-auto max-w-[32ch] px-6 text-center md:left-auto md:right-[max(4vw,32px)] md:mx-0 md:max-w-[30ch] md:text-right"
          style={{
            bottom: "clamp(2rem, 7svh, 4.5rem)",
            zIndex: 5,
            fontFamily: "var(--font-sans)",
            fontSize: "0.88rem",
            lineHeight: 1.65,
            color: "var(--muted)",
          }}
        >
          Arome’de her şey el yapımı — hamurundan son dokunuşuna.
        </p>
      </section>
    </div>
  );
}
