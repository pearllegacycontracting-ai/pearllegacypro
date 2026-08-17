import { Testimonial } from "@/data/site";

function Star() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#C8A96B">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
    </svg>
  );
}

export default function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  return (
    <div className="bg-charcoal border border-gold/15 p-8 flex flex-col h-full">
      <div className="flex gap-1 mb-5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} />
        ))}
      </div>
      <p className="text-pearl-white/90 leading-relaxed text-[0.95rem] flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-6 pt-5 border-t border-clean-white/10">
        <p className="text-clean-white text-sm font-semibold">
          {testimonial.author}
        </p>
        <p className="text-soft-gray/60 text-xs mt-1 tracking-wide">
          {testimonial.location} &middot; {testimonial.project}
        </p>
      </div>
    </div>
  );
}
