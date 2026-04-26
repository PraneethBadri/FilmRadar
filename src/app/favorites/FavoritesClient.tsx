"use client";

import { useState } from "react";
import Link from "next/link";
import { removeFromFavorites } from "@/app/actions/library";

export default function FavoritesClient({ initialMovies }: { initialMovies: any[] }) {
  const [movies, setMovies] = useState(initialMovies);
  const [isEditing, setIsEditing] = useState(false);

  const removeMovie = async (id: string) => {
    setMovies(movies.filter((m) => m.id !== id));
    await removeFromFavorites(id);
  };

  return (
    <>
      <div className="flex justify-end mb-8">
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center space-x-2 px-6 py-3 transition-all rounded-md font-label text-sm uppercase tracking-widest font-bold ${
            isEditing ? "bg-yellow-400 text-black scale-105" : "bg-surface-container-high hover:bg-surface-container-highest text-on-surface"
          }`}
        >
          <span className="material-symbols-outlined text-sm">{isEditing ? "check" : "edit"}</span>
          <span>{isEditing ? "Done" : "Edit Favorites"}</span>
        </button>
      </div>

      {movies.length > 0 ? (
        <section>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-x-6 gap-y-12">
            {movies.map((movie: any) => (
              <div key={movie.id} className="relative group">
                <Link href={`/movie/${movie.id}`} className="block">
                  <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-surface-container mb-3 shadow-lg group-hover:shadow-[0_0_25px_rgba(234,179,8,0.3)] transition-all duration-300">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${isEditing ? "brightness-75" : ""}`}
                    />
                    {/* Star badge */}
                    <div className="absolute top-2 left-2 bg-yellow-400 text-black rounded-full w-7 h-7 flex items-center justify-center shadow-lg">
                      <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    </div>
                  </div>
                  <h3 className="font-headline text-sm font-bold text-on-surface group-hover:text-yellow-400 transition-colors line-clamp-1">{movie.title}</h3>
                  <p className="font-label text-xs text-neutral-500 mt-1">{movie.year}</p>
                </Link>
                {isEditing && (
                  <button
                    onClick={() => removeMovie(movie.id)}
                    className="absolute -top-4 -right-4 w-10 h-10 bg-yellow-400 text-black rounded-full shadow-2xl z-20 hover:scale-125 transition-all duration-300 flex items-center justify-center border-2 border-background"
                  >
                    <span className="material-symbols-outlined text-[18px] font-bold block">close</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="flex flex-col items-center justify-center py-40 bg-surface-container-low rounded-2xl border border-surface-bright border-dashed">
          <span className="material-symbols-outlined text-7xl text-neutral-700 mb-6 block">star</span>
          <p className="text-2xl font-headline font-bold text-neutral-400 mb-3">No Favorites Yet</p>
          <p className="text-sm font-body text-neutral-500 max-w-sm text-center mb-8">
            Star movies you love from the movie details page to build your favorites collection.
          </p>
          <Link href="/discover" className="px-8 py-3 bg-yellow-400 text-black rounded-md font-label font-bold uppercase tracking-widest text-sm hover:bg-yellow-300 transition-colors">
            Browse Discover
          </Link>
        </div>
      )}
    </>
  );
}
