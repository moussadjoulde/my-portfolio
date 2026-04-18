import { TESTIMONIALS } from "@/lib/mock-data/testimonials";
import { Stars } from "lucide-react";

export default function Formations() {
    return (
        <section style={{ padding: "100px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p className="font-mono" style={{ fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.15em", marginBottom: 12 }}>
              <span>//</span> TÉMOIGNAGES
            </p>
            <h2 className="font-display" style={{ fontSize: "clamp(42px,5vw,68px)", lineHeight: 0.95 }}>
              Ce qu'ils disent<br />
              <span style={{ color: "var(--accent)" }}>de moi</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: 20 }}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="card" style={{ padding: 28 }}>
                <Stars n={t.stars} />
                <p style={{ color: "var(--muted)", lineHeight: 1.65, fontSize: "0.9rem", margin: "16px 0 20px" }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--accent), var(--accent-light))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, fontSize: "0.85rem", color: "#fff",
                  }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{t.name}</div>
                    <div style={{ color: "var(--muted)", fontSize: "0.75rem" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}