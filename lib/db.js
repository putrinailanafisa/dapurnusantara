import { neon } from "@neondatabase/serverless";

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL belum diatur");
  return neon(url);
}

export async function siapkanTabel(sql) {
  await sql`CREATE TABLE IF NOT EXISTS produk (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    harga INTEGER NOT NULL CHECK (harga > 0),
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
  await sql`ALTER TABLE produk ADD COLUMN IF NOT EXISTS kategori VARCHAR(20) NOT NULL DEFAULT 'Makanan'`;
  await sql`ALTER TABLE produk ADD COLUMN IF NOT EXISTS gambar TEXT`;
  await sql`CREATE TABLE IF NOT EXISTS pesanan (
    id SERIAL PRIMARY KEY,
    pemesan VARCHAR(60) NOT NULL,
    metode VARCHAR(40) NOT NULL,
    item JSONB NOT NULL,
    total BIGINT NOT NULL,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
}
