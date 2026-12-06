import { getSql } from "../../lib/db";
import { NAMA, NIM } from "../../lib/identitas";

export const dynamic = "force-dynamic";

export async function GET() {
  const info = { nama: NAMA, nim: NIM, waktu: new Date().toISOString() };
  try {
    await getSql()`SELECT 1`;
    return Response.json({ status: "ok", database: "terhubung", ...info });
  } catch (e) {
    console.error(e);
    return Response.json({ status: "error", database: "tidak terhubung", ...info }, { status: 503 });
  }
}
