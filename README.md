# Dapur Nusantara — Aplikasi Web Katalog, Promo & Pemesanan Kuliner Nusantara

**Dapur Nusantara** adalah aplikasi web katalog menu, tampilan promosi (*hero slider*), informasi layanan, dan alur pemesanan kuliner Nusantara yang disusun untuk memenuhi tugas individu mata kuliah **Cloud Computing** pada Program Studi Sistem Informasi, Fakultas Ilmu Komputer, Universitas Pamulang.

Aplikasi ini di-*deploy* menggunakan layanan PaaS (**Platform as a Service**) **Vercel** (paket Hobby) yang terhubung langsung ke repositori **GitHub**, serta menggunakan database **Neon Serverless PostgreSQL** yang diintegrasikan melalui **Vercel Marketplace / Storage**[cite: 3, 7, 8, 9, 10].

---

## Identitas & Tautan Proyek

| Keterangan | Detail |
| :--- | :--- |
| **Nama Pengembang** | Putri Naila Nafisa |
| **NIM** | `241011700915` |
| **Mata Kuliah** | Cloud Computing |
| **Nama Aplikasi** | Dapur Nusantara |
| **Repositori GitHub** | `https://github.com/putrinailanafisa/dapurnusantara` |
| **URL Produksi (`main`)** | `https://dapurnusantara-eight.vercel.app/` |
| **URL Preview Deployment** | `https://dapurnusantara-git-preview-footer-identitas-putrinaila.vercel.app` |
| **Endpoint Health Check** | `https://dapurnusantara-eight.vercel.app/health` |

---

## Tech Stack & Arsitektur Cloud

Proyek ini dibangun dengan kombinasi teknologi *web modern* dan layanan *cloud* terkelola agar proses pengembangan hingga *deployment* berjalan otomatis dan terstruktur:

* **Frontend & Framework Aplikasi:** Next.js (App Router) dengan komponen antarmuka dinamis dan tata letak responsif untuk tampilan *desktop* maupun *mobile*[cite: 8].
* **Styling & Tampilan Antarmuka:** Tailwind CSS untuk penataan *layout*, warna, tipografi, dan penyesuaian tampilan responsif di berbagai ukuran layar[cite: 8].
* **Database Relasional:** **Neon Serverless PostgreSQL** yang terhubung langsung ke proyek melalui integrasi **Vercel Marketplace / Storage**[cite: 7, 8, 9].
* **Platform Deployment (PaaS):** **Vercel** (paket Hobby) yang terhubung ke GitHub sehingga setiap perubahan kode pada *branch* tertentu otomatis memicu proses *build* dan *deployment*[cite: 8].
* **Version Control System:** Git & GitHub untuk pengelolaan riwayat *commit*, *branching*, *pull request*, dan kolaborasi kode.

---

## Fitur Utama & Struktur Halaman

1. **Halaman Utama & Hero Slider Interaktif (`/`):**
   Menampilkan *hero banner* / *slider* menu unggulan (seperti hidangan spesial dan paket menu Dapur Nusantara), navigasi utama (*Menu*, *Pesanan*, *Tambah Produk*, *Status*), serta bagian informasi utama yang dirancang agar nyaman dilihat di layar *desktop* maupun *mobile*[cite: 2, 6].
2. **Katalog Menu & Etalase Kuliner Nusantara:**
   Menyajikan daftar menu dan paket hidangan Dapur Nusantara beserta harga, kategori, serta informasi pendukung yang terhubung dengan data aplikasi dan database[cite: 2, 6, 7].
3. **Manajemen Menu & Alur Pesanan:**
   Mendukung penambahan menu/produk baru serta pemantauan alur pesanan dan status layanan aplikasi[cite: 2, 6, 7].
4. **Footer Identitas & Penanda Versi:**
   Menampilkan informasi identitas pembuat/proyek di bagian bawah halaman, sekaligus dapat dibedakan pada *branch* pratinjau (*preview*) untuk keperluan pengujian sebelum digabungkan ke produksi[cite: 5, 6, 10].
5. **Endpoint Health Check (`/health`):**
   Menyediakan jalur khusus untuk memeriksa status layanan aplikasi dan konektivitas aktual ke database PostgreSQL sehingga memudahkan verifikasi kesehatan sistem setelah *deployment*[cite: 3, 7, 8].

---

## Alur Kerja Git, Branch & Preview Deployment

Untuk menjaga stabilitas aplikasi yang sedang berjalan di produksi, pengembangan menggunakan alur berbasis *branch* di GitHub yang terintegrasi dengan Vercel[cite: 4, 5, 6]:

* **Branch Utama (`main` — Environment: Production):**
  Menjadi sumber utama untuk **URL Produksi** (`https://dapurnusantara-eight.vercel.app/`). Setiap *push* atau *merge* ke `main` akan memicu *deployment* produksi baru di Vercel[cite: 3, 4, 6].
* **Branch Pratinjau (`preview/footer-identitas` & `fitur-slogan` — Environment: Preview):**
  Digunakan untuk menguji perubahan tertentu (seperti penyesuaian tampilan *footer* atau fitur tertentu) secara terpisah dari `main`[cite: 4, 5, 6]. Saat *branch* di-*push* ke GitHub, Vercel otomatis membuatkan **URL Preview Deployment** tersendiri agar perubahan bisa dicek terlebih dahulu tanpa mengganggu tampilan versi produksi[cite: 4, 6].
* **Pull Request & Merge:**
  Setelah perubahan pada *branch* teruji dan dinyatakan siap, perubahan dapat diajukan melalui *Pull Request* ke `main` sesuai alur pengembangan yang diterapkan.

---

## Daftar Environment Variable & Keamanan Kredensial

Aplikasi membaca konfigurasi koneksi database dari sisi server melalui **Environment Variables** yang dikelola pada dashboard proyek di Vercel, bukan menuliskannya secara langsung (*hardcode*) di dalam kode sumber publik[cite: 7, 9]:

| Nama Variabel | Sumber | Keterangan |
| :--- | :--- | :--- |
| `DATABASE_URL` | Otomatis dari Vercel Marketplace / Storage (Neon) | *Connection string* utama untuk menghubungkan aplikasi ke database Neon PostgreSQL[cite: 7, 9] |
| `POSTGRES_URL` | Otomatis dari Vercel Marketplace / Storage (Neon) | Variabel koneksi PostgreSQL pendukung/tambahan yang disediakan oleh integrasi Vercel[cite: 9] |

**Catatan Keamanan:**
* Nilai kredensial sensitif disimpan secara aman di **Settings → Environment Variables** pada proyek di Vercel[cite: 10].
* File rahasia lokal seperti `.env` atau `.env.local` tidak dibagikan atau diunggah ke repositori publik GitHub.

---

## Cara Membuat & Menghubungkan Database Neon di Dashboard Vercel

Database Neon dapat dibuat dan dihubungkan langsung dari dashboard Vercel tanpa harus mengelola akun database secara terpisah secara manual[cite: 9]:

1. Buka dashboard **Vercel**, lalu pilih proyek **`dapurnusantara`**[cite: 6, 9].
2. Masuk ke tab **Storage** pada halaman proyek[cite: 9].
3. Klik opsi pembuatan database / *Create Database*, lalu pilih penyedia **Neon** (*Serverless Postgres*) melalui *Marketplace*[cite: 9].
4. Pilih *region* terdekat (misalnya Singapura) dan tentukan paket serta nama database sesuai kebutuhan proyek[cite: 9].
5. Hubungkan database ke proyek **`dapurnusantara`** agar variabel lingkungan koneksi terpasang otomatis ke lingkungan proyek di Vercel[cite: 6, 9].
6. Buka halaman utama aplikasi serta endpoint `/health` untuk memastikan koneksi ke database berjalan dengan baik[cite: 3, 7, 8].

---

## Cara Melihat Isi Database Neon di Dashboard Vercel

1. Pada dashboard proyek **`dapurnusantara`** di **Vercel**, buka tab **Storage**[cite: 6, 10].
2. Klik database **Neon** yang sudah terhubung ke proyek[cite: 10].
3. Buka portal/tampilan pengelolaan data Neon (seperti **Open in Neon** atau menu tabel/data) untuk memeriksa tabel dan data yang tersimpan di database[cite: 10].

---

## Cara Menjalankan Proyek Secara Lokal

Ikuti langkah-langkah berikut untuk menjalankan dan menguji aplikasi **Dapur Nusantara** di komputer lokal[cite: 2, 4, 10]:

1. **Clone repositori dan masuk ke folder proyek:**
   ```bash
   git clone [https://github.com/putrinailanafisa/dapurnusantara.git](https://github.com/putrinailanafisa/dapurnusantara.git)
   cd dapurnusantara

