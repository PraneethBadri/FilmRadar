export interface Movie {
  id: string | number;
  title: string;
  posterUrl: string;
  backdropUrl: string;
  year: number;
  runtime?: string;
  rating?: string;
  matchPercentage: number;
  synopsis: string;
  genres: string[];
  director?: string;
  cast?: string[];
  type?: string;
}

const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const GENRE_MAP: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

/**
 * Basic fetch wrapper for TMDB API
 */
async function tmdbFetch(endpoint: string, params: Record<string, string> = {}) {
  if (!TMDB_API_KEY) {
    throw new Error("Missing NEXT_PUBLIC_TMDB_API_KEY in environment variables");
  }

  const queryParams = new URLSearchParams({
    api_key: TMDB_API_KEY,
    language: "en-US",
    ...params,
  });

  const res = await fetch(`${BASE_URL}${endpoint}?${queryParams.toString()}`, {
    next: { revalidate: 3600 }, // Cache responses for 1 hour to save API quota
  });

  if (!res.ok) {
    throw new Error(`TMDB Error: ${res.statusText}`);
  }

  return res.json();
}

/**
 * Normalizes TMDB response to our internal Movie interface
 */
function normalizeMovie(tmdbMovie: any, typeIdentifier?: string): Movie {
  const posterUrl = tmdbMovie.poster_path
    ? `https://image.tmdb.org/t/p/w500${tmdbMovie.poster_path}`
    : "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=500&q=80"; // Fallback image

  const backdropUrl = tmdbMovie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${tmdbMovie.backdrop_path}`
    : "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1280&q=80";

  const rawYear = tmdbMovie.release_date
    ? new Date(tmdbMovie.release_date).getFullYear()
    : new Date().getFullYear();

  // TMDB vote_average is 0-10, scale to percentage for "match"
  const matchPercentage = Math.round((tmdbMovie.vote_average || 0) * 10);

  const genres = (tmdbMovie.genre_ids || [])
    .map((id: number) => GENRE_MAP[id])
    .filter(Boolean);

  if (tmdbMovie.genres) {
    // Detailed movie request returns objects instead of ids
    tmdbMovie.genres.forEach((g: any) => {
      if (!genres.includes(g.name)) genres.push(g.name);
    });
  }

  return {
    id: tmdbMovie.id.toString(),
    title: tmdbMovie.title || tmdbMovie.name || "Unknown Title",
    posterUrl,
    backdropUrl,
    year: rawYear,
    matchPercentage,
    synopsis: tmdbMovie.overview || "No description available.",
    genres: genres.length ? genres : ["Drama"],
    type: typeIdentifier,
  };
}

export async function getTrendingMovies(): Promise<Movie[]> {
  const data = await tmdbFetch("/trending/movie/day");
  // Only grab the first 10 for trending
  return (data.results || []).slice(0, 10).map((m: any) => normalizeMovie(m, "Trending Now"));
}

export async function getDiscoverMovies(): Promise<Movie[]> {
  const data = await tmdbFetch("/discover/movie", {
    sort_by: "popularity.desc",
    "vote_count.gte": "500",
  });
  return (data.results || []).map((m: any) => normalizeMovie(m, "For You"));
}

export async function getMoviesByGenre(genreId: string): Promise<Movie[]> {
  const data = await tmdbFetch("/discover/movie", {
    sort_by: "popularity.desc",
    with_genres: genreId,
  });
  return (data.results || []).map((m: any) => normalizeMovie(m));
}

export async function getMovieDetails(id: string): Promise<Movie> {
  const data = await tmdbFetch(`/movie/${id}`);
  
  // Example of appending runtime/rating mapping explicitly if needed
  const normalized = normalizeMovie(data);
  normalized.runtime = data.runtime ? `${Math.floor(data.runtime / 60)}h ${data.runtime % 60}m` : undefined;
  
  return normalized;
}

export async function getMovieCredits(id: string) {
  const data = await tmdbFetch(`/movie/${id}/credits`);
  return {
    cast: (data.cast || []).slice(0, 4).map((c: any) => ({
      id: c.id,
      name: c.name,
      character: c.character,
      profileUrl: c.profile_path
        ? `https://image.tmdb.org/t/p/w300${c.profile_path}`
        : "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=300&q=80",
    })),
    director: (data.crew || []).find((c: any) => c.job === "Director")?.name || "Unknown Director",
  };
}

export async function getMovieProviders(id: string) {
  const data = await tmdbFetch(`/movie/${id}/watch/providers`);
  // Default to US providers if available
  const usProviders = data.results?.US;
  if (!usProviders) return [];

  // Combine flatrate (streaming), rent, and buy providers
  const allProviders = [
    ...(usProviders.flatrate || []),
    ...(usProviders.rent || []),
    ...(usProviders.buy || []),
  ];

  // Deduplicate by provider_id
  const uniqueProviders = Array.from(new Map(allProviders.map(p => [p.provider_id, p])).values());

  return uniqueProviders.slice(0, 5).map((p: any) => ({
    id: p.provider_id,
    name: p.provider_name,
    logoUrl: `https://image.tmdb.org/t/p/w200${p.logo_path}`,
  }));
}

export async function getMovieTrailer(id: string) {
  const data = await tmdbFetch(`/movie/${id}/videos`);
  const videos = data.results || [];
  const trailer = videos.find((v: any) => v.site === "YouTube" && v.type === "Trailer") 
    || videos.find((v: any) => v.site === "YouTube");
  return trailer ? trailer.key : null;
}

export async function searchMovies(query: string): Promise<Movie[]> {
  try {
    const data = await tmdbFetch("/search/movie", {
      query,
    });
    return (data.results || []).map((m: any) => normalizeMovie(m, "Search Result"));
  } catch (error) {
    console.error("Failed to search movies:", error);
    return [];
  }
}
