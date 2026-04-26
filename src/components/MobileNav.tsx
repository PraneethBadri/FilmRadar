import Link from 'next/link';

export default function MobileNav() {
  return (
    <nav className="fixed bottom-0 w-full z-50 bg-neutral-950/70 backdrop-blur-xl lg:hidden flex justify-around items-center py-3">
      <Link href="/" className="flex flex-col items-center gap-1 text-red-500">
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
        <span className="text-[10px] font-bold font-label">Home</span>
      </Link>
      <Link href="/discover" className="flex flex-col items-center gap-1 text-neutral-400">
        <span className="material-symbols-outlined">explore</span>
        <span className="text-[10px] font-medium font-label">Discovery</span>
      </Link>
      <Link href="/watchlist" className="flex flex-col items-center gap-1 text-neutral-400">
        <span className="material-symbols-outlined">bookmark</span>
        <span className="text-[10px] font-medium font-label">Watchlist</span>
      </Link>
      <Link href="/settings" className="flex flex-col items-center gap-1 text-neutral-400">
        <span className="material-symbols-outlined">person</span>
        <span className="text-[10px] font-medium font-label">Profile</span>
      </Link>
    </nav>
  );
}
