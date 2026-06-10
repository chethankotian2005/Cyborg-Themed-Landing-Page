import Link from "next/link";
import { Menu } from "lucide-react";

export function TopNavBar() {
  return (
    <nav className="bg-surface/60 backdrop-blur-xl border-b border-outline-variant/10 shadow-none flex justify-between items-center px-grid-margin py-md w-full z-50 fixed top-0">
      <div className="font-display-lg text-display-lg-mobile tracking-widest text-primary-fixed-dim">
        NEXUS-7
      </div>
      <div className="hidden md:flex items-center space-x-lg">
        <Link className="text-on-surface-variant font-data-label text-data-label hover:text-primary-fixed hover:bg-surface-variant/20 transition-all duration-300 px-sm py-xs rounded" href="#">Sectors</Link>
        <Link className="text-on-surface-variant font-data-label text-data-label hover:text-primary-fixed hover:bg-surface-variant/20 transition-all duration-300 px-sm py-xs rounded" href="#">Augments</Link>
        <Link className="text-primary-fixed-dim border-b border-primary-fixed-dim pb-1 font-data-label text-data-label hover:text-primary-fixed hover:bg-surface-variant/20 transition-all duration-300 px-sm pt-xs" href="#">Relays</Link>
        <Link className="text-on-surface-variant font-data-label text-data-label hover:text-primary-fixed hover:bg-surface-variant/20 transition-all duration-300 px-sm py-xs rounded" href="#">Nexus-Net</Link>
      </div>
      <button className="btn-ghost font-data-label text-data-label px-lg py-sm rounded-none uppercase tracking-widest hidden md:block cursor-pointer">
        INITIALIZE
      </button>
      <button className="md:hidden text-primary-fixed-dim">
        <Menu size={24} />
      </button>
    </nav>
  );
}
