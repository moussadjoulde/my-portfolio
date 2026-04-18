export default function Formations() {
    return (
        <section style={{ padding: "100px 48px", position: "relative" }} id="objectif">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            {/* Left */}
            <div>
              <p className="font-mono" style={{ fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.15em", marginBottom: 16 }}>
                <span>//</span> OBJECTIF DE FORMATION
              </p>
              <h2
                className="font-display"
                style={{ fontSize: "clamp(48px,6vw,80px)", lineHeight: 0.95, marginBottom: 28 }}
              >
                Construire des{" "}
                <span style={{ color: "var(--accent)" }}>produits</span>{" "}
                qui comptent
              </h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.7, fontSize: "1rem", marginBottom: 28 }}>
                Mon objectif de formation est de devenir un développeur full-stack compétent,
                capable de concevoir, développer et déployer des applications web modernes de A à Z.
                Je veux maîtriser l'écosystème JavaScript (React, Next.js, Node.js) tout en ayant
                de solides bases en bases de données, APIs et infrastructure.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.7, fontSize: "1rem" }}>
                À long terme, je veux contribuer à des projets tech africains et construire
                des solutions qui répondent aux besoins réels du continent.
              </p>
            </div>

            {/* Right — cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { icon: "🎯", title: "Maîtriser React & Next.js", desc: "Construire des interfaces modernes et performantes" },
                { icon: "⚙️", title: "Backend avec Node.js", desc: "APIs RESTful et architecture scalable" },
                { icon: "🗄️", title: "Bases de données", desc: "SQL, NoSQL, ORMs modernes" },
                { icon: "🚀", title: "DevOps de base", desc: "Docker, CI/CD, déploiement cloud" },
              ].map((c) => (
                <div key={c.title} className="card" style={{ padding: 20 }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{c.icon}</div>
                  <div style={{ fontWeight: 600, fontSize: "0.875rem", marginBottom: 6 }}>{c.title}</div>
                  <div style={{ color: "var(--muted)", fontSize: "0.78rem", lineHeight: 1.5 }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @media(max-width:768px){
            #objectif .grid-2{grid-template-columns:1fr!important;}
          }
        `}</style>
      </section>
    );
}