import Link from "next/link";
import Image from "next/image";
import CONFIG from "@/lib/config";

export default function Footer() {
  return (
    <footer
      className="py-16 relative z-10"
      style={{ backgroundColor: "var(--accent)" }}
    >
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

        {/* Marka */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <Image
            src="/logo/arome-amblem-ink.png"
            alt={CONFIG.marka}
            width={150}
            height={150}
            style={{ height: "5rem", width: "auto" }}
          />
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.8 }}
          >
            {CONFIG.slogan}
          </p>
          <p
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.6 }}
          >
            {CONFIG.sehir}
          </p>
        </div>

        {/* Sayfalar */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <h4
            className="text-[10px] tracking-[0.4em] uppercase mb-2"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.6, fontWeight: 700 }}
          >
            Sayfalar
          </h4>
          {CONFIG.navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium transition-opacity duration-300 hover:opacity-100"
              style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.85 }}
            >
              {l.label} →
            </Link>
          ))}
          <a
            href={CONFIG.ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.85 }}
          >
            {CONFIG.ctaMetin} →
          </a>
        </div>

        {/* İletişim */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <h4
            className="text-[10px] tracking-[0.4em] uppercase mb-2"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.6, fontWeight: 700 }}
          >
            Bize Ulaşın
          </h4>
          <a
            href={`tel:${CONFIG.telefon}`}
            className="text-sm font-medium transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.85 }}
          >
            {CONFIG.telefon}
          </a>
          <a
            href={`https://wa.me/${CONFIG.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.85 }}
          >
            WhatsApp →
          </a>
          <a
            href={CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.85 }}
          >
            Instagram →
          </a>
          <p
            className="text-[13px] leading-relaxed max-w-[260px] mt-1 font-medium"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.75 }}
          >
            {CONFIG.adres}
          </p>
          <p
            className="text-xs font-medium"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.6 }}
          >
            {CONFIG.saat}
          </p>
        </div>
      </div>

      {/* Alt şerit */}
      <div
        className="mt-14 pt-7 text-center text-xs font-semibold tracking-wider"
        style={{
          borderTop: "1px solid rgba(62,42,27,0.15)",
          fontFamily: "var(--font-sans)",
          color: "var(--primary)",
          opacity: 0.5,
        }}
      >
        © {new Date().getFullYear()} {CONFIG.marka}. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
