import { notFound } from "next/navigation";
import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import MobileNav from "@/components/MobileNav";
import MovieCard from "@/components/MovieCard";
import MovieActions from "@/components/MovieActions";
import RecentTracker from "@/components/RecentTracker";
import { getMovieDetails, getDiscoverMovies, getMovieCredits, getMovieProviders, getMovieTrailer } from "@/lib/tmdb";
import { cookies } from "next/headers";

export default async function MovieDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  
  const [movie, discoverMovies, credits, providers, trailerKey] = await Promise.all([
    getMovieDetails(resolvedParams.id).catch(() => null),
    getDiscoverMovies().catch(() => []),
    getMovieCredits(resolvedParams.id).catch(() => ({ cast: [], director: "Unknown" })),
    getMovieProviders(resolvedParams.id).catch(() => []),
    getMovieTrailer(resolvedParams.id).catch(() => null)
  ]);

  if (!movie) {
    notFound();
  }

  const cookieStore = await cookies();
  const watchlistStr = cookieStore.get("filmradar_watchlist")?.value || "";
  const initialIsWatchlisted = watchlistStr.split(",").includes(resolvedParams.id);

  const favStr = cookieStore.get("filmradar_favorites")?.value || "";
  const initialIsFavorited = favStr.split(",").includes(resolvedParams.id);

  // Get similar movies
  const similarMovies = discoverMovies.filter((m) => m.id !== movie.id).slice(0, 5);

  return (
    <>
      <TopNav />
      <SideNav />
      <MobileNav />
      {/* Invisible tracker - fires addToRecent safely from the client side */}
      <RecentTracker movieId={resolvedParams.id} />
      {/* Main Content Canvas */}
      <main className="lg:ml-64 min-h-screen pb-20">
        {/* Hero Spotlight Section */}
        <section className="relative h-[921px] w-full overflow-hidden">
          {/* Hero Image Background */}
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={`Backdrop for ${movie.title}`}
              className="w-full h-full object-cover scale-105 saturate-[0.8] brightness-75"
              src={movie.backdropUrl}
            />
            {/* hero-scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10"></div>
          </div>
          {/* Content Overlay */}
          <div className="relative z-20 h-full max-w-7xl mx-auto px-8 flex flex-col justify-end pb-24 top-12">
            <div className="max-w-3xl">
              {/* Metadata Chips */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-surface-container-highest/60 backdrop-blur-md rounded-sm text-[10px] font-label font-bold uppercase tracking-widest text-primary border border-primary/20">
                  {movie.genres.join(" & ")}
                </span>
                <span className="flex items-center gap-1 text-[12px] font-label font-medium text-on-surface-variant">
                  <span
                    className="material-symbols-outlined text-[16px] text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  {movie.rating} Rating
                </span>
                <span className="text-[12px] font-label text-neutral-500">•</span>
                <span className="text-[12px] font-label font-medium text-on-surface-variant">
                  {movie.runtime || "2h 10m"}
                </span>
                <span className="text-[12px] font-label text-neutral-500">•</span>
                <span className="text-[12px] font-label font-medium text-on-surface-variant">
                  {movie.year}
                </span>
              </div>
              {/* Title */}
              <h1 className="font-headline text-7xl md:text-8xl font-bold tracking-tighter text-on-surface mb-6 leading-none shadow-[0_0_20px_rgba(217,4,41,0.3)] uppercase">
                {movie.title}
              </h1>
              {/* Synopsis */}
              <p className="font-body text-lg text-on-surface-variant/90 leading-relaxed mb-10 max-w-2xl">
                {movie.synopsis}
              </p>
              {/* Primary Actions */}
              <MovieActions
                trailerKey={trailerKey}
                movieId={resolvedParams.id}
                initialIsWatchlisted={initialIsWatchlisted}
                initialIsFavorited={initialIsFavorited}
              />
            </div>
          </div>
        </section>

        {/* Details & Cast Section */}
        <section className="bg-surface relative px-8 py-24">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              {/* Left: Cast & Crew */}
              <div className="lg:col-span-8">
                <h3 className="font-headline text-3xl font-bold tracking-tight text-on-surface mb-12">
                  The Ensemble
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                  {credits.cast.map((actor: any) => (
                    <div key={actor.id} className="flex flex-col items-center text-center group">
                      <div className="w-32 h-32 rounded-full overflow-hidden mb-4 bg-surface-container grayscale group-hover:grayscale-0 transition-all duration-500 ring-2 ring-transparent group-hover:ring-primary/40">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          alt={actor.name}
                          className="w-full h-full object-cover"
                          src={actor.profileUrl}
                        />
                      </div>
                      <span className="font-headline font-bold text-on-surface text-sm">
                        {actor.name}
                      </span>
                      <span className="font-body text-[11px] text-neutral-500 uppercase tracking-widest mt-1">
                        {actor.character}
                      </span>
                    </div>
                  ))}
                  {credits.cast.length === 0 && (
                    <span className="text-neutral-500 font-body text-sm col-span-4">
                      No cast information available.
                    </span>
                  )}
                </div>
              </div>
              
              {/* Right: Technical & Streaming Details */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-surface-container-low p-10 rounded-xl">
                  <h4 className="font-headline font-bold text-xl mb-6 border-b border-outline-variant/10 pb-4">
                    Production
                  </h4>
                  <div className="space-y-6">
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-1">
                        Director
                      </span>
                      <span className="font-body font-semibold text-on-surface text-sm">
                        {credits.director}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-low p-10 rounded-xl border border-primary/20 shadow-[0_10px_30px_-15px_rgba(217,4,41,0.2)]">
                  <h4 className="font-headline font-bold text-xl mb-6 border-b border-outline-variant/10 pb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>tv</span>
                    Where to Watch
                  </h4>
                  {providers.length > 0 ? (
                    <div className="flex flex-wrap gap-4">
                      {providers.map((p: any) => (
                        <div key={p.id} className="group relative flex flex-col items-center gap-2 cursor-pointer">
                          <img
                            alt={p.name}
                            src={p.logoUrl}
                            className="w-12 h-12 rounded-[12px] group-hover:scale-110 transition-transform shadow-md"
                          />
                          <span className="text-[10px] text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-5 w-max">
                            {p.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-neutral-500 font-body">Not currently available on major streaming platforms.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Similar Movies (The Grid) */}
        <section className="bg-surface-container-lowest px-8 py-24">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="font-headline text-4xl font-bold tracking-tighter text-on-surface">
                  You Might Like
                </h2>
                <p className="text-neutral-500 mt-2 font-body">
                  Curated based on your love for atmospheric cinema.
                </p>
              </div>
              <button className="text-primary font-label text-sm font-bold uppercase tracking-widest hover:underline transition-all">
                View All
              </button>
            </div>
            {/* Bento-style Movie Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {similarMovies.map((similarMovie) => (
                <MovieCard key={similarMovie.id} movie={similarMovie} />
              ))}
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-surface px-8 py-16 border-t border-outline-variant/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-bold tracking-tighter text-red-600 uppercase font-headline">FilmRadar</div>
          <div className="flex gap-8 font-label text-[10px] font-bold uppercase tracking-widest text-neutral-500">
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
          </div>
          <div className="max-w-7xl mx-auto mt-4 text-center text-neutral-600 text-[10px] uppercase tracking-widest">
            © 2024 FilmRadar. All cinematic rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
