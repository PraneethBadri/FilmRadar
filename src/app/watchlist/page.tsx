import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import MobileNav from "@/components/MobileNav";
import { getMovieDetails, getDiscoverMovies } from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";
import WatchlistClient from "./WatchlistClient";
import Link from "next/link";
import { cookies } from "next/headers";

export default async function Watchlist() {
  const cookieStore = await cookies();
  const watchlistStr = cookieStore.get("filmradar_watchlist")?.value || "";
  
  // If the user has explicitly added/removed things, use their list (even if it's empty strings, we filter them).
  // If the cookie doesn't exist at all yet, use the starter pack.
  let userWatchlistIds = watchlistStr ? watchlistStr.split(",").filter(id => id.trim() !== "") : [];
  
  // Temporary hardcoded TMDB movie IDs to ensure watchlist starter pack isn't empty on very first visit
  if (!cookieStore.has("filmradar_watchlist")) {
    userWatchlistIds = ["550", "157336", "438631", "671", "693134", "155"];
  }
  
  // Fetch real details from TMDB live API concurrently
  const watchlistMovies = await Promise.all(
    userWatchlistIds.map(id => getMovieDetails(id).catch(() => null))
  ).then(results => results.filter((m): m is import("@/lib/tmdb").Movie => m !== null));

  // Dynamically fetch highly-rated recommendations instead of showing hardcoded UI
  const recommendedMovies = (await getDiscoverMovies().catch(() => [])).slice(0, 3);

  return (
    <>
      <TopNav />
      <SideNav />
      <MobileNav />
      <main className="lg:ml-64 pt-28 pb-20 px-6 md:px-12 min-h-screen">
        <WatchlistClient initialMovies={watchlistMovies} />

        {/* Recommended Section (Static snippet from mock) */}
        <section className="bg-surface-container-low rounded-xl p-8 md:p-12 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-8">
              <span className="w-8 h-[2px] bg-primary"></span>
              <h2 className="font-headline text-2xl font-bold tracking-tight">Recommended for your Watchlist</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommendedMovies.map((movie) => (
                <Link href={`/movie/${movie.id}`} key={movie.id} className="flex gap-4 group cursor-pointer">
                  <div className="w-24 h-36 flex-shrink-0 rounded bg-surface-container overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      src={movie.posterUrl}
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-headline text-md font-bold text-on-surface mb-1 group-hover:text-primary transition-colors">{movie.title}</h4>
                    <p className="font-body text-xs text-neutral-500 mb-2 line-clamp-2">{movie.synopsis}</p>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="font-label text-[10px] font-bold text-neutral-400">{(movie.matchPercentage / 10).toFixed(1)} RATING</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          {/* Subtle background accent */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/5 blur-[100px] rounded-full"></div>
        </section>
      </main>
    </>
  );
}
