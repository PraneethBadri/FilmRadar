"use client";

import { useState } from "react";
import MovieCard from "@/components/MovieCard";
import { removeFromWatchlist } from "@/app/actions/watchlist";

export default function WatchlistClient({ initialMovies }: { initialMovies: any[] }) {
  const [movies, setMovies] = useState(initialMovies);
  const [isEditing, setIsEditing] = useState(false);

  const removeMovie = async (id: string) => {
    // Optimistic UI update
    setMovies(movies.filter((m) => m.id !== id));
    // Persist via Server Action
    await removeFromWatchlist(id);
  };

  return (
    <>
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter mb-4">Watchlist</h1>
          <p className="text-neutral-400 font-body max-w-lg text-lg leading-relaxed">
            Your curated cinematic journey. {movies.length} films saved to your queue for the ultimate theater experience.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center space-x-2 px-6 py-3 transition-colors rounded-md font-label text-sm uppercase tracking-widest font-bold ${
              isEditing ? "bg-primary text-on-primary scale-105 shadow-[0_0_20px_rgba(217,4,41,0.4)]" : "bg-surface-container-high hover:bg-surface-container-highest text-on-surface"
            } active:scale-95`}
          >
            <span className="material-symbols-outlined text-sm">
              {isEditing ? "check" : "edit"}
            </span>
            <span>{isEditing ? "Done Editing" : "Edit Queue"}</span>
          </button>
        </div>
      </header>

      {/* Watchlist Grid */}
      <section className="mb-24">
        {movies.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-x-6 gap-y-12">
            {movies.map((movie) => (
              <div key={movie.id} className="relative group">
                <div className={isEditing ? "animate-pulse" : ""}>
                   <MovieCard movie={movie} />
                </div>
                {isEditing && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      removeMovie(movie.id);
                    }}
                    className="absolute -top-4 -right-4 w-10 h-10 bg-primary text-on-primary rounded-full shadow-2xl z-20 hover:scale-125 transition-all duration-300 flex items-center justify-center border-2 border-background"
                  >
                    <span className="material-symbols-outlined text-[18px] font-bold block">close</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
           <div className="flex flex-col items-center justify-center py-32 bg-surface-container-low rounded-2xl border border-surface-bright border-dashed">
            <span className="material-symbols-outlined text-6xl text-neutral-600 mb-6 block">movie</span>
            <p className="text-2xl font-headline font-bold text-neutral-400 mb-2">Your Watchlist is Empty</p>
            <p className="text-sm font-body text-neutral-500 max-w-sm text-center">Add films from the Discover menu to build your curated theater queue.</p>
           </div>
        )}
      </section>
    </>
  );
}
