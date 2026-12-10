"use client";

import { useEffect, useState } from "react";

const rupiah = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

const MENU_TUING_BAWAAN = [
  {
    id: "g1",
    nama: "Nasi Ayam Bakar",
    kategori: "Makanan",
    harga: 22000,
    gambar: "/gambar/gambar1.jpg",
  },
  {
    id: "g2",
    nama: "Rendang Rumahan",
    kategori: "Makanan",
    harga: 26000,
    gambar: "/gambar/gambar2.jpg",
  },
  {
    id: "g3",
    nama: "Nasi Liwet Komplit",
    kategori: "Makanan",
    harga: 24000,
    gambar: "/gambar/gambar3.jpg",
  },
  {
    id: "g4",
    nama: "Sate & Lontong",
    kategori: "Makanan",
    harga: 25000,
    gambar: "/gambar/gambar4.jpg",
  },
  {
    id: "g5",
    nama: "Ayam Goreng Kremes",
    kategori: "Makanan",
    harga: 20000,
    gambar: "/gambar/gambar5.jpg",
  },
  {
    id: "g6",
    nama: "Soto Nusantara",
    kategori: "Makanan",
    harga: 18000,
    gambar: "/gambar/gambar6.jpg",
  },
  {
    id: "g7",
    nama: "Paket Spesial Dapur",
    kategori: "Paket",
    harga: 28000,
    gambar: "/gambar/gambar7.jpg",
  },
];

const REVIEW_AWAL = [
  {
    id: 1,
    nama: "Rina Wulandari",
    asal: "Pamulang",
    rating: 5,
    menu: "Paket Ayam Bakar & Es Teh",
    komentar: "Bumbunya meresap banget, porsinya pas, dan pengirimannya cepat. Jadi langganan tiap makan siang!",
  },
  {
    id: 2,
    nama: "Dimas Pratama",
    asal: "Ciputat",
    rating: 5,
    menu: "Rendang Sapi Rumahan",
    komentar: "Rasanya autentik seperti masakan rumah sendiri. Dagingnya empuk dan tidak bikin enek.",
  },
  {
    id: 3,
    nama: "Siti Aminah",
    asal: "Pondok Cabe",
    rating: 5,
    menu: "Nasi Liwet Komplit",
    komentar: "Kemasannya rapi dan bersih, lauknya lengkap, sambalnya juga pas pedasnya. Worth it banget!",
  },
];

export function EtalaseInteraktif() {
  const itemEtalase = MENU_TUING_BAWAAN;
  const [aktifIndex, setAktifIndex] = useState(0);
  const [pantul, setPantul] = useState(false);

  useEffect(() => {
    if (itemEtalase.length <= 1) return;
    const timer = setInterval(() => {
      setPantul(true);
      setAktifIndex((prev) => (prev + 1) % itemEtalase.length);
      setTimeout(() => setPantul(false), 450);
    }, 3500);
    return () => clearInterval(timer);
  }, [itemEtalase.length]);

  const pilihItem = (idx) => {
    setPantul(true);
    setAktifIndex(idx);
    setTimeout(() => setPantul(false), 450);
  };

  const menuAktif = itemEtalase[aktifIndex] || itemEtalase[0];

  return (
    <section className="bagian etalase-tuing" aria-label="Sorotan menu interaktif">
      <div className="bagian-kepala">
        <div>
          <p className="alis kecil">Sorotan spesial</p>
          <h2>Intip menu favorit pilihan</h2>
        </div>
        <span className="etalase-hint">Klik menu untuk melihat detailnya</span>
      </div>

      <div className="etalase-kotak">
        <div className={`etalase-panggung ${pantul ? "sedang-pantul" : ""}`}>
          <div className="etalase-lingkaran-tuing">
            <img
              src={menuAktif.gambar}
              alt={menuAktif.nama}
              className="etalase-foto-tuing"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="etalase-info">
            <small>{menuAktif.kategori}</small>
            <h3>{menuAktif.nama}</h3>
            <strong>{rupiah(menuAktif.harga)}</strong>
          </div>
        </div>

        <div className="etalase-pilihan">
          {itemEtalase.map((item, idx) => {
            const aktif = idx === aktifIndex;
            return (
              <button
                key={item.id ?? idx}
                type="button"
                onClick={() => pilihItem(idx)}
                className={`etalase-kartu ${aktif ? "aktif" : ""}`}
                aria-pressed={aktif}
              >
                <img
                  src={item.gambar}
                  alt={item.nama}
                  className="etalase-thumb"
                  referrerPolicy="no-referrer"
                />
                <span className="etalase-nama">{item.nama}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ReviewPelanggan({ namaToko = "Dapur Nusantara" }) {
  const [daftarReview, setDaftarReview] = useState(REVIEW_AWAL);
  const [nama, setNama] = useState("");
  const [menu, setMenu] = useState("");
  const [rating, setRating] = useState(5);
  const [komentar, setKomentar] = useState("");

  const kirimReview = (e) => {
    e.preventDefault();
    if (!nama.trim() || !komentar.trim()) return;
    const baru = {
      id: Date.now(),
      nama: nama.trim(),
      asal: "Pelanggan",
      rating: Number(rating) || 5,
      menu: menu.trim() || `Menu ${namaToko}`,
      komentar: komentar.trim(),
    };
    setDaftarReview((prev) => [baru, ...prev]);
    setNama("");
    setMenu("");
    setRating(5);
    setKomentar("");
  };

  return (
    <section className="bagian ulasan-pelanggan" id="ulasan">
      <div className="bagian-kepala">
        <div>
          <p className="alis kecil">Kata mereka</p>
          <h2>Review pelanggan</h2>
        </div>
      </div>

      <div className="ulasan-grid">
        {daftarReview.map((item) => (
          <article className="ulasan-kartu" key={item.id}>
            <div className="ulasan-atas">
              <div>
                <h4>{item.nama}</h4>
                <small>{item.menu}</small>
              </div>
              <span className="ulasan-bintang" aria-label={`${item.rating} dari 5 bintang`}>
                {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}
              </span>
            </div>
            <p className="ulasan-teks">“{item.komentar}”</p>
          </article>
        ))}
      </div>

      <form className="panel ulasan-form" onSubmit={kirimReview}>
        <h3>Tulis review kamu</h3>
        <div className="ulasan-form-baris">
          <label>
            Nama kamu
            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Nadia"
              required
            />
          </label>
          <label>
            Menu yang dipesan
            <input
              type="text"
              value={menu}
              onChange={(e) => setMenu(e.target.value)}
              placeholder="Contoh: Ayam Goreng Kremes"
            />
          </label>
          <label>
            Rating
            <select value={rating} onChange={(e) => setRating(e.target.value)}>
              <option value={5}>★★★★★ (5/5)</option>
              <option value={4}>★★★★☆ (4/5)</option>
              <option value={3}>★★★☆☆ (3/5)</option>
            </select>
          </label>
        </div>
        <label>
          Ulasan
          <textarea
            rows={3}
            value={komentar}
            onChange={(e) => setKomentar(e.target.value)}
            placeholder="Ceritakan pengalaman makan di Dapur Nusantara..."
            required
          />
        </label>
        <button type="submit">Kirim review</button>
      </form>
    </section>
  );
}

