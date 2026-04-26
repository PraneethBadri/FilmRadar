import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import MobileNav from "@/components/MobileNav";
import MovieCard from "@/components/MovieCard";
import SurpriseMeButton from "@/components/SurpriseMeButton";
import { getTrendingMovies, getDiscoverMovies } from "@/lib/tmdb";

export default async function Home() {
  const trendingMovies = await getTrendingMovies();
  const forYouMovies = await getDiscoverMovies();
  
  // Use the #1 trending movie for the Hero section
  const heroMovie = trendingMovies[0];
  const allMovieIds = [...trendingMovies, ...forYouMovies].map(m => m.id);

  return (
    <>
      <TopNav />
      <SideNav />
      <MobileNav />

      <main className="lg:ml-64 min-h-screen pb-20 lg:pb-0">
        {/* Hero Section */}
        {heroMovie && (
        <section className="relative h-[870px] w-full overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover"
              alt={heroMovie.title}
              src={heroMovie.backdropUrl}
            />
            {/* Using standard empty rects instead of nested divs for gradients to keep it simple */}
            <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent"></div>
            <div className="absolute inset-0 bg-linear-to-r from-background via-background/20 to-transparent"></div>
          </div>
          <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-8 md:px-16 max-w-5xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm border border-primary/30">
                #1 Trending
              </span>
              <span className="text-neutral-400 text-xs font-label">
                {heroMovie.year} • {heroMovie.genres?.[0]} • {heroMovie.matchPercentage}% Match
              </span>
            </div>
            <h2 className="text-6xl md:text-8xl font-headline font-bold tracking-tighter leading-none mb-6 text-on-surface uppercase drop-shadow-xl">
              {heroMovie.title}
            </h2>
            <p className="text-neutral-200 text-lg max-w-xl mb-8 font-body leading-relaxed drop-shadow-md line-clamp-3">
              {heroMovie.synopsis}
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-linear-to-br from-primary to-primary-container text-on-primary-container px-8 py-4 rounded-md font-label font-bold uppercase tracking-wider flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_30px_-5px_rgba(217,4,41,0.4)]">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  play_arrow
                </span>
                Watch Now
              </button>
              <button className="bg-surface-container-high/80 backdrop-blur-md text-on-surface px-8 py-4 rounded-md font-label font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-surface-container-highest transition-colors">
                <span className="material-symbols-outlined">info</span>
                More Info
              </button>
            </div>
          </div>
        </section>
        )}

        {/* Content Rows */}
        <div className="space-y-16 pb-20 -mt-12 relative z-20">

          {/* For You */}
          <section className="px-8 md:px-16">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h3 className="text-3xl font-headline font-bold tracking-tight">For You</h3>
                <p className="text-neutral-500 font-label text-xs uppercase tracking-widest mt-1">
                  Based on your recent history
                </p>
              </div>
              <a className="text-primary text-sm font-bold uppercase tracking-tighter hover:underline" href="#">
                View All
              </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {forYouMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>

          {/* Trending Now */}
          <section className="px-8 md:px-16 overflow-hidden">
            <div className="flex items-center gap-4 mb-8">
              <h3 className="text-3xl font-headline font-bold tracking-tight">Trending Now</h3>
              <div className="h-px flex-1 bg-surface-container-highest"></div>
            </div>
            <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-8">
              {trendingMovies.map((movie) => (
                <div key={movie.id} className="flex-none w-80 group cursor-pointer border border-transparent">
                  <div className="relative h-48 rounded-md overflow-hidden mb-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      alt={movie.title}
                      src={movie.backdropUrl}
                    />
                    <div className="absolute top-2 right-2 bg-neutral-950/80 backdrop-blur-sm p-1 rounded-sm text-xs font-label">
                      4K
                    </div>
                  </div>
                  <h4 className="text-lg font-bold font-headline group-hover:text-primary transition-colors uppercase">
                    {movie.title}
                  </h4>
                  <p className="text-xs text-neutral-500 font-label mt-1">
                    Movie • Trending in {movie.genres[0]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* New This Week (Asymmetric Bento-Style) */}
          <section className="px-8 md:px-16">
            <div className="mb-8">
              <h3 className="text-3xl font-headline font-bold tracking-tight">New This Week</h3>
              <p className="text-neutral-500 font-label text-xs uppercase tracking-widest mt-1">
                Fresh from the projectionist
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[600px]">

              {/* Large Featured New */}
              <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-md cursor-pointer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  alt="abstract"
                  src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent"></div>
                <div className="absolute bottom-0 p-8">
                  <span className="inline-block bg-primary text-on-primary text-[10px] font-black px-2 py-0.5 rounded-sm mb-3">
                    NEW ARRIVAL
                  </span>
                  <h4 className="text-4xl font-headline font-bold tracking-tighter mb-2">ABSTRACTION</h4>
                  <p className="text-neutral-300 max-w-sm font-body text-sm">
                    A deep dive into the minds of modern avant-garde filmmakers who are redefining the language of cinema.
                  </p>
                </div>
              </div>

              {/* Small New 1 */}
              <div className="md:col-span-2 relative group overflow-hidden rounded-md cursor-pointer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt="ocean"
                  src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80"
                />
                <div className="absolute inset-0 bg-neutral-950/40 group-hover:bg-neutral-950/20 transition-colors"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h4 className="text-2xl font-headline font-bold uppercase tracking-widest border-b-2 border-primary pb-1">
                    Deep Sea
                  </h4>
                </div>
              </div>

              {/* Small New 2 */}
              <div className="relative group overflow-hidden rounded-md cursor-pointer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt="cyber"
                  src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80"
                />
                <div className="absolute inset-0 bg-neutral-950/50 flex flex-col justify-end p-4">
                  <h4 className="text-lg font-headline font-bold">Cyber Sight</h4>
                  <span className="text-xs text-neutral-400 font-label">Short Film</span>
                </div>
              </div>

              {/* Small New 3 */}
              <div className="relative group overflow-hidden rounded-md cursor-pointer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt="forest"
                  src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80"
                />
                <div className="absolute inset-0 bg-neutral-950/50 flex flex-col justify-end p-4">
                  <h4 className="text-lg font-headline font-bold">Echo Path</h4>
                  <span className="text-xs text-neutral-400 font-label">Nature Doc</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <SurpriseMeButton movieIds={allMovieIds} />
    </>
  );
}
