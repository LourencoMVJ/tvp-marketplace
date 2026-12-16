interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/** Logótipo vectorial aproximado a partir do ficheiro de referência. Substituir pelo logótipo oficial. */
export function Logo({ variant = "light", className }: LogoProps) {
  const dark = variant === "dark";
  // Na variante clara, as cores seguem o tema (ver --logo-* em globals.css).
  const markMain = dark ? "#BE9C50" : "var(--logo-main, #171819)";
  const markAccent = dark ? "#D8BC7C" : "var(--logo-accent, #BE9C50)";
  const text = dark ? "#FFFFFF" : "var(--logo-text, #171819)";
  const sub = dark ? "#E8E8E5" : "var(--logo-sub, #222325)";
  return (
    <svg
      viewBox="100 170 2040 440"
      role="img"
      aria-label="The Vision Procurement"
      className={className}
    >
      <polygon points="115,183 260,183 430,485 357,600" style={{ fill: markMain }} />
      <polygon points="421,181 612,181 442,467 402,402 465,270 372,270" style={{ fill: markAccent }} />
      <text x="680" y="425" fontSize="250" fontWeight="800" style={{ fill: text }} fontFamily="var(--font-jakarta), sans-serif">
        THE VISION
      </text>
      <text x="712" y="560" fontSize="108" fontWeight="500" letterSpacing="34" style={{ fill: sub }} fontFamily="var(--font-jakarta), sans-serif">
        PROCUREMENT
      </text>
    </svg>
  );
}
