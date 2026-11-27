import { BUSINESS_INFO } from '../config/laundryConfig';

export function Navbar() {
  return (
    <header className="relative md:sticky md:top-0 z-30 bg-white/95 md:backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#beranda"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded"
        >
          {BUSINESS_INFO.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#beranda"
            className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
          >
            Profil
          </a>
          <a
            href="#kiloan"
            className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
          >
            Kiloan
          </a>
          <a
            href="#satuan"
            className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
          >
            Satuan
          </a>
          <a
            href="#faq"
            className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
        </nav>

        {/* Zone 3: Single primary action CTA */}
        <div className="flex items-center shrink-0">
          <a
            href="#kiloan"
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            Hitung &amp; Pesan
          </a>
        </div>
      </div>
    </header>
  );
}
