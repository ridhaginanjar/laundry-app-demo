import { useState } from 'react';
import { ArrowDown, WashingMachine } from 'lucide-react';
import { BUSINESS_INFO, KILOAN_RULES, SATUAN_ITEMS } from '../config/laundryConfig';
import { formatRupiah } from '../utils/calculator';

export function HeroSection() {
  const [heroImgError, setHeroImgError] = useState(false);

  const lowestKiloanPrice = Math.min(
    ...KILOAN_RULES.packages.map((pkg) => pkg.pricePerKg)
  );

  return (
    <section id="beranda" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Kolom Kiri: Copywriting Efektif & CTA Utama */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-sky-700 mb-4">
              <span>{BUSINESS_INFO.outletAddress}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Beroperasi {BUSINESS_INFO.yearsOperating} Tahun</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Buka {BUSINESS_INFO.operationalHours}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-tight text-slate-900 leading-[1.12] text-balance">
              Laundry Higienis &amp; Rapi, Hitung Biaya Seketika
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Kiloan mulai{' '}
              <strong className="font-semibold text-slate-900 tabular-nums">
                {formatRupiah(lowestKiloanPrice)}/kg
              </strong>{' '}
              dan {SATUAN_ITEMS.length} item satuan. Simulasikan total ongkos cucian
              langsung di sini, lalu kirim pesanan ke WhatsApp tanpa perlu daftar akun.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#kiloan"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <span>Hitung Biaya Sekarang</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#satuan"
                className="inline-flex items-center justify-center min-h-[48px] px-4 py-3 text-sm sm:text-base font-medium text-slate-700 hover:text-sky-700 underline decoration-slate-300 underline-offset-4 hover:decoration-sky-600 transition-colors whitespace-nowrap shrink-0"
              >
                Daftar {SATUAN_ITEMS.length} Item Satuan
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Ilustrasi 3D Layanan Laundry */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl border border-slate-200 bg-sky-50/40 overflow-hidden flex items-center justify-center">
              {!heroImgError ? (
                <img
                  src={BUSINESS_INFO.heroIllustrationUrl}
                  alt={`Ilustrasi 3D layanan laundry bersih dan higienis ${BUSINESS_INFO.brandName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full max-h-[420px] lg:max-h-none object-cover"
                />
              ) : (
                <div className="w-full min-h-[260px] lg:h-full p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-sky-50 via-white to-slate-50">
                  <div className="w-16 h-16 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-3">
                    <WashingMachine className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <p className="font-display font-bold text-slate-900">
                    {BUSINESS_INFO.brandName}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Perawatan pakaian higienis, wangi, dan rapi setiap hari
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Strip Informasi Operasional & Keunggulan 4 Kolom */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-display text-lg sm:text-xl font-bold text-slate-900">
              {BUSINESS_INFO.outletAddress}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Beroperasi {BUSINESS_INFO.yearsOperating} tahun dengan tim berpengalaman
            </p>
          </div>
          <div>
            <p className="font-display text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
              {BUSINESS_INFO.operationalHours}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Buka {BUSINESS_INFO.operationalDays}
            </p>
          </div>
          <div>
            <p className="font-display text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
              Ekspres 24 Jam
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Tersedia paket kiloan prioritas &amp; {SATUAN_ITEMS.length} item satuan
            </p>
          </div>
          <div>
            <p className="font-display text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
              Radius Maks. {BUSINESS_INFO.deliveryMaxRadiusKm} km
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Antar-jemput praktis hanya Rp10.000/transaksi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
