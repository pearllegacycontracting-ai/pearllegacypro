"use client";

import Link from "next/link";
import Image from "next/image";
import { mainNav, siteConfig } from "@/data/site";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileNav({ open, onClose }: MobileNavProps) {
  return (
    <div
      className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ease-elegant ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
    >
      <button
        aria-label="Close menu"
        onClick={onClose}
        tabIndex={open ? 0 : -1}
        className="absolute inset-0 bg-matte-black/90 backdrop-blur-sm"
      />
      <div
        className={`absolute top-0 right-0 h-full w-full max-w-sm bg-charcoal border-l border-gold/20 px-8 py-8 flex flex-col transition-transform duration-500 ease-elegant ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-14">
          <span className="flex items-center gap-3">
            <Image
              src="/brand/pearl-legacy-monogram.png"
              alt="Pearl Legacy crest"
              width={884}
              height={552}
              className="h-9 w-auto object-contain"
            />
            <span className="font-signature text-clean-white tracking-[0.18em] text-lg">
              PEARL LEGACY
            </span>
          </span>
          <button
            aria-label="Close menu"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            className="text-clean-white text-3xl leading-none hover:text-gold transition-colors"
          >
            &times;
          </button>
        </div>
        <nav className="flex flex-col gap-6">
          {mainNav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              className="text-2xl font-display text-clean-white hover:text-gold transition-colors duration-300"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-4">
          <Link
            href="/free-estimate"
            tabIndex={open ? 0 : -1}
            className="text-center px-6 py-4 bg-gold text-matte-black font-semibold tracking-wide"
          >
            Request a Free Estimate
          </Link>
          <a
            href={`tel:${siteConfig.phone.replace(/[^0-9]/g, "")}`}
            tabIndex={open ? 0 : -1}
            className="text-center text-soft-gray text-sm tracking-wide"
          >
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
