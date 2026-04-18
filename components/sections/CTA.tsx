import { ArrowRight, Link } from "lucide-react";

export default function Formations() {
    return(
        <section style={{ padding: "80px 48px 100px" }}>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            borderRadius: 24,
            background: "var(--surface)",
            border: "1px solid var(--border)",
            padding: "64px 56px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 32,
            flexWrap: "wrap",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Glow */}
          <div style={{
            position: "absolute", top: -80, right: -80,
            width: 320, height: 320, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(224,123,57,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative" }}>
            <h2 className="font-display" style={{ fontSize: "clamp(36px,4vw,58px)", lineHeight: 1, marginBottom: 12 }}>
              Créons quelque chose<br />
              <span style={{ color: "var(--accent)" }}>d'exceptionnel</span>
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "0.95rem", maxWidth: 400 }}>
              Collaborons pour construire une expérience digitale remarquable.
            </p>
          </div>

          <div style={{ display: "flex", gap: 12, position: "relative" }}>
            <Link href="/about" className="btn-primary" style={{ textDecoration: "none" }}>
              Me contacter <ArrowRight size={15} />
            </Link>
            <Link href="/about" className="btn-ghost" style={{ textDecoration: "none" }}>
              En savoir plus
            </Link>
          </div>
        </div>
      </section>
    );
}