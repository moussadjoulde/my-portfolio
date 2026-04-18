import { MapPin } from "lucide-react";

export default function Hero() {
    return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 48,
            alignItems: "start",
            marginBottom: 64,
          }}
        >
          <div>
            <p
              className="font-mono"
              style={{ fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.15em", marginBottom: 16 }}
            >
              // À PROPOS DE MOI
            </p>

            <h1
              className="font-display"
              style={{ fontSize: "clamp(56px,8vw,96px)", lineHeight: 0.9, marginBottom: 24 }}
            >
              Moussa<br />
              <span style={{ color: "var(--accent)" }}>Djouldé</span>
            </h1>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 28 }}>
              <MapPin size={14} style={{ color: "var(--accent)" }} />
              <span style={{ color: "var(--muted)", fontSize: "0.875rem" }}>Conakry, Guinée</span>
            </div>

            <div className="pill" style={{ display: "inline-flex", marginBottom: 32 }}>
              <span className="dot" />
              Disponible pour stage / alternance
            </div>
          </div>

          {/* Avatar */}
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: 24,
              background: "linear-gradient(135deg, var(--surface-2), var(--surface))",
              border: "2px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 64,
              flexShrink: 0,
            }}
          >
            🧑‍💻
          </div>
        </div>
    )
}