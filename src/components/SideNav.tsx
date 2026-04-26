"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SideNav({ className = "" }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside className={`fixed left-0 top-0 h-full w-64 bg-neutral-950 border-r border-neutral-900 pt-28 flex flex-col lg:flex hidden transition-all z-40 ${className}`}>
      <div className="px-6 mb-8 text-neutral-500 text-xs font-bold uppercase tracking-widest font-label">Menu</div>
      <nav className="flex flex-col gap-2">
        <Link
          href="/"
          className={`flex items-center gap-4 px-6 py-3 transition-all font-body ${
            pathname === '/' 
              ? 'bg-neutral-900 border-l-2 border-red-600 text-white' 
              : 'text-neutral-500 hover:text-neutral-200 hover:bg-neutral-900/50 border-l-2 border-transparent'
          }`}
        >
          <span className="material-symbols-outlined">home</span>
          <span>Home</span>
        </Link>
        <Link
          href="/discover"
          className={`flex items-center gap-4 px-6 py-3 transition-all font-body ${
            pathname === '/discover' 
              ? 'bg-neutral-900 border-l-2 border-red-600 text-white' 
              : 'text-neutral-500 hover:text-neutral-200 hover:bg-neutral-900/50 border-l-2 border-transparent'
          }`}
        >
          <span className="material-symbols-outlined">explore</span>
          <span>Discover</span>
        </Link>
        <Link
          href="/watchlist"
          className={`flex items-center gap-4 px-6 py-3 transition-all font-body ${
            pathname === '/watchlist' 
              ? 'bg-neutral-900 border-l-2 border-red-600 text-white' 
              : 'text-neutral-500 hover:text-neutral-200 hover:bg-neutral-900/50 border-l-2 border-transparent'
          }`}
        >
          <span className="material-symbols-outlined">bookmark</span>
          <span>Watchlist</span>
        </Link>
        
        <div className="mt-8 px-6 mb-4 text-neutral-500 text-xs font-bold uppercase tracking-widest font-label">Library</div>
        <Link
          href="/recent"
          className={`flex items-center gap-4 px-6 py-3 transition-all font-body ${
            pathname === '/recent' 
              ? 'bg-neutral-900 border-l-2 border-red-600 text-white' 
              : 'text-neutral-500 hover:text-neutral-200 hover:bg-neutral-900/50 border-l-2 border-transparent'
          }`}
        >
          <span className="material-symbols-outlined">history</span>
          <span>Recent</span>
        </Link>
        <Link
          href="/favorites"
          className={`flex items-center gap-4 px-6 py-3 transition-all font-body ${
            pathname === '/favorites' 
              ? 'bg-neutral-900 border-l-2 border-yellow-400 text-yellow-400' 
              : 'text-neutral-500 hover:text-neutral-200 hover:bg-neutral-900/50 border-l-2 border-transparent'
          }`}
        >
          <span className="material-symbols-outlined">star</span>
          <span>Favorites</span>
        </Link>

        <Link
          href="/settings"
          className={`flex items-center gap-4 px-6 py-3 transition-all font-body mt-auto mb-6 ${
            pathname === '/settings' 
              ? 'bg-neutral-900 border-l-2 border-red-600 text-white' 
              : 'text-neutral-500 hover:text-neutral-200 hover:bg-neutral-900/50 border-l-2 border-transparent'
          }`}
        >
          <span className="material-symbols-outlined">settings</span>
          <span>Settings</span>
        </Link>
      </nav>
    </aside>
  );
}
