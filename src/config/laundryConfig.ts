/**
 * ============================================================================
 * PUSAT KONFIGURASI RAPIIN MATE
 * ============================================================================
 * Seluruh profil usaha, jam operasional, nomor WhatsApp, gambar layanan,
 * FAQ, dan daftar harga disimpan di satu file ini. Ubah nilai di bawah ini
 * kapan saja tanpa perlu menyentuh kode tampilan website.
 */

export interface BusinessInfo {
  brandName: string;
  tagline: string;
  yearsOperating: number;
  whatsappNumber: string; // Format internasional tanpa tanda +, misal: 6282110000098
  operationalHours: string;
  operationalDays: string;
  outletAddress: string;
  deliveryMaxRadiusKm: number;
  heroIllustrationUrl: string;
}

export interface KiloanPackage {
  id: string;
  name: string;
  pricePerKg: number;
  unit: string;
  turnaroundLabel: string;
  description: string;
  imageUrl: string;
}

export interface KiloanRules {
  minimumWeightKg: number;
  packages: KiloanPackage[];
}

export type SatuanCategory =
  | 'Perlengkapan Tidur & Rumah'
  | 'Pakaian Formal & Acara'
  | 'Pakaian Ibadah & Muslim'
  | 'Pakaian Kasual & Luar'
  | 'Aksesori, Tas & Alas Kaki'
  | 'Perlengkapan Khusus & Anak';

export interface SatuanItem {
  id: string;
  name: string;
  category: SatuanCategory;
  price: number;
}

export interface AddOnConfig {
  id: 'addon-antar-jemput' | 'addon-pewangi-premium';
  name: string;
  billingType: 'flat_per_order' | 'per_billed_kg';
  price: number;
  conditionNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  quote: string;
}

export const BUSINESS_INFO: BusinessInfo = {
  brandName: 'RAPIIN MATE',
  tagline: 'Laundry bersih, wangi higienis, dan rapi setiap hari di sekitar Anda.',
  yearsOperating: 1,
  whatsappNumber: '6282110000098',
  operationalHours: '07.00 – 21.00 WIB',
  operationalDays: 'Setiap Hari (Senin – Minggu)',
  outletAddress: 'Pondok Aren, Bintaro',
  deliveryMaxRadiusKm: 5,
  heroIllustrationUrl: '/src/assets/images/hero_laundry_3d_1795750164439.jpg',
};

export const KILOAN_RULES: KiloanRules = {
  minimumWeightKg: 3,
  packages: [
    {
      id: 'kiloan-cuci-lipat',
      name: 'Cuci Lipat',
      pricePerKg: 6000,
      unit: 'kg',
      turnaroundLabel: 'Reguler 2–3 hari',
      description:
        'Pakaian dicuci secara higienis, dikeringkan secara optimal, dan dilipat rapi tanpa proses penyetrikaan.',
      imageUrl: '/src/assets/images/kiloan_cuci_lipat_1795750164384.jpg',
    },
    {
      id: 'kiloan-cuci-setrika',
      name: 'Cuci Setrika',
      pricePerKg: 8000,
      unit: 'kg',
      turnaroundLabel: 'Reguler 2–3 hari',
      description:
        'Pakaian dicuci, diberi pewangi, disetrika hingga rapi, kemudian dilipat dan dikemas dalam kemasan bersegel.',
      imageUrl: '/src/assets/images/kiloan_cuci_setrika_1795750165604.jpg',
    },
    {
      id: 'kiloan-cuci-setrika-ekspres',
      name: 'Cuci Setrika Ekspres',
      pricePerKg: 15000,
      unit: 'kg',
      turnaroundLabel: 'Prioritas 24 jam',
      description:
        'Mendapatkan layanan cuci dan setrika dengan prioritas pengerjaan serta jaminan selesai dalam waktu 24 jam sehingga dapat diambil keesokan harinya.',
      imageUrl: '/src/assets/images/kiloan_cuci_ekspres_1795750165637.jpg',
    },
  ],
};

export const SATUAN_CATEGORIES: SatuanCategory[] = [
  'Perlengkapan Tidur & Rumah',
  'Pakaian Formal & Acara',
  'Pakaian Ibadah & Muslim',
  'Pakaian Kasual & Luar',
  'Aksesori, Tas & Alas Kaki',
  'Perlengkapan Khusus & Anak',
];

export const SATUAN_ITEMS: SatuanItem[] = [
  { id: 'sat-01', name: 'Bedcover', category: 'Perlengkapan Tidur & Rumah', price: 40000 },
  { id: 'sat-02', name: 'Seprai', category: 'Perlengkapan Tidur & Rumah', price: 60000 },
  { id: 'sat-03', name: 'Selimut Tebal / Blanket', category: 'Perlengkapan Tidur & Rumah', price: 30000 },
  { id: 'sat-04', name: 'Bantal / Guling', category: 'Perlengkapan Tidur & Rumah', price: 25000 },
  { id: 'sat-05', name: 'Matras Protector', category: 'Perlengkapan Tidur & Rumah', price: 35000 },
  { id: 'sat-06', name: 'Gorden (per lembar)', category: 'Perlengkapan Tidur & Rumah', price: 25000 },
  { id: 'sat-07', name: 'Karpet Standar / Sajadah Tebal', category: 'Perlengkapan Tidur & Rumah', price: 40000 },
  { id: 'sat-08', name: 'Handuk Besar', category: 'Perlengkapan Tidur & Rumah', price: 15000 },
  { id: 'sat-09', name: 'Jas', category: 'Pakaian Formal & Acara', price: 30000 },
  { id: 'sat-10', name: 'Blazer / Rompi (Vest)', category: 'Pakaian Formal & Acara', price: 25000 },
  { id: 'sat-11', name: 'Celana Bahan', category: 'Pakaian Formal & Acara', price: 30000 },
  { id: 'sat-12', name: 'Rok Bahan / Rok Plisket', category: 'Pakaian Formal & Acara', price: 25000 },
  { id: 'sat-13', name: 'Batik / Kemeja', category: 'Pakaian Formal & Acara', price: 25000 },
  { id: 'sat-14', name: 'Kebaya / Gaun Pesta', category: 'Pakaian Formal & Acara', price: 45000 },
  { id: 'sat-15', name: 'Gamis / Abaya / Kaftan', category: 'Pakaian Ibadah & Muslim', price: 30000 },
  { id: 'sat-16', name: 'Mukena Set', category: 'Pakaian Ibadah & Muslim', price: 25000 },
  { id: 'sat-17', name: 'Jaket Kulit / Jaket Tebal', category: 'Pakaian Kasual & Luar', price: 50000 },
  { id: 'sat-18', name: 'Jaket Denim / Hoodie / Sweater', category: 'Pakaian Kasual & Luar', price: 25000 },
  { id: 'sat-19', name: 'Celana Jeans / Chino', category: 'Pakaian Kasual & Luar', price: 20000 },
  { id: 'sat-20', name: 'Dasi / Syal / Pashmina', category: 'Aksesori, Tas & Alas Kaki', price: 15000 },
  { id: 'sat-21', name: 'Sepatu', category: 'Aksesori, Tas & Alas Kaki', price: 40000 },
  { id: 'sat-22', name: 'Tas Ransel / Tas Kerja', category: 'Aksesori, Tas & Alas Kaki', price: 40000 },
  { id: 'sat-23', name: 'Tas Selempang / Clutch', category: 'Aksesori, Tas & Alas Kaki', price: 25000 },
  { id: 'sat-24', name: 'Topi', category: 'Aksesori, Tas & Alas Kaki', price: 20000 },
  { id: 'sat-25', name: 'Helm', category: 'Aksesori, Tas & Alas Kaki', price: 30000 },
  { id: 'sat-26', name: 'Boneka Sedang', category: 'Perlengkapan Khusus & Anak', price: 25000 },
  { id: 'sat-27', name: 'Boneka Besar', category: 'Perlengkapan Khusus & Anak', price: 50000 },
  { id: 'sat-28', name: 'Stroller Bayi', category: 'Perlengkapan Khusus & Anak', price: 120000 },
];

export const ADD_ONS: Record<'antarJemput' | 'pewangiPremium', AddOnConfig> = {
  antarJemput: {
    id: 'addon-antar-jemput',
    name: 'Antar-Jemput',
    billingType: 'flat_per_order',
    price: 10000,
    conditionNote: 'Berlaku untuk jarak maksimal 5 km dari outlet.',
  },
  pewangiPremium: {
    id: 'addon-pewangi-premium',
    name: 'Pewangi Premium',
    billingType: 'per_billed_kg',
    price: 2000,
    conditionNote: 'Biaya tambahan berdasarkan berat laundry kiloan tertagih.',
  },
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    question: 'Apakah cucian antar pelanggan dicuci terpisah?',
    answer:
      'Ya. Di RAPIIN MATE setiap pesanan pelanggan diproses pada mesin cuci tersendiri (tidak dicampur dengan milik pelanggan lain) agar tetap higienis dan tidak tertukar.',
  },
  {
    id: 'faq-02',
    question: 'Bagaimana aturan minimum berat 3 kg untuk layanan kiloan?',
    answer:
      'Minimum berat 3 kg hanya berlaku jika Anda memilih paket laundry kiloan. Jika berat cucian di bawah 3 kg (misal 1,5 kg atau 2 kg), sistem menghitung berat tertagih minimal 3 kg. Jika Anda hanya memesan item satuan seperti bedcover atau sepatu, tidak ada syarat minimum berat.',
  },
  {
    id: 'faq-03',
    question: 'Mengapa nominal di website disebut perkiraan biaya?',
    answer:
      'Karena berat yang dimasukkan di website masih berupa perkiraan dari rumah. Total biaya final akan dihitung sesuai hasil penimbangan ulang yang transparan dan pengecekan fisik barang oleh petugas kami.',
  },
  {
    id: 'faq-04',
    question: 'Berapa lama estimasi pengerjaan reguler dan ekspres?',
    answer:
      'Paket reguler (Cuci Lipat dan Cuci Setrika) selesai dalam 2–3 hari kerja. Jika membutuhkan pakaian lebih cepat, pilih Cuci Setrika Ekspres dengan prioritas pengerjaan selesai dalam 24 jam.',
  },
  {
    id: 'faq-05',
    question: 'Bagaimana ketentuan antar-jemput 5 km dan cara pembayarannya?',
    answer:
      'Layanan antar-jemput dikenakan tarif datar Rp10.000 per transaksi untuk alamat dalam radius maksimal 5 km dari outlet Pondok Aren, Bintaro. Setelah pesan WhatsApp terkirim, admin kami akan mengonfirmasi jadwal kurir serta metode pembayaran (tunai atau transfer) saat serah terima.',
  },
];

export const TESTIMONIALS_SECTION = {
  title: 'Apa Kata Pelanggan?',
  subtitle: 'Cerita singkat pelanggan setelah mencuci di RAPIIN MATE.',
} as const;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-sari',
    customerName: 'Sari',
    quote:
      'Saya coba cuci setrika buat baju kerja. Hasilnya rapi, jadi pas sampai rumah tinggal masuk lemari.',
  },
  {
    id: 'testi-dimas',
    customerName: 'Dimas',
    quote:
      'Awalnya saya kira laundry 2 kg dihitung sesuai beratnya. Ternyata ada minimum 3 kg, tapi untungnya dijelaskan dari awal.',
  },
  {
    id: 'testi-rani',
    customerName: 'Rani',
    quote:
      'Pemesanan lewat WhatsApp cukup praktis. Saya bisa cek dulu rincian dan perkiraan biayanya sebelum pesan.',
  },
  {
    id: 'testi-arif',
    customerName: 'Arif',
    quote:
      'Pernah pakai layanan ekspres karena butuh seragam cepat. Selesainya sesuai waktu yang diinformasikan.',
  },
  {
    id: 'testi-nadia',
    customerName: 'Nadia',
    quote:
      'Bedcover saya dicuci di sini. Hasilnya bersih dan wanginya nggak terlalu menyengat, pas buat saya.',
  },
];
