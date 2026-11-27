import { useState } from 'react';
import { AlertCircle, Check, Minus, Plus, Scale, Shirt } from 'lucide-react';
import { KILOAN_RULES } from '../config/laundryConfig';
import {
  formatRupiah,
  formatWeightKg,
  MAX_KILOAN_WEIGHT_KG,
  OrderEstimate,
} from '../utils/calculator';

interface KiloanSectionProps {
  selectedPackageId: string | null;
  weightInputStr: string;
  weightLimitNotice: string | null;
  estimate: OrderEstimate;
  onSelectPackage: (packageId: string | null) => void;
  onWeightInputChange: (nextValue: string) => void;
  onAdjustWeight: (delta: number) => void;
  onSetPresetWeight: (weight: number) => void;
}

const PRESET_WEIGHTS = [2, 3, 5, 8];

export function KiloanSection({
  selectedPackageId,
  weightInputStr,
  weightLimitNotice,
  estimate,
  onSelectPackage,
  onWeightInputChange,
  onAdjustWeight,
  onSetPresetWeight,
}: KiloanSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleCardClick = (pkgId: string) => {
    if (selectedPackageId === pkgId) {
      onSelectPackage(null);
    } else {
      onSelectPackage(pkgId);
    }
  };

  return (
    <section id="kiloan" aria-labelledby="kiloan-heading" className="scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <h2
            id="kiloan-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900"
          >
            01. Paket Laundry Kiloan
          </h2>
          <p className="mt-1 text-sm sm:text-base text-slate-600">
            Pilih satu paket kiloan dan masukkan perkiraan berat. Ketentuan minimum berat
            adalah{' '}
            <span className="font-semibold text-slate-800">
              {KILOAN_RULES.minimumWeightKg} kg
            </span>{' '}
            per pesanan kiloan.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectPackage(null)}
          className={`self-start sm:self-auto min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedPackageId === null
              ? 'border-sky-600 bg-sky-50 text-sky-800'
              : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          {selectedPackageId === null
            ? 'Tanpa Paket Kiloan (Aktif)'
            : 'Tidak Memilih Kiloan'}
        </button>
      </div>

      {/* 3 Kartu Paket Kiloan dengan Ilustrasi */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {KILOAN_RULES.packages.map((pkg) => {
          const isSelected = selectedPackageId === pkg.id;
          const imgFailed = failedImages[pkg.id];

          return (
            <button
              key={pkg.id}
              type="button"
              onClick={() => handleCardClick(pkg.id)}
              aria-pressed={isSelected}
              className={`text-left p-4 rounded-2xl border transition-colors flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isSelected
                  ? 'border-sky-600 bg-sky-50/60 ring-1 ring-sky-600'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div>
                {/* Gambar Ilustrasi Paket */}
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-100 mb-3.5">
                  {!imgFailed ? (
                    <img
                      src={pkg.imageUrl}
                      alt={`Ilustrasi layanan ${pkg.name}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [pkg.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 to-slate-100 text-sky-700 p-4">
                      <Shirt className="w-8 h-8 mb-1.5" aria-hidden="true" />
                      <span className="text-xs font-semibold text-slate-700">
                        {pkg.name}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {pkg.turnaroundLabel} · Min. {KILOAN_RULES.minimumWeightKg} kg
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                      {pkg.name}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-sky-600 border-sky-600 text-white'
                        : 'border-slate-300 bg-white text-transparent'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {pkg.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80 flex items-baseline justify-between">
                <span className="font-display text-xl font-bold text-slate-900 tabular-nums">
                  {formatRupiah(pkg.pricePerKg)}
                  <span className="text-sm font-normal text-slate-500">/{pkg.unit}</span>
                </span>
                <span
                  className={`text-xs font-semibold ${
                    isSelected ? 'text-sky-700' : 'text-slate-500'
                  }`}
                >
                  {isSelected ? 'Terpilih' : 'Pilih Paket'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Input Berat Terintegrasi (BL-01) */}
      <div className="mt-5 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1">
            <label
              htmlFor="kiloan-weight-input"
              className="flex items-center gap-2 text-sm font-semibold text-slate-900"
            >
              <Scale className="w-4 h-4 text-sky-600" aria-hidden="true" />
              <span>Perkiraan Berat Cucian Kiloan (kg)</span>
            </label>
            <p className="text-xs sm:text-sm text-slate-600">
              {selectedPackageId
                ? `Paket aktif: ${estimate.selectedPackage?.name}. Masukkan angka berat (maks. ${MAX_KILOAN_WEIGHT_KG} kg) atau pilih cepat di samping.`
                : 'Pilih salah satu paket kiloan di atas terlebih dahulu untuk menghitung berat kiloan.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Stepper + Input Angka Terkontrol */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onAdjustWeight(-0.5)}
                disabled={!selectedPackageId || estimate.rawWeightKg <= 0}
                aria-label="Kurangi berat 0,5 kg"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>

              <div className="relative flex items-center">
                <input
                  id="kiloan-weight-input"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={weightInputStr}
                  disabled={!selectedPackageId}
                  onChange={(e) => onWeightInputChange(e.target.value)}
                  placeholder="0"
                  aria-describedby="kiloan-weight-helper"
                  className="w-28 min-h-[44px] pl-3 pr-9 py-2 text-center font-semibold text-slate-900 bg-white border border-slate-300 rounded-xl tabular-nums focus:outline-2 focus:outline-sky-600 disabled:bg-slate-100 disabled:text-slate-400"
                />
                <span className="absolute right-3 text-xs font-medium text-slate-500 pointer-events-none">
                  kg
                </span>
              </div>

              <button
                type="button"
                onClick={() => onAdjustWeight(0.5)}
                disabled={!selectedPackageId || estimate.rawWeightKg >= MAX_KILOAN_WEIGHT_KG}
                aria-label="Tambah berat 0,5 kg"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Preset Berat Cepat */}
            <div className="flex flex-wrap items-center gap-1.5">
              {PRESET_WEIGHTS.map((preset) => {
                const isSame =
                  selectedPackageId !== null && estimate.rawWeightKg === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    disabled={!selectedPackageId}
                    onClick={() => onSetPresetWeight(preset)}
                    className={`min-h-[44px] px-3 py-2 text-xs font-semibold rounded-xl border tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      isSame
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {preset} kg
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {weightLimitNotice && (
          <p
            role="status"
            className="mt-3 flex items-center gap-1.5 text-xs font-medium text-amber-800"
          >
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
            <span>{weightLimitNotice}</span>
          </p>
        )}

        {/* Status Minimum Berat & Subtotal Kiloan */}
        <div
          id="kiloan-weight-helper"
          className="mt-4 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2 text-xs sm:text-sm">
            {estimate.isMinimumWeightApplied ? (
              <>
                <AlertCircle
                  className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-amber-900 font-medium">
                  Minimum berat {KILOAN_RULES.minimumWeightKg} kg diberlakukan: berat input{' '}
                  <span className="tabular-nums">
                    {formatWeightKg(estimate.rawWeightKg)} kg
                  </span>{' '}
                  dihitung tertagih{' '}
                  <span className="tabular-nums font-bold">
                    {formatWeightKg(estimate.billedWeightKg)} kg
                  </span>
                  .
                </span>
              </>
            ) : estimate.selectedPackage && estimate.billedWeightKg > 0 ? (
              <span className="text-slate-600">
                Berat tertagih:{' '}
                <strong className="text-slate-900 tabular-nums">
                  {formatWeightKg(estimate.billedWeightKg)} kg
                </strong>{' '}
                × {formatRupiah(estimate.selectedPackage.pricePerKg)}
              </span>
            ) : (
              <span className="text-slate-500">
                {selectedPackageId
                  ? 'Masukkan berat lebih dari 0 kg untuk menghitung biaya kiloan.'
                  : 'Tidak ada layanan kiloan dipilih (hanya memesan item satuan diperbolehkan tanpa minimum 3 kg).'}
              </span>
            )}
          </div>

          <div className="flex items-baseline gap-2 shrink-0">
            <span className="text-xs font-medium text-slate-500">Subtotal Kiloan:</span>
            <span className="font-display text-lg font-bold text-slate-900 tabular-nums">
              {formatRupiah(estimate.kiloanSubtotal)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
