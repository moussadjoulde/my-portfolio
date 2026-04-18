import { TIMELINE } from "@/lib/mock-data/about";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Timeline() {
    return (
        <div style={{ marginBottom: 56 }}>
          <h2 className="font-display" style={{ fontSize: 36, marginBottom: 32 }}>
            Mon parcours
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {TIMELINE.map((item, i) => (
              <div
                key={item.title}
                style={{ display: "flex", gap: 24, position: "relative" }}
              >
                {/* Line */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: item.type === "work" ? "var(--accent-dim)" : "rgba(255,255,255,0.05)",
                      border: `1px solid ${item.type === "work" ? "rgba(224,123,57,0.3)" : "var(--border)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: item.type === "work" ? "var(--accent)" : "var(--muted)",
                      flexShrink: 0,
                    }}
                  >
                    {item.type === "work"
                      ? <Briefcase size={14} />
                      : <GraduationCap size={14} />}
                  </div>
                  {i < TIMELINE.length - 1 && (
                    <div style={{ width: 1, flex: 1, background: "var(--border)", margin: "4px 0" }} />
                  )}
                </div>

                {/* Content */}
                <div style={{ paddingBottom: i < TIMELINE.length - 1 ? 32 : 0 }}>
                  <p className="font-mono" style={{ fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: 6 }}>
                    {item.year}
                  </p>
                  <h3 style={{ fontWeight: 600, fontSize: "1rem", marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
    )
}