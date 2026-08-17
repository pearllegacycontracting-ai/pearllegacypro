import Image from "next/image";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { realServiceImages, realServiceImageAlt } from "@/data/site";

type ServiceImageProps = {
  imageSlug: string;
  label: string;
  ratio?: string;
  className?: string;
};

export default function ServiceImage({
  imageSlug,
  label,
  ratio = "aspect-[5/4]",
  className = "",
}: ServiceImageProps) {
  const src = realServiceImages[imageSlug];

  if (!src) {
    return <PlaceholderImage label={label} ratio={ratio} className={className} />;
  }

  const alt = realServiceImageAlt[imageSlug] ?? label;

  return (
    <div className={`relative overflow-hidden corner-frame ${ratio} ${className}`}>
      <span className="cf-tr absolute" />
      <span className="cf-bl absolute" />
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}
