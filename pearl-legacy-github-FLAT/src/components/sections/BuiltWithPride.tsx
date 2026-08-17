import SectionHeading from "@/components/ui/SectionHeading";
import PortfolioCard from "@/components/sections/PortfolioCard";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { portfolioProjects } from "@/data/site";

export default function BuiltWithPride() {
  const featured = portfolioProjects.slice(0, 6);
  return (
    <section className="bg-clean-white py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Proof, Not Promises"
            title="Built With Pride"
            intro="A company can describe its standards, but the work should speak for itself. Explore examples of renovations, finishes, and spaces completed with care, precision, and pride."
            align="center"
            className="mx-auto"
          />
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {featured.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 90}>
              <PortfolioCard project={project} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={200}>
          <div className="mt-14 flex justify-center">
            <Button href="/portfolio" variant="secondary">
              View Our Work
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
