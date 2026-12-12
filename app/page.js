import Link from "next/link";
import Form from "next/form";
import { PenyediaKeranjang, TombolPesan, PanelPesanan } from "./keranjang";
import { getSql, siapkanTabel } from "../lib/db";
import { NAMA, NIM, TOKO } from "../lib/identitas";
import { KATEGORI } from "../lib/kategori";
import { Foto } from "./foto";
import { tambahProduk } from "./actions";
import { EtalaseInteraktif, ReviewPelanggan } from "./etalase-dan-review";

export const dynamic = "force-dynamic";

const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const pilih = Object.hasOwn(KATEGORI, params?.kategori ?? "") ? params.kategori : null;
  const cari = String(params?.cari ?? "").trim().toLowerCase();

  let semua = [];
  let galat = false;
  let pesanan = [];
  try {
    const sql = getSql();
    await siapkanTabel(sql);
    semua = await sql`SELECT id, nama, harga, kategori, gambar FROM produk ORDER BY id DESC`;
    pesanan = await sql`SELECT id, metode, total FROM pesanan ORDER BY id DESC LIMIT 5`;
  } catch (e) {
    console.error(e);
    galat = true;
  }
  const produk = semua.filter(
    (p) => (!pilih || p.kategori === pilih) && p.nama.toLowerCase().includes(cari)
  );

  const termurah = semua.length ? Math.min(...semua.map((p) => p.harga)) : 0;
  const foto = (p, kelas) =>
    p.gambar ? (
      <img className={kelas} src={p.gambar} alt={p.nama} referrerPolicy="no-referrer" />
    ) : (
      <Foto kelas={kelas} src={`/gambar/${p.kategori.toLowerCase()}.jpg`} ikon={KATEGORI[p.kategori] ?? "🍽️"} />
    );

  return (
    <PenyediaKeranjang>
      <header className="atas">
        <nav className="atas-isi" aria-label="Navigasi utama">
          <div className="atas-kiri"><a href="#menu">Menu</a><a href="#keranjang">Pesanan</a></div>
          <a href="/" className="merek"><span className="merek-ikon">DN</span><span className="merek-nama">{TOKO}</span></a>
          <div className="atas-kanan"><a href="#tambah">Tambah Produk</a><a href="/health">Status</a></div>
        </nav>
      </header>

      <EtalaseInteraktif daftarMenu={semua} />

      <main className="wadah">
        <dl className="strip">
          <div><dd>{semua.length}</dd><dt>Menu tersimpan</dt></div>
          <div><dd>{rupiah(termurah)}</dd><dt>Harga mulai</dt></div>
          <div><dd>{Object.keys(KATEGORI).length}</dd><dt>Kategori</dt></div>
          <div className="strip-pembuat"><dd>Siap Saji</dd><dt>Status Menu</dt></div>
        </dl>

        <section className="bagian" id="menu">
          <div className="bagian-kepala">
            <div>
              <p className="alis kecil">Menu kami</p>
              <h2>Pilih yang kamu suka</h2>
            </div>
            <Form className="cari" action="/">
              <input name="cari" defaultValue={cari} placeholder="Cari menu..." aria-label="Cari menu" />
              <button type="submit">Cari</button>
            </Form>
          </div>

          <div className="kategori">
            <Link href="/#menu" className={pilih ? "" : "aktif"}><Foto kelas="kat" src="/gambar/semua.jpg" ikon="🍽️" /><span className="kat-nama">Semua</span></Link>
            {Object.entries(KATEGORI).map(([k, ikon]) => (
              <Link key={k} href={`/?kategori=${k}#menu`} className={pilih === k ? "aktif" : ""}><Foto kelas="kat" src={`/gambar/${k.toLowerCase()}.jpg`} ikon={ikon} /><span className="kat-nama">{k}</span></Link>
            ))}
          </div>

          {galat ? (
            <p className="kosong">Database belum dapat dihubungi.</p>
          ) : produk.length === 0 ? (
            <p className="kosong">Belum ada produk.</p>
          ) : (
            <div className="grid">
              {produk.map((p) => (
                <article key={p.id}>
                  {foto(p, "gambar")}
                  <small>{p.kategori}</small>
                  <h4>{p.nama}</h4>
                  <strong>{rupiah(p.harga)}</strong>
                  <TombolPesan produk={p} />
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="bagian" id="pesanan">
          <PanelPesanan />
        </section>

        <section className="panel">
          <h3>Riwayat Pesanan</h3>
          {pesanan.length === 0 && <p>Belum ada pesanan.</p>}
          {pesanan.map((o) => (
            <p className="total" key={o.id}>
              <span>#{o.id} · {o.metode}</span>
              <strong>{rupiah(Number(o.total))}</strong>
            </p>
          ))}
        </section>

        <section className="panel tambah" id="tambah">
          <div>
            <p className="alis kecil">Untuk pemilik usaha</p>
            <h3>Tambah produk baru</h3>
            <p>Menu yang ditambahkan akan tersimpan otomatis dan langsung muncul di daftar menu.</p>
          </div>
          <form action={tambahProduk}>
            <label>Nama produk<input name="nama" maxLength={100} required /></label>
            <label>Harga (Rp)<input name="harga" type="number" min={1} max={1000000000} step={1} required /></label>
            <label>Kategori
              <select name="kategori">
                {Object.keys(KATEGORI).map((k) => <option key={k}>{k}</option>)}
              </select>
            </label>
            <label>Link gambar (opsional)<input name="gambar" type="url" pattern="https://.*" maxLength={1000} placeholder="https://..." /></label>
            <button type="submit">Simpan produk</button>
          </form>
        </section>

        <ReviewPelanggan namaToko={TOKO} />
      </main>

      <a href="#keranjang" className="fab">Pesanan</a>

            <footer className="kaki-baru">
        <div className="kaki-konten">
          <div className="kaki-kiri">
            <nav className="kaki-nav" aria-label="Navigasi bawah">
              <a href="#etalase" className="aktif">Beranda</a>
              <a href="#menu">Menu</a>
              <a href="#pesanan">Pesanan</a>
              <a href="#ulasan">Ulasan</a>
            </nav>

            <div className="kaki-sosial">
              <a href="https://wa.me/6282139293307" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">WA</a>
              <a href="#menu" aria-label="Instagram">IG</a>
              <a href="#menu" aria-label="TikTok">TT</a>
              <a href="#ulasan" aria-label="Ulasan">★</a>
            </div>

            <p className="kaki-copy">
              © 2026 {TOKO}
            </p>
            <p className="kaki-identitas-bawah">
              Dibuat oleh <b>{NAMA}</b> · NIM <b>{NIM}</b> · <span>Tugas Cloud Computing (preview Deployment)</span>
            </p>
          </div>

          <div className="kaki-tengah">
            <a href="#etalase" className="kaki-logo-sejajar" aria-label={TOKO}>
              <span className="kaki-logo-bulat">DN</span>
            </a>
          </div>

          <div className="kaki-kanan">
            <h4>Hubungi Kami</h4>
            <a
              href="https://wa.me/6282139293307"
              target="_blank"
              rel="noopener noreferrer"
              className="kaki-kontak-baris"
            >
              <span>📞</span> 0821-3929-3307
            </a>
            <p className="kaki-kontak-baris">
              <span>📍</span> Jl. Surya Kencana No. 1, Pamulang Barat, Tangerang Selatan
            </p>
          </div>
        </div>

        <div className="kaki-pojok-kanan" aria-hidden="true">
          <svg className="kaki-ombak-pojok" viewBox="0 0 360 280" preserveAspectRatio="none">
            <defs>
              <linearGradient id="gradFooterPojok" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f9c74f" />
                <stop offset="55%" stopColor="#f49d1a" />
                <stop offset="100%" stopColor="#b8321a" />
              </linearGradient>
            </defs>
            <path
              d="M 85 280 C 40 220, 75 155, 135 125 C 195 95, 215 30, 290 10 C 325 0, 345 10, 360 25 L 360 280 Z"
              fill="url(#gradFooterPojok)"
            />
          </svg>
          <img
            src="/gambar/footer-wajan.jpg"
            alt=""
            className="kaki-gambar-melayang"
          />
        </div>
            </footer>
    </PenyediaKeranjang>
  );
}
