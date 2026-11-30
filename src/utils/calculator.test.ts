import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ADD_ONS,
  BUSINESS_INFO,
  FAQ_ITEMS,
  KILOAN_RULES,
  SATUAN_ITEMS,
  TESTIMONIALS,
  TESTIMONIALS_SECTION,
} from '../config/laundryConfig.ts';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateOrderEstimate,
  formatRupiah,
  MAX_KILOAN_WEIGHT_KG,
  sanitizeWhatsAppField,
} from './calculator.ts';

test('Konfigurasi RAPIIN MATE valid dan tidak ada ID item satuan duplikat', () => {
  assert.equal(BUSINESS_INFO.brandName, 'RAPIIN MATE');
  assert.equal(BUSINESS_INFO.whatsappNumber, '6282110000098');
  assert.ok(BUSINESS_INFO.heroIllustrationUrl.length > 0);
  assert.equal(KILOAN_RULES.minimumWeightKg, 3);
  assert.equal(KILOAN_RULES.packages.length, 3);
  for (const pkg of KILOAN_RULES.packages) {
    assert.ok(pkg.imageUrl.length > 0, `Gambar paket ${pkg.name} wajib ada`);
  }
  assert.equal(SATUAN_ITEMS.length, 28);
  assert.ok(FAQ_ITEMS.length >= 4);
  assert.equal(TESTIMONIALS.length, 5);
  assert.ok(TESTIMONIALS_SECTION.subtitle.length > 0);

  const ids = new Set(SATUAN_ITEMS.map((item) => item.id));
  assert.equal(ids.size, 28);

  for (const item of SATUAN_ITEMS) {
    assert.ok(item.price > 0, `Harga ${item.name} harus > 0`);
  }
});

test('TC-01: Kiloan di atas minimum (4 kg Cuci Setrika) + Pewangi Premium + Antar-Jemput', () => {
  const estimate = calculateOrderEstimate({
    selectedPackageId: 'kiloan-cuci-setrika',
    weightInputKg: 4,
    satuanQuantities: {},
    usePewangiPremium: true,
    useAntarJemput: true,
  });

  assert.equal(estimate.billedWeightKg, 4);
  assert.equal(estimate.isMinimumWeightApplied, false);
  assert.equal(estimate.kiloanSubtotal, 32000);
  assert.equal(estimate.pewangiCost, 8000);
  assert.equal(estimate.antarJemputCost, 10000);
  assert.equal(estimate.grandTotal, 50000);
  assert.equal(formatRupiah(estimate.grandTotal), 'Rp50.000');

  const msg = buildWhatsAppMessage(estimate, {
    customerName: 'Siti',
    pickupAddress: 'Jl. Melati No. 10',
    notes: '',
  });
  assert.match(msg, /Nama: Siti/);
  assert.match(msg, /Alamat Penjemputan: Jl\. Melati No\. 10/);
  assert.match(msg, /Total Perkiraan Biaya: Rp50\.000/);
});

test('TC-02: Kiloan di bawah minimum (2 kg Ekspres -> 3 kg) + Sepatu & Helm tanpa antar-jemput', () => {
  const estimate = calculateOrderEstimate({
    selectedPackageId: 'kiloan-cuci-setrika-ekspres',
    weightInputKg: 2,
    satuanQuantities: {
      'sat-21': 1, // Sepatu Rp40.000
      'sat-25': 1, // Helm Rp30.000
    },
    usePewangiPremium: false,
    useAntarJemput: false,
  });

  assert.equal(estimate.billedWeightKg, 3);
  assert.equal(estimate.isMinimumWeightApplied, true);
  assert.equal(estimate.kiloanSubtotal, 45000);
  assert.equal(estimate.satuanSubtotal, 70000);
  assert.equal(estimate.grandTotal, 115000);

  const msg = buildWhatsAppMessage(estimate, {
    customerName: 'Andi',
    pickupAddress: 'Rumah Andi',
    notes: 'Ambil sore',
  });
  assert.match(msg, /Metode Layanan: Antar Sendiri ke Outlet/);
  assert.match(msg, /Alamat Penjemputan: -/);
  assert.match(msg, /Total Perkiraan Biaya: Rp115\.000/);
});

test('TC-05 & AC-02: Nilai batas 2.9 kg vs 3 kg, input negatif, dan batas maksimum', () => {
  const underMin = calculateOrderEstimate({
    selectedPackageId: 'kiloan-cuci-lipat',
    weightInputKg: 2.9,
    satuanQuantities: {},
    usePewangiPremium: false,
    useAntarJemput: false,
  });
  assert.equal(underMin.billedWeightKg, 3);
  assert.equal(underMin.isMinimumWeightApplied, true);
  assert.equal(underMin.kiloanSubtotal, 18000);

  const exactMin = calculateOrderEstimate({
    selectedPackageId: 'kiloan-cuci-lipat',
    weightInputKg: 3,
    satuanQuantities: {},
    usePewangiPremium: false,
    useAntarJemput: false,
  });
  assert.equal(exactMin.billedWeightKg, 3);
  assert.equal(exactMin.isMinimumWeightApplied, false);
  assert.equal(exactMin.kiloanSubtotal, 18000);

  const negative = calculateOrderEstimate({
    selectedPackageId: 'kiloan-cuci-lipat',
    weightInputKg: -2,
    satuanQuantities: {},
    usePewangiPremium: false,
    useAntarJemput: false,
  });
  assert.equal(negative.rawWeightKg, 0);
  assert.equal(negative.billedWeightKg, 0);
  assert.equal(negative.kiloanSubtotal, 0);

  const overMax = calculateOrderEstimate({
    selectedPackageId: 'kiloan-cuci-lipat',
    weightInputKg: 999,
    satuanQuantities: {},
    usePewangiPremium: false,
    useAntarJemput: false,
  });
  assert.equal(overMax.rawWeightKg, MAX_KILOAN_WEIGHT_KG);
  assert.equal(overMax.billedWeightKg, MAX_KILOAN_WEIGHT_KG);
});

test('TC-06 & AC-04: Pesanan khusus item satuan tanpa kiloan menonaktifkan Pewangi Premium', () => {
  const estimate = calculateOrderEstimate({
    selectedPackageId: null,
    weightInputKg: 0,
    satuanQuantities: {
      'sat-28': 1, // Stroller Bayi Rp120.000
      'sat-20': 2, // Dasi / Syal / Pashmina 2x Rp15.000 = Rp30.000
    },
    usePewangiPremium: true, // Harus diabaikan karena tanpa kiloan
    useAntarJemput: false,
  });

  assert.equal(estimate.isPewangiEligible, false);
  assert.equal(estimate.pewangiApplied, false);
  assert.equal(estimate.pewangiCost, 0);
  assert.equal(estimate.kiloanSubtotal, 0);
  assert.equal(estimate.satuanSubtotal, 150000);
  assert.equal(estimate.grandTotal, 150000);
});

test('BL-04 Contoh Gabungan PRD: Cuci Lipat 2 kg + 1 Bedcover + Pewangi + Antar-Jemput = Rp74.000', () => {
  const estimate = calculateOrderEstimate({
    selectedPackageId: 'kiloan-cuci-lipat',
    weightInputKg: 2,
    satuanQuantities: {
      'sat-01': 1, // Bedcover Rp40.000
    },
    usePewangiPremium: true,
    useAntarJemput: true,
  });

  assert.equal(estimate.kiloanSubtotal, 18000);
  assert.equal(estimate.satuanSubtotal, 40000);
  assert.equal(estimate.pewangiCost, 3 * ADD_ONS.pewangiPremium.price);
  assert.equal(estimate.antarJemputCost, ADD_ONS.antarJemput.price);
  assert.equal(estimate.grandTotal, 74000);
});

test('Sanitasi newline & karakter markdown pada pesan dan URL WhatsApp', () => {
  assert.equal(
    sanitizeWhatsAppField('Jl. Melati\nBlok *B2* _Pondok Aren_'),
    'Jl. Melati Blok B2 Pondok Aren'
  );

  const estimate = calculateOrderEstimate({
    selectedPackageId: 'kiloan-cuci-setrika',
    weightInputKg: 3,
    satuanQuantities: {},
    usePewangiPremium: false,
    useAntarJemput: true,
  });
  const msg = buildWhatsAppMessage(estimate, {
    customerName: 'Budi*',
    pickupAddress: 'Jl. Melati\nNo. 5',
    notes: '_Pisahkan_',
  });
  assert.match(msg, /- Nama: Budi/);
  assert.match(msg, /- Alamat Penjemputan: Jl\. Melati No\. 5/);
  assert.match(msg, /- Catatan Khusus: Pisahkan/);

  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=`));
});
