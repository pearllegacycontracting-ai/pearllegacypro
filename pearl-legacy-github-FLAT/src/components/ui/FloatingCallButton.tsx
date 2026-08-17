import { siteConfig } from "@/data/site";

export default function FloatingCallButton() {
  const digits = siteConfig.phone.replace(/[^0-9]/g, "");

  return (
    <a
      href={`tel:${digits}`}
      aria-label={`Call Pearl Legacy at ${siteConfig.phone}`}
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-gold text-matte-black shadow-lg shadow-black/40 pl-4 pr-4 py-4 hover:pr-6 transition-all duration-300 ease-elegant"
    >
      <span className="relative flex h-6 w-6 flex-shrink-0 items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-matte-black/25 animate-ping" />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="relative h-5 w-5"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold tracking-wide transition-all duration-300 ease-elegant group-hover:max-w-[140px]">
        {siteConfig.phone}
      </span>
    </a>
  );
}
