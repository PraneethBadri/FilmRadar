import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import MobileNav from "@/components/MobileNav";
import MovieCard from "@/components/MovieCard";
import Link from "next/link";
import { getMoviesByGenre, GENRE_MAP, searchMovies } from "@/lib/tmdb";

const GENRE_CATEGORIES = [
  { id: 28, name: "Action" },
  { id: 878, name: "Sci-Fi" },
  { id: 35, name: "Comedy" },
  { id: 27, name: "Horror" },
  { id: 10749, name: "Romance" },
  { id: 53, name: "Thriller" },
  { id: 12, name: "Adventure" },
  { id: 18, name: "Drama" },
];

export default async function Discover({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;
  const genreIdParam = typeof resolvedParams.genre === "string" ? resolvedParams.genre : undefined;
  const queryParam = typeof resolvedParams.q === "string" ? resolvedParams.q : undefined;
  
  let genreMovies: any[] = [];
  let currentGenreName = "";
  let searchResults: any[] = [];

  if (queryParam) {
    searchResults = await searchMovies(queryParam);
  } else if (genreIdParam) {
    const numericId = parseInt(genreIdParam);
    if (!isNaN(numericId) && GENRE_MAP[numericId]) {
      currentGenreName = GENRE_MAP[numericId];
      genreMovies = await getMoviesByGenre(genreIdParam);
    }
  }

  // Pre-fetch backdrops for genre cards so they are completely dynamic and relevant
  const genreCardsWithImages = await Promise.all(
    GENRE_CATEGORIES.map(async (genre) => {
      const topMovies = await getMoviesByGenre(genre.id.toString()).catch(() => []);
      // Ensure we find a movie that actually has a TMDB backdrop and didn't fall back to Unsplash
      const fallbackUrl = "https://images.unsplash.com/photo-1518773553398-650c184e0bb3";
      const validMovie = topMovies.find(m => m.backdropUrl && !m.backdropUrl.includes("unsplash.com"));
      const backdrop = validMovie 
        ? validMovie.backdropUrl 
        : "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=800&q=80"; // Absolute Fallback
      return { ...genre, image: backdrop };
    })
  );

  // Pre-fetch backdrops for Curated Collections using iconic movies
  const indieResults = await searchMovies("Whiplash").catch(() => []);
  const oscarResults = await searchMovies("Oppenheimer").catch(() => []);
  
  const indieMovie = indieResults.find(m => m.backdropUrl && !m.backdropUrl.includes("unsplash.com"));
  const indieBg = indieMovie ? indieMovie.backdropUrl : "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80";

  const oscarMovie = oscarResults.find(m => m.backdropUrl && !m.backdropUrl.includes("unsplash.com"));
  const oscarBg = oscarMovie ? oscarMovie.backdropUrl : "https://images.unsplash.com/photo-1533240332313-0bc499315c4b?auto=format&fit=crop&w=1200&q=80";

  return (
    <>
      <TopNav />
      <SideNav />
      <MobileNav />
      <main className="lg:ml-64 pt-24 pb-12 px-6 md:px-12 min-h-screen">
        {/* Search Section */}
        <section className="max-w-4xl mx-auto mb-16">
          <form action="/discover" method="get" className="relative group">
            <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-primary transition-colors">
              search
            </span>
            <input
              name="q"
              defaultValue={queryParam || ""}
              className="w-full bg-surface-container-lowest border-none py-6 pl-16 pr-8 rounded-xl text-lg font-body placeholder:text-neutral-600 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-highest transition-all duration-300"
              placeholder="Search for movies, actors, or directors..."
              type="text"
            />
          </form>
          <div className="mt-4 flex flex-wrap gap-3">
            <span className="text-xs uppercase tracking-widest text-neutral-500 py-2 mr-2 font-label self-center">
              Trending:
            </span>
            <span className="px-4 py-1.5 bg-surface-container-highest text-primary text-xs font-bold rounded-sm cursor-pointer hover:bg-primary/10 transition-colors">
              Oppenheimer
            </span>
            <span className="px-4 py-1.5 bg-surface-container-highest text-on-surface text-xs font-medium rounded-sm cursor-pointer hover:bg-surface-variant transition-colors">
              The Bear
            </span>
            <span className="px-4 py-1.5 bg-surface-container-highest text-on-surface text-xs font-medium rounded-sm cursor-pointer hover:bg-surface-variant transition-colors">
              Dune: Part Two
            </span>
          </div>
        </section>

        {queryParam && searchResults.length > 0 ? (
          /* Search Results View */
          <section className="mb-20">
            <header className="flex justify-between items-end mb-8">
              <div>
                <Link href="/discover" className="text-sm font-label uppercase tracking-widest text-neutral-400 hover:text-primary transition-colors mb-2 inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  Back to Discover
                </Link>
                <h2 className="text-4xl font-headline font-bold tracking-tighter uppercase mt-2">Search Results for "{queryParam}"</h2>
                <div className="h-1 w-12 bg-red-600 mt-2"></div>
              </div>
            </header>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {searchResults.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        ) : queryParam && searchResults.length === 0 ? (
          /* Empty Search Results View */
          <section className="mb-20">
            <header className="flex justify-between items-end mb-8">
              <div>
                <Link href="/discover" className="text-sm font-label uppercase tracking-widest text-neutral-400 hover:text-primary transition-colors mb-2 inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  Back to Discover
                </Link>
                <h2 className="text-4xl font-headline font-bold tracking-tighter uppercase mt-2">No results for "{queryParam}"</h2>
                <div className="h-1 w-12 bg-red-600 mt-2"></div>
              </div>
            </header>
            <p className="text-neutral-400">Try adjusting your search criteria and try again.</p>
          </section>
        ) : genreIdParam && genreMovies.length > 0 ? (
          /* Selected Genre View */
          <section className="mb-20">
            <header className="flex justify-between items-end mb-8">
              <div>
                <Link href="/discover" className="text-sm font-label uppercase tracking-widest text-neutral-400 hover:text-primary transition-colors mb-2 inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  Back to Discover
                </Link>
                <h2 className="text-4xl font-headline font-bold tracking-tighter uppercase mt-2">{currentGenreName} Movies</h2>
                <div className="h-1 w-12 bg-red-600 mt-2"></div>
              </div>
            </header>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {genreMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        ) : (
          /* Default Discover View */
          <>
            {/* Genre Grid */}
            <section className="mb-20">
              <header className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-4xl font-headline font-bold tracking-tighter uppercase">Explore Genres</h2>
                  <div className="h-1 w-12 bg-red-600 mt-2"></div>
                </div>
              </header>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {genreCardsWithImages.map((gc) => (
                  <Link key={gc.id} href={`/discover?genre=${gc.id}`} className="relative aspect-[16/10] group overflow-hidden rounded-lg cursor-pointer block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={`${gc.name} genre`}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-50"
                      src={gc.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-6">
                      <span className="text-2xl font-headline font-bold uppercase tracking-tight group-hover:translate-x-2 transition-transform text-white shadow-black drop-shadow-xl">
                        {gc.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Curated Collections */}
            <section className="mb-20">
              <header className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-4xl font-headline font-bold tracking-tighter uppercase">Curated Collections</h2>
                  <div className="h-1 w-12 bg-red-600 mt-2"></div>
                </div>
              </header>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Collection Item: Indie Gems */}
                <Link href="/discover?genre=18" className="relative h-[300px] overflow-hidden rounded-lg group cursor-pointer bg-surface-container flex flex-col block border border-transparent hover:border-primary/50 transition-colors">
                  <div className="absolute inset-0 w-full h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt="Indie Gems"
                      className="w-full h-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105"
                      src={indieBg}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/60 to-transparent p-10 flex flex-col justify-center">
                    <span className="text-primary font-label text-xs uppercase tracking-[0.3em] mb-2">
                      Editors Choice
                    </span>
                    <h3 className="text-5xl font-headline font-extrabold uppercase tracking-tighter mb-4 max-w-xs leading-none">
                      Indie Gems
                    </h3>
                    <p className="text-neutral-400 font-body max-w-sm text-sm line-clamp-2">
                      The most compelling stories from independent creators worldwide, handpicked for true cinephiles.
                    </p>
                    <div className="mt-6">
                      <span className="text-xs font-bold border-b-2 border-primary pb-1 group-hover:text-primary transition-colors">
                        EXPLORE COLLECTION
                      </span>
                    </div>
                  </div>
                </Link>
                {/* Collection Item: Oscar Winners */}
                <Link href="/discover?genre=36" className="relative h-[300px] overflow-hidden rounded-lg group cursor-pointer bg-surface-container flex flex-col block border border-transparent hover:border-primary/50 transition-colors">
                  <div className="absolute inset-0 w-full h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt="Oscar Winners"
                      className="w-full h-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105"
                      src={oscarBg}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/60 to-transparent p-10 flex flex-col justify-center">
                    <span className="text-primary font-label text-xs uppercase tracking-[0.3em] mb-2">
                      Award Season
                    </span>
                    <h3 className="text-5xl font-headline font-extrabold uppercase tracking-tighter mb-4 max-w-xs leading-none">
                      Oscar Winners
                    </h3>
                    <p className="text-neutral-400 font-body max-w-sm text-sm line-clamp-2">
                      Relive the greatest cinematic achievements in history. From Best Picture to technical masterpieces.
                    </p>
                    <div className="mt-6">
                      <span className="text-xs font-bold border-b-2 border-primary pb-1 group-hover:text-primary transition-colors">
                        EXPLORE COLLECTION
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}
