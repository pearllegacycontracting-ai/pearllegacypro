import Link from "next/link";
import ServiceImage from "@/components/sections/ServiceImage";
import { Service } from "@/data/site";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <div
      id={service.slug}
      className="group flex flex-col bg-clean-white border border-charcoal/10 hover:border-gold/50 transition-colors duration-500"
    >
      <ServiceImage
        imageSlug={service.image}
        label={service.title}
        ratio="aspect-[5/4]"
        className="grayscale-[0.15] group-hover:grayscale-0 transition-all duration-700"
      />
      <div className="p-7 flex flex-col flex-1">
        <h3 className="text-xl font-display mb-3">{service.title}</h3>
        <p className="text-sm leading-relaxed text-charcoal/70 flex-1">
          {service.short}
        </p>
        <div className="mt-6 flex items-center gap-5 pt-5 border-t border-charcoal/10">
          <Link
            href="/free-estimate"
            className="text-sm font-semibold text-gold-dark hover:text-gold tracking-wide transition-colors"
          >
            Request a Free Estimate
          </Link>
          <Link
            href={`/services#${service.slug}`}
            className="text-sm text-charcoal/60 hover:text-matte-black tracking-wide transition-colors"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}
