import { BUSINESS_INFO } from '../config/laundryConfig';

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pb-24 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-bold text-slate-900">
            {BUSINESS_INFO.brandName}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {BUSINESS_INFO.outletAddress} · {BUSINESS_INFO.operationalDays}{' '}
            <span className="tabular-nums">{BUSINESS_INFO.operationalHours}</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            WhatsApp Admin: +{BUSINESS_INFO.whatsappNumber} · Layanan antar-jemput
            maksimal {BUSINESS_INFO.deliveryMaxRadiusKm} km
          </p>
        </div>

        <nav
          aria-label="Navigasi footer"
          className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600"
        >
          <a href="#beranda" className="hover:text-sky-700 transition-colors">
            Profil
          </a>
          <a href="#kiloan" className="hover:text-sky-700 transition-colors">
            Kiloan
          </a>
          <a href="#satuan" className="hover:text-sky-700 transition-colors">
            Satuan
          </a>
          <a href="#faq" className="hover:text-sky-700 transition-colors">
            FAQ
          </a>
          <a href="#ringkasan-pesanan" className="hover:text-sky-700 transition-colors">
            Pesan WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
}
