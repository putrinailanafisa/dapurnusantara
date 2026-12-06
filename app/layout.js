import "./globals.css";
import { TOKO } from "../lib/identitas";

export const metadata = { title: TOKO, description: "Katalog produk UMKM" };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
