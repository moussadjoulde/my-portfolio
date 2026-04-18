import { MARQUEE_ITEMS } from "@/lib/mock-data/marquee";

export default function Formations() {
    return (
        <div
        style={{
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          background: "var(--surface)",
          padding: "14px 0",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", gap: 48, whiteSpace: "nowrap" }} className="anim-marquee">
          {MARQUEE_ITEMS.map((item, i) => (
            <span
              key={i}
              className="font-display"
              style={{
                fontSize: "1.15rem",
                color: i % 3 === 0 ? "var(--accent)" : "var(--muted)",
                letterSpacing: "0.05em",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    );
}