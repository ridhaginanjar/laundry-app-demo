import {
  ADD_ONS,
  BUSINESS_INFO,
  KILOAN_RULES,
  KiloanPackage,
  SATUAN_ITEMS,
  SatuanItem,
} from '../config/laundryConfig';

export interface SelectedSatuanLine {
  item: SatuanItem;
  qty: number;
  subtotal: number;
}

export interface OrderEstimate {
  selectedPackage: KiloanPackage | null;
  rawWeightKg: number;
  billedWeightKg: number;
  isMinimumWeightApplied: boolean;
  kiloanSubtotal: number;
  satuanLines: SelectedSatuanLine[];
  satuanTotalCount: number;
  satuanSubtotal: number;
  isPewangiEligible: boolean;
  pewangiApplied: boolean;
  pewangiCost: number;
  antarJemputApplied: boolean;
  antarJemputCost: number;
  addOnsSubtotal: number;
  grandTotal: number;
  hasAnyOrderItem: boolean;
}

export interface CustomerOrderForm {
  customerName: string;
  pickupAddress: string;
  notes: string;
}

export const MAX_KILOAN_WEIGHT_KG = 200;

export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  return `Rp${rounded.toLocaleString('id-ID')}`;
}

export function formatWeightKg(weight: number): string {
  if (Number.isInteger(weight)) {
    return `${weight}`;
  }
  return weight.toLocaleString('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function sanitizeWhatsAppField(value: string): string {
  return value
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[*_~`]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function calculateOrderEstimate(params: {
  selectedPackageId: string | null;
  weightInputKg: number;
  satuanQuantities: Record<string, number>;
  usePewangiPremium: boolean;
  useAntarJemput: boolean;
}): OrderEstimate {
  const {
    selectedPackageId,
    weightInputKg,
    satuanQuantities,
    usePewangiPremium,
    useAntarJemput,
  } = params;

  const selectedPackage =
    KILOAN_RULES.packages.find((pkg) => pkg.id === selectedPackageId) ?? null;

  // BL-01: Tolak berat negatif, batasi presisi 2 desimal & batas atas wajar, lalu terapkan minimum 3 kg
  const rawPositive =
    Number.isFinite(weightInputKg) && weightInputKg > 0 ? weightInputKg : 0;
  const boundedWeight = Math.min(rawPositive, MAX_KILOAN_WEIGHT_KG);
  const safeWeight = Math.round(boundedWeight * 100) / 100;

  let billedWeightKg = 0;
  let isMinimumWeightApplied = false;

  if (selectedPackage && safeWeight > 0) {
    if (safeWeight < KILOAN_RULES.minimumWeightKg) {
      billedWeightKg = KILOAN_RULES.minimumWeightKg;
      isMinimumWeightApplied = true;
    } else {
      billedWeightKg = safeWeight;
    }
  }

  const kiloanSubtotal = selectedPackage
    ? Math.round(billedWeightKg * selectedPackage.pricePerKg)
    : 0;

  // BL-02: Sum only non-negative integer quantities > 0
  const satuanLines: SelectedSatuanLine[] = [];
  let satuanSubtotal = 0;
  let satuanTotalCount = 0;

  for (const item of SATUAN_ITEMS) {
    const rawQty = satuanQuantities[item.id] ?? 0;
    const qty = Number.isInteger(rawQty) && rawQty > 0 ? rawQty : 0;
    if (qty > 0) {
      const subtotal = qty * item.price;
      satuanLines.push({ item, qty, subtotal });
      satuanSubtotal += subtotal;
      satuanTotalCount += qty;
    }
  }

  // BL-03: Add-Ons calculation
  const isPewangiEligible = billedWeightKg > 0;
  const pewangiApplied = isPewangiEligible && usePewangiPremium;
  const pewangiCost = pewangiApplied
    ? Math.round(billedWeightKg * ADD_ONS.pewangiPremium.price)
    : 0;

  const antarJemputApplied = useAntarJemput;
  const antarJemputCost = antarJemputApplied ? ADD_ONS.antarJemput.price : 0;

  const addOnsSubtotal = pewangiCost + antarJemputCost;

  // BL-04: Grand total accumulation
  const grandTotal = kiloanSubtotal + satuanSubtotal + addOnsSubtotal;
  const hasAnyOrderItem = billedWeightKg > 0 || satuanTotalCount > 0;

  return {
    selectedPackage,
    rawWeightKg: safeWeight,
    billedWeightKg,
    isMinimumWeightApplied,
    kiloanSubtotal,
    satuanLines,
    satuanTotalCount,
    satuanSubtotal,
    isPewangiEligible,
    pewangiApplied,
    pewangiCost,
    antarJemputApplied,
    antarJemputCost,
    addOnsSubtotal,
    grandTotal,
    hasAnyOrderItem,
  };
}

/**
 * Menghasilkan teks pesan WhatsApp otomatis sesuai format template FT-05 pada PRD.
 */
export function buildWhatsAppMessage(
  estimate: OrderEstimate,
  form: CustomerOrderForm
): string {
  const customerName = sanitizeWhatsAppField(form.customerName);
  const serviceMethod = estimate.antarJemputApplied
    ? `Antar-Jemput (Maks. ${BUSINESS_INFO.deliveryMaxRadiusKm} km)`
    : 'Antar Sendiri ke Outlet';

  const addressText = estimate.antarJemputApplied
    ? sanitizeWhatsAppField(form.pickupAddress) || '-'
    : '-';
  const notesText = sanitizeWhatsAppField(form.notes) || '-';

  const lines: string[] = [
    `Halo Admin ${BUSINESS_INFO.brandName}, saya ingin memesan layanan laundry melalui website:`,
    '',
    '*Data Pemesan:*',
    `- Nama: ${customerName}`,
    `- Metode Layanan: ${serviceMethod}`,
    `- Alamat Penjemputan: ${addressText}`,
    `- Catatan Khusus: ${notesText}`,
    '',
    '*Rincian Estimasi Pesanan:*',
  ];

  if (estimate.selectedPackage && estimate.billedWeightKg > 0) {
    const rawStr = formatWeightKg(estimate.rawWeightKg);
    const billedStr = formatWeightKg(estimate.billedWeightKg);
    const pricePerKgStr = formatRupiah(estimate.selectedPackage.pricePerKg);
    const subtotalStr = formatRupiah(estimate.kiloanSubtotal);

    lines.push(
      `- Paket Kiloan: ${estimate.selectedPackage.name} (${rawStr} kg -> tertagih ${billedStr} kg x ${pricePerKgStr}) = ${subtotalStr}`
    );
  }

  if (estimate.satuanLines.length > 0) {
    lines.push('- Layanan Satuan:');
    for (const line of estimate.satuanLines) {
      lines.push(
        `  • ${line.item.name} (${line.qty}x) = ${formatRupiah(line.subtotal)}`
      );
    }
  }

  if (estimate.pewangiApplied || estimate.antarJemputApplied) {
    lines.push('- Layanan Tambahan:');
    if (estimate.pewangiApplied) {
      lines.push(
        `  • Pewangi Premium (${formatWeightKg(estimate.billedWeightKg)} kg x ${formatRupiah(ADD_ONS.pewangiPremium.price)}) = ${formatRupiah(estimate.pewangiCost)}`
      );
    }
    if (estimate.antarJemputApplied) {
      lines.push(
        `  • Antar-Jemput (Maks. ${BUSINESS_INFO.deliveryMaxRadiusKm} km) = ${formatRupiah(estimate.antarJemputCost)}`
      );
    }
  }

  lines.push('');
  lines.push(`*Total Perkiraan Biaya: ${formatRupiah(estimate.grandTotal)}*`);
  lines.push('_(Catatan: Total akhir mengikuti hasil penimbangan aktual oleh petugas)_');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encoded}`;
}
