import type { APIRoute } from 'astro';
import { sql, ensureTable, isTeacher, json } from '../../lib/db';

export const prerender = false;

const guard = (request: Request) => {
  if (!process.env.GURU_PASSWORD) return json({ error: 'Kata sandi guru (GURU_PASSWORD) belum diatur di Vercel.' }, 503);
  if (!isTeacher(request.headers.get('x-guru-key'))) return json({ error: 'Kata sandi salah.' }, 401);
  if (!sql) return json({ error: 'Database belum terhubung di Vercel.' }, 503);
  return null;
};

// Daftar semua kiriman siswa, terbaru lebih dulu.
export const GET: APIRoute = async ({ request }) => {
  const denied = guard(request);
  if (denied) return denied;
  await ensureTable();
  const rows = await sql!`
    SELECT siswa_id, nama, kelas, sekolah, jawaban, dikirim_pada
    FROM pengumpulan ORDER BY kelas, nama`;
  return json({ data: rows });
};

// Menghapus satu kiriman (mis. data uji coba).
export const DELETE: APIRoute = async ({ request, url }) => {
  const denied = guard(request);
  if (denied) return denied;
  const id = url.searchParams.get('id');
  if (!id) return json({ error: 'id wajib diisi.' }, 400);
  await ensureTable();
  await sql!`DELETE FROM pengumpulan WHERE siswa_id = ${id}`;
  return json({ ok: true });
};
