"use client";

export default function AraYazi() {
  return (
    <section
      style={{
        backgroundColor: "rgba(74, 52, 35, 1)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 4vw, 4rem)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontWeight: 300,
          fontSize: "clamp(1.8rem, 4.5vw, 4rem)",
          color: "var(--light)",
          lineHeight: 1.25,
          letterSpacing: "-0.01em",
          maxWidth: "1300px",
          textAlign: "center",
          opacity: 0.88,
        }}
      >
        "İyi bir kruvasan tesadüf değildir; zamanın, sabrın ve gerçek tereyağının kusursuz bir eseridir."
      </p>
    </section>
  );
}
