type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div
      className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow ? (
        <div
          className={`flex items-center gap-3 mb-5 ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span className="gold-rule animate-line-grow" />
          <span
            className={`eyebrow ${dark ? "text-gold" : "text-gold-dark"}`}
          >
            {eyebrow}
          </span>
        </div>
      ) : null}
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.15] text-balance ${
          dark ? "text-clean-white" : "text-matte-black"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 text-base md:text-[1.05rem] leading-relaxed ${
            dark ? "text-soft-gray" : "text-charcoal/75"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
