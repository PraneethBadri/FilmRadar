import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import MobileNav from "@/components/MobileNav";
import { getMovieDetails } from "@/lib/tmdb";
import { cookies } from "next/headers";
import Link from "next/link";
import FavoritesClient from "./FavoritesClient";

export default async function FavoritesPage() {
  const cookieStore = await cookies();
  const favStr = cookieStore.get("filmradar_favorites")?.value || "";
  const favIds = favStr ? favStr.split(",").filter(id => id.trim() !== "") : [];

  const favoriteMovies = favIds.length > 0
    ? (await Promise.all(favIds.map(id => getMovieDetails(id).catch(() => null)))).filter(Boolean)
    : [];

  return (
    <>
      <TopNav />
      <SideNav />
      <MobileNav />
      <main className="lg:ml-64 pt-28 pb-20 px-6 md:px-12 min-h-screen">
        {/* Header */}
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="material-symbols-outlined text-yellow-400 text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter">Favorites</h1>
            </div>
            <p className="text-neutral-400 font-body max-w-lg text-lg leading-relaxed">
              Your starred films. {favoriteMovies.length} movie{favoriteMovies.length !== 1 ? "s" : ""} you&apos;ve loved.
            </p>
          </div>
        </header>

        <FavoritesClient initialMovies={favoriteMovies} />
      </main>
    </>
  );
}
