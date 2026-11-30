import { FormEvent, useMemo, useRef, useState } from 'react';
import { AddOnSection } from './components/AddOnSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { KiloanSection } from './components/KiloanSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import {
  FormValidationErrors,
  OrderSummaryPanel,
  SubmittedOrderState,
} from './components/OrderSummaryPanel';
import { SatuanSection } from './components/SatuanSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BUSINESS_INFO } from './config/laundryConfig';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateOrderEstimate,
  CustomerOrderForm,
  MAX_KILOAN_WEIGHT_KG,
} from './utils/calculator';

const WEIGHT_INPUT_REGEX = /^\d*([.,]\d{0,2})?$/;

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [weightInputStr, setWeightInputStr] = useState<string>('');
  const [weightLimitNotice, setWeightLimitNotice] = useState<string | null>(null);
  const [satuanQuantities, setSatuanQuantities] = useState<Record<string, number>>({});
  const [usePewangiPremium, setUsePewangiPremium] = useState<boolean>(false);
  const [useAntarJemput, setUseAntarJemput] = useState<boolean>(false);

  const [form, setForm] = useState<CustomerOrderForm>({
    customerName: '',
    pickupAddress: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormValidationErrors>({});
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrderState | null>(null);

  const emptyOrderAlertRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const addressInputRef = useRef<HTMLTextAreaElement | null>(null);

  const numericWeight = useMemo(() => {
    const parsed = parseFloat(weightInputStr.replace(',', '.'));
    if (!Number.isFinite(parsed) || parsed <= 0) {
      return 0;
    }
    return Math.min(parsed, MAX_KILOAN_WEIGHT_KG);
  }, [weightInputStr]);

  const estimate = useMemo(
    () =>
      calculateOrderEstimate({
        selectedPackageId,
        weightInputKg: numericWeight,
        satuanQuantities,
        usePewangiPremium,
        useAntarJemput,
      }),
    [
      selectedPackageId,
      numericWeight,
      satuanQuantities,
      usePewangiPremium,
      useAntarJemput,
    ]
  );

  const handleSelectPackage = (packageId: string | null) => {
    setSelectedPackageId(packageId);
    setSubmittedOrder(null);
    setWeightLimitNotice(null);
    if (packageId === null) {
      setWeightInputStr('');
      setUsePewangiPremium(false);
    }
    setErrors((prev) => ({ ...prev, emptyOrder: undefined }));
  };

  const handleWeightInputChange = (nextValue: string) => {
    setSubmittedOrder(null);
    const trimmed = nextValue.trim();

    if (trimmed === '') {
      setWeightInputStr('');
      setWeightLimitNotice(null);
      setUsePewangiPremium(false);
      return;
    }

    // Tolak angka negatif (misal "-2") -> reset ke 0 sesuai TC-05
    if (trimmed.includes('-')) {
      setWeightInputStr('0');
      setWeightLimitNotice('Berat tidak boleh bernilai negatif dan direset ke 0 kg.');
      setUsePewangiPremium(false);
      return;
    }

    // Tolak karakter tidak valid seperti huruf atau notasi eksponen (misal "1e5")
    if (!WEIGHT_INPUT_REGEX.test(trimmed)) {
      setWeightLimitNotice(
        'Masukkan angka berat yang valid (maksimal 2 angka di belakang koma).'
      );
      return;
    }

    const parsed = parseFloat(trimmed.replace(',', '.'));
    if (Number.isFinite(parsed) && parsed > MAX_KILOAN_WEIGHT_KG) {
      setWeightInputStr(String(MAX_KILOAN_WEIGHT_KG));
      setWeightLimitNotice(
        `Maksimal estimasi berat per pesanan adalah ${MAX_KILOAN_WEIGHT_KG} kg.`
      );
      setErrors((prev) => ({ ...prev, emptyOrder: undefined }));
      return;
    }

    if (!Number.isFinite(parsed) || parsed <= 0) {
      setUsePewangiPremium(false);
    }

    setWeightLimitNotice(null);
    setWeightInputStr(trimmed);
    setErrors((prev) => ({ ...prev, emptyOrder: undefined }));
  };

  const handleAdjustWeight = (delta: number) => {
    setSubmittedOrder(null);
    setWeightLimitNotice(null);
    const next = Math.min(
      MAX_KILOAN_WEIGHT_KG,
      Math.max(0, Math.round((numericWeight + delta) * 10) / 10)
    );
    if (next === 0) {
      setUsePewangiPremium(false);
    }
    setWeightInputStr(next === 0 ? '' : String(next));
    setErrors((prev) => ({ ...prev, emptyOrder: undefined }));
  };

  const handleSetPresetWeight = (weight: number) => {
    setSubmittedOrder(null);
    setWeightLimitNotice(null);
    setWeightInputStr(String(Math.min(weight, MAX_KILOAN_WEIGHT_KG)));
    setErrors((prev) => ({ ...prev, emptyOrder: undefined }));
  };

  const handleChangeSatuanQty = (itemId: string, delta: number) => {
    setSubmittedOrder(null);
    setSatuanQuantities((prev) => {
      const current = prev[itemId] ?? 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const rest = { ...prev };
        delete rest[itemId];
        return rest;
      }
      return { ...prev, [itemId]: next };
    });
    setErrors((prev) => ({ ...prev, emptyOrder: undefined }));
  };

  const handleFormChange = (field: keyof CustomerOrderForm, value: string) => {
    setSubmittedOrder(null);
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'customerName' && value.trim()) {
      setErrors((prev) => ({ ...prev, customerName: undefined }));
    }
    if (field === 'pickupAddress' && value.trim()) {
      setErrors((prev) => ({ ...prev, pickupAddress: undefined }));
    }
  };

  const handleResetAll = () => {
    setSelectedPackageId(null);
    setWeightInputStr('');
    setWeightLimitNotice(null);
    setSatuanQuantities({});
    setUsePewangiPremium(false);
    setUseAntarJemput(false);
    setErrors({});
    setSubmittedOrder(null);
  };

  const handleSubmitOrder = (e: FormEvent): SubmittedOrderState | null => {
    e.preventDefault();
    const nextErrors: FormValidationErrors = {};

    if (!estimate.hasAnyOrderItem) {
      nextErrors.emptyOrder =
        'Silakan pilih minimal 1 layanan kiloan atau satuan terlebih dahulu.';
    }

    if (!form.customerName.trim()) {
      nextErrors.customerName = 'Nama pelanggan wajib diisi sebelum memesan.';
    }

    if (estimate.antarJemputApplied && !form.pickupAddress.trim()) {
      nextErrors.pickupAddress = `Alamat penjemputan wajib diisi untuk layanan antar-jemput (maks. ${BUSINESS_INFO.deliveryMaxRadiusKm} km).`;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedOrder(null);
      if (nextErrors.emptyOrder) {
        requestAnimationFrame(() => {
          emptyOrderAlertRef.current?.focus();
          emptyOrderAlertRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        });
      } else if (nextErrors.customerName) {
        nameInputRef.current?.focus();
        nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (nextErrors.pickupAddress) {
        addressInputRef.current?.focus();
        addressInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return null;
    }

    const message = buildWhatsAppMessage(estimate, form);
    const url = buildWhatsAppUrl(message);
    const result = { url, message };
    setSubmittedOrder(result);
    return result;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />

      <main className="flex-1">
        <HeroSection />

        <TestimonialsSection />

        {/* Bagian Katalog & Kalkulator Terpadu */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Kolom Kiri (Katalog Kiloan, Satuan, Add-Ons) */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-12 sm:space-y-14">
              <KiloanSection
                selectedPackageId={selectedPackageId}
                weightInputStr={weightInputStr}
                weightLimitNotice={weightLimitNotice}
                estimate={estimate}
                onSelectPackage={handleSelectPackage}
                onWeightInputChange={handleWeightInputChange}
                onAdjustWeight={handleAdjustWeight}
                onSetPresetWeight={handleSetPresetWeight}
              />

              <SatuanSection
                satuanQuantities={satuanQuantities}
                onChangeQuantity={handleChangeSatuanQty}
              />

              <AddOnSection
                usePewangiPremium={usePewangiPremium}
                useAntarJemput={useAntarJemput}
                estimate={estimate}
                onTogglePewangi={() => {
                  setSubmittedOrder(null);
                  setUsePewangiPremium((prev) => !prev);
                }}
                onToggleAntarJemput={() => {
                  setSubmittedOrder(null);
                  setUseAntarJemput((prev) => {
                    const next = !prev;
                    if (!next) {
                      setErrors((err) => ({ ...err, pickupAddress: undefined }));
                    }
                    return next;
                  });
                }}
              />
            </div>

            {/* Kolom Kanan (Ringkasan Real-Time & Form WhatsApp) */}
            <div className="lg:col-span-5 xl:col-span-4">
              <OrderSummaryPanel
                estimate={estimate}
                form={form}
                errors={errors}
                submittedOrder={submittedOrder}
                emptyOrderAlertRef={emptyOrderAlertRef}
                nameInputRef={nameInputRef}
                addressInputRef={addressInputRef}
                onFormChange={handleFormChange}
                onRemoveKiloan={() => handleSelectPackage(null)}
                onChangeSatuanQty={handleChangeSatuanQty}
                onResetAll={handleResetAll}
                onSubmitOrder={handleSubmitOrder}
              />
            </div>
          </div>
        </div>

        <FaqSection />
      </main>

      <Footer />

      <MobileStickyBar estimate={estimate} />
    </div>
  );
}
