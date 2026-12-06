"use server";
import { revalidatePath } from "next/cache";
import { getSql, siapkanTabel } from "../lib/db";
import { METODE } from "../lib/bayar";

const gagal = (pesan) => ({ ok: false, pesan });

export async function buatPesanan(_sebelumnya, formData) {
  const pemesan = String(formData.get("pemesan") ?? "").trim();
  const metode = String(formData.get("metode") ?? "");
  let item;
  try {
    item = JSON.parse(String(formData.get("item")));
  } catch {
    return gagal("Keranjang tidak valid.");
  }
  const sah =
    Array.isArray(item) && item.length > 0 && item.length <= 50 &&
    item.every((i) => Number.isInteger(i?.id) && i.id > 0 && Number.isInteger(i.jumlah) && i.jumlah >= 1 && i.jumlah <= 99) &&
    new Set(item.map((i) => i.id)).size === item.length;
  if (!sah) return gagal("Keranjang kosong atau tidak valid.");
  if (!pemesan || pemesan.length > 60) return gagal("Isi nama pemesan.");
  if (!METODE.includes(metode)) return gagal("Pilih metode pembayaran.");

  try {
    const sql = getSql();
    await siapkanTabel(sql);
    // Harga diambil dari database, bukan dari browser
    const produk = await sql`SELECT id, nama, harga FROM produk WHERE id = ANY(${item.map((i) => i.id)})`;
    if (produk.length !== item.length) return gagal("Ada produk yang sudah tidak tersedia.");
    const rinci = item.map((i) => {
      const p = produk.find((x) => x.id === i.id);
      return { nama: p.nama, harga: p.harga, jumlah: i.jumlah };
    });
    const total = rinci.reduce((t, r) => t + r.harga * r.jumlah, 0);
    const [baru] = await sql`INSERT INTO pesanan (pemesan, metode, item, total)
      VALUES (${pemesan}, ${metode}, ${JSON.stringify(rinci)}::jsonb, ${total}) RETURNING id`;
    revalidatePath("/");
    return { ok: true, pesan: `Pesanan #${baru.id} tersimpan. Total Rp ${total.toLocaleString("id-ID")}.` };
  } catch (e) {
    console.error(e);
    return gagal("Pesanan gagal disimpan. Coba lagi.");
  }
}
