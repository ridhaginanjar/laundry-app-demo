# Product Requirements Document — Laundry Landing Page, Cost Estimator & WhatsApp Ordering Web App

**Document Version:** 1.0  
**Application Version:** MVP (v0.1)  
**Status:** Ready for Implementation  
**Last Updated:** 12 November 2026

## 1. Document Information

| Attribute | Details |
| :--- | :--- |
| **Product Name** | Laundry Catalog, Cost Calculator & WhatsApp Order Web App *(Nama brand laundry disesuaikan saat konfigurasi)* |
| **Product Type** | Mobile-First Responsive Static Web Application (Client-Side Only) |
| **Primary Platform** | Modern Mobile Browser (Chrome, Safari) & Desktop Browser |
| **Target MVP Version** | v0.1 (Landing Page Profil Usaha, Katalog Layanan Kiloan & Satuan, Kalkulator Estimasi Biaya, dan Generator Pesanan WhatsApp) |
| **PRD Status** | Ready for Implementation (Seluruh aturan tarif, minimum order, dan alur WhatsApp telah tervalidasi; identitas brand & nomor WhatsApp tujuan dikonfigurasi pada file konfigurasi). |

## 2. Problem Background

- **Core Problem:** Calon pelanggan baru belum memiliki akses mandiri terhadap daftar harga lengkap (kiloan, satuan, dan layanan tambahan) serta kesulitan memperkirakan total biaya cucian sebelum menghubungi admin, sehingga menimbulkan friksi saat ingin mencoba layanan.
- **Affected Persona:** Calon pelanggan baru di sekitar area operasional outlet (radius 5 km untuk antar-jemput) dan admin/pemilik usaha laundry yang menangani pemesanan masuk melalui WhatsApp.
- **Current Workarounds:** Usaha sudah berjalan selama 1 tahun dengan pemesanan manual melalui pesan WhatsApp langsung, di mana admin harus mengirimkan daftar harga berulang kali dan menghitung estimasi biaya secara manual satu per satu.
- **Consequences of Inaction:** Potensi calon pelanggan baru batal memesan karena tidak langsung mengetahui transparansi harga, serta beban waktu admin habis untuk menjawab pertanyaan harga dasar dibanding memproses pesanan siap jemput/cuci.

## 3. Product Goals & Success Indicators

| Goal ID | Objective | Success Indicator | Target | Measurement Method |
| :--- | :--- | :--- | :--- | :--- |
| **GL-01** | Meningkatkan konversi calon pelanggan baru menjadi pesanan masuk melalui WhatsApp. | Rasio pengunjung landing page yang mengklik tombol kirim pesanan WhatsApp (*Click-to-WhatsApp Conversion Rate*). | ≥ 15% dari total pengunjung unik *(Rekomendasi awal — belum tervalidasi)* | Pelacakan klik tombol CTA WhatsApp menggunakan analitik web ringan (mis. Google Analytics / Plausible) pada bulan pertama rilis. |
| **GL-02** | Mempercepat proses pemesanan masuk dengan format data yang lengkap sejak pesan pertama. | Persentase pesan masuk ke WhatsApp admin yang sudah memuat rincian layanan, estimasi biaya, nama, dan alamat/opsi jemput tanpa perlu ditanya ulang. | ≥ 85% pesanan dari web *(Rekomendasi awal — belum tervalidasi)* | Evaluasi log chat WhatsApp admin selama 30 hari pertama pasca peluncuran. |
| **GL-03** | Memberikan transparansi harga dan akurasi perhitungan estimasi biaya mandiri. | Tingkat akurasi perhitungan kalkulator dibanding aturan tarif bisnis (kiloan minimum 3 kg, satuan, dan add-on). | 100% akurat sesuai aturan bisnis | Pengujian QA fungsional sebelum rilis berdasarkan skenario uji di Bagian 9. |

## 4. Target Users & Roles

- **Calon Pelanggan / End User:** Mengakses halaman web melalui tautan media sosial, Google Maps, atau QR Code brosur tanpa perlu registrasi atau login. Membutuhkan informasi profil usaha, daftar harga jelas (kiloan & satuan), simulasi total biaya secara *real-time*, dan tombol cepat untuk mengirim rincian pesanan ke WhatsApp.
- **Admin / Pemilik Usaha Laundry:** Menerima pesan pesanan terstruktur yang masuk ke nomor WhatsApp bisnis resmi. Melakukan konfirmasi ketersediaan kurir antar-jemput (validasi radius maksimal 5 km), penimbangan aktual saat cucian diterima, dan penagihan akhir.

## 5. Business Logic & Rules

### BL-01: Perhitungan Layanan Kiloan & Aturan Minimum Berat

- **Trigger:** Pengguna memilih salah satu paket layanan kiloan (atau tidak memilih kiloan jika hanya memesan satuan) dan memasukkan estimasi berat dalam satuan kilogram ($\text{kg}$).
- **Input:**
  - `paket_kiloan`: Pilihan paket (`Cuci Lipat` = Rp6.000/kg, `Cuci Setrika` = Rp8.000/kg, `Cuci Setrika Ekspres` = Rp15.000/kg, atau `Tidak Memilih`).
  - `berat_input`: Angka desimal atau bulat ($\ge 0$, dalam kg).
- **Formula / Logic:**
  - Jika `berat_input` $= 0$ atau paket kiloan tidak dipilih, maka `berat_tertagih` $= 0$ dan `subtotal_kiloan` $= 0$.
  - Jika `berat_input` $> 0$ dan `berat_input` $< 3$, maka sistem menerapkan aturan minimum order: `berat_tertagih` $= 3\text{ kg}$ (dan menampilkan keterangan notifikasi *"Berlaku minimum berat 3 kg"*).
  - Jika `berat_input` $\ge 3$, maka `berat_tertagih` $= \text{berat\_input}$.
  - $\text{Subtotal Kiloan} = \text{berat\_tertagih} \times \text{Harga per kg paket terpilih}$.
- **Expected Output:** Nilai `berat_tertagih` (kg), status pemberlakuan minimum 3 kg (jika di bawah 3 kg), dan nominal `Subtotal Kiloan` (Rupiah).
- **Constraints & Validation:** Input berat tidak boleh bernilai negatif ($< 0$). Berat aktual tetap akan ditimbang ulang oleh petugas saat penjemputan/serah terima.
- **Contoh Verifikasi Perhitungan:**
  - *Kasus Uji 1 (Di bawah minimum):* Pengguna memilih **Cuci Setrika** (Rp8.000/kg) dan memasukkan berat **2 kg**. Sistem membulatkan `berat_tertagih` menjadi **3 kg**, sehingga $\text{Subtotal Kiloan} = 3 \times \text{Rp8.000} = \text{Rp24.000}$.
  - *Kasus Uji 2 (Di atas minimum):* Pengguna memilih **Cuci Setrika Ekspres** (Rp15.000/kg) dan memasukkan berat **4,5 kg**. Sistem menghitung $4,5 \times \text{Rp15.000} = \text{Rp67.500}$.

### BL-02: Perhitungan Layanan Laundry Satuan

- **Trigger:** Pengguna menambahkan atau mengubah kuantitas pada satu atau lebih dari 28 item katalog laundry satuan.
- **Input:** Daftar item satuan terpilih beserta kuantitas masing-masing ($\text{qty}_i \ge 0$, bilangan bulat).
- **Formula / Logic:**
  $$\text{Subtotal Satuan} = \sum_{i=1}^{n} (\text{qty}_i \times \text{harga\_satuan}_i)$$
- **Expected Output:** Rincian daftar item satuan yang memiliki $\text{qty} > 0$, subtotal per item, dan total `Subtotal Satuan` (Rupiah).
- **Constraints & Validation:** Kuantitas item hanya menerima bilangan bulat non-negatif ($0, 1, 2, \dots$). Item dengan $\text{qty} = 0$ tidak ditampilkan pada ringkasan pesanan.

### BL-03: Perhitungan Layanan Tambahan (Add-Ons)

- **Trigger:** Pengguna mencentang atau mengaktifkan opsi layanan tambahan (`Pewangi Premium` dan/atau `Antar-Jemput`).
- **Input:**
  - `is_pewangi_premium`: Boolean (`true` / `false`), tarif Rp2.000/kg.
  - `is_antar_jemput`: Boolean (`true` / `false`), tarif Rp10.000/transaksi.
  - `berat_tertagih`: Berat kiloan tertagih hasil dari `BL-01` (dalam kg).
- **Formula / Logic:**
  - **Biaya Pewangi Premium:**
    - Jika `is_pewangi_premium` = `true` dan `berat_tertagih` $> 0$: $\text{Biaya Pewangi} = \text{berat\_tertagih} \times \text{Rp2.000}$.
    - Jika `berat_tertagih` $= 0$ (pesanan hanya berisi item satuan tanpa kiloan): opsi `Pewangi Premium` dinonaktifkan (*disabled*) atau bernilai Rp0 dengan keterangan *"Khusus layanan kiloan"*.
  - **Biaya Antar-Jemput:**
    - Jika `is_antar_jemput` = `true`: $\text{Biaya Antar-Jemput} = \text{Rp10.000}$ (dengan keterangan wajib: *"Berlaku untuk jarak maksimal 5 km dari outlet"*).
    - Jika `is_antar_jemput` = `false` (pelanggan antar/ambil sendiri ke outlet): $\text{Biaya Antar-Jemput} = \text{Rp0}$.
- **Expected Output:** Rincian nominal biaya tambahan masing-masing layanan dan `Subtotal Add-Ons`.
- **Constraints & Validation:** Jika `is_antar_jemput` = `true`, kolom **Alamat Penjemputan / Kecamatan** pada formulir pesanan menjadi wajib diisi (*required*).

### BL-04: Akumulasi Total Estimasi Biaya & Validasi Kirim Pesanan

- **Trigger:** Setiap perubahan nilai pada `BL-01`, `BL-02`, atau `BL-03`, serta saat pengguna menekan tombol **"Pesan via WhatsApp"**.
- **Input:** `Subtotal Kiloan`, `Subtotal Satuan`, `Subtotal Add-Ons`, `Nama Pelanggan`, `Alamat Penjemputan` (wajib jika antar-jemput aktif), dan `Catatan Khusus` (opsional).
- **Formula / Logic:**
  $$\text{Total Estimasi Biaya} = \text{Subtotal Kiloan} + \text{Subtotal Satuan} + \text{Subtotal Add-Ons}$$
- **Expected Output:**
  - Total biaya estimasi dalam format mata uang Rupiah (contoh: `Rp74.000`) yang diperbarui seketika (*real-time*).
  - Tautan URL `https://wa.me/{nomor_whatsapp}?text={encoded_message}` yang membuka aplikasi/web WhatsApp dengan teks pesanan terformat.
- **Constraints & Validation:**
  - Tombol **"Pesan via WhatsApp"** tidak dapat memproses pengiriman jika:
    1. Total item pesanan kosong (`berat_tertagih == 0` AND total kuantitas item satuan `== 0`).
    2. Kolom **Nama Pelanggan** kosong.
    3. Opsi **Antar-Jemput** dipilih (`true`), tetapi kolom **Alamat Penjemputan** kosong.
- **Contoh Verifikasi Perhitungan Gabungan:**
  - *Kasus Uji:* Pelanggan memesan **Cuci Lipat** seberat **2 kg** (kena minimum 3 kg $\rightarrow 3 \times \text{Rp6.000} = \text{Rp18.000}$), **1 Bedcover** ($\text{Rp40.000}$), **Pewangi Premium** ($3\text{ kg} \times \text{Rp2.000} = \text{Rp6.000}$), dan **Antar-Jemput** ($\text{Rp10.000}$).
  - *Hasil Akhir:* $\text{Rp18.000} + \text{Rp40.000} + \text{Rp6.000} + \text{Rp10.000} = \mathbf{\text{Rp74.000}}$.

## 6. Feature Requirements

| Feature Code | Feature Name | Requirement Description | Related Business Logic | Priority | Target Version |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FT-01** | Hero Section & Profil Usaha | Menampilkan identitas usaha laundry (nama, tagline, pengalaman beroperasi 1 tahun, jam operasional, alamat outlet, keunggulan layanan, serta tombol pintas menuju Katalog & Kalkulator). | - | Must Have | v0.1 |
| **FT-02** | Katalog Paket Laundry Kiloan | Menampilkan 3 kartu layanan kiloan (**Cuci Lipat** Rp6.000/kg, **Cuci Setrika** Rp8.000/kg, **Cuci Setrika Ekspres** Rp15.000/kg) lengkap dengan deskripsi layanan dan informasi ketentuan minimum berat 3 kg. | BL-01 | Must Have | v0.1 |
| **FT-03** | Katalog Laundry Satuan dengan Pencarian/Filter | Menampilkan seluruh 28 item layanan satuan beserta harga per item. Dilengkapi kolom pencarian nama barang dan filter kategori (mis. *Perlengkapan Tidur & Rumah*, *Pakaian Sehari-hari & Formal*, *Aksesori, Tas & Lainnya*) agar pengguna mudah menemukan item di layar ponsel. | BL-02 | Must Have | v0.1 |
| **FT-04** | Kalkulator Estimasi Biaya Interaktif | Panel/bagian interaktif di mana pengguna dapat memilih 1 paket kiloan + input berat (kg), menambah/mengurangi jumlah item satuan (`+` / `-`), dan mencentang layanan tambahan (**Antar-Jemput** Rp10.000 maks. 5 km & **Pewangi Premium** Rp2.000/kg) dengan ringkasan rincian biaya *real-time*. | BL-01, BL-02, BL-03, BL-04 | Must Have | v0.1 |
| **FT-05** | Formulir Data Pemesan Ringkas & Generator Pesanan WhatsApp | Formulir input tanpa login berisi **Nama Pelanggan** (wajib), **Alamat Penjemputan / Kecamatan** (wajib jika memilih Antar-Jemput), dan **Catatan Khusus** (opsional), diikuti tombol CTA **"Pesan via WhatsApp"** yang memvalidasi data dan membuka WhatsApp dengan teks pesanan otomatis. | BL-03, BL-04 | Must Have | v0.1 |
| **FT-06** | Sticky Bottom Summary Bar (Mobile) | Bilah ringkasan melayang di bagian bawah layar ponsel yang menampilkan total estimasi biaya terkini secara real-time saat pengguna memilih layanan, disertai tombol pintas untuk melompat ke ringkasan pesanan/formulir WhatsApp. | BL-04 | Should Have | v0.1 |

## 7. Main User Flow & Communication Format

```mermaid
flowchart TD
    A[Pengunjung Buka Landing Page] --> B[Baca Profil Usaha & Katalog Layanan]
    B --> C[Gunakan Kalkulator Estimasi Biaya]
    C --> D[Pilih Layanan Kiloan / Satuan / Add-Ons]
    D --> E[Sistem Hitung Estimasi Real-Time & Cek Min. 3 kg]
    E --> F[Isi Form Ringkas: Nama, Alamat jika Antar-Jemput, Catatan]
    F --> G[Klik Tombol Pesan via WhatsApp]
    G --> H{Validasi Terpenuhi?}
    H -- Tidak: Item Kosong / Nama / Alamat Kosong --> I[Tampilkan Pesan Error Inline pada Kolom Terkait]
    I --> F
    H -- Ya --> J[Generate URL wa.me dengan Template Pesanan]
    J --> K[Buka Aplikasi / Web WhatsApp untuk Kirim Pesan ke Admin]
```

### Format Template Pesan WhatsApp Otomatis (`FT-05`):

```text
Halo Admin, saya ingin memesan layanan laundry melalui website:

*Data Pemesan:*
- Nama: {Nama Pelanggan}
- Metode Layanan: {Antar-Jemput (Maks. 5 km) / Antar Sendiri ke Outlet}
- Alamat Penjemputan: {Alamat Pelanggan atau "-" jika Antar Sendiri}
- Catatan Khusus: {Catatan Khusus atau "-"}

*Rincian Estimasi Pesanan:*
{Jika ada kiloan:}
- Paket Kiloan: {Nama Paket} ({Berat Input} kg -> tertagih {Berat Tertagih} kg x Rp{Harga/kg}) = Rp{Subtotal Kiloan}
{Jika ada satuan:}
- Layanan Satuan:
  • {Nama Item 1} ({Qty}x) = Rp{Subtotal Item 1}
  • {Nama Item 2} ({Qty}x) = Rp{Subtotal Item 2}
{Jika ada add-on:}
- Layanan Tambahan:
  • Pewangi Premium ({Berat Tertagih} kg x Rp2.000) = Rp{Biaya Pewangi}
  • Antar-Jemput (Maks. 5 km) = Rp10.000

*Total Perkiraan Biaya: Rp{Total Estimasi Biaya}*
_(Catatan: Total akhir mengikuti hasil penimbangan aktual oleh petugas)_
```

## 8. Acceptance Criteria

| AC ID | Related Feature | Condition | Expected Behavior | Pass Criteria |
| :--- | :--- | :--- | :--- | :--- |
| **AC-01** | FT-01 | Pengunjung membuka URL landing page di browser ponsel (lebar layar 360px) maupun desktop. | Halaman tampil responsif tanpa horizontal scroll, menampilkan profil usaha (1 tahun pengalaman), deskripsi layanan utama, jam buka, dan tombol navigasi ke katalog/kalkulator. | Seluruh elemen teks dan tombol terbaca jelas di viewport 360px dan 1280px tanpa elemen terpotong. |
| **AC-02** | FT-02, FT-04 | Pengguna memilih paket **Cuci Lipat** (Rp6.000/kg) dan memasukkan berat `1.5` kg pada kalkulator. | Sistem secara otomatis menerapkan aturan minimum 3 kg, menampilkan pemberitahuan *"Minimum berat 3 kg diberlakukan"*, dan menghitung subtotal sebesar `Rp18.000`. | Nilai subtotal yang tampil adalah `Rp18.000` dan pesan informasi minimum berat terlihat jelas oleh pengguna. |
| **AC-03** | FT-03, FT-04 | Pengguna mengetik `"Jaket"` pada kolom pencarian katalog satuan, lalu menekan tombol `+` sebanyak 2 kali pada item **Jaket Kulit / Jaket Tebal** (Rp50.000). | Daftar item tersaring menampilkan item yang mengandung kata `"Jaket"`, kuantitas item berubah menjadi `2`, dan total estimasi biaya bertambah sebesar `Rp100.000`. | Pencarian merespons seketika tanpa reload halaman dan subtotal item bertambah akurat menjadi `Rp100.000`. |
| **AC-04** | FT-04 | Pengguna hanya memilih item satuan (tanpa layanan kiloan) dan mencoba memilih layanan tambahan **Pewangi Premium** (Rp2.000/kg). | Opsi **Pewangi Premium** dalam keadaan nonaktif (*disabled*) atau tidak menambah biaya (Rp0) disertai label keterangan bahwa layanan ini khusus paket kiloan. | Biaya Pewangi Premium tidak terhitung jika berat kiloan = 0 kg. |
| **AC-05** | FT-04, FT-05 | Pengguna mencentang opsi **Antar-Jemput** (Rp10.000), mengisi Nama `"Budi"`, membiarkan kolom Alamat kosong, lalu menekan **"Pesan via WhatsApp"**. | Sistem memblokir pengalihan ke WhatsApp, menampilkan keterangan ketentuan *"Berlaku untuk jarak maksimal 5 km"*, dan memunculkan pesan validasi wajib isi pada kolom **Alamat Penjemputan**. | WhatsApp tidak terbuka dan fokus layar mengarah ke pesan error pada kolom Alamat Penjemputan. |
| **AC-06** | FT-05 | Pengguna mengisi minimal 1 item pesanan, mengisi **Nama Pelanggan**, dan (jika Antar-Jemput dicentang) mengisi **Alamat Penjemputan**, lalu menekan **"Pesan via WhatsApp"**. | Sistem membuka tab/aplikasi WhatsApp ke nomor tujuan dengan isi pesan yang sudah terisi otomatis sesuai template `FT-05` dan seluruh angka sesuai perhitungan kalkulator. | URL `https://wa.me/...` terbuka dengan parameter `text` yang ter-encode dengan benar (spasi dan baris baru terbaca rapi di WhatsApp). |

## 9. Validation Test Scenarios

| Test ID | Related Req | Skenario Uji | Input Uji | Hasil yang Diharapkan | Tipe Uji |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | FT-02, FT-04, FT-05 | Pemesanan paket kiloan normal di atas minimum + Pewangi Premium + Antar-Jemput. | Paket: `Cuci Setrika` (Rp8.000/kg), Berat: `4` kg, Pewangi Premium: `Ya` (Rp2.000/kg), Antar-Jemput: `Ya` (Rp10.000), Nama: `Siti`, Alamat: `Jl. Melati No. 10`. | Subtotal Kiloan = `Rp32.000`, Pewangi = `Rp8.000`, Antar-Jemput = `Rp10.000`. Total = `Rp50.000`. WhatsApp terbuka dengan rincian lengkap tersebut. | Happy Path |
| **TC-02** | FT-03, FT-04, FT-05 | Pemesanan kombinasi layanan kiloan di bawah minimum 3 kg + beberapa item satuan tanpa antar-jemput. | Paket: `Cuci Setrika Ekspres` (Rp15.000/kg), Berat: `2` kg, Satuan: `Sepatu` (1x Rp40.000) & `Helm` (1x Rp30.000), Antar-Jemput: `Tidak`, Nama: `Andi`. | Berat kiloan dibulatkan menjadi `3 kg` (`Rp45.000`) + Sepatu (`Rp40.000`) + Helm (`Rp30.000`). Total = `Rp115.000`. Alamat penjemputan tercatat `-`. | Happy Path |
| **TC-03** | FT-05 | Klik tombol "Pesan via WhatsApp" saat keranjang/kalkulator masih kosong (0 kg dan 0 item satuan). | Berat: `0`, Satuan: `0 item`, Nama: `Rina`. | Sistem menolak pengiriman dan menampilkan peringatan *"Silakan pilih minimal 1 layanan kiloan atau satuan terlebih dahulu."* | Error Handling |
| **TC-04** | FT-05 | Klik tombol "Pesan via WhatsApp" dengan opsi Antar-Jemput aktif tetapi Alamat kosong. | Paket: `Cuci Lipat`, Berat: `3` kg, Antar-Jemput: `Ya`, Nama: `Dedi`, Alamat: `""` (kosong). | Sistem menolak pengiriman dan menampilkan peringatan *"Alamat penjemputan wajib diisi untuk layanan antar-jemput (maks. 5 km)."* | Error Handling |
| **TC-05** | FT-02, FT-04 | Pengujian nilai batas tepat pada minimum berat (3 kg) vs tepat di bawah minimum (2.9 kg) dan input negatif. | Uji A: Berat `2.9` kg pada `Cuci Lipat` (Rp6.000/kg). Uji B: Berat `3` kg pada `Cuci Lipat`. Uji C: Input `-2`. | Uji A tertagih `3 kg` = `Rp18.000`. Uji B tertagih `3 kg` = `Rp18.000`. Uji C ditolak/direset ke `0` (input negatif tidak diizinkan). | Boundary Path |
| **TC-06** | FT-03, FT-04 | Pemesanan khusus item laundry satuan termahal & terendah tanpa paket kiloan. | Paket Kiloan: `Tidak Memilih`, Satuan: `Stroller Bayi` (1x Rp120.000) + `Dasi / Syal / Pashmina` (2x Rp15.000), Pewangi Premium: `Nonaktif`. | Total = `Rp150.000`. Tidak ada biaya minimum 3 kg kiloan yang dikenakan karena tidak memilih layanan kiloan. | Boundary Path |

## 10. Constraints & Out of Scope

### Constraints & Assumptions
- **Batasan Arsitektur (Zero-Backend & Stateless):** Aplikasi dibangun sepenuhnya sebagai aplikasi web statis (*client-side* HTML/CSS/JS atau *static site generator*) tanpa database, tanpa server backend khusus, dan tanpa fitur autentikasi/login pelanggan. Seluruh data tarif disimpan dalam file konfigurasi statis (`JSON`/JS module) agar mudah diperbarui pemilik usaha.
- **Batasan Operasional & Estimasi:** Nominal yang dihasilkan kalkulator bersifat **perkiraan awal** (*estimated cost*). Total tagihan final ditentukan setelah penimbangan aktual dan pengecekan kondisi fisik barang oleh petugas outlet. Layanan antar-jemput dibatasi maksimal radius **5 km** dari lokasi outlet.
- **Assumptions:**
  1. Pemilik usaha akan menyediakan nomor WhatsApp bisnis aktif (format `628xxxxxxxxxx`), nama resmi usaha laundry, alamat outlet, dan jam operasional sebelum *deployment*.
  2. Apabila pelanggan hanya memesan layanan satuan tanpa kiloan, maka aturan minimum berat 3 kg **tidak** berlaku (minimum 3 kg hanya berlaku jika memilih layanan kiloan).

### Explicit Out of Scope (MVP v0.1)
- Sistem registrasi, login akun pelanggan, maupun dashboard admin berbasis web.
- Penyimpanan riwayat transaksi/pesanan ke dalam database.
- Integrasi pembayaran digital otomatis (*payment gateway*, transfer otomatis, atau QRIS dinamis di dalam web).
- Integrasi peta otomatis (*Google Maps Distance Matrix API*) untuk menghitung jarak radius 5 km secara otomatis—validasi jarak dilakukan secara manual oleh admin di WhatsApp berdasarkan alamat yang diisi pelanggan.
- Fitur pelacakan status cucian (*order tracking* real-time).

## 11. Configuration Data Reference (JSON)

Struktur data berikut berfungsi sebagai sumber kebenaran tunggal (*single source of truth*) bagi developer untuk merender katalog dan menjalankan kalkulator biaya:

```json
{
  "business_info": {
    "brand_name": "[NAMA_LAUNDRY_ANDA]",
    "years_operating": 1,
    "whatsapp_number": "6281234567890",
    "operational_hours": "07.00 - 21.00 WIB",
    "outlet_address": "[ALAMAT_OUTLET_ANDA]",
    "delivery_max_radius_km": 5
  },
  "kiloan_rules": {
    "minimum_weight_kg": 3,
    "packages": [
      {
        "id": "kiloan-cuci-lipat",
        "name": "Cuci Lipat",
        "price_per_kg": 6000,
        "unit": "kg",
        "description": "Pakaian dicuci secara higienis, dikeringkan secara optimal, dan dilipat rapi tanpa proses penyetrikaan."
      },
      {
        "id": "kiloan-cuci-setrika",
        "name": "Cuci Setrika",
        "price_per_kg": 8000,
        "unit": "kg",
        "description": "Pakaian dicuci, diberi pewangi, disetrika hingga rapi, kemudian dilipat dan dikemas dalam kemasan bersegel."
      },
      {
        "id": "kiloan-cuci-setrika-ekspres",
        "name": "Cuci Setrika Ekspres",
        "price_per_kg": 15000,
        "unit": "kg",
        "description": "Mendapatkan layanan cuci dan setrika dengan prioritas pengerjaan serta jaminan selesai dalam waktu 24 jam sehingga dapat diambil keesokan harinya."
      }
    ]
  },
  "satuan_items": [
    { "id": "sat-01", "name": "Bedcover", "category": "Perlengkapan Tidur & Rumah", "price": 40000 },
    { "id": "sat-02", "name": "Seprai", "category": "Perlengkapan Tidur & Rumah", "price": 60000 },
    { "id": "sat-03", "name": "Selimut Tebal / Blanket", "category": "Perlengkapan Tidur & Rumah", "price": 30000 },
    { "id": "sat-04", "name": "Bantal / Guling", "category": "Perlengkapan Tidur & Rumah", "price": 25000 },
    { "id": "sat-05", "name": "Matras Protector", "category": "Perlengkapan Tidur & Rumah", "price": 35000 },
    { "id": "sat-06", "name": "Gorden (per lembar)", "category": "Perlengkapan Tidur & Rumah", "price": 25000 },
    { "id": "sat-07", "name": "Karpet Standar / Sajadah Tebal", "category": "Perlengkapan Tidur & Rumah", "price": 40000 },
    { "id": "sat-08", "name": "Handuk Besar", "category": "Perlengkapan Tidur & Rumah", "price": 15000 },
    { "id": "sat-09", "name": "Jas", "category": "Pakaian Formal & Acara", "price": 30000 },
    { "id": "sat-10", "name": "Blazer / Rompi (Vest)", "category": "Pakaian Formal & Acara", "price": 25000 },
    { "id": "sat-11", "name": "Celana Bahan", "category": "Pakaian Formal & Acara", "price": 30000 },
    { "id": "sat-12", "name": "Rok Bahan / Rok Plisket", "category": "Pakaian Formal & Acara", "price": 25000 },
    { "id": "sat-13", "name": "Batik / Kemeja", "category": "Pakaian Formal & Acara", "price": 25000 },
    { "id": "sat-14", "name": "Kebaya / Gaun Pesta", "category": "Pakaian Formal & Acara", "price": 45000 },
    { "id": "sat-15", "name": "Gamis / Abaya / Kaftan", "category": "Pakaian Ibadah & Muslim", "price": 30000 },
    { "id": "sat-16", "name": "Mukena Set", "category": "Pakaian Ibadah & Muslim", "price": 25000 },
    { "id": "sat-17", "name": "Jaket Kulit / Jaket Tebal", "category": "Pakaian Kasual & Luar", "price": 50000 },
    { "id": "sat-18", "name": "Jaket Denim / Hoodie / Sweater", "category": "Pakaian Kasual & Luar", "price": 25000 },
    { "id": "sat-19", "name": "Celana Jeans / Chino", "category": "Pakaian Kasual & Luar", "price": 20000 },
    { "id": "sat-20", "name": "Dasi / Syal / Pashmina", "category": "Aksesori, Tas & Alas Kaki", "price": 15000 },
    { "id": "sat-21", "name": "Sepatu", "category": "Aksesori, Tas & Alas Kaki", "price": 40000 },
    { "id": "sat-22", "name": "Tas Ransel / Tas Kerja", "category": "Aksesori, Tas & Alas Kaki", "price": 40000 },
    { "id": "sat-23", "name": "Tas Selempang / Clutch", "category": "Aksesori, Tas & Alas Kaki", "price": 25000 },
    { "id": "sat-24", "name": "Topi", "category": "Aksesori, Tas & Alas Kaki", "price": 20000 },
    { "id": "sat-25", "name": "Helm", "category": "Aksesori, Tas & Alas Kaki", "price": 30000 },
    { "id": "sat-26", "name": "Boneka Sedang", "category": "Perlengkapan Khusus & Anak", "price": 25000 },
    { "id": "sat-27", "name": "Boneka Besar", "category": "Perlengkapan Khusus & Anak", "price": 50000 },
    { "id": "sat-28", "name": "Stroller Bayi", "category": "Perlengkapan Khusus & Anak", "price": 120000 }
  ],
  "add_ons": [
    {
      "id": "addon-antar-jemput",
      "name": "Antar-Jemput",
      "billing_type": "flat_per_order",
      "price": 10000,
      "condition_note": "Berlaku untuk jarak maksimal 5 km."
    },
    {
      "id": "addon-pewangi-premium",
      "name": "Pewangi Premium",
      "billing_type": "per_billed_kg",
      "price": 2000,
      "condition_note": "Biaya tambahan berdasarkan berat laundry kiloan tertagih."
    }
  ]
}
```

## 12. Requirement Traceability Matrix

| Business Logic (BL) | Feature Code (FT) | Acceptance Criteria (AC) | Test Case (TC) |
| :--- | :--- | :--- | :--- |
| **-** *(Profil & Navigasi Statis)* | FT-01 | AC-01 | - |
| **BL-01** *(Perhitungan Kiloan & Min. 3 kg)* | FT-02, FT-04 | AC-02 | TC-01, TC-02, TC-05 |
| **BL-02** *(Perhitungan Laundry Satuan)* | FT-03, FT-04 | AC-03 | TC-02, TC-06 |
| **BL-03** *(Perhitungan Add-Ons: Pewangi & Antar-Jemput)* | FT-04, FT-05 | AC-04, AC-05 | TC-01, TC-04, TC-06 |
| **BL-04** *(Akumulasi Total & Validasi Kirim WhatsApp)* | FT-04, FT-05, FT-06 | AC-05, AC-06 | TC-01, TC-02, TC-03, TC-04 |