"use client";
import { createContext, useActionState, useContext, useEffect, useState } from "react";
import { METODE } from "../lib/bayar";
import { buatPesanan } from "./pesanan-actions";

const Konteks = createContext(null);
const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");

export function PenyediaKeranjang({ children }) {
  const [isi, setIsi] = useState([]);
  const ubah = (p, delta) =>
    setIsi((lama) => {
      const ada = lama.find((i) => i.id === p.id);
      if (!ada) return delta > 0 ? [...lama, { id: p.id, nama: p.nama, harga: p.harga, jumlah: 1 }] : lama;
      return lama
        .map((i) => (i.id === p.id ? { ...i, jumlah: Math.min(99, i.jumlah + delta) } : i))
        .filter((i) => i.jumlah > 0);
    });
  return <Konteks.Provider value={{ isi, ubah, kosongkan: () => setIsi([]) }}>{children}</Konteks.Provider>;
}

export function TombolPesan({ produk }) {
  const { ubah } = useContext(Konteks);
  return <button type="button" className="pesan" onClick={() => ubah(produk, 1)}>+ Pesan</button>;
}

export function PanelPesanan() {
  const { isi, ubah, kosongkan } = useContext(Konteks);
  const [hasil, kirim, proses] = useActionState(buatPesanan, null);
  const total = isi.reduce((t, i) => t + i.harga * i.jumlah, 0);
  useEffect(() => { if (hasil?.ok) kosongkan(); }, [hasil]);

  return (
    <section className="panel" id="keranjang">
      <h3>Pesanan Kamu</h3>
      {isi.length === 0 && <p>Keranjang kosong. Tekan "+ Pesan" pada menu.</p>}
      {isi.map((i) => (
        <div className="item" key={i.id}>
          <div><b>{i.nama}</b><small>{rupiah(i.harga * i.jumlah)}</small></div>
          <button type="button" onClick={() => ubah(i, -1)} aria-label={`Kurangi ${i.nama}`}>−</button>
          <span>{i.jumlah}</span>
          <button type="button" onClick={() => ubah(i, 1)} aria-label={`Tambah ${i.nama}`}>+</button>
        </div>
      ))}
      <p className="total"><span>Total</span><strong>{rupiah(total)}</strong></p>
      <form action={kirim}>
        <input type="hidden" name="item" value={JSON.stringify(isi.map(({ id, jumlah }) => ({ id, jumlah })))} />
        <label>Nama pemesan<input name="pemesan" maxLength={60} required /></label>
        <label>Metode pembayaran
          <select name="metode">{METODE.map((m) => <option key={m}>{m}</option>)}</select>
        </label>
        <small>Pembayaran hanya simulasi. Tidak ada uang yang ditransfer.</small>
        <button type="submit" disabled={proses || isi.length === 0}>{proses ? "Memproses..." : "Buat Pesanan"}</button>
      </form>
      {hasil && <p role="status">{hasil.pesan}</p>}
    </section>
  );
}
