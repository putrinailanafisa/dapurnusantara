import Link from "next/link";
import Form from "next/form";
import { PenyediaKeranjang, TombolPesan, PanelPesanan } from "./keranjang";
import { HeroOtomatis } from "./hero-otomatis";
import { getSql, siapkanTabel } from "../lib/db";
import { NAMA, NIM, TOKO } from "../lib/identitas";
import { KATEGORI } from "../lib/kategori";
import { Foto } from "./foto";
import { tambahProduk } from "./actions";

export const dynamic = "force-dynamic";

const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");

const ULASAN_PELANGGAN = [
  {
    nama: "Rina Kusuma",
    teks: "Masakannya terasa seperti buatan rumah sendiri, bumbunya pas dan porsinya bikin kenyang. Pesanan juga cepat sampai!",
  },
  {
    nama: "Bagas Saputra",
    teks: "Pilihan menunya variatif dan harganya bersahabat. Cocok banget buat makan siang bareng teman-teman.",
  },
  {
    nama: "Tari Wulandari",
    teks: "Kemasannya rapi dan rasanya konsisten enak. Pasti bakal langganan pesan lagi di Dapur Nusantara!",
  },
];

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
        <HeroOtomatis toko={TOKO} />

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

        <section
          className="bagian"
          id="review"
          style={{ marginTop: "48px", marginBottom: "24px" }}
        >
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 800 }}>
              Review Pelanggan {TOKO}
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
            }}
          >
            {ULASAN_PELANGGAN.map((item) => (
              <article
                key={item.nama}
                style={{
                  backgroundColor: "#FFFDF9",
                  border: "1px solid #E6D6C8",
                  borderRadius: "18px",
                  padding: "22px",
                  boxShadow: "0 4px 14px rgba(74, 18, 28, 0.05)",
                }}
              >
                <div
                  style={{
                    color: "#D97757",
                    fontSize: "1rem",
                    letterSpacing: "2px",
                    marginBottom: "12px",
                  }}
                >
                  ★★★★★
                </div>
                <p style={{ lineHeight: 1.65, margin: "0 0 16px" }}>
                  &ldquo;{item.teks}&rdquo;
                </p>
                <p style={{ fontWeight: 700, margin: 0 }}>— {item.nama}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <a href="#keranjang" className="fab">Pesanan</a>

      <footer
        id="kontak"
        style={{
          backgroundColor: "#4A121C",
          color: "#FDF6EC",
          marginTop: "48px",
        }}
      >
        <div
          style={{
            maxWidth: "1120px",
            margin: "0 auto",
            padding: "48px 24px 28px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "32px",
              paddingBottom: "32px",
              borderBottom: "1px solid rgba(253, 246, 236, 0.18)",
            }}
          >
            <div>
              <h3 style={{ color: "#F7D9B9", marginTop: 0, marginBottom: "10px" }}>
                Alamat
              </h3>
              <p style={{ margin: "0 0 4px", fontWeight: 700 }}>{TOKO}</p>
              <p style={{ margin: "0 0 4px", lineHeight: 1.6 }}>
                Jl. Surya Kencana No. 18, Pamulang Barat
              </p>
              <p style={{ margin: 0, lineHeight: 1.6 }}>
                Kota Tangerang Selatan, Banten
              </p>
            </div>

            <div>
              <h3 style={{ color: "#F7D9B9", marginTop: 0, marginBottom: "10px" }}>
                Jam Operasional
              </h3>
              <p style={{ margin: "0 0 6px" }}>Senin – Jumat: 09.00 – 20.00</p>
              <p style={{ margin: "0 0 6px" }}>Sabtu: 10.00 – 21.00</p>
              <p style={{ margin: 0 }}>Minggu: 10.00 – 17.00</p>
            </div>

            <div>
              <h3 style={{ color: "#F7D9B9", marginTop: 0, marginBottom: "10px" }}>
                Kontak &amp; Media Sosial
              </h3>
              <p style={{ margin: "0 0 6px" }}>WhatsApp: 0812-3456-7890</p>
              <p style={{ margin: "0 0 6px" }}>Email: halo@dapurnusantara.id</p>
              <p style={{ margin: 0 }}>Instagram: @dapurnusantara.id</p>
            </div>
          </div>

          <div
            style={{
              paddingTop: "20px",
              textAlign: "center",
              fontSize: "0.9rem",
              color: "#F7D9B9",
            }}
          >
            Dibuat oleh {NAMA}, NIM {NIM} — Tugas Cloud Computing, di-deploy di Vercel
          </div>
        </div>
      </footer>
    </PenyediaKeranjang>
  );
}

