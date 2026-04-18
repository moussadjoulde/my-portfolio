import Bio from "@/components/about/Bio";
import Hero from "@/components/about/Hero";
import Interests from "@/components/about/Interests";
import Timeline from "@/components/about/Timeline";
import Contact from "@/components/about/Contact";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";


export default function About() {
  return (
    <div style={{ minHeight: "100vh", padding: "60px 48px 100px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>

        {/* Back link */}
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "var(--muted)",
            textDecoration: "none",
            fontSize: "0.875rem",
            marginBottom: 56,
            transition: "color .2s",
          }}
        >
          <ArrowLeft size={15} /> Retour à l'accueil
        </Link>

        {/* ── HERO ── */}
        <Hero />

        {/* ── BIO ── */}
        <Bio />

        {/* ── TIMELINE ── */}
        <Timeline />

        {/* ── INTERESTS ── */}
        <Interests />

        {/* ── CONTACT ── */}
        <Contact />

      </div>
    </div>
  );
}
