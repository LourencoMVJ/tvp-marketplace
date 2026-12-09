interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/** Logótipo vectorial aproximado a partir do ficheiro de referência. Substituir pelo logótipo oficial. */
export function Logo({ variant = "light", className }: LogoProps) {
  const dark = variant === "dark";
  const markMain = dark ? "#BE9C50" : "#171819";
  const markAccent = dark ? "#D8BC7C" : "#BE9C50";
  const text = dark ? "#FFFFFF" : "#171819";
  return (
    <svg
      viewBox="100 170 2040 440"
      role="img"
      aria-label="The Vision Procurement"
      className={className}
    >
      <polygon points="115,183 260,183 430,485 357,600" fill={markMain} />
      <polygon points="421,181 612,181 442,467 402,402 465,270 372,270" fill={markAccent} />
      <text x="680" y="425" fontSize="250" fontWeight="800" fill={text} fontFamily="var(--font-jakarta), sans-serif">
        THE VISION
      </text>
      <text x="712" y="560" fontSize="108" fontWeight="500" letterSpacing="34" fill={dark ? "#E8E8E5" : "#222325"} fontFamily="var(--font-jakarta), sans-serif">
        PROCUREMENT
      </text>
    </svg>
  );
}
