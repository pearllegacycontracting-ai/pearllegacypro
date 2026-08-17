import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-matte-black text-clean-white min-h-[80vh] flex items-center justify-center px-6 text-center">
      <div>
        <p className="eyebrow text-gold mb-6">404</p>
        <h1 className="text-4xl md:text-5xl font-display mb-6">
          This Page Couldn&rsquo;t Be Found
        </h1>
        <p className="text-soft-gray/80 max-w-md mx-auto leading-relaxed mb-10">
          The page you&rsquo;re looking for may have moved. Let&rsquo;s get
          you back on track.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-8 py-4 bg-gold text-matte-black text-sm font-semibold tracking-wide hover:bg-gold-light transition-all duration-300"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
