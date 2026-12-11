"use client";

import { useEffect, useState } from "react";

const WA_NUMBER = "6282139293307";
const rupiah = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

const MENU_SHOWCASE = [
  {
    id: "g1",
    badge: "TERLARIS #1",
    judulAtas: "NASI GORENG",
    judulSorot: "SPESIAL",
    judulBawah: "GURIH BERBUMBU",
    rating: "4.9",
    asal: "Dapur Nusantara",
    deskripsi: "Nasi goreng hangat dengan kacang polong segar, suwiran topping, dan bumbu gurih.",
    harga: 22000,
    gambar: "/gambar/gambar1.jpg",
    porsi: "Kenyang",
    chef: "Chef Feny",
    kategori: "Makanan",
    bahan: ["Nasi Pulen", "Kacang Polong", "Topping Daging", "Bumbu Gurih"],
  },
  {
    id: "g2",
    badge: "FAVORIT #2",
    judulAtas: "SATE BAKAR",
    judulSorot: "NUSANTARA",
    judulBawah: "AROMA PANGGANG",
    rating: "4.8",
    asal: "Dapur Nusantara",
    deskripsi: "Potongan daging pilihan yang dibakar matang merata dengan aroma bumbu harum.",
    harga: 26000,
    gambar: "/gambar/gambar2.jpg",
    porsi: "Tusukan",
    chef: "Chef K Semy",
    kategori: "Makanan",
    bahan: ["Daging Pilihan", "Bumbu Bakar", "Daun Segar", "Lalapan"],
  },
  {
    id: "g3",
    badge: "PILIHAN #3",
    judulAtas: "AYAM KRISPI",
    judulSorot: "PEDAS",
    judulBawah: "NASI & TIMUN",
    rating: "4.9",
    asal: "Dapur Nusantara",
    deskripsi: "Ayam goreng renyah berbalut bumbu pedas gurih disajikan bersama nasi hangat dan timun.",
    harga: 25000,
    gambar: "/gambar/gambar3.jpg",
    porsi: "1 Porsi",
    chef: "Chef Adin",
    kategori: "Makanan",
    bahan: ["Ayam Krispi", "Bumbu Pedas", "Nasi Putih", "Timun Segar"],
  },
  {
    id: "g4",
    badge: "SPESIAL #4",
    judulAtas: "MIE GORENG",
    judulSorot: "REMPAH",
    judulBawah: "KENTAL GURIH",
    rating: "4.7",
    asal: "Dapur Nusantara",
    deskripsi: "Mie goreng kenyal berbumbu kecap rempah dengan potongan daging dan sayuran hijau.",
    harga: 21000,
    gambar: "/gambar/gambar4.jpg",
    porsi: "1 Mangkuk",
    chef: "Chef Reza",
    kategori: "Makanan",
    bahan: ["Mie Kenyal", "Potongan Daging", "Sayur Hijau", "Bumbu Rempah"],
  },
  {
    id: "g5",
    badge: "CAMILAN #5",
    judulAtas: "SAMOSA GORENG",
    judulSorot: "RENYAH",
    judulBawah: "SAUS COCOLAN",
    rating: "4.7",
    asal: "Dapur Nusantara",
    deskripsi: "Camilan segitiga digoreng keemasan yang renyah di luar, nikmat dicocol saus merah.",
    harga: 16000,
    gambar: "/gambar/gambar5.jpg",
    porsi: "1 Piring",
    chef: "Chef Rina",
    kategori: "Camilan",
    bahan: ["Kulit Renyah", "Isian Gurih", "Saus Merah", "Daun Segar"],
  },
  {
    id: "g6",
    badge: "NUSANTARA #6",
    judulAtas: "SEMUR DAGING",
    judulSorot: "KUAH",
    judulBawah: "MEDOK BERBUMBU",
    rating: "4.8",
    asal: "Dapur Nusantara",
    deskripsi: "Potongan daging empuk dalam kuah bumbu medok hangat dengan taburan daun segar.",
    harga: 28000,
    gambar: "/gambar/gambar6.jpg",
    porsi: "1 Mangkuk",
    chef: "Chef Dimas",
    kategori: "Makanan",
    bahan: ["Daging Empuk", "Kuah Rempah", "Daun Segar", "Bumbu Medok"],
  },
  {
    id: "g7",
    badge: "SPESIAL #7",
    judulAtas: "IKAN GORENG",
    judulSorot: "UTUH",
    judulBawah: "GARING SEGAR",
    rating: "4.8",
    asal: "Dapur Nusantara",
    deskripsi: "Ikan goreng garing keemasan dilengkapi irisan jeruk nipis, tomat, dan dedaunan segar.",
    harga: 29000,
    gambar: "/gambar/gambar7.jpg",
    porsi: "1 Ekor",
    chef: "Chef Siti",
    kategori: "Makanan",
    bahan: ["Ikan Segar", "Jeruk Nipis", "Tomat", "Daun Hijau"],
  },
  {
    id: "g8",
    badge: "FAVORIT #8",
    judulAtas: "NASI GORENG",
    judulSorot: "UDANG",
    judulBawah: "TOPPING LAUT",
    rating: "4.9",
    asal: "Dapur Nusantara",
    deskripsi: "Nasi goreng berbumbu gurih dengan udang, potongan ayam, dan sayuran dalam mangkuk.",
    harga: 24000,
    gambar: "/gambar/gambar8.jpg",
    porsi: "1 Mangkuk",
    chef: "Chef Putra",
    kategori: "Makanan",
    bahan: ["Udang Segar", "Nasi Bumbu", "Potongan Ayam", "Sayuran"],
  },
];

const REVIEW_AWAL = [
  {
    id: 1,
    nama: "Rina Wulandari",
    menu: "Nasi Goreng Spesial",
    bintang: 5,
    komentar: "Porsinya pas, bumbunya terasa gurih dan hangat saat sampai!",
  },
  {
    id: 2,
    nama: "Dimas Pratama",
    menu: "Ayam Krispi Pedas",
    bintang: 5,
    komentar: "Renyah dan pedasnya pas, pemesanannya juga cepat.",
  },
  {
    id: 3,
    nama: "Siti Aminah",
    menu: "Nasi Goreng Udang",
    bintang: 4,
    komentar: "Udangnya terasa segar dan bumbunya merata.",
  },
];

export function EtalaseInteraktif({ daftarMenu = [] }) {
  const daftar = MENU_SHOWCASE.map((item, idx) => {
    const dbItem = daftarMenu[idx];
    return {
      ...item,
      harga: dbItem?.harga || item.harga,
      kategori: dbItem?.kategori || item.kategori,
    };
  });

  const [aktif, setAktif] = useState(0);
  const [sebelumnya, setSebelumnya] = useState(null);
  const [arah, setArah] = useState("maju");
  const [jedaAuto, setJedaAuto] = useState(false);

  const gantiSlide = (indexBaru, arahGerak = "maju") => {
    if (indexBaru === aktif) return;
    setArah(arahGerak);
    setSebelumnya(aktif);
    setAktif(indexBaru);
  };

  useEffect(() => {
    if (jedaAuto) return;
    const timer = setInterval(() => {
      setArah("maju");
      setSebelumnya(aktif);
      setAktif((prev) => (prev + 1) % daftar.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [aktif, jedaAuto, daftar.length]);

  const itemAktif = daftar[aktif] || daftar[0];
  const itemBerikutnya = daftar[(aktif + 1) % daftar.length];
  const itemLama = sebelumnya !== null ? daftar[sebelumnya] : null;

  const namaLengkapMenu = `${itemAktif.judulAtas} ${itemAktif.judulSorot}`;
  const linkWa = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Halo Dapur Nusantara, saya mau pesan *${namaLengkapMenu}* (${rupiah(itemAktif.harga)}).`
  )}`;

  return (
    <section
      id="etalase"
      className="split-hero"
      aria-label="Etalase interaktif Dapur Nusantara"
      onMouseEnter={() => setJedaAuto(true)}
      onMouseLeave={() => setJedaAuto(false)}
    >
      {/* Latar gradasi + ombak organik SVG persis seperti referensi */}
      <div className="split-latar-gradasi" aria-hidden="true" />
      <svg
        className="split-ombak-svg"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="gradOmbakUtama" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd15c" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#f4b41a" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#e58a1c" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="gradOmbakAksen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe082" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#d96b16" stopOpacity="0.32" />
          </linearGradient>
        </defs>

        {/* Gelombang besar pemisah krem (kiri) dan kuning gradasi (kanan) */}
        <path
          d="M 835 0 C 920 135, 765 255, 815 415 C 860 560, 725 655, 780 760 L 1440 760 L 1440 0 Z"
          fill="url(#gradOmbakUtama)"
        />

        {/* Lengkungan lembut tambahan di area tengah-kanan */}
        <path
          d="M 940 0 C 1020 120, 1170 90, 1280 210 C 1380 320, 1340 480, 1440 530 L 1440 0 Z"
          fill="url(#gradOmbakAksen)"
        />

        {/* Tetesan/lengkungan organik di bawah dekat navigasi */}
        <path
          d="M 675 760 C 665 690, 735 645, 825 655 C 915 665, 960 715, 1050 760 Z"
          fill="#ffdf85"
          fillOpacity="0.45"
        />

        {/* Sketsa garis tipis bumbu & rempah di tepi kiri & bawah */}
        <g stroke="#8c5a2b" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.24">
          {/* Cabai di kiri atas */}
          <path d="M 38 118 C 56 112, 82 122, 92 142 C 74 148, 48 138, 38 118 Z" />
          <path d="M 38 118 C 28 114, 24 107, 27 102" />
          {/* Bawang di kiri tengah */}
          <circle cx="54" cy="238" r="16" />
          <path d="M 54 222 C 50 214, 54 208, 58 212" />
          <path d="M 46 224 C 42 233, 42 243, 46 254 M 62 224 C 66 233, 66 243, 62 254" />
          {/* Daun rempah di kiri bawah */}
          <path d="M 42 540 C 32 518, 46 496, 66 494 C 66 516, 56 534, 42 540 Z" />
          <path d="M 68 548 C 72 524, 92 510, 112 514 C 104 534, 88 546, 68 548 Z" />
          {/* Kacang di bawah */}
          <path d="M 475 565 C 488 556, 504 562, 514 556 C 524 550, 536 558, 532 568 C 528 578, 512 574, 502 580 C 492 586, 476 576, 475 565 Z" />
        </g>
      </svg>

        {/* TEMPELKAN DI SINI (sebelum <div className="split-konten">) */}
      <img
        src="/gambar/rempah-hiasan.jpg"
        alt=""
        aria-hidden="true"
        className="split-rempah-tunggal"
      />

      <div className="split-konten">
        <div key={`teks-${itemAktif.id}`} className="split-kiri split-anim-teks">
          <span className="split-badge">{itemAktif.badge}</span>

          <h1>
            {itemAktif.judulAtas} <span>{itemAktif.judulSorot}</span>
            <br />
            {itemAktif.judulBawah}
          </h1>

          <div className="split-rating-baris">
            <strong>{itemAktif.rating}</strong>
            <span className="split-bintang">★★★★★</span>
            <small>({itemAktif.asal})</small>
          </div>

          <p className="split-deskripsi">{itemAktif.deskripsi}</p>

          <div className="split-bahan">
            <span className="split-bahan-label">KOMPOSISI UTAMA</span>
            <div className="split-bahan-daftar">
              {itemAktif.bahan.map((b) => (
                <span key={b} className="split-bahan-pil">
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="split-cta">
            <a
              href={linkWa}
              target="_blank"
              rel="noopener noreferrer"
              className="split-tombol-pesan"
            >
              PESAN SEKARANG
            </a>
            <strong className="split-harga">{rupiah(itemAktif.harga)}</strong>
          </div>
        </div>

        <div className="split-tengah">
          <div className="split-piring-wadah">
            {itemLama && (
              <div
                key={`keluar-${itemLama.id}-${aktif}`}
                className={`split-piring split-keluar-${arah}`}
                aria-hidden="true"
              >
                <img src={itemLama.gambar} alt="" />
              </div>
            )}
            <div
              key={`masuk-${itemAktif.id}-${aktif}`}
              className={`split-piring split-masuk-${arah}`}
            >
              <img src={itemAktif.gambar} alt={namaLengkapMenu} />
            </div>
          </div>
        </div>

        <div className="split-kanan">
          <div key={`kartu-${itemAktif.id}`} className="split-kartu-grup split-anim-teks">
            <div className="split-kartu-mini">
              <span className="split-ikon">🍽️</span>
              <small>Porsi</small>
              <strong>{itemAktif.porsi}</strong>
            </div>
            <div className="split-kartu-mini">
              <span className="split-ikon">⭐</span>
              <small>Rating</small>
              <strong>{itemAktif.rating}</strong>
            </div>
            <div className="split-kartu-mini">
              <span className="split-ikon">👨‍🍳</span>
              <small>Koki</small>
              <strong>{itemAktif.chef.replace("Chef ", "")}</strong>
            </div>
          </div>

          <button
            type="button"
            className="split-intip-berikutnya"
            onClick={() => gantiSlide((aktif + 1) % daftar.length, "maju")}
            title={`Lihat ${itemBerikutnya.judulAtas} ${itemBerikutnya.judulSorot}`}
          >
            <img src={itemBerikutnya.gambar} alt={itemBerikutnya.judulSorot} />
          </button>
        </div>
      </div>

      <div className="split-bawah">
        <div className="split-thumbnails">
          {daftar.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`split-thumb-item${idx === aktif ? " aktif" : ""}`}
              onClick={() => gantiSlide(idx, idx > aktif ? "maju" : "mundur")}
            >
              <img src={item.gambar} alt={item.judulSorot} />
              <span>{item.judulAtas}</span>
            </button>
          ))}
        </div>

        <div className="split-panah-grup">
          <button
            type="button"
            className="split-panah kuning"
            aria-label="Menu sebelumnya"
            onClick={() =>
              gantiSlide((aktif - 1 + daftar.length) % daftar.length, "mundur")
            }
          >
            ‹
          </button>
          <div className="split-titik" aria-hidden="true">
            {daftar.map((item, idx) => (
              <span key={item.id} className={idx === aktif ? "aktif" : ""} />
            ))}
          </div>
          <button
            type="button"
            className="split-panah putih"
            aria-label="Menu berikutnya"
            onClick={() => gantiSlide((aktif + 1) % daftar.length, "maju")}
          >
            ›
          </button>
        </div>

        <a href="#menu" className="split-link-semua">
          LIHAT SEMUA MENU ›
        </a>
      </div>
    </section>
  );
}

export function ReviewPelanggan({ namaToko = "Dapur Nusantara" }) {
  const [ulasan, setUlasan] = useState(REVIEW_AWAL);
  const [nama, setNama] = useState("");
  const [menu, setMenu] = useState("");
  const [bintang, setBintang] = useState(5);
  const [komentar, setKomentar] = useState("");
  const [info, setInfo] = useState("");

  function kirimUlasan(e) {
    e.preventDefault();
    if (!nama.trim() || !komentar.trim()) return;
    const baru = {
      id: Date.now(),
      nama: nama.trim(),
      menu: menu.trim() || "Menu Pilihan",
      bintang: Number(bintang),
      komentar: komentar.trim(),
    };
    setUlasan([baru, ...ulasan]);
    setNama("");
    setMenu("");
    setBintang(5);
    setKomentar("");
    setInfo("Terima kasih! Ulasan kamu sudah ditambahkan.");
  }

  return (
    <section id="ulasan" className="bagian" aria-label="Review pelanggan">
      <div className="bagian-kepala">
        <div>
          <span className="alis kecil">Kata Mereka</span>
          <h2>Review Pelanggan {namaToko}</h2>
        </div>
      </div>

      <div className="ulasan-grid">
        {ulasan.map((item) => (
          <article key={item.id} className="ulasan-kartu">
            <div className="ulasan-atas">
              <div>
                <h4>{item.nama}</h4>
                <small>{item.menu}</small>
              </div>
              <span className="ulasan-bintang" aria-label={`${item.bintang} dari 5 bintang`}>
                {"★".repeat(item.bintang)}
                {"☆".repeat(5 - item.bintang)}
              </span>
            </div>
            <p className="ulasan-teks">“{item.komentar}”</p>
          </article>
        ))}
      </div>

      <div className="panel">
        <h3>Tulis Review Kamu</h3>
        <form onSubmit={kirimUlasan} className="ulasan-form">
          <div className="ulasan-form-baris">
            <label>
              Nama Kamu
              <input
                required
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Contoh: Putri Naila"
              />
            </label>
            <label>
              Menu yang Dipesan
              <input
                value={menu}
                onChange={(e) => setMenu(e.target.value)}
                placeholder="Contoh: Nasi Goreng Spesial"
              />
            </label>
            <label>
              Rating
              <select value={bintang} onChange={(e) => setBintang(e.target.value)}>
                <option value={5}>★★★★★ (5 - Sangat Enak)</option>
                <option value={4}>★★★★☆ (4 - Enak)</option>
                <option value={3}>★★★☆☆ (3 - Cukup)</option>
                <option value={2}>★★☆☆☆ (2 - Kurang)</option>
                <option value={1}>★☆☆☆☆ (1 - Tidak Cocok)</option>
              </select>
            </label>
          </div>
          <label>
            Komentar
            <textarea
              required
              rows={3}
              value={komentar}
              onChange={(e) => setKomentar(e.target.value)}
              placeholder="Ceritakan pengalamanmu menikmati sajian kami..."
            />
          </label>
          <button type="submit">Kirim Review</button>
          {info && <p role="status">{info}</p>}
        </form>
      </div>
    </section>
  );
}
