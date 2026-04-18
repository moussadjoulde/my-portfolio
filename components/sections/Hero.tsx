import { ORBIT_CARDS } from "@/lib/mock-data/orbits";
import { ArrowRight, ChevronRight, Link } from "lucide-react";

export default function Hero() {
    return(
        <section
        style={{
          position: "relative",
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
          padding: "80px 48px 60px",
          overflow: "hidden",
        }}
      >
        {/* Radial glow */}
        <div style={{
          position: "absolute", top: "10%", left: "38%",
          width: 600, height: 600, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(224,123,57,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Left content */}
        <div style={{ flex: 1, maxWidth: 520, zIndex: 1 }}>
          <div className="pill anim-fade-in" style={{ marginBottom: 28 }}>
            <span className="dot" />
            Disponible pour une alternance / stage
          </div>

          <h1
            className="font-display anim-fade-up d1"
            style={{
              fontSize: "clamp(72px, 10vw, 120px)",
              lineHeight: 0.92,
              marginBottom: 16,
              color: "var(--text)",
            }}
          >
            Bonjour,<br />
            <span style={{ color: "var(--accent)" }}>Je suis</span>
          </h1>

          {/* Huge name */}
          <div
            className="font-display anim-fade-up d2"
            style={{
              fontSize: "clamp(80px, 14vw, 130px)",
              lineHeight: 0.88,
              marginBottom: 32,
              background: "linear-gradient(130deg, var(--text) 40%, rgba(240,237,232,0.35))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Moussa
          </div>

          <p
            className="anim-fade-up d3"
            style={{
              fontSize: "1.05rem",
              color: "var(--muted)",
              lineHeight: 1.65,
              maxWidth: 420,
              marginBottom: 36,
            }}
          >
            Étudiant développeur web full-stack. Mon objectif&nbsp;: maîtriser l'écosystème
            JavaScript moderne pour construire des produits qui ont de l'impact — rapides,
            accessibles et bien designés.
          </p>

          <div className="anim-fade-up d4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/about" className="btn-primary" style={{ textDecoration: "none" }}>
              Me découvrir <ArrowRight size={15} />
            </Link>
            <a
              href="#techs"
              className="btn-ghost"
            >
              Mes technos <ChevronRight size={15} />
            </a>
          </div>

          {/* Stats row */}
          <div
            className="anim-fade-up d5"
            style={{
              display: "flex",
              gap: 32,
              marginTop: 52,
              paddingTop: 32,
              borderTop: "1px solid var(--border)",
            }}
          >
            {[
              { val: "10+", label: "Technos à apprendre" },
              { val: "3",   label: "Projets en cours" },
              { val: "1",   label: "Startup (SmarTrack)" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display" style={{ fontSize: 36, color: "var(--text)" }}>
                  {s.val}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — orbital arc */}
        <div
          style={{
            position: "absolute",
            right: "-40px",
            top: "50%",
            transform: "translateY(-50%)",
            width: 520,
            height: 520,
          }}
          className="anim-fade-in d3 hidden-sm"
        >
          {/* Arc track */}
          <svg
            width="520" height="520"
            viewBox="0 0 520 520"
            style={{ position: "absolute", inset: 0, opacity: 0.15 }}
          >
            <path
              d="M 260 480 A 240 240 0 0 1 20 260 A 240 240 0 0 1 260 20"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
          </svg>

          {ORBIT_CARDS.map((c, i) => {
            const rad = (c.angle * Math.PI) / 180;
            const cx = 260 + c.r * Math.cos(rad);
            const cy = 260 + c.r * Math.sin(rad);
            return (
              <div
                key={c.label}
                className={`anim-fade-in d${i + 1}`}
                style={{
                  position: "absolute",
                  left: cx - 32,
                  top: cy - 20,
                  padding: "8px 16px",
                  borderRadius: 10,
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: "var(--accent-light)",
                  whiteSpace: "nowrap",
                  backdropFilter: "blur(8px)",
                }}
              >
                {c.label}
              </div>
            );
          })}

          {/* Center avatar placeholder */}
          <div style={{
            position: "absolute",
            left: "50%", top: "50%",
            transform: "translate(-50%,-50%)",
            width: 180, height: 180,
            borderRadius: "50%",
            background: "linear-gradient(135deg, var(--surface-2), var(--surface))",
            border: "2px solid var(--border)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 72,
          }}>
            🧑‍💻
          </div>
        </div>

        <style>{`
          @media(max-width:900px){.hidden-sm{display:none!important;}}
        `}</style>
      </section>
    );
}