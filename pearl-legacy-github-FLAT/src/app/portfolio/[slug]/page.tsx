import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import FadeIn from "@/components/ui/FadeIn";
import CTASection from "@/components/sections/CTASection";
import PortfolioCard from "@/components/sections/PortfolioCard";
import { portfolioProjects } from "@/data/site";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = portfolioProjects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: `${project.scope} in ${project.location}. A Pearl Legacy case study.`,
    // These case-study pages aren't currently linked from the visible site
    // (the Portfolio page shows a single photo gallery instead). Keep them
    // out of search results until they're intentionally relinked.
    robots: { index: false, follow: false },
  };
}

export default function CaseStudyPage({ params }: Props) {
  const project = portfolioProjects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const related = portfolioProjects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 3);

  return (
    <>
      <section className="bg-matte-black text-clean-white pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <Link
              href="/portfolio"
              className="text-sm text-soft-gray/70 hover:text-gold transition-colors"
            >
              &larr; Back to Portfolio
            </Link>
            <div className="flex items-center gap-3 mt-6 mb-6">
              <span className="gold-rule" />
              <span className="eyebrow text-gold">{project.category}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display leading-tight max-w-2xl text-balance">
              {project.title}
            </h1>
            <p className="mt-4 text-soft-gray/80">{project.location}</p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-pearl-white py-16 md:py-20">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <PlaceholderImage
              label={project.title}
              ratio="aspect-[16/9]"
              className="max-w-none"
            />
          </FadeIn>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-14">
            <FadeIn>
              <div className="space-y-8">
                <div>
                  <p className="eyebrow text-gold-dark mb-2">Scope of Work</p>
                  <p className="text-charcoal/75 leading-relaxed">
                    {project.scope}
                  </p>
                </div>
                <div>
                  <p className="eyebrow text-gold-dark mb-2">Location</p>
                  <p className="text-charcoal/75 leading-relaxed">
                    {project.location}
                  </p>
                </div>
                <div>
                  <p className="eyebrow text-gold-dark mb-2">
                    Service Category
                  </p>
                  <p className="text-charcoal/75 leading-relaxed">
                    {project.category}
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <div className="space-y-10">
                <div>
                  <h2 className="text-2xl font-display mb-3">
                    The Challenge
                  </h2>
                  <p className="text-charcoal/75 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h2 className="text-2xl font-display mb-3">
                    Our Solution
                  </h2>
                  <p className="text-charcoal/75 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
                <div>
                  <h2 className="text-2xl font-display mb-3">
                    The Final Result
                  </h2>
                  <p className="text-charcoal/75 leading-relaxed">
                    {project.result}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {project.testimonial && (
            <FadeIn delay={150}>
              <div className="mt-16 border-l-2 border-gold pl-8 max-w-2xl">
                <p className="font-display italic text-xl leading-relaxed text-matte-black">
                  &ldquo;{project.testimonial.quote}&rdquo;
                </p>
                <p className="mt-4 text-sm text-charcoal/60 tracking-wide">
                  &mdash; {project.testimonial.author}
                </p>
              </div>
            </FadeIn>
          )}

          <FadeIn delay={200}>
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PlaceholderImage label={`${project.title} — Before`} ratio="aspect-[4/3]" />
              <PlaceholderImage label={`${project.title} — After`} ratio="aspect-[4/3]" />
            </div>
          </FadeIn>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-clean-white py-20 md:py-24">
          <div className="mx-auto max-w-content px-6 md:px-10">
            <FadeIn>
              <p className="eyebrow text-gold-dark mb-3">More Like This</p>
              <h2 className="text-3xl font-display mb-10">
                Related Projects
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {related.map((p, i) => (
                <FadeIn key={p.slug} delay={i * 90}>
                  <PortfolioCard project={p} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Ready to Start Your Own Project?"
        body="Every case study began with a conversation about what was possible. Let's talk about your home."
      />
    </>
  );
}
