import { useEffect } from "react";
import { Link } from "react-router-dom";
import { setCanonical } from "@/lib/seo";
import renpho50plus from "@/assets/scales/renpho-50plus.jpg";
import renphoElis from "@/assets/scales/renpho-elis1.jpg";

const COLORS = {
  cream: "#FFF7F1",
  ink: "#2A211C",
  inkHover: "#55473F",
  coral: "#FF6A4D",
  pink: "#F0508C",
  amber: "#FFA13E",
  "body-text": "#6E5F57",
  "muted-gray": "#9a8b82",
};

const TuniWordmark = ({ size = 23 }: { size?: number }) => (
  <div
    style={{
      display: "flex",
      alignItems: "baseline",
      fontFamily: "'Bricolage Grotesque', sans-serif",
      fontWeight: 800,
      fontSize: size,
      letterSpacing: "-0.03em",
      lineHeight: 1,
    }}
  >
    <span style={{ color: COLORS.coral }}>T</span>
    <span style={{ color: COLORS.pink }}>u</span>
    <span style={{ color: COLORS.amber }}>n</span>
    <span style={{ color: COLORS.coral }}>i</span>
  </div>
);

type ScaleEntry = {
  name: string;
  headline: string;
  why: string;
  url: string;
  linkLabel: string;
  image: string;
  priceBadge: string;
  pick?: boolean;
  precedingLabel?: string;
  theme: {
    background: string;
    border: string;
    badgeBg: string;
    badgeColor: string;
  };
};

const SCALES: ScaleEntry[] = [
  {
    name: "RENPHO MorphoScan",
    headline: "Body part by body part",
    why: "Tracks body fat, muscle and visceral fat, with separate readings for your trunk, arms and legs. You get 50+ measures on the scale and in the free RENPHO MorphoScan app, including body water and bone mass. It costs more, but I prefer the extra detail.",
    url: "https://renpho.ca/products/morphoscan-smart-body-scale?variant=46302391533734",
    linkLabel: "View on RENPHO.ca →",
    image: renpho50plus,
    priceBadge: "Costs more",
    pick: true,
    theme: { background: "#FCE4EC", border: "#F58AB0", badgeBg: "#F58AB0", badgeColor: COLORS.ink },
  },
  {
    name: "RENPHO Elis 2X",
    headline: "Whole body",
    why: "Reads weight, body fat, muscle and more as one whole body number, with 13 measures in the free RENPHO Health app, including body water and bone mass. A good choice if the MorphoScan's price doesn't work for you right now and you want to keep the cost down.",
    url: "https://renpho.ca/products/elis-2x-smart-body-scale?variant=45990859767974",
    linkLabel: "View on RENPHO.ca →",
    image: renphoElis,
    priceBadge: "Costs less",
    precedingLabel: "Want to spend less?",
    theme: { background: "#fff", border: "rgba(42,33,28,0.12)", badgeBg: "#F4EFEA", badgeColor: COLORS["body-text"] },
  },
];

const TuniScalesPage = () => {
  useEffect(() => {
    document.title = "Scale Guide | Tuni";
    const desc = "Tuni works without a scale, but here are the two RENPHO body composition scales I recommend if you want to track body fat and muscle over time.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", desc);
    setCanonical("/bff-coach/scales");
  }, []);

  return (
    <div style={{ background: COLORS.cream, color: COLORS.ink, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      `}</style>

      <header style={{ maxWidth: "760px", margin: "0 auto", padding: "18px 20px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
          <TuniWordmark size={22} />
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", color: COLORS["body-text"] }}>SCALE GUIDE</span>
        </div>
        <Link to="/bff-coach" style={{ display: "flex", alignItems: "center", minHeight: "44px", fontSize: "14px", fontWeight: 700, color: COLORS.ink, textDecoration: "none" }}>← Back to Tuni</Link>
      </header>

      <main style={{ maxWidth: "760px", margin: "0 auto", padding: "24px 20px 64px", display: "flex", flexDirection: "column", gap: "24px" }}>
        <section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <h1 style={{ margin: 0, fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.08, letterSpacing: "-0.02em" }}>Choosing a body composition scale</h1>
          <p style={{ margin: 0, fontSize: "20px", lineHeight: 1.5, fontWeight: 500, color: COLORS.inkHover }}>Your weight is just one number. Your body composition tells a bigger story.</p>
        </section>

        <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.6, color: COLORS.inkHover }}>A scale is optional, but I highly recommend one. Tuni reviews your body composition reports alongside your eating habits to help you understand what's changing over time.</p>

        <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.6, color: COLORS.inkHover }}>Below are two scales I recommend. If your budget allows, I'd go with the MorphoScan. If you prefer to keep things simple, the Elis 2X is a great option.</p>

        <p style={{ margin: 0, fontSize: "14px", fontWeight: 700, lineHeight: 1.5, color: COLORS.ink }}>Prices change often, so check RENPHO and Amazon before you buy.</p>

        {SCALES.map((s) => (
          <div key={s.name} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {s.precedingLabel && (
              <p style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: COLORS["body-text"] }}>{s.precedingLabel}</p>
            )}
            <div style={{ background: s.theme.background, border: `${s.pick ? 2 : 1}px solid ${s.theme.border}`, borderRadius: "20px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                <span style={{ background: s.theme.badgeBg, color: s.theme.badgeColor, borderRadius: "9999px", padding: "6px 16px", fontSize: "13px", fontWeight: 800 }}>{s.priceBadge}</span>
                {s.pick && (
                  <span style={{ border: `1px solid ${COLORS.ink}`, background: "#fff", borderRadius: "9999px", padding: "5px 14px", fontSize: "13px", fontWeight: 700 }}>My pick</span>
                )}
              </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center" }}>
              <img src={s.image} alt={s.name} style={{ flex: "0 1 220px", width: "220px", maxWidth: "100%", height: "200px", objectFit: "contain", background: "#fff", borderRadius: "16px" }} />
              <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ fontSize: "14px", fontWeight: 700 }}>{s.name}</div>
                <h2 style={{ margin: 0, fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, letterSpacing: "-0.02em", fontSize: "28px", lineHeight: 1.15 }}>{s.headline}</h2>
                <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.6 }}>{s.why}</p>
              </div>
            </div>
            <a
              href={s.url}
              rel="noopener"
              target="_blank"
              aria-label={`View ${s.name} on RENPHO.ca`}
              style={{ alignSelf: "flex-start", display: "flex", alignItems: "center", minHeight: "48px", boxSizing: "border-box", padding: "10px 24px", borderRadius: "9999px", background: COLORS.ink, color: "#fff", fontSize: "15px", fontWeight: 700, textDecoration: "none" }}
            >
              {s.linkLabel}
            </a>
            </div>
          </div>
        ))}

        <div style={{ background: "#fff", borderRadius: "20px", padding: "24px 20px", textAlign: "center", fontSize: "15px", lineHeight: 1.8 }}>
          Already have a different body composition scale?<br />
          Email <a href="mailto:hi@itstuni.com" style={{ color: COLORS.ink }}>hi@itstuni.com</a> and Deb will check if it works with Tuni.
        </div>
      </main>
    </div>
  );
};

export default TuniScalesPage;
