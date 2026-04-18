"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Accueil", href: "/" },
  { label: "À Propos",  href: "/about" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 24px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(13,13,13,0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 18,
            color: "#fff",
          }}
        >
          M
        </span>
        <span
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.78rem",
            color: "var(--muted)",
            letterSpacing: "0.08em",
          }}
        >
          moussa.dev
        </span>
      </Link>

      {/* Desktop nav */}
      <nav style={{ display: "flex", alignItems: "center", gap: 8 }} className="hidden-mobile">
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                padding: "6px 16px",
                borderRadius: 999,
                fontSize: "0.875rem",
                fontWeight: 500,
                textDecoration: "none",
                color: active ? "var(--text)" : "var(--muted)",
                background: active ? "rgba(255,255,255,0.07)" : "transparent",
                border: active ? "1px solid var(--border)" : "1px solid transparent",
                transition: "all .2s",
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* CTA */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }} className="hidden-mobile">
        <Link href="/about" className="btn-primary" style={{ textDecoration: "none" }}>
          Me contacter
        </Link>
      </div>

      {/* Mobile burger */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="show-mobile"
        style={{
          background: "none",
          border: "none",
          color: "var(--text)",
          cursor: "pointer",
          padding: 4,
        }}
        aria-label="Menu"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile drawer */}
      {open && (
        <div
          style={{
            position: "fixed",
            top: 64,
            left: 0,
            right: 0,
            background: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                padding: "12px 16px",
                borderRadius: 10,
                fontSize: "0.9rem",
                fontWeight: 500,
                textDecoration: "none",
                color: pathname === link.href ? "var(--accent)" : "var(--text)",
                background: pathname === link.href ? "var(--accent-dim)" : "transparent",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  );
}
