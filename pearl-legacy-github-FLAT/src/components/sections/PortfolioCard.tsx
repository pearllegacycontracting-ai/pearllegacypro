import Link from "next/link";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { PortfolioProject } from "@/data/site";

export default function PortfolioCard({
  project,
}: {
  project: PortfolioProject;
}) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group block relative overflow-hidden"
    >
      <PlaceholderImage
        label={project.title}
        ratio="aspect-[4/5]"
        className="group-hover:scale-[1.03] transition-transform duration-700 ease-elegant"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-matte-black/85 via-matte-black/10 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-0 left-0 p-6">
        <p className="eyebrow text-gold mb-2">{project.category}</p>
        <h3 className="text-clean-white text-lg font-display leading-snug">
          {project.title}
        </h3>
        <p className="text-soft-gray/80 text-xs mt-1 tracking-wide">
          {project.location}
        </p>
      </div>
    </Link>
  );
}
