export default function Bio() {
    return (
         <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 20,
            padding: 36,
            marginBottom: 48,
          }}
        >
          <h2 className="font-display" style={{ fontSize: 32, marginBottom: 20, color: "var(--accent)" }}>
            Ma biographie
          </h2>

          <p style={{ color: "var(--muted)", lineHeight: 1.75, fontSize: "1rem", marginBottom: 16 }}>
            Je m'appelle <strong style={{ color: "var(--text)" }}>Moussa Djouldé</strong>, développeur web
            en formation basé à Conakry, en Guinée. Passionné par la technologie depuis mes débuts en
            informatique, j'ai rapidement été attiré par le développement web — sa capacité à créer
            des interfaces qui touchent des milliers d'utilisateurs me fascine.
          </p>

          <p style={{ color: "var(--muted)", lineHeight: 1.75, fontSize: "1rem", marginBottom: 16 }}>
            Aujourd'hui co-développeur chez <strong style={{ color: "var(--text)" }}>SmarTrack SARL</strong>,
            une startup agritech guinéenne, je contribue à la création d'une plateforme web pour des
            colliers intelligents destinés au suivi de bétail. Ce projet m'a permis de confronter mes
            connaissances académiques à la réalité du terrain : livraisons, contraintes techniques,
            travail en équipe et communication avec des associés.
          </p>

          <p style={{ color: "var(--muted)", lineHeight: 1.75, fontSize: "1rem" }}>
            Mon ambition ? Devenir un développeur full-stack accompli, capable de concevoir des produits
            numériques qui répondent aux véritables défis de l'Afrique. Je crois que la technologie,
            quand elle est bien pensée et bien faite, peut transformer des vies — et c'est ce qui me
            pousse à coder chaque jour.
          </p>
        </div>
    )
}