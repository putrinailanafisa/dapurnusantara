"use client";

import { useEffect, useState } from "react";
import { Foto } from "./foto";

const SLIDE_HERO = [
  {
    src: "/gambar/gambar1.jpg",
    ikon: "🍽️",
    label: "Hidangan Rumahan Segar",
    caption: "Diolah hangat setiap hari dengan bumbu khas Nusantara",
  },
  {
    src: "/gambar/gambar2.jpg",
    ikon: "🍛",
    label: "Menu Utama Favorit",
    caption: "Porsi pas dan cita rasa gurih yang bikin kangen rumah",
  },
  {
    src: "/gambar/gambar3.jpg",
    ikon: "🥤",
    label: "Minuman Penyegar",
    caption: "Pas dipadukan dengan menu pedas maupun gurih pilihanmu",
  },
  {
    src: "/gambar/gambar4.jpg",
    ikon: "🍲",
    label: "Kuah Hangat Berempah",
    caption: "Racikan kaldu dan rempah pilihan yang pas disantap kapan saja",
  },
  {
    src: "/gambar/gambar5.jpg",
    ikon: "🍢",
    label: "Lauk & Pelengkap Nikmat",
    caption: "Teman makan terbaik untuk melengkapi hidangan utama kamu",
  },
  {
    src: "/gambar/gambar6.jpg",
    ikon: "🥗",
    label: "Citarasa Tradisional",
    caption: "Menghadirkan kehangatan sajian khas daerah di setiap suapan",
  },
  {
    src: "/gambar/gambar7.jpg",
    ikon: "☕",
    label: "Penutup Hangat & Manis",
    caption: "Pas dinikmati santai setelah makan siang atau makan malam",
  },
];

export function HeroOtomatis({ toko }) {
  const [aktif, setAktif] = useState(0);
  const [jeda, setJeda] = useState(false);

  useEffect(() => {
    if (jeda) return;
    const timer = setInterval(() => {
      setAktif((prev) => (prev + 1) % SLIDE_HERO.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [jeda]);

  const slide = SLIDE_HERO[aktif];

  return (
    <section
      className="hero"
      onMouseEnter={() => setJeda(true)}
      onMouseLeave={() => setJeda(false)}
    >
      <Foto key={slide.src} kelas="hero-foto" src={slide.src} ikon={slide.ikon} />
      <div className="hero-isi">
        <p className="alis">Masakan rumahan nusantara · {slide.label}</p>
        <h1>{toko}</h1>
        <p className="slogan">Pesan menu favoritmu hari ini</p>
        <p className="deskripsi">
          {slide.caption}. Dari dapur kecil ke meja makanmu—pilih menu, masukkan ke
          keranjang, lalu buat pesanan dalam hitungan detik.
        </p>
        <div className="tombol-hero">
          <a href="#menu" className="tombol utama">
            Lihat menu
          </a>
          <a href="#tambah" className="tombol garis">
            Tambah produk
          </a>
        </div>

        <div
          style={{
            display: "flex",
            gap: "8px",
            marginTop: "16px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {SLIDE_HERO.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setAktif(idx)}
              aria-label={`Tampilkan slide ${item.label}`}
              style={{
                width: idx === aktif ? "24px" : "10px",
                height: "10px",
                borderRadius: "9999px",
                border: "none",
                cursor: "pointer",
                backgroundColor:
                  idx === aktif ? "#FDF6EC" : "rgba(253, 246, 236, 0.45)",
                transition: "all 0.25s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
