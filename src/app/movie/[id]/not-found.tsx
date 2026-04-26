import Link from "next/link";

export default function MovieNotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Film reel icon */}
        <span
          className="material-symbols-outlined text-primary mb-6 block"
          style={{ fontSize: "96px", fontVariationSettings: "'FILL' 1" }}
        >
          movie_off
        </span>

        <p className="font-label text-primary text-sm uppercase tracking-[0.3em] font-bold mb-4">
          404 — Film Not Found
        </p>
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-on-surface mb-6 leading-none">
          Reel Missing
        </h1>
        <p className="font-body text-neutral-400 text-lg max-w-md leading-relaxed mb-10">
          This movie doesn&apos;t appear to exist in our database, or it may have been removed. Try searching for something else.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/discover"
            className="px-8 py-4 bg-primary text-on-primary rounded-md font-label font-bold uppercase tracking-widest text-sm hover:bg-primary/80 hover:shadow-[0_0_25px_rgba(217,4,41,0.4)] transition-all"
          >
            Browse Discover
          </Link>
          <Link
            href="/"
            className="px-8 py-4 bg-surface-container-high text-on-surface rounded-md font-label font-bold uppercase tracking-widest text-sm hover:bg-surface-container-highest transition-all"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
