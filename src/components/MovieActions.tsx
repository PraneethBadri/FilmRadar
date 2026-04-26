"use client";

import { useState } from "react";
import TrailerModal from "./TrailerModal";
import { toggleWatchlist } from "@/app/actions/watchlist";
import { toggleFavorite } from "@/app/actions/library";

export default function MovieActions({
  trailerKey,
  movieId,
  initialIsWatchlisted,
  initialIsFavorited,
}: {
  trailerKey: string | null;
  movieId: string;
  initialIsWatchlisted: boolean;
  initialIsFavorited: boolean;
}) {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [isWatchlisted, setIsWatchlisted] = useState(initialIsWatchlisted);
  const [isFavorited, setIsFavorited] = useState(initialIsFavorited);

  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        {trailerKey ? (
          <button 
            onClick={() => setIsTrailerOpen(true)}
            className="bg-gradient-to-br from-primary to-primary-container px-8 py-4 rounded-md flex items-center gap-3 group transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(217,4,41,0.4)]"
          >
            <span
              className="material-symbols-outlined text-on-primary fill-current"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              play_arrow
            </span>
            <span className="font-label font-extrabold uppercase tracking-widest text-on-primary">
              Play Trailer
            </span>
          </button>
        ) : (
          <button disabled className="bg-neutral-800 text-neutral-500 cursor-not-allowed px-8 py-4 rounded-md flex items-center gap-3">
            <span className="material-symbols-outlined fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
            <span className="font-label font-extrabold uppercase tracking-widest">No Trailer</span>
          </button>
        )}
        <button
          onClick={async () => {
            setIsWatchlisted(!isWatchlisted);
            await toggleWatchlist(movieId);
          }}
          className={`bg-surface-container-high/80 backdrop-blur-md px-6 py-4 rounded-md flex items-center gap-3 transition-all group ${isWatchlisted ? 'bg-primary/20 hover:bg-primary/30 shadow-[0_0_15px_rgba(217,4,41,0.2)]' : 'hover:bg-surface-container-highest'}`}
        >
          <span
            className={`material-symbols-outlined transition-colors ${isWatchlisted ? 'text-primary' : 'text-on-surface group-hover:text-primary'}`}
            style={isWatchlisted ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            {isWatchlisted ? 'bookmark_added' : 'bookmark_add'}
          </span>
          <span className={`font-label font-bold uppercase tracking-widest text-sm ${isWatchlisted ? 'text-primary' : 'text-on-surface'}`}>
            {isWatchlisted ? 'In Watchlist' : 'Add to Watchlist'}
          </span>
        </button>
        <button
          onClick={async () => {
            setIsFavorited(!isFavorited);
            await toggleFavorite(movieId);
          }}
          className={`px-5 py-4 rounded-md flex items-center gap-3 transition-all group border ${
            isFavorited
              ? 'border-yellow-400/50 bg-yellow-400/10 hover:bg-yellow-400/20 shadow-[0_0_15px_rgba(234,179,8,0.2)]'
              : 'border-surface-bright bg-surface-container-high/60 hover:border-yellow-400/30 hover:bg-surface-container-highest'
          }`}
        >
          <span
            className={`material-symbols-outlined transition-colors text-xl ${
              isFavorited ? 'text-yellow-400' : 'text-on-surface group-hover:text-yellow-400'
            }`}
            style={isFavorited ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            star
          </span>
          <span className={`font-label font-bold uppercase tracking-widest text-sm ${
            isFavorited ? 'text-yellow-400' : 'text-on-surface'
          }`}>
            {isFavorited ? 'Favorited' : 'Favorite'}
          </span>
        </button>
      </div>

      <TrailerModal 
        isOpen={isTrailerOpen} 
        onClose={() => setIsTrailerOpen(false)} 
        trailerKey={trailerKey} 
      />
    </>
  );
}
