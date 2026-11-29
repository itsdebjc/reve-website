import { useEffect } from "react";
import { Link } from "react-router-dom";
import { setCanonical } from "@/lib/seo";
import renpho50plus from "@/assets/scales/renpho-50plus.jpg";
import renphoElis from "@/assets/scales/renpho-elis1.jpg";

const COLORS = {
  cream: "#FFF7F1",
  "cream-alt": "#FFFCFA",
  "cream-pink": "#FCEEF2",
  ink: "#2A211C",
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
  tier: string;
  headline: string;
  subtext: string;
  why: string;
  url?: string;
  linkLabel?: string;
  image?: string;
  highlight?: boolean;
};

const RECOMMENDED: ScaleEntry[] = [
  {
    name: "RENPHO MorphoScan",
    tier: "★ Tuni's pick",
    highlight: true,
    headline: "Broken down by body part, not just overall",
    subtext: "Reads 50+ metrics including body fat and muscle for your trunk, arms and legs separately, not one number for your whole body.",
    why: "Tracks body fat, muscle and visceral fat, plus changes across your trunk, arms and legs separately. It costs more, but I prefer the extra detail because it gives you and Tuni more to learn from.",
    url: "https://renpho.ca/products/morphoscan-smart-body-scale?variant=46302391533734",
    linkLabel: "View on RENPHO.ca →",
    image: renpho50plus,
  },
];

const BUDGET: ScaleEntry[] = [
  {
    name: "RENPHO Elis 2X",
    tier: "More affordable",
    headline: "One reading for your whole body",
    subtext: "Reads 13 metrics including weight, body fat and muscle, all as one whole body number rather than split out by arm or leg.",
    why: "Reads weight, body fat, muscle and more as one whole body number. A good choice if you don't need the segment by segment breakdown and want to keep the cost down.",
    url: "https://renpho.ca/products/elis-2x-smart-body-scale?variant=45990859767974",
    linkLabel: "View on RENPHO.ca →",
    image: renphoElis,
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
    <main style={{ background: COLORS.cream, color: COLORS.ink, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      `}</style>

      <header style={{ position: "sticky", top: 0, zIndex: 50, background: COLORS.cream, borderBottom: "1px solid rgba(42,33,28,0.07)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "16px 26px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Link to="/bff-coach" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
              <TuniWordmark size={22} />
            </Link>
            <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.13em", textTransform: "uppercase", color: COLORS["muted-gray"] }}>Scale Guide</span>
          </div>
          <Link to="/bff-coach" style={{ fontSize: "13px", fontWeight: 700, color: COLORS.coral, textDecoration: "none" }}>← Back to Tuni</Link>
        </div>
      </header>

      <section style={{ padding: "64px 26px 40px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <span style={{ display: "inline-flex", alignItems: "center", background: "#fff", border: "1px solid rgba(42,33,28,0.08)", color: COLORS.coral, fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "7px 14px", borderRadius: "999px" }}>A body composition scale is optional</span>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em", margin: "18px 0 0" }}>The body composition scales I recommend</h1>
          <p style={{ fontSize: "18px", lineHeight: 1.6, color: COLORS["body-text"], margin: "18px 0 0" }}>Tuni works without one. But a body composition scale shows you what's changing beyond the number on the scale, body fat, muscle and more, so you and Tuni have more to work with week to week. Here are the two I recommend.</p>
        </div>
      </section>

      <section style={{ padding: "0 26px 80px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {BUDGET.map((s) => (
              <ScaleCard key={s.name} s={s} />
            ))}
            {RECOMMENDED.map((s) => (
              <ScaleCard key={s.name} s={s} />
            ))}
          </div>

          <div style={{ background: "#fff", borderRadius: "20px", padding: "26px 30px", marginTop: "32px", textAlign: "center" }}>
            <p style={{ fontSize: "15px", lineHeight: 1.5, color: COLORS["body-text"], margin: 0 }}>Have a body composition scale that is not on this list?</p>
            <p style={{ fontSize: "15px", lineHeight: 1.5, color: COLORS["body-text"], margin: "4px 0 0" }}>Email <a href="mailto:hi@itstuni.com" style={{ color: COLORS.coral, textDecoration: "underline" }}>hi@itstuni.com</a> and Deb will check if it works with Tuni.</p>
          </div>
          <p style={{ fontSize: "13px", color: COLORS["muted-gray"], marginTop: "4px" }}>Prices and models change often, so we link straight to each brand's own site instead of listing prices here.</p>
        </div>
      </section>
    </main>
  );
};

const ScaleCard = ({ s }: { s: ScaleEntry }) => (
  <div style={{ background: "#fff", borderRadius: "20px", padding: "28px 30px", boxShadow: "0 8px 20px rgba(42,33,28,0.06)" }}>
    <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, fontSize: "20px", margin: 0 }}>{s.headline}</h2>
    <p style={{ fontSize: "14px", color: COLORS["muted-gray"], margin: "4px 0 0" }}>{s.subtext}</p>
    <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap", marginTop: "22px", paddingTop: "22px", borderTop: "1px solid rgba(42,33,28,0.08)" }}>
      {s.image && (
        <div style={{ flexShrink: 0 }}>
          <img src={s.image} alt={s.name} style={{ width: "140px", height: "140px", objectFit: "contain", background: COLORS["cream-alt"], borderRadius: "16px", padding: "10px" }} />
        </div>
      )}
      <div style={{ flex: "1 1 280px" }}>
        <span
          style={
            s.highlight
              ? { display: "inline-block", fontSize: "13px", fontWeight: 800, letterSpacing: "0.04em", color: "#fff", background: `linear-gradient(135deg, ${COLORS.coral}, ${COLORS.pink})`, padding: "7px 16px", borderRadius: "999px" }
              : { display: "inline-block", fontSize: "13px", fontWeight: 800, letterSpacing: "0.04em", color: COLORS.pink, background: COLORS["cream-pink"], border: `1.5px solid ${COLORS.pink}`, padding: "7px 16px", borderRadius: "999px" }
          }
        >
          {s.tier}
        </span>
        <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, fontSize: "22px", margin: "10px 0 8px" }}>{s.name}</div>
        <p style={{ fontSize: "15px", lineHeight: 1.5, color: COLORS["body-text"], margin: 0, maxWidth: "440px" }}>{s.why}</p>
      </div>
      {s.url ? (
        <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ flexShrink: 0, fontSize: "15px", fontWeight: 700, color: "#fff", background: `linear-gradient(135deg, ${COLORS.coral}, ${COLORS.pink})`, padding: "13px 24px", borderRadius: "999px", textDecoration: "none" }}>{s.linkLabel ?? "View product →"}</a>
      ) : (
        <span style={{ flexShrink: 0, fontSize: "13px", fontWeight: 700, color: COLORS["muted-gray"], border: "1.5px dashed rgba(42,33,28,0.2)", padding: "12px 20px", borderRadius: "999px" }}>Link needed</span>
      )}
    </div>
  </div>
);

export default TuniScalesPage;
