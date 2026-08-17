import Link from "next/link";
import Image from "next/image";
import { mainNav, services, siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-matte-black text-clean-white">
      <div className="mx-auto max-w-content px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1.1fr] gap-14">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/brand/pearl-legacy-monogram.png"
                alt="Pearl Legacy crest"
                width={884}
                height={552}
                className="h-11 w-auto object-contain"
              />
              <span className="font-signature tracking-[0.18em] text-xl">
                PEARL LEGACY
              </span>
            </div>
            <p className="mt-5 text-soft-gray/80 text-sm leading-relaxed max-w-xs">
              General contracting and home renovations for Toronto and the
              GTA. Built to last. Built as a legacy.
            </p>
            <div className="mt-6 gold-rule" />
          </div>

          <div>
            <p className="eyebrow text-gold mb-5">Explore</p>
            <ul className="space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-soft-gray/85 hover:text-gold transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold mb-5">Services</p>
            <ul className="space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-sm text-soft-gray/85 hover:text-gold transition-colors duration-300"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold mb-5">Contact</p>
            <ul className="space-y-3 text-sm text-soft-gray/85">
              <li>{siteConfig.serviceArea}</li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^0-9]/g, "")}`}
                  className="hover:text-gold transition-colors duration-300"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-gold transition-colors duration-300"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <Link
              href="/free-estimate"
              className="mt-6 inline-flex px-6 py-3 border border-gold text-gold text-sm tracking-wide hover:bg-gold hover:text-matte-black transition-all duration-300"
            >
              Request a Free Estimate
            </Link>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-clean-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-soft-gray/60">
            &copy; {new Date().getFullYear()} Pearl Legacy General
            Contracting. All rights reserved. &middot;{" "}
            <Link href="/privacy-policy" className="hover:text-gold transition-colors duration-300">
              Privacy Policy
            </Link>
          </p>
          <p className="text-xs text-soft-gray/60 italic font-display">
            Every detail we build today becomes part of the legacy we leave
            tomorrow.
          </p>
        </div>
      </div>
    </footer>
  );
}
