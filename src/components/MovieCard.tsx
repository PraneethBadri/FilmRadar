import type { Movie } from "@/lib/tmdb";
import Link from "next/link";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group relative aspect-2/3 overflow-hidden rounded-md transition-all duration-500 hover:scale-[1.02] hover:z-30 cursor-pointer block"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={`Poster of ${movie.title}`}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        src={movie.posterUrl}
      />
      <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute bottom-0 p-4 w-full">
        <span className="text-[10px] font-bold text-primary mb-1 block">
          {movie.matchPercentage}% Match
        </span>
        <h4 className="text-lg font-headline font-bold leading-tight uppercase">
          {movie.title}
        </h4>
        <p className="text-xs text-neutral-400 font-label">
          {movie.year} • {movie.genres.length > 0 ? movie.genres[0] : "Movie"}
        </p>
      </div>
    </Link>
  );
}
