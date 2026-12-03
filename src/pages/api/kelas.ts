import type { APIRoute } from 'astro';
import { sql, ensureTable, json } from '../../lib/db';

export const prerender = false;

// Daftar nama kelas untuk pilihan siswa. Sengaja tidak memuat nama siswa.
export const GET: APIRoute = async () => {
  if (!sql) return json({ kelas: [] });
  try {
    await ensureTable();
    const rows = await sql`SELECT DISTINCT kelas FROM daftar_siswa ORDER BY kelas`;
    return json({ kelas: rows.map((r) => r.kelas) });
  } catch {
    return json({ kelas: [] });
  }
};
