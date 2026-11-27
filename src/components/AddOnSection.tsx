import { Check, Sparkles, Truck } from 'lucide-react';
import { ADD_ONS, BUSINESS_INFO } from '../config/laundryConfig';
import { formatRupiah, formatWeightKg, OrderEstimate } from '../utils/calculator';

interface AddOnSectionProps {
  usePewangiPremium: boolean;
  useAntarJemput: boolean;
  estimate: OrderEstimate;
  onTogglePewangi: () => void;
  onToggleAntarJemput: () => void;
}

export function AddOnSection({
  usePewangiPremium,
  useAntarJemput,
  estimate,
  onTogglePewangi,
  onToggleAntarJemput,
}: AddOnSectionProps) {
  const pewangiDisabled = !estimate.isPewangiEligible;

  return (
    <section id="layanan-tambahan" aria-labelledby="addons-heading" className="scroll-mt-20">
      <div className="mb-5">
        <h2
          id="addons-heading"
          className="font-display text-2xl font-bold tracking-tight text-slate-900"
        >
          03. Layanan Tambahan (Add-Ons)
        </h2>
        <p className="mt-1 text-sm sm:text-base text-slate-600">
          Opsional sesuai kebutuhan cucian dan metode pengiriman Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Add-On 1: Pewangi Premium */}
        <button
          type="button"
          onClick={onTogglePewangi}
          disabled={pewangiDisabled}
          aria-pressed={estimate.pewangiApplied}
          className={`text-left p-5 rounded-2xl border transition-colors flex flex-col justify-between gap-4 ${
            pewangiDisabled
              ? 'border-slate-200 bg-slate-50 opacity-70 cursor-not-allowed'
              : estimate.pewangiApplied
                ? 'border-sky-600 bg-sky-50/60 ring-1 ring-sky-600 cursor-pointer'
                : 'border-slate-200 bg-white hover:border-slate-300 cursor-pointer'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  estimate.pewangiApplied
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {ADD_ONS.pewangiPremium.name}
                </h3>
                <p className="text-sm font-semibold text-sky-700 tabular-nums mt-0.5">
                  +{formatRupiah(ADD_ONS.pewangiPremium.price)} / kg tertagih
                </p>
              </div>
            </div>

            <span
              aria-hidden="true"
              className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                estimate.pewangiApplied
                  ? 'bg-sky-600 border-sky-600 text-white'
                  : 'border-slate-300 bg-white text-transparent'
              }`}
            >
              <Check className="w-4 h-4" />
            </span>
          </div>

          <div className="text-xs sm:text-sm text-slate-600">
            {pewangiDisabled ? (
              <span className="font-medium text-slate-600">
                Khusus layanan kiloan — pilih paket kiloan dan isi berat terlebih dahulu
                untuk mengaktifkan opsi ini.
              </span>
            ) : estimate.pewangiApplied ? (
              <span className="font-medium text-sky-800 tabular-nums">
                Aktif: {formatWeightKg(estimate.billedWeightKg)} kg ×{' '}
                {formatRupiah(ADD_ONS.pewangiPremium.price)} ={' '}
                {formatRupiah(estimate.pewangiCost)}
              </span>
            ) : (
              <span>{ADD_ONS.pewangiPremium.conditionNote}</span>
            )}
          </div>
        </button>

        {/* Add-On 2: Antar-Jemput */}
        <button
          type="button"
          onClick={onToggleAntarJemput}
          aria-pressed={estimate.antarJemputApplied}
          className={`text-left p-5 rounded-2xl border transition-colors flex flex-col justify-between gap-4 cursor-pointer ${
            estimate.antarJemputApplied
              ? 'border-sky-600 bg-sky-50/60 ring-1 ring-sky-600'
              : 'border-slate-200 bg-white hover:border-slate-300'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  estimate.antarJemputApplied
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Truck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {ADD_ONS.antarJemput.name}
                </h3>
                <p className="text-sm font-semibold text-sky-700 tabular-nums mt-0.5">
                  +{formatRupiah(ADD_ONS.antarJemput.price)} / transaksi
                </p>
              </div>
            </div>

            <span
              aria-hidden="true"
              className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                estimate.antarJemputApplied
                  ? 'bg-sky-600 border-sky-600 text-white'
                  : 'border-slate-300 bg-white text-transparent'
              }`}
            >
              <Check className="w-4 h-4" />
            </span>
          </div>

          <div className="text-xs sm:text-sm text-slate-600">
            <span className="font-medium text-slate-700">
              Berlaku untuk jarak maksimal {BUSINESS_INFO.deliveryMaxRadiusKm} km dari
              outlet {BUSINESS_INFO.outletAddress}.
            </span>{' '}
            {estimate.antarJemputApplied
              ? 'Kolom alamat penjemputan di ringkasan wajib diisi.'
              : 'Jika tidak dicentang, cucian diantar/diambil langsung ke outlet.'}
          </div>
        </button>
      </div>
    </section>
  );
}
