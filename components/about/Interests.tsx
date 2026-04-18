import { INTERESTS } from "@/lib/mock-data/about";

export default function Interests() {
    return (
        <div style={{ marginBottom: 56 }}>
          <h2 className="font-display" style={{ fontSize: 36, marginBottom: 28 }}>
            Centres d'intérêt
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {INTERESTS.map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 18px",
                  borderRadius: 12,
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  fontSize: "0.875rem",
                }}
              >
                <span style={{ fontSize: 18 }}>{item.icon}</span>
                <span style={{ fontWeight: 500 }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
    )
}