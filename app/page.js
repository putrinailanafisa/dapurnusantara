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

      <main className="wadah">
        <section className="hero">
          <Foto kelas="hero-foto" src="/gambar/banner.jpg" ikon="" />
          <div className="hero-isi">
            <p className="alis">Masakan rumahan nusantara</p>
            <h1>{TOKO}</h1>
            <p className="slogan">Pesan menu favoritmu hari ini</p>
            <p className="deskripsi">
              Dari dapur kecil ke meja makanmu. Pilih menu, masukkan ke keranjang, lalu buat pesanan dalam hitungan detik.
            </p>
            <div className="tombol-hero">
              <a href="#menu" className="tombol utama">Lihat menu</a>
              <a href="#tambah" className="tombol garis">Tambah produk</a>
            </div>
          </div>
        </section>

        <dl className="strip">
          <div><dd>{semua.length}</dd><dt>Menu tersimpan</dt></div>
          <div><dd>{rupiah(termurah)}</dd><dt>Harga mulai</dt></div>
          <div><dd>{Object.keys(KATEGORI).length}</dd><dt>Kategori</dt></div>
          <div className="strip-pembuat"><dd>Siap Saji</dd><dt>Status Menu</dt></div>
        </dl>

        <EtalaseInteraktif />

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

          <div className="dua">
            <div>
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
            </div>

            <aside className="samping">
              <PanelPesanan />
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
            </aside>
          </div>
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

      <footer className="kaki">
        <p className="kaki-merek">{TOKO}</p>
        <p className="kaki-alamat">Jl. Surya Kencana No. 1, Pamulang Barat, Kec. Pamulang, Kota Tangerang Selatan, Banten</p>
        <p>Dibuat oleh <b>{NAMA}</b>, NIM <b>{NIM}</b></p>
        <p>Tugas Cloud Computing</p>
      </footer>
    </PenyediaKeranjang>
  );
}

