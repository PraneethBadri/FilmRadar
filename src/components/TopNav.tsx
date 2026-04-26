"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import LoginModal from './LoginModal';
import { type User } from '@supabase/supabase-js';

export default function TopNav({ className = "" }: { className?: string }) {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    // Check active session
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      setIsLoading(false);
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
         setIsLoginModalOpen(false); // Close modal on successful sign in over listener
      }
    });

    // Check if redirect login param is set from middleware
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.get('login') === 'required') {
        setIsLoginModalOpen(true);
      }
    }

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setIsDropdownOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-100 bg-neutral-950/70 backdrop-blur-xl flex justify-between items-center px-8 py-4 transition-all ${className}`}>
        <div className="flex items-center gap-12">
          <span className="text-2xl font-bold tracking-tighter text-red-600 uppercase font-headline">FilmRadar</span>
          <div className="hidden md:flex gap-8">
            <Link href="/" className="text-red-500 font-bold border-b-2 border-red-500 pb-1 font-headline tracking-tight">Movies</Link>
            <Link href="/watchlist" className="text-neutral-400 font-medium hover:text-neutral-100 transition-colors font-headline tracking-tight">My List</Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <form action="/discover" method="get" className="relative hidden lg:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm">search</span>
            <input 
              name="q"
              className="bg-surface-container-lowest border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary w-64 transition-all text-white" 
              placeholder="Search titles..." 
              type="text"
            />
          </form>
          <button className="hover:bg-neutral-800/50 transition-all duration-300 p-2 rounded-full hidden sm:block">
            <span className="material-symbols-outlined text-neutral-300">notifications</span>
          </button>
          
          <div className="h-8 flex items-center justify-center min-w-[32px]">
            {isLoading ? (
              <div className="w-8 h-8 rounded-full border-2 border-surface-container-highest border-t-primary animate-spin"></div>
            ) : user ? (
              <div className="relative p-2 -m-2">
                <div 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <div className={`w-9 h-9 rounded-md overflow-hidden border border-surface-container-highest ring-2 transition-all shadow-lg ${isDropdownOpen ? 'ring-primary/50' : 'ring-transparent hover:ring-primary/50'}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt="User profile avatar" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" />
                  </div>
                  <span className={`material-symbols-outlined transition-all text-sm translate-y-px ${isDropdownOpen ? 'text-white rotate-180' : 'text-neutral-400 hover:text-white'}`}>
                    expand_more
                  </span>
                </div>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 animate-in fade-in slide-in-from-top-2 duration-200 ease-out z-50">
                    <div className="bg-surface-container-low/95 backdrop-blur-2xl border border-surface-bright rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden p-1.5">
                      <div className="px-4 py-3 border-b border-surface-bright mb-1.5">
                        <p className="text-[10px] text-neutral-500 font-label uppercase tracking-widest leading-none mb-1">Signed in as</p>
                        <p className="text-sm font-bold truncate text-white">{user.email || "User"}</p>
                      </div>
                      <Link href="/watchlist" onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/5 rounded-md transition-colors font-body">
                        <span className="material-symbols-outlined text-[18px]">bookmark</span>
                        My Watchlist
                      </Link>
                      <Link href="/settings" onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/5 rounded-md transition-colors font-body mb-1.5 border-b border-surface-bright pb-3">
                        <span className="material-symbols-outlined text-[18px]">settings</span>
                        Account Settings
                      </Link>
                      <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors font-body">
                        <span className="material-symbols-outlined text-[18px]">logout</span>
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="bg-primary/20 text-primary border border-primary/50 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary/30 transition-colors"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onSuccess={() => setIsLoginModalOpen(false)}
      />
    </>
  );
}
