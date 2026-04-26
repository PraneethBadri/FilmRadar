"use client";

import { useEffect } from "react";
import { addToRecent } from "@/app/actions/library";

export default function RecentTracker({ movieId }: { movieId: string }) {
  useEffect(() => {
    addToRecent(movieId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movieId]);

  return null; // Invisible component, just tracks the view
}
