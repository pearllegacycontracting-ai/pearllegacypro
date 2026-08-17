"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { mainNav } from "@/data/site";
import MobileNav from "./MobileNav";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-elegant ${
          scrolled
            ? "bg-matte-black/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(200,169,107,0.15)]"
            : "bg-gradient-to-b from-matte-black/70 to-transparent"
        }`}
      >
        <div className="mx-auto max-w-content px-6 md:px-10">
          <div className="flex items-center justify-between h-20 md:h-24">
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/brand/pearl-legacy-monogram.png"
                alt="Pearl Legacy crest"
                width={884}
                height={552}
                priority
                className="h-10 md:h-12 w-auto object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-signature text-clean-white text-lg md:text-xl tracking-[0.18em] group-hover:text-gold transition-colors duration-300">
                  PEARL LEGACY
                </span>
                <span className="hidden md:block text-[0.58rem] tracking-[0.2em] uppercase text-gold/80 mt-1">
                  General Contracting &amp; Renovations
                </span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-7">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm tracking-wide transition-colors duration-300 relative py-2 ${
                    pathname === item.href
                      ? "text-gold"
                      : "text-clean-white/85 hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/free-estimate"
                className="ml-2 inline-flex items-center px-6 py-3 bg-gold text-matte-black text-sm font-semibold tracking-wide hover:bg-gold-light hover:-translate-y-0.5 transition-all duration-300 ease-elegant"
              >
                Request Estimate
              </Link>
            </nav>

            <button
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="lg:hidden flex flex-col gap-[5px] p-2"
            >
              <span className="block h-[1.5px] w-7 bg-clean-white" />
              <span className="block h-[1.5px] w-7 bg-gold" />
              <span className="block h-[1.5px] w-5 self-end bg-clean-white" />
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
