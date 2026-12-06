"use server";
import { revalidatePath } from "next/cache";
import { KATEGORI } from "../lib/kategori";
import { getSql, siapkanTabel } from "../lib/db";

export async function tambahProduk(formData) {
  const nama = String(formData.get("nama") ?? "").trim();
  const harga = Number(formData.get("harga"));
  const kategori = String(formData.get("kategori") ?? "");
  if (!Object.hasOwn(KATEGORI, kategori)) return;
  const gambar = String(formData.get("gambar") ?? "").trim();
  if (gambar && (!gambar.startsWith("https://") || gambar.length > 1000)) return;
  if (!nama || nama.length > 100 || !Number.isInteger(harga) || harga <= 0 || harga > 1000000000) return;

  const sql = getSql();
  await siapkanTabel(sql);
  await sql`INSERT INTO produk (nama, harga, kategori, gambar) VALUES (${nama}, ${harga}, ${kategori}, ${gambar || null})`;
  revalidatePath("/");
}
