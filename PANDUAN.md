# Panduan deploy

## 0. Isi identitas
Edit `lib/identitas.js` (NAMA, NIM, nama toko).

## 1. GitHub
1. github.com > New repository `dapurnusantara`, Public (agar dosen bisa membuka), tanpa README.
2. Di folder proyek:

       git init
       git add .
       git commit -m "Aplikasi Dapur Nusantara"
       git branch -M main
       git remote add origin https://github.com/putrinailanafisa/dapurnusantara.git
       git push -u origin main

Pakai git, bukan seret-lepas di web, supaya .gitignore berlaku dan file tersembunyi ikut.

## 2. Vercel
1. Daftar vercel.com dengan akun GitHub, paket Hobby.
2. Add New > Project > import `dapurnusantara` > Deploy.
   Sebelum database terhubung, halaman menampilkan "Database belum dapat dihubungi". Itu wajar.

## 3. Database
1. Di proyek: Storage (atau Marketplace) > Neon > paket Free > Create.
2. Connect ke proyek, centang Production dan Preview. Biarkan prefix variabel kosong.
3. Settings > Environment Variables: pastikan ada `DATABASE_URL`.
4. Deployments > deployment terbaru > Redeploy.
5. Buka URL .vercel.app, tambah minimal 3 produk, buka /health (harus "terhubung").

## 4. Preview deployment
       git checkout -b fitur-slogan
Di `app/page.js` ganti "Katalog produk UMKM" menjadi "Pesan menu favoritmu hari ini".
       git commit -am "Tambah slogan"
       git push -u origin fitur-slogan
1. Vercel > Deployments: buka deployment berlabel Preview, catat URL-nya, screenshot SEBELUM digabung.
   Screenshot juga produksi yang masih memakai teks lama.
2. Agar dosen bisa membuka preview: Settings > Deployment Protection > matikan Vercel Authentication.
   Uji URL preview di jendela incognito.
3. GitHub > Compare & pull request > Merge ke main.
4. Tunggu deploy produksi, pastikan teks baru tampil dan produk lama masih ada
   (bukti data tetap ada setelah deploy ulang).

## 5. Daftar screenshot (nama akun Vercel/GitHub harus terlihat)
- [ ] Daftar deployment (beberapa push)
- [ ] Preview deployment beserta URL
- [ ] Pull request yang sudah Merged
- [ ] Database Neon terhubung di tab Storage
- [ ] Environment Variables (nilai tersembunyi/disamarkan)
- [ ] Aplikasi berisi data, sebelum dan sesudah redeploy
- [ ] /health
Untuk halaman aplikasi, tampilkan juga tab dashboard atau profil akun dalam satu tangkapan layar.

## 6. Pengumpulan (LMS Mentari, paling lambat 12 Des 2026 23.00 WIB)
URL produksi, URL preview, tautan GitHub, PDF `CC-Vercel-[NIM]-[Nama].pdf` (3-5 halaman).
Jangan hapus proyek atau database sampai nilai diumumkan.
