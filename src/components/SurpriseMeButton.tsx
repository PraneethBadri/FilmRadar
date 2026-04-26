"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SurpriseMeButton({ movieIds = [] }: { movieIds?: (string | number)[] }) {
  const router = useRouter();
  const [isSurprising, setIsSurprising] = useState(false);

  const handleSurprise = () => {
    if (!movieIds.length) return;
    setIsSurprising(true);
    // Pick a random movie ID from the pool
    const randomId = movieIds[Math.floor(Math.random() * movieIds.length)];
    
    // Add a tiny artificial delay to make it feel like "finding" a movie
    setTimeout(() => {
      setIsSurprising(false);
      router.push(`/movie/${randomId}`);
    }, 400);
  };

  return (
    <button 
      onClick={handleSurprise}
      disabled={isSurprising}
      className={`fixed bottom-24 right-8 lg:bottom-12 lg:right-12 z-40 bg-linear-to-br from-primary to-primary-container text-on-primary-container p-4 rounded-full shadow-[0_10px_40px_-10px_rgba(217,4,41,0.6)] hover:scale-110 active:scale-95 transition-all group lg:flex items-center gap-2 ${isSurprising ? 'animate-pulse opacity-80' : ''}`}
    >
      <span className={`material-symbols-outlined text-3xl ${isSurprising ? 'animate-spin' : ''}`} style={{ fontVariationSettings: "'FILL' 1" }}>
        magic_button
      </span>
      <span className="hidden lg:block font-bold pr-2 font-label uppercase text-xs tracking-widest">
        {isSurprising ? "Rolling..." : "Surprise Me"}
      </span>
    </button>
  );
}
