import { FormEvent, RefObject, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ADD_ONS, BUSINESS_INFO } from '../config/laundryConfig';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  CustomerOrderForm,
  formatRupiah,
  formatWeightKg,
  OrderEstimate,
} from '../utils/calculator';

export interface FormValidationErrors {
  emptyOrder?: string;
  customerName?: string;
  pickupAddress?: string;
}

export interface SubmittedOrderState {
  url: string;
  message: string;
}

interface OrderSummaryPanelProps {
  estimate: OrderEstimate;
  form: CustomerOrderForm;
  errors: FormValidationErrors;
  submittedOrder: SubmittedOrderState | null;
  emptyOrderAlertRef: RefObject<HTMLDivElement | null>;
  nameInputRef: RefObject<HTMLInputElement | null>;
  addressInputRef: RefObject<HTMLTextAreaElement | null>;
  onFormChange: (field: keyof CustomerOrderForm, value: string) => void;
  onRemoveKiloan: () => void;
  onChangeSatuanQty: (itemId: string, delta: number) => void;
  onResetAll: () => void;
  onSubmitOrder: (e: FormEvent) => SubmittedOrderState | null;
}

export function OrderSummaryPanel({
  estimate,
  form,
  errors,
  submittedOrder,
  emptyOrderAlertRef,
  nameInputRef,
  addressInputRef,
  onFormChange,
  onRemoveKiloan,
  onChangeSatuanQty,
  onResetAll,
  onSubmitOrder,
}: OrderSummaryPanelProps) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [showMessagePreview, setShowMessagePreview] = useState(false);

  const previewMessage = buildWhatsAppMessage(estimate, form);
  const previewUrl = buildWhatsAppUrl(previewMessage);

  const handleFormSubmit = (e: FormEvent) => {
    const result = onSubmitOrder(e);
    if (result) {
      setCopied(false);
      setCopyFailed(false);

      // Buka WhatsApp melalui anchor terprogram (menghindari window.open)
      const link = document.createElement('a');
      link.href = result.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setCopyFailed(false);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setCopyFailed(true);
      setShowMessagePreview(true);
    }
  };

  return (
    <aside
      id="ringkasan-pesanan"
      aria-labelledby="summary-heading"
      className="scroll-mt-20 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h2
            id="summary-heading"
            className="font-display text-xl font-bold text-slate-900"
          >
            Ringkasan Estimasi
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Terhitung otomatis dari pilihan Anda
          </p>
        </div>

        {estimate.hasAnyOrderItem && (
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Daftar Item Terpilih */}
      <div className="py-4 border-b border-slate-200 space-y-3">
        {!estimate.hasAnyOrderItem ? (
          <p className="text-sm text-slate-500 py-2">
            {estimate.selectedPackage ? (
              <>
                Paket <strong className="text-slate-800">{estimate.selectedPackage.name}</strong>{' '}
                terpilih. Masukkan perkiraan berat (kg) untuk menghitung subtotal, atau
                tambahkan item satuan di sebelah kiri.
              </>
            ) : (
              'Belum ada layanan dipilih. Silakan pilih paket kiloan atau tambahkan item satuan di sebelah kiri.'
            )}
          </p>
        ) : (
          <>
            {/* Rincian Kiloan */}
            {estimate.selectedPackage && estimate.billedWeightKg > 0 && (
              <div className="flex items-start justify-between gap-2 text-sm">
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900">
                    {estimate.selectedPackage.name}
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums">
                    {estimate.isMinimumWeightApplied
                      ? `Input ${formatWeightKg(estimate.rawWeightKg)} kg -> tertagih ${formatWeightKg(estimate.billedWeightKg)} kg (min. 3 kg)`
                      : `${formatWeightKg(estimate.billedWeightKg)} kg`}{' '}
                    × {formatRupiah(estimate.selectedPackage.pricePerKg)}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {formatRupiah(estimate.kiloanSubtotal)}
                  </span>
                  <button
                    type="button"
                    onClick={onRemoveKiloan}
                    aria-label="Hapus layanan kiloan"
                    className="min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Rincian Item Satuan */}
            {estimate.satuanLines.length > 0 && (
              <div className="space-y-2 pt-1">
                {estimate.satuanLines.map((line) => (
                  <div
                    key={line.item.id}
                    className="flex items-start justify-between gap-2 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-slate-800">{line.item.name}</p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {line.qty}× {formatRupiah(line.item.price)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="font-semibold text-slate-900 tabular-nums">
                        {formatRupiah(line.subtotal)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChangeSatuanQty(line.item.id, -line.qty)}
                        aria-label={`Hapus ${line.item.name}`}
                        className="min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Rincian Add-Ons */}
            {(estimate.pewangiApplied || estimate.antarJemputApplied) && (
              <div className="space-y-2 pt-2 border-t border-slate-100">
                {estimate.pewangiApplied && (
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-slate-600">
                      {ADD_ONS.pewangiPremium.name} (
                      <span className="tabular-nums">
                        {formatWeightKg(estimate.billedWeightKg)} kg
                      </span>
                      )
                    </span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(estimate.pewangiCost)}
                    </span>
                  </div>
                )}

                {estimate.antarJemputApplied && (
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-slate-600">
                      {ADD_ONS.antarJemput.name} (Maks.{' '}
                      {BUSINESS_INFO.deliveryMaxRadiusKm} km)
                    </span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(estimate.antarJemputCost)}
                    </span>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Total Perkiraan Biaya */}
      <div className="py-4 border-b border-slate-200">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-sm font-semibold text-slate-700">
            Total Perkiraan Biaya
          </span>
          <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
            {formatRupiah(estimate.grandTotal)}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
          Perkiraan awal. Total akhir mengikuti hasil penimbangan aktual oleh petugas{' '}
          {BUSINESS_INFO.brandName}.
        </p>
      </div>

      {/* Formulir Pemesan Ringkas (FT-05) */}
      <form onSubmit={handleFormSubmit} noValidate className="pt-5 space-y-4">
        {errors.emptyOrder && (
          <div
            ref={emptyOrderAlertRef}
            tabIndex={-1}
            role="alert"
            className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs sm:text-sm text-rose-800 focus:outline-2 focus:outline-rose-500"
          >
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p>{errors.emptyOrder}</p>
              <a
                href="#kiloan"
                className="inline-block mt-1 font-semibold underline underline-offset-2 text-rose-900 hover:text-rose-700"
              >
                Pilih layanan kiloan atau satuan
              </a>
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="customer-name"
            className="block text-sm font-semibold text-slate-900 mb-1.5"
          >
            Nama Pelanggan <span className="text-rose-600">*</span>
          </label>
          <input
            ref={nameInputRef}
            id="customer-name"
            type="text"
            maxLength={80}
            required
            value={form.customerName}
            onChange={(e) => onFormChange('customerName', e.target.value)}
            placeholder="Contoh: Ibu Siti / Pak Budi"
            aria-invalid={Boolean(errors.customerName)}
            aria-describedby={errors.customerName ? 'error-customer-name' : undefined}
            className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-xl placeholder:text-slate-400 focus:outline-2 focus:outline-sky-600 ${
              errors.customerName ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300'
            }`}
          />
          {errors.customerName && (
            <p
              id="error-customer-name"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.customerName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="pickup-address"
            className="block text-sm font-semibold text-slate-900 mb-1"
          >
            Alamat Penjemputan / Kecamatan{' '}
            {estimate.antarJemputApplied ? (
              <span className="text-rose-600">*</span>
            ) : (
              <span className="font-normal text-xs text-slate-500">(Opsional)</span>
            )}
          </label>
          <p className="text-xs text-slate-500 mb-1.5">
            {estimate.antarJemputApplied
              ? `Wajib diisi untuk layanan antar-jemput (maks. ${BUSINESS_INFO.deliveryMaxRadiusKm} km dari ${BUSINESS_INFO.outletAddress}).`
              : 'Kosongkan jika Anda mengantar dan mengambil sendiri ke outlet.'}
          </p>
          <textarea
            ref={addressInputRef}
            id="pickup-address"
            rows={2}
            maxLength={250}
            required={estimate.antarJemputApplied}
            value={form.pickupAddress}
            onChange={(e) => onFormChange('pickupAddress', e.target.value)}
            placeholder="Contoh: Jl. Melati No. 10, Pondok Aren"
            aria-invalid={Boolean(errors.pickupAddress)}
            aria-describedby={errors.pickupAddress ? 'error-pickup-address' : undefined}
            className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-xl placeholder:text-slate-400 focus:outline-2 focus:outline-sky-600 resize-y ${
              errors.pickupAddress ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300'
            }`}
          />
          {errors.pickupAddress && (
            <p
              id="error-pickup-address"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.pickupAddress}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="order-notes"
            className="block text-sm font-semibold text-slate-900 mb-1.5"
          >
            Catatan Khusus{' '}
            <span className="font-normal text-xs text-slate-500">(Opsional)</span>
          </label>
          <input
            id="order-notes"
            type="text"
            maxLength={200}
            value={form.notes}
            onChange={(e) => onFormChange('notes', e.target.value)}
            placeholder="Contoh: Pisahkan pakaian putih / jemput jam 10.00"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl placeholder:text-slate-400 focus:outline-2 focus:outline-sky-600"
          />
        </div>

        <button
          type="submit"
          className="w-full min-h-[48px] px-5 py-3 flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Pesan via WhatsApp</span>
        </button>

        {/* Pratinjau Teks Pesan WhatsApp (Dapat Dibuka/Tutup) */}
        {estimate.hasAnyOrderItem && (
          <div className="pt-1">
            <button
              type="button"
              aria-expanded={showMessagePreview}
              onClick={() => setShowMessagePreview((prev) => !prev)}
              className="w-full min-h-[44px] px-3 py-2 flex items-center justify-between text-xs font-medium text-slate-600 hover:text-slate-900 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-100/70 transition-colors cursor-pointer"
            >
              <span>Lihat pratinjau pesan WhatsApp</span>
              {showMessagePreview ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>

            {showMessagePreview && (
              <div className="mt-2 space-y-2">
                {copyFailed && (
                  <p role="status" className="text-xs font-medium text-amber-800">
                    Salin otomatis diblokir browser — silakan pilih dan salin teks di
                    bawah ini secara manual:
                  </p>
                )}
                <textarea
                  readOnly
                  rows={8}
                  value={previewMessage}
                  onFocus={(e) => e.currentTarget.select()}
                  aria-label="Pratinjau teks pesanan WhatsApp"
                  className="w-full p-3 text-xs leading-relaxed text-slate-700 bg-slate-50 border border-slate-200 rounded-xl font-mono resize-y focus:outline-2 focus:outline-sky-600"
                />
              </div>
            )}
          </div>
        )}

        {/* Panel Konfirmasi Setelah Validasi Berhasil */}
        {submittedOrder && (
          <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-3">
            <div className="flex items-start gap-2 text-xs sm:text-sm text-sky-900 font-medium">
              <Check className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Rincian pesanan siap dikirim ke WhatsApp Admin {BUSINESS_INFO.brandName}.
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[44px] px-3 py-2 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Buka WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="flex-1 min-h-[44px] px-3 py-2 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-sky-800 bg-white border border-sky-300 hover:bg-sky-100/60 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Teks Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Salin Teks</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </aside>
  );
}
