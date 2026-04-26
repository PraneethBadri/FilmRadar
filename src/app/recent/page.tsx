import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import MobileNav from "@/components/MobileNav";
import { getMovieDetails } from "@/lib/tmdb";
import { cookies } from "next/headers";
import Link from "next/link";

export default async function RecentPage() {
  const cookieStore = await cookies();
  const recentStr = cookieStore.get("filmradar_recent")?.value || "";
  const recentIds = recentStr ? recentStr.split(",").filter(id => id.trim() !== "") : [];

  const recentMovies = recentIds.length > 0
    ? (await Promise.all(recentIds.map(id => getMovieDetails(id).catch(() => null)))).filter(Boolean)
    : [];

  return (
    <>
      <TopNav />
      <SideNav />
      <MobileNav />
      <main className="lg:ml-64 pt-28 pb-20 px-6 md:px-12 min-h-screen">
        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>history</span>
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter">Recently Viewed</h1>
          </div>
          <p className="text-neutral-400 font-body max-w-lg text-lg leading-relaxed">
            Your viewing history. {recentMovies.length} film{recentMovies.length !== 1 ? "s" : ""} you&apos;ve explored recently.
          </p>
        </header>

        {recentMovies.length > 0 ? (
          <section>
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-x-6 gap-y-12">
              {recentMovies.map((movie: any) => (
                <Link key={movie.id} href={`/movie/${movie.id}`} className="group block">
                  <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-surface-container mb-3 shadow-lg group-hover:shadow-[0_0_25px_rgba(217,4,41,0.3)] transition-all duration-300">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                      <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
                    </div>
                  </div>
                  <h3 className="font-headline text-sm font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">{movie.title}</h3>
                  <p className="font-label text-xs text-neutral-500 mt-1">{movie.year}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : (
          <div className="flex flex-col items-center justify-center py-40 bg-surface-container-low rounded-2xl border border-surface-bright border-dashed">
            <span className="material-symbols-outlined text-7xl text-neutral-700 mb-6 block">history</span>
            <p className="text-2xl font-headline font-bold text-neutral-400 mb-3">No Recent History</p>
            <p className="text-sm font-body text-neutral-500 max-w-sm text-center mb-8">Movies you view will automatically appear here. Start exploring!</p>
            <Link href="/discover" className="px-8 py-3 bg-primary text-on-primary rounded-md font-label font-bold uppercase tracking-widest text-sm hover:bg-primary/80 transition-colors">
              Browse Discover
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
