"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const COOKIE_NAME = "filmradar_watchlist";

export async function toggleWatchlist(movieId: string) {
  const cookieStore = await cookies();
  const watchlistStr = cookieStore.get(COOKIE_NAME)?.value || "";
  let watchlist = watchlistStr ? watchlistStr.split(",") : [];

  const stringId = movieId.toString();
  
  if (watchlist.includes(stringId)) {
    watchlist = watchlist.filter(id => id !== stringId);
  } else {
    watchlist.push(stringId);
  }

  cookieStore.set(COOKIE_NAME, watchlist.join(","), { maxAge: 60 * 60 * 24 * 365, path: "/" });
  revalidatePath("/watchlist");
  revalidatePath(`/movie/${movieId}`);
  
  return watchlist;
}

export async function removeFromWatchlist(movieId: string) {
  const cookieStore = await cookies();
  const watchlistStr = cookieStore.get(COOKIE_NAME)?.value || "";
  let watchlist = watchlistStr ? watchlistStr.split(",") : [];

  const stringId = movieId.toString();
  watchlist = watchlist.filter(id => id !== stringId);

  cookieStore.set(COOKIE_NAME, watchlist.join(","), { maxAge: 60 * 60 * 24 * 365, path: "/" });
  revalidatePath("/watchlist");
  
  return watchlist;
}
