"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const FAV_COOKIE = "filmradar_favorites";
const RECENT_COOKIE = "filmradar_recent";

export async function toggleFavorite(movieId: string) {
  const cookieStore = await cookies();
  const favStr = cookieStore.get(FAV_COOKIE)?.value || "";
  let favorites = favStr ? favStr.split(",") : [];

  const stringId = movieId.toString();
  
  if (favorites.includes(stringId)) {
    favorites = favorites.filter(id => id !== stringId);
  } else {
    favorites.push(stringId);
  }

  cookieStore.set(FAV_COOKIE, favorites.join(","), { maxAge: 60 * 60 * 24 * 365, path: "/" });
  revalidatePath("/favorites");
  revalidatePath(`/movie/${movieId}`);
  
  return favorites;
}

export async function removeFromFavorites(movieId: string) {
  const cookieStore = await cookies();
  const favStr = cookieStore.get(FAV_COOKIE)?.value || "";
  let favorites = favStr ? favStr.split(",") : [];

  const stringId = movieId.toString();
  favorites = favorites.filter(id => id !== stringId);

  cookieStore.set(FAV_COOKIE, favorites.join(","), { maxAge: 60 * 60 * 24 * 365, path: "/" });
  revalidatePath("/favorites");
  
  return favorites;
}

export async function addToRecent(movieId: string) {
  const cookieStore = await cookies();
  const recentStr = cookieStore.get(RECENT_COOKIE)?.value || "";
  let recent = recentStr ? recentStr.split(",") : [];

  const stringId = movieId.toString();
  
  // Remove if it exists to bubbling it up to the top
  recent = recent.filter(id => id !== stringId);
  
  // Add to front (most recent)
  recent.unshift(stringId);

  // Keep only the last 30 recent movies
  if (recent.length > 30) {
    recent = recent.slice(0, 30);
  }

  cookieStore.set(RECENT_COOKIE, recent.join(","), { maxAge: 60 * 60 * 24 * 30, path: "/" });
  revalidatePath("/recent");
}

export async function clearRecent() {
  const cookieStore = await cookies();
  cookieStore.set(RECENT_COOKIE, "", { maxAge: 0, path: "/" });
  revalidatePath("/recent");
}
