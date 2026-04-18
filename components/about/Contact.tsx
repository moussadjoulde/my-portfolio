import { ExternalLink, Link2, Mail } from "lucide-react";

export default function Contact() {
    return (
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid rgba(224,123,57,0.2)",
            borderRadius: 20,
            padding: 36,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <h2 className="font-display" style={{ fontSize: 36, marginBottom: 8 }}>
              Travaillons ensemble
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
              Ouvert aux projets, collaborations et opportunités.
            </p>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              { icon: <Mail size={15} />, label: "Email", href: "mailto:moussa@example.com" },
              { icon: <ExternalLink size={15} />, label: "GitHub", href: "https://github.com" },
              { icon: <Link2 size={15} />, label: "LinkedIn", href: "https://linkedin.com" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                style={{ textDecoration: "none" }}
              >
                {s.icon} {s.label}
              </a>
            ))}
          </div>
        </div>
    )
}