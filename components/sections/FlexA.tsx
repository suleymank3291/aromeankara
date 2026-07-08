"use client";

import { useRef, useState, useEffect } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { MENU } from "@/lib/menu";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip);
}

const KATEGORILER = [
  { id: "Kruvasanlar", etiket: "kat kat, tereyağlı" },
  { id: "Tatlı Rolls", etiket: "tarçın & krema" },
  { id: "Tuzlu Rolls", etiket: "peynirli, füme" },
  { id: "Sandviçler", etiket: "taze baget" },
  { id: "Tatlılar", etiket: "brownie & tart" },
  { id: "Kekler", etiket: "günlük taze" },
];

/* ── Koridor-akış mantığı ───────────────────────────────────────────
   3×3 grid. Amiral 2×2 → yalnız 4 köşede durabilir (hep merkezi kapsar).
   5 küçük kutu, kenar-koridorunda saat yönünde sıralı durur.
   Amiral bir köşe ilerleyince: hover ucundaki kutu amirale çıkar, eski
   amiral öbür uçtan koridora girer, aradakiler 1'er hücre kayar.
   → her kutu adım başına tam 1 birim ortogonal, çapraz yok.
   Uzak hedef = köşe köşe yürüme (sıralı büyüme).                       */
type Corner = "TL" | "TR" | "BR" | "BL";
type State = { corner: Corner; amiral: number; corridor: number[] };

// [satır, sütun] 0-index. corridor = saat yönünde 5 serbest hücre.
const CORNERS: Record<Corner, { amiral: number[][]; corridor: number[][] }> = {
  TL: { amiral: [[0,0],[0,1],[1,0],[1,1]], corridor: [[0,2],[1,2],[2,2],[2,1],[2,0]] },
  TR: { amiral: [[0,1],[0,2],[1,1],[1,2]], corridor: [[2,2],[2,1],[2,0],[1,0],[0,0]] },
  BR: { amiral: [[1,1],[1,2],[2,1],[2,2]], corridor: [[2,0],[1,0],[0,0],[0,1],[0,2]] },
  BL: { amiral: [[1,0],[1,1],[2,0],[2,1]], corridor: [[0,0],[0,1],[0,2],[1,2],[2,2]] },
};

const CW: Corner[] = ["TL", "TR", "BR", "BL"];
const cwNext = (c: Corner) => CW[(CW.indexOf(c) + 1) % 4];
const ccwNext = (c: Corner) => CW[(CW.indexOf(c) + 3) % 4];

const INITIAL: State = { corner: "TL", amiral: 0, corridor: [1, 2, 3, 4, 5] };

// State → her kutu için grid-area token + container gridTemplateAreas
function buildAreas(s: State) {
  const grid: string[][] = [["", "", ""], ["", "", ""], ["", "", ""]];
  const def = CORNERS[s.corner];
  def.amiral.forEach(([r, c]) => { grid[r][c] = `k${s.amiral}`; });
  def.corridor.forEach(([r, c], i) => { grid[r][c] = `k${s.corridor[i]}`; });
  return grid.map((row) => `"${row.join(" ")}"`).join(" ");
}

// Bir köşe ilerlet (cw/ccw). Koridor rotasyonu + amiral takası.
function step(s: State, dir: "cw" | "ccw"): State {
  if (dir === "cw") {
    return {
      corner: cwNext(s.corner),
      amiral: s.corridor[0],
      corridor: [...s.corridor.slice(1), s.amiral],
    };
  }
  return {
    corner: ccwNext(s.corner),
    amiral: s.corridor[4],
    corridor: [s.amiral, ...s.corridor.slice(0, 4)],
  };
}

const MOBILE = `"k0 k0" "k0 k0" "k1 k2" "k3 k4" "k5 k5"`;

export default function FlexA() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const [state, setState] = useState<State>(INITIAL);
  const [isMobile, setIsMobile] = useState(false);

  const stateRef = useRef<State>(INITIAL);
  const animating = useRef(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useGSAP(() => {
    gsap.from(cardsRef.current, {
      y: 24, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power3.out",
      scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
    });
    ScrollTrigger.refresh();
  }, { scope: sectionRef });

  const apply = (next: State) => {
    const flipState = Flip.getState(cardsRef.current);
    stateRef.current = next;
    flushSync(() => setState(next));
    return flipState;
  };

  // Tek köşe adımı + Flip; onComplete ile zincirle (sıralı yürüme)
  const runWalk = (dir: "cw" | "ccw", count: number, onDone?: () => void) => {
    animating.current = true;
    let i = 0;
    const doStep = () => {
      if (i >= count) { animating.current = false; onDone?.(); return; }
      const flipState = apply(step(stateRef.current, dir));
      Flip.from(flipState, {
        duration: 0.34, ease: "power2.inOut", absolute: true,
        onComplete: () => { i += 1; doStep(); },
      });
    };
    doStep();
  };

  // Hedef kutuyu amirale getir: yön + adım sayısı (min), sonra yürü
  const goTo = (targetId: number) => {
    if (isMobile || animating.current) return;
    const s = stateRef.current;
    if (s.amiral === targetId) return;
    const p = s.corridor.indexOf(targetId);
    if (p < 0) return;
    const cwSteps = p + 1;        // koridorun ilk ucundan yutar
    const ccwSteps = 5 - p;       // son ucundan yutar
    if (cwSteps <= ccwSteps) runWalk("cw", cwSteps);
    else runWalk("ccw", ccwSteps);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (isMobile || animating.current) return;
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-idx]");
    if (card) goTo(Number(card.dataset.idx));
  };

  return (
    <section ref={sectionRef} className="py-16 md:py-20 relative" style={{ backgroundColor: "var(--accent)" }}>
      <div className="container mx-auto px-6 text-center mb-8">
        <p className="text-[10px] tracking-[0.45em] uppercase mb-4 font-bold"
          style={{ fontFamily: "var(--font-sans)", color: "var(--primary)" }}>
          TEZGÂHTAN
        </p>
        <h2 style={{ fontFamily: "var(--font-display)", color: "var(--ink)", fontSize: "clamp(2rem, 5.5vw, 4rem)", fontWeight: 300 }}>
          Öne çıkan <em style={{ color: "var(--light)", fontStyle: "italic" }}>lezzetler</em>
        </h2>
      </div>

      <div className="container mx-auto px-6" style={{ maxWidth: "72rem" }}>
        <div
          onPointerMove={onPointerMove}
          style={{
            display: "grid",
            gap: isMobile ? "0.75rem" : "0.9rem",
            gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
            gridTemplateRows: isMobile ? "repeat(5, minmax(150px, 1fr))" : "repeat(3, 1fr)",
            gridTemplateAreas: isMobile ? MOBILE : buildAreas(state),
            height: isMobile ? "auto" : "min(76svh, 48rem)",   // viewport'a sığdır
            aspectRatio: isMobile ? "auto" : "1.25",           // genişlik yükseklikten türer
            width: isMobile ? "100%" : "auto",
            maxWidth: "100%",
            margin: isMobile ? undefined : "0 auto",           // grid ortalı
            position: "relative",      // Flip absolute'larını grid'e sabitle
            overflowAnchor: "none",    // Chrome scroll-anchoring sayfayı itmesin
          }}
        >
          {KATEGORILER.map((meta, i) => {
            const kategori = MENU.find((k) => k.ad === meta.id);
            if (!kategori) return null;
            const gorsel = kategori.urunler.find((u) => u.gorsel)?.gorsel || "/sosyal/tezgah.jpg";
            const isAmiral = state.amiral === i;

            return (
              <Link
                key={meta.id}
                href={`/menu#${kategori.ad}`}
                data-idx={i}
                ref={(el) => { cardsRef.current[i] = el; }}
                style={{
                  gridArea: `k${i}`,
                  position: "relative",
                  overflow: "clip",
                  borderRadius: "1rem",
                  display: "block",
                  zIndex: isAmiral ? 2 : 1,
                  cursor: "pointer",
                  willChange: "transform",
                }}
              >
                <Image src={gorsel} alt={kategori.ad} fill style={{ objectFit: "cover" }}
                  sizes={isAmiral ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"} />

                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(20,15,10,0.72) 0%, transparent 55%)" }} />

                <div style={{
                  position: "absolute", top: "0.9rem", right: "0.9rem", width: 18, height: 18, borderRadius: 3,
                  background: "conic-gradient(var(--accent) 90deg, transparent 90deg 180deg, var(--accent) 180deg 270deg, transparent 270deg)",
                  backgroundSize: "9px 9px",
                  opacity: isAmiral ? 1 : 0, transform: isAmiral ? "scale(1)" : "scale(0.7)",
                  transition: "opacity .3s ease, transform .3s ease",
                }} />

                <div style={{ position: "absolute", bottom: 0, left: 0, padding: "1.25rem" }}>
                  <h3 style={{
                    fontFamily: "var(--font-display)",
                    color: isAmiral ? "var(--accent)" : "var(--light)",
                    fontSize: isAmiral ? "clamp(1.8rem, 3vw, 2.6rem)" : "clamp(1.1rem, 2vw, 1.5rem)",
                    lineHeight: 1.1, marginBottom: "0.25rem",
                    transition: "color .3s ease, font-size .4s ease",
                  }}>
                    {kategori.ad}
                  </h3>
                  <p style={{
                    fontFamily: "var(--font-sans)", textTransform: "uppercase",
                    letterSpacing: "0.2em", fontSize: "0.65rem", color: "var(--accent)", fontWeight: 700,
                  }}>
                    {meta.etiket}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
