import { MetadataRoute } from "next";
import { siteConfig, services, blogPosts } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/reviews",
    "/blog",
    "/contact",
    "/free-estimate",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
  }));

  const serviceAnchors = services.map((s) => ({
    url: `${siteConfig.url}/services#${s.slug}`,
    lastModified: new Date(),
  }));

  // Note: individual portfolio case-study pages (/portfolio/[slug]) are
  // intentionally excluded here. The Portfolio page currently shows a single
  // "Full Renovations" photo gallery rather than linking to these case
  // studies, so they shouldn't be offered to search engines as indexable
  // pages. Re-add a portfolioRoutes entry here if case studies are relinked.

  const blogRoutes = blogPosts.map((p) => ({
    url: `${siteConfig.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
  }));

  return [...staticRoutes, ...serviceAnchors, ...blogRoutes];
}
