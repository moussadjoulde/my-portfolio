import { TECHS } from "@/lib/mock-data/tech";

export default function Technologies() {
    return (
        <section id="techs" style={{ padding: "100px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56 }}>
            <div>
              <p className="font-mono" style={{ fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.15em", marginBottom: 12 }}>
                <span>//</span> LISTE DES TECHNOLOGIES
              </p>
              <h2 className="font-display" style={{ fontSize: "clamp(42px,5vw,68px)", lineHeight: 0.95 }}>
                Ce que j'apprends<br />
                <span style={{ color: "var(--accent)" }}>& vais maîtriser</span>
              </h2>
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                background: "var(--accent-dim)",
                border: "1px solid rgba(224,123,57,0.2)",
                fontSize: "0.8rem",
                color: "var(--accent-light)",
                fontWeight: 500,
              }}
            >
              {TECHS.length} technologies
            </div>
          </div>

          {/* Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 14,
            }}
          >
            {TECHS.map((t, i) => (
              <div
                key={t.name}
                className="card"
                style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 10 }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ color: "var(--accent)", display: "flex" }}>{t.icon}</div>
                  <span
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      padding: "2px 8px",
                      borderRadius: 999,
                      background: t.status === "En cours"
                        ? "rgba(74,222,128,0.1)"
                        : "rgba(255,255,255,0.04)",
                      color: t.status === "En cours" ? "#4ade80" : "var(--muted)",
                      border: t.status === "En cours"
                        ? "1px solid rgba(74,222,128,0.2)"
                        : "1px solid var(--border)",
                    }}
                  >
                    {t.status}
                  </span>
                </div>
                <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}