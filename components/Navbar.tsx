"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CONFIG from "@/lib/config";

/* Scroll modeli:
   - dockP: 0 = logo BÜYÜK (en üstte, navbar arkası boş) · 1 = logo küçülüp ortaya OTURMUŞ
   - bgP:   navbar arka planı SADECE logo tam oturduktan sonra (DOCK'tan sonra) gelir
   Böylece "logo yerine oturmadan navbar arkası asla geri gelmez" kuralı sağlanır. */
const DOCK = 165;      // logo büyük→küçük oturma mesafesi (px)
const BG_FADE = 95;    // logo oturduktan SONRA arka planın gelme mesafesi
const BIG_D = 122;     // masaüstü büyük logo yüksekliği
const BIG_M = 82;      // mobil büyük logo yüksekliği
const SMALL = 46;      // oturmuş (küçük) logo yüksekliği

export default function Navbar() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [siparisModalOpen, setSiparisModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        ticking.current = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => setIsMobile(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* Alt sayfalarda hero yok → navbar en baştan oturmuş + arkası dolu */
  const dockP = isHome ? Math.min(scrollY / DOCK, 1) : 1;
  const bgP = isHome ? Math.min(Math.max((scrollY - DOCK) / BG_FADE, 0), 1) : 1;

  const big = isMobile ? BIG_M : BIG_D;
  const logoH = big - (big - SMALL) * dockP;

  const siparisHref = `https://wa.me/${CONFIG.whatsapp}`;

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: `rgba(74, 52, 35, ${bgP})`,          /* --primary alfa ile */
          backdropFilter: bgP > 0.02 ? "blur(10px)" : "none",
          WebkitBackdropFilter: bgP > 0.02 ? "blur(10px)" : "none",
          borderBottom: `1px solid rgba(246,239,221,${0.1 * bgP})`,
          transition: "background-color .25s ease, border-color .25s ease",
        }}
      >
        <div className="container mx-auto px-6 h-16 md:h-20 flex items-center justify-between">

          {/* Sol linkler */}
          <div className="hidden md:flex items-center gap-9">
            {CONFIG.navLinks.slice(0, 2).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-link text-[11px] tracking-[0.2em] uppercase font-bold"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <span className="nl-label">{l.label}</span>
                <span className="nl-hem" aria-hidden />
              </Link>
            ))}
          </div>

          {/* Orta — logo: büyük→küçük dock */}
          <Link
            href="/"
            aria-label={CONFIG.marka}
            className="absolute left-1/2 -translate-x-1/2 block"
            style={{ top: 15 }}
          >
            <Image
              src="/logo/arome-amblem-cream.png"
              alt={CONFIG.marka}
              width={150}
              height={150}
              priority
              style={{ height: logoH, width: "auto", display: "block" }}
            />
          </Link>

          {/* Sağ linkler + Sipariş Ver */}
          <div className="hidden md:flex items-center gap-9">
            {CONFIG.navLinks.slice(2).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-link text-[11px] tracking-[0.2em] uppercase font-bold"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <span className="nl-label">{l.label}</span>
                <span className="nl-hem" aria-hidden />
              </Link>
            ))}
            <button
              onClick={() => setSiparisModalOpen(true)}
              className="px-5 py-2 rounded-full text-[11px] tracking-widest uppercase font-bold transition-transform duration-300 hover:scale-[1.04]"
              style={{ fontFamily: "var(--font-sans)", backgroundColor: "var(--accent)", color: "#2A1E12" }}
            >
              Sipariş Ver
            </button>
          </div>

          {/* Mobil hamburger */}
          <button
            className="md:hidden ml-auto flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menüyü Aç"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-6 h-[1.5px] transition-all duration-300 origin-center"
                style={{
                  backgroundColor: "var(--light)",
                  transform: i === 0 && menuOpen ? "rotate(45deg) translateY(6.5px)"
                    : i === 2 && menuOpen ? "rotate(-45deg) translateY(-6.5px)"
                    : "none",
                  opacity: i === 1 && menuOpen ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobil overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center transition-all duration-500"
        style={{ backgroundColor: "var(--primary)", opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "all" : "none" }}
      >
        <nav className="flex flex-col items-center gap-8">
          {CONFIG.navLinks.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="transition-all duration-300"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--light)",
                fontSize: "clamp(2rem, 8vw, 3.5rem)",
                fontStyle: "italic",
                transitionDelay: `${i * 55}ms`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(16px)",
              }}
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              setSiparisModalOpen(true);
            }}
            className="mt-4 px-8 py-3 rounded-full text-[11px] tracking-widest uppercase font-bold"
            style={{
              fontFamily: "var(--font-sans)",
              color: "#2A1E12",
              backgroundColor: "var(--accent)",
              transitionDelay: `${CONFIG.navLinks.length * 55}ms`,
            }}
          >
            Sipariş Ver
          </button>
        </nav>
      </div>

      {/* Sipariş Modal */}
      {siparisModalOpen && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 transition-all duration-300"
          style={{ backgroundColor: "rgba(42, 33, 25, 0.7)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
          onClick={() => setSiparisModalOpen(false)}
        >
          <div 
            className="rounded-[2rem] p-8 max-w-sm w-full relative flex flex-col gap-6"
            style={{ backgroundColor: "var(--light)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSiparisModalOpen(false)}
              className="absolute top-5 right-6 text-2xl"
              style={{ color: "var(--primary)" }}
            >
              &times;
            </button>

            <div className="text-center mt-2">
              <h3 style={{ fontFamily: "var(--font-display)", color: "var(--ink)", fontSize: "1.75rem", fontStyle: "italic", marginBottom: "0.5rem" }}>
                Nereden sipariş vermek istersiniz?
              </h3>
              <p style={{ fontFamily: "var(--font-sans)", color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.6 }}>
                Favori platformunuzu seçin, Arome lezzetleri taptaze kapınıza gelsin.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a 
                href={CONFIG.siparisLinkleri.yemeksepeti} 
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-6 rounded-2xl text-center font-bold tracking-wider uppercase text-sm transition-transform hover:scale-[1.02]"
                style={{ fontFamily: "var(--font-sans)", backgroundColor: "#ea004b", color: "#fff" }}
              >
                Yemeksepeti
              </a>
              <a 
                href={CONFIG.siparisLinkleri.getir} 
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-6 rounded-2xl text-center font-bold tracking-wider uppercase text-sm transition-transform hover:scale-[1.02]"
                style={{ fontFamily: "var(--font-sans)", backgroundColor: "#5d3ebc", color: "#ffd300" }}
              >
                Getir Yemek
              </a>
              <a 
                href={CONFIG.siparisLinkleri.trendyol} 
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-6 rounded-2xl text-center font-bold tracking-wider uppercase text-sm transition-transform hover:scale-[1.02]"
                style={{ fontFamily: "var(--font-sans)", backgroundColor: "#f27a1a", color: "#fff" }}
              >
                Trendyol Yemek
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
