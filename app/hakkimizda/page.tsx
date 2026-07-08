"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

/* ─── Placeholder görsel ──────────────────────────────────────
   Gerçek görsel gelince: <Image src="..." fill className="object-cover" />
   ile değiştir, dış container'ı position:relative tut.
─────────────────────────────────────────────────────────────── */
function GorselPlaceholder({
  renk = "#2A2520",
  renk2 = "#1E1C18",
  etiket = "Görsel",
}: {
  renk?: string;
  renk2?: string;
  etiket?: string;
}) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: `linear-gradient(145deg, ${renk} 0%, ${renk2} 100%)` }}
    >
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "0.6rem",
          fontWeight: 600,
          letterSpacing: "0.45em",
          textTransform: "uppercase",
          color: "rgba(244,240,232,0.2)",
          border: "1px solid rgba(244,240,232,0.1)",
          padding: "7px 18px",
          borderRadius: 999,
        }}
      >
        {etiket}
      </span>
    </div>
  );
}

/* ─── Bölüm — sol görsel + sağ metin ────────────────────────── */
function BolumSolGorsel() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const img  = ref.current!.querySelector(".hk-img");
    const text = ref.current!.querySelectorAll(".hk-txt");
    gsap.from(img,  { x: -60, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 78%" } });
    gsap.from(text, { y: 32, opacity: 0, duration: 0.95, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 72%" } });
  }, { scope: ref });

  return (
    <section
      ref={ref}
      className="py-24 md:py-36 px-6"
      style={{ backgroundColor: "var(--light)" }}
    >
      <div className="container mx-auto max-w-6xl flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        {/* Sol: görsel */}
        <div
          className="hk-img relative flex-shrink-0 overflow-hidden rounded-3xl w-full lg:w-auto"
          style={{ width: "clamp(280px, 38vw, 480px)", height: "clamp(340px, 48vw, 600px)" }}
        >
          <Image src="/hakkimizda/img1.jpg" alt="Arome Ankara Görsel" fill className="object-cover" />
        </div>

        {/* Sağ: metin */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Küçük etiket */}
          <p
            className="hk-txt text-[10px] tracking-[0.5em] uppercase font-bold"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)" }}
          >
            MİRASIMIZ
          </p>

          {/* Büyük başlık — düz + italic renkli */}
          <h2
            className="hk-txt"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--ink)",
              fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
              fontWeight: 300,
              lineHeight: 1.08,
            }}
          >
            Zamanın ve sabrın{" "}
            <em style={{ fontStyle: "italic", color: "var(--primary)" }}>
              mükemmel uyumu.
            </em>
          </h2>

          {/* İnce ayraç çizgi */}
          <div
            className="hk-txt"
            style={{ width: 40, height: 1, backgroundColor: "var(--accent)" }}
          />

          {/* Paragraf — inline vurgularla */}
          <div
            className="hk-txt"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--muted)",
              fontSize: "clamp(0.95rem, 1.1vw, 1.08rem)",
              lineHeight: 1.85,
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
            }}
          >
            <p>
              Arome'un hikâyesi, sabahın ilk ışıklarıyla uyanan bir fırının tatlı telaşıyla başlar. Hamurun ruhunu anlayan ustalarımızın ellerinde,{" "}
              <em
                style={{
                  fontStyle: "italic",
                  color: "var(--ink)",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.15em",
                  fontWeight: 400,
                }}
              >
                Fransız fırıncılık sanatı
              </em>{" "}
              Ankara'nın kalbinde yepyeni bir ritimle, lokal bir tutkuyla yeniden hayat bulur.
            </p>
            <p>
              Bizim için iyi bir kruvasan sadece bir hamur işi değil,{" "}
              <strong style={{ fontWeight: 700, color: "var(--ink)" }}>
                kat kat işlenmiş bir sabır
              </strong>{" "}
              eseridir. Her bir zarif katmanında{" "}
              <span style={{ color: "var(--primary)", borderBottom: "1.5px solid var(--accent)", paddingBottom: "1px" }}>
                %100 saf tereyağı
              </span>{" "}
              saklı olan özel tariflerimiz, klasik yöntemlere ve malzemeye duyduğumuz saygının en büyük kanıtıdır.
            </p>
            <p>
              Fırından yükselen o ilk sıcak, baş döndürücü koku bize her sabah aynı felsefeyi fısıldar:{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
                Gerçek lezzet asla aceleye gelmez.
              </em>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─── Tam genişlik görsel şeridi ─────────────────────────────── */
function TamGorselSeridi() {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  /* Parallax: scroll ilerledikçe görsel sağdan sola kayar */
  useGSAP(() => {
    gsap.fromTo(
      imgRef.current,
      { x: "4%" },
      {
        x: "-4%",
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  }, { scope: ref });

  return (
    <div
      ref={ref}
      className="w-full overflow-hidden"
      style={{ height: "clamp(220px, 45vw, 520px)" }}
    >
      <div
        ref={imgRef}
        className="relative h-full"
        style={{ width: "108%", marginLeft: "-4%" }}
      >
        <Image src="/hakkimizda/uzun.png" alt="Arome Ankara Zanaat" fill className="object-cover" />
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: "linear-gradient(100deg, rgba(40,34,26,0.3) 0%, rgba(30,25,22,0.1) 50%, rgba(46,38,32,0.3) 100%)",
          }}
        >
          {/* Blur'un görünmesi için arka plan dokusu */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse 60% 80% at 30% 50%, rgba(194,168,130,0.18) 0%, transparent 60%), radial-gradient(ellipse 50% 60% at 75% 40%, rgba(244,240,232,0.1) 0%, transparent 55%)",
          }} />
          {/* Blurlu kutu — merkez */}
          <div
            style={{
              border: "1.5px solid rgba(244,240,232,0.25)",
              backdropFilter: "blur(24px) saturate(1.4)",
              WebkitBackdropFilter: "blur(24px) saturate(1.4)",
              backgroundColor: "rgba(244,240,232,0.07)",
              padding: "clamp(1.6rem, 3vw, 2.5rem) clamp(2.8rem, 5.5vw, 5.5rem)",
              display: "flex",
              alignItems: "baseline",
              gap: "clamp(0.6rem, 1.5vw, 1.2rem)",
            }}
          >
            {/* Kelime 1 */}
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "clamp(2rem, 4.5vw, 4rem)",
                fontWeight: 300,
                lineHeight: 1,
                letterSpacing: "-0.01em",
                color: "rgba(244,240,232,0.75)",
              }}
            >
              Zanaat
            </span>
            {/* Kelime 2 — display, light italic */}
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "clamp(2rem, 4.5vw, 4rem)",
                fontWeight: 300,
                lineHeight: 1,
                letterSpacing: "-0.01em",
                color: "rgba(244,240,232,0.92)",
              }}
            >
              & lezzet.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Bölüm — sağ görsel + sol metin ────────────────────────── */
function BolumSagGorsel() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const img  = ref.current!.querySelector(".hk-img");
    const text = ref.current!.querySelectorAll(".hk-txt");
    gsap.from(img,  { x: 60, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 78%" } });
    gsap.from(text, { y: 32, opacity: 0, duration: 0.95, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 72%" } });
  }, { scope: ref });

  return (
    <section
      ref={ref}
      className="py-24 md:py-36 px-6"
      style={{ backgroundColor: "var(--light)" }}
    >
      <div className="container mx-auto max-w-6xl flex flex-col lg:flex-row-reverse items-center gap-14 lg:gap-20">

        {/* Sağ: görsel */}
        <div
          className="hk-img relative flex-shrink-0 overflow-hidden rounded-3xl w-full lg:w-auto"
          style={{ width: "clamp(280px, 38vw, 480px)", height: "clamp(340px, 48vw, 600px)" }}
        >
          <Image src="/hakkimizda/img2.jpg" alt="Arome Ankara Mutfak" fill className="object-cover" />
        </div>

        {/* Sol: metin */}
        <div className="flex-1 flex flex-col gap-6">
          <p
            className="hk-txt text-[10px] tracking-[0.5em] uppercase font-bold"
            style={{ fontFamily: "var(--font-sans)", color: "var(--primary)" }}
          >
            FELSEFEMİZ
          </p>

          {/* Büyük başlık — büyük display numerik vurgulu varyant */}
          <h2
            className="hk-txt"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--ink)",
              fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
              fontWeight: 300,
              lineHeight: 1.08,
            }}
          >
            İyi malzeme,
            <br />
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
              kusursuz teknik.
            </em>
          </h2>

          {/* İnce ayraç */}
          <div
            className="hk-txt"
            style={{ width: 40, height: 1, backgroundColor: "var(--accent)" }}
          />

          {/* Blok alıntı — farklı tipografi tonu */}
          <blockquote
            className="hk-txt"
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(1.1rem, 1.6vw, 1.4rem)",
              fontWeight: 300,
              color: "var(--ink)",
              lineHeight: 1.55,
              borderLeft: "2px solid var(--accent)",
              paddingLeft: "1.25rem",
              margin: 0,
            }}
          >
            "İyi bir fırıncı hamura hükmetmez; hamurun dilinden anlar, mayanın ritmine ayak uydurur ve ateşe saygı duyar."
          </blockquote>

          {/* Paragraf — farklı vurgu kombinasyonu */}
          <div
            className="hk-txt"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--muted)",
              fontSize: "clamp(0.95rem, 1.1vw, 1.08rem)",
              lineHeight: 1.85,
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
            }}
          >
            <p>
              Tezgâhımızda yer alan her lezzet,{" "}
              <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "1.1em", color: "var(--ink)" }}>
                doğallık ve tazelik
              </span>{" "}
              ilkesiyle yoğrulur. Göz boyayan yapay tatlandırıcılar yerine mevsiminde toplanmış gerçek meyveler, elenmiş en saf unlar ve ustalık kullanırız.
            </p>
            <p>
              <strong style={{ color: "var(--ink)", fontWeight: 700 }}>Elle açılan incecik milföy katmanları</strong>{" "}
              fırınla buluştuğunda duyulan o çıtırtı, sadece bir ses değil; Arome mutfağının kaliteye attığı sarsılmaz imzasıdır.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─── Sayfa ─────────────────────────────────────────────────── */
export default function HakkimizdaSayfasi() {
  return (
    <div style={{ backgroundColor: "var(--light)" }}>
      <Navbar />

      {/* Sayfa başlığı */}
      <section
        className="flex flex-col items-center text-center px-6"
        style={{ paddingTop: "clamp(6rem, 10vw, 8rem)", paddingBottom: "clamp(2rem, 4vw, 3rem)" }}
      >
        <p
          className="text-[10px] tracking-[0.5em] uppercase font-bold mb-3"
          style={{ fontFamily: "var(--font-sans)", color: "var(--primary)", opacity: 0.6 }}
        >
          {/* Marka adı */}
          AROME ANKARA
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--ink)",
            fontSize: "clamp(3.5rem, 8vw, 7rem)",
            fontWeight: 300,
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            marginBottom: "1.5rem",
          }}
        >
          Bizim{" "}
          <em style={{ fontStyle: "italic", color: "var(--primary)" }}>hikâyemiz</em>
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            color: "var(--muted)",
            fontSize: "clamp(0.95rem, 1.2vw, 1.1rem)",
            lineHeight: 1.75,
            maxWidth: "520px",
          }}
        >
          Sabırla mayalanan hamur, saf tereyağı ve fırından yükselen taze sıcak kokuyla yazılan bir zanaat tutkusu.
        </p>
      </section>

      {/* Sol görsel + sağ metin */}
      <BolumSolGorsel />

      {/* Tam genişlik görsel şeridi */}
      <TamGorselSeridi />

      {/* Sağ görsel + sol metin */}
      <BolumSagGorsel />

      <Footer />
    </div>
  );
}
