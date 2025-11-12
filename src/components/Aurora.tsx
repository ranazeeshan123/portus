import React from "react";

type Variant = "home" | "about" | "services";
type Intensity = "subtle" | "bold";

type AuroraProps = {
  variant?: Variant;
  intensity?: Intensity;
  className?: string;
};

const COLORS: Record<Variant, string[]> = {
  home: ["#00D8FF", "#5BC8FF", "#1F4FFF"],
  about: ["#5EA2FF", "#6FF0FF", "#3D64FF"],
  services: ["#42E3FF", "#6EA8FF", "#2B5BFF"],
};

export default function Aurora({
  variant = "home",
  intensity = "bold",
  className = "",
}: AuroraProps) {
  const [c1, c2, c3] = COLORS[variant];
  const scale = intensity === "bold" ? 1 : 0.75;

  return (
    <div className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}>
      {/* Base soft gradient wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_10%,rgba(30,41,59,0.05),rgba(0,0,0,0))]" />

      {/* Aurora layers */}
      <div
        className="aurora-layer absolute -top-1/3 -left-1/3 blur-3xl"
        style={{
          width: `${900 * scale}px`,
          height: `${900 * scale}px`,
          background: `conic-gradient(from 120deg, ${c1}, transparent 55%)`,
          opacity: 0.6,
          animationDuration: "24s",
        }}
      />
      <div
        className="aurora-layer absolute -bottom-1/4 -right-1/4 blur-3xl"
        style={{
          width: `${820 * scale}px`,
          height: `${820 * scale}px`,
          background: `conic-gradient(from -60deg, ${c2}, transparent 60%)`,
          opacity: 0.55,
          animationDuration: "28s",
        }}
      />
      <div
        className="aurora-layer absolute top-1/4 right-1/3 blur-3xl"
        style={{
          width: `${700 * scale}px`,
          height: `${700 * scale}px`,
          background: `conic-gradient(from 210deg, ${c3}, transparent 65%)`,
          opacity: 0.50,
          animationDuration: "32s",
        }}
      />

      {/* Subtle grid lines for depth */}
      <div className="absolute inset-0 grid-lines opacity-[0.08]" />
    </div>
  );
}

