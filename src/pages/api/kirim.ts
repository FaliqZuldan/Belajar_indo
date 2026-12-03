import type { APIRoute } from 'astro';
import { sql, ensureTable, json } from '../../lib/db';
import { allQuestionKeys } from '../../lib/questions';

export const prerender = false;

const KEYS = new Set(allQuestionKeys());
const MAX_ANSWER = 5000;

// Siswa mengirim jawaban. Kiriman ulang dari perangkat yang sama memperbarui data sebelumnya.
export const POST: APIRoute = async ({ request }) => {
  if (!sql) return json({ error: 'Penyimpanan belum disiapkan. Hubungi guru.' }, 503);

  let body: any;
  try { body = await request.json(); } catch { return json({ error: 'Data tidak valid.' }, 400); }

  const siswaId = String(body?.siswaId ?? '');
  const nama = String(body?.nama ?? '').trim().slice(0, 100);
  const kelas = String(body?.kelas ?? '').trim().slice(0, 30);
  const sekolah = String(body?.sekolah ?? '').trim().slice(0, 150);
  if (!/^[\w-]{8,64}$/.test(siswaId)) return json({ error: 'Data tidak valid.' }, 400);
  if (!nama || !kelas) return json({ error: 'Isi nama dan kelas terlebih dahulu di halaman Beranda.' }, 400);

  // Hanya simpan isian yang memang ada di modul.
  const jawaban: Record<string, string> = {};
  for (const [k, v] of Object.entries(body?.jawaban ?? {})) {
    if (KEYS.has(k) && typeof v === 'string' && v.trim()) jawaban[k] = v.slice(0, MAX_ANSWER);
  }
  if (!Object.keys(jawaban).length) return json({ error: 'Belum ada jawaban yang diisi.' }, 400);

  await ensureTable();
  const [row] = await sql`
    INSERT INTO pengumpulan (siswa_id, nama, kelas, sekolah, jawaban, dikirim_pada)
    VALUES (${siswaId}, ${nama}, ${kelas}, ${sekolah}, ${JSON.stringify(jawaban)}::jsonb, now())
    ON CONFLICT (siswa_id) DO UPDATE
      SET nama = EXCLUDED.nama, kelas = EXCLUDED.kelas, sekolah = EXCLUDED.sekolah,
          jawaban = EXCLUDED.jawaban, dikirim_pada = now()
    RETURNING dikirim_pada`;

  return json({ ok: true, terisi: Object.keys(jawaban).length, dikirimPada: row.dikirim_pada });
};
