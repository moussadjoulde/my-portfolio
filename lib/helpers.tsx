import { Star } from "lucide-react";

export function Stars({ n }: { n: number }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={12} fill="var(--accent)" color="var(--accent)" />
      ))}
    </div>
  );
}