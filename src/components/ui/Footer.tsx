import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full py-xl border-t border-outline-variant/5 flex flex-col md:flex-row justify-between items-center px-grid-margin max-w-7xl mx-auto gap-lg relative z-50">
      <div className="font-display-lg text-headline-md text-primary-fixed-dim opacity-50">
        NEXUS-7
      </div>
      <div className="flex flex-wrap justify-center gap-md md:gap-lg font-data-label text-data-label">
        <Link className="text-on-surface-variant hover:text-secondary-fixed-dim transition-colors hover:underline decoration-primary-fixed-dim underline-offset-4" href="#">TERMINAL</Link>
        <Link className="text-on-surface-variant hover:text-secondary-fixed-dim transition-colors hover:underline decoration-primary-fixed-dim underline-offset-4" href="#">VOID_PROTOCOL</Link>
        <Link className="text-on-surface-variant hover:text-secondary-fixed-dim transition-colors hover:underline decoration-primary-fixed-dim underline-offset-4" href="#">ENCRYPTION</Link>
        <Link className="text-on-surface-variant hover:text-secondary-fixed-dim transition-colors hover:underline decoration-primary-fixed-dim underline-offset-4" href="#">SUPPORT</Link>
      </div>
      <div className="font-body-md text-data-value text-on-surface-variant opacity-60 text-center md:text-right">
        © 2077 NEXUS COLLABORATIVE. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
}
