"use client";

import { useState } from "react";
import PortfolioCard from "@/components/sections/PortfolioCard";
import FullRenovationsGrid from "@/components/sections/FullRenovationsGrid";
import { portfolioCategories, portfolioProjects } from "@/data/site";

export default function PortfolioGallery() {
  const [active, setActive] = useState<string>("All");

  const isFullRenovations = active === "Full Renovations";

  const filtered =
    active === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-12">
        {["All", ...portfolioCategories].map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2.5 text-sm tracking-wide border transition-all duration-300 ${
              active === cat
                ? "bg-gold text-matte-black border-gold"
                : "border-charcoal/20 text-charcoal/70 hover:border-gold hover:text-gold-dark"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {isFullRenovations ? (
        <FullRenovationsGrid />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((project) => (
              <PortfolioCard key={project.slug} project={project} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-charcoal/60 py-16">
              No projects in this category yet &mdash; check back soon.
            </p>
          )}
        </>
      )}
    </div>
  );
}
