import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Moussa — Portfolio",
  description: "Développeur web en formation — portfolio personnel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        <main style={{ paddingTop: 64 }}>{children}</main>
      </body>
    </html>
  );
}
