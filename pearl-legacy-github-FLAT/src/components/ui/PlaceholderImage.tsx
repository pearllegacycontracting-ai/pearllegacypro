type PlaceholderImageProps = {
  label: string;
  ratio?: string; // tailwind aspect ratio class e.g. "aspect-[4/5]"
  className?: string;
  variant?: "dark" | "light";
  frame?: boolean;
};

export default function PlaceholderImage({
  label,
  ratio = "aspect-[4/5]",
  className = "",
  variant = "dark",
  frame = true,
}: PlaceholderImageProps) {
  const isDark = variant === "dark";
  return (
    <div
      className={`relative overflow-hidden ${ratio} ${className} ${
        frame ? "corner-frame" : ""
      }`}
    >
      {frame && (
        <>
          <span className="cf-tr absolute" />
          <span className="cf-bl absolute" />
        </>
      )}
      <div
        className={`absolute inset-0 ${
          isDark
            ? "bg-gradient-to-br from-charcoal via-matte-black to-charcoal"
            : "bg-gradient-to-br from-soft-gray via-pearl-white to-soft-gray"
        }`}
      />
      {/* blueprint grid texture */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14]"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id={`grid-${label.replace(/\s+/g, "-")}`}
            width="34"
            height="34"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 34 0 L 0 0 0 34"
              fill="none"
              stroke={isDark ? "#C8A96B" : "#0D0D0D"}
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#grid-${label.replace(/\s+/g, "-")})`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
        <span
          className={`h-9 w-9 border ${
            isDark ? "border-gold/50" : "border-matte-black/30"
          } rotate-45`}
        />
        <p
          className={`eyebrow ${
            isDark ? "text-pearl-white/70" : "text-matte-black/60"
          }`}
        >
          {label}
        </p>
        <p
          className={`text-[0.65rem] tracking-widest uppercase font-body ${
            isDark ? "text-gold/70" : "text-gold-dark/80"
          }`}
        >
          Image Placeholder
        </p>
      </div>
    </div>
  );
}
