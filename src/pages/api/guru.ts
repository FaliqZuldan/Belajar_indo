import type { APIRoute } from 'astro';
import { sql, ensureTable, isTeacher, json } from '../../lib/db';

export const prerender = false;

const guard = (request: Request) => {
  if (!process.env.GURU_PASSWORD?.trim()) return json({ error: 'Kata sandi guru (GURU_PASSWORD) belum diatur di Vercel.' }, 503);
  if (!isTeacher(request.headers.get('x-guru-key'))) return json({ error: 'Kata sandi salah.' }, 401);
  if (!sql) return json({ error: 'Database belum terhubung di Vercel.' }, 503);
  return null;
};

// Semua kiriman siswa beserta daftar siswa per kelas.
export const GET: APIRoute = async ({ request }) => {
  const denied = guard(request);
  if (denied) return denied;
  await ensureTable();
  const [data, roster] = await Promise.all([
    sql!`SELECT siswa_id, nama, kelas, sekolah, jawaban, dikirim_pada FROM pengumpulan ORDER BY kelas, nama`,
    sql!`SELECT kelas, nama FROM daftar_siswa ORDER BY kelas, nama`,
  ]);
  return json({ data, roster });
};

// Menyimpan daftar siswa satu kelas (menggantikan daftar lama kelas tersebut).
// Daftar kosong berarti kelas dihapus dari daftar.
export const PUT: APIRoute = async ({ request }) => {
  const denied = guard(request);
  if (denied) return denied;
  let body: any;
  try { body = await request.json(); } catch { return json({ error: 'Data tidak valid.' }, 400); }

  const kelas = String(body?.kelas ?? '').trim().slice(0, 30);
  if (!kelas) return json({ error: 'Nama kelas wajib diisi.' }, 400);
  const nama = [...new Set(
    (Array.isArray(body?.nama) ? body.nama : [])
      .map((n: unknown) => String(n).replace(/\s+/g, ' ').trim().slice(0, 100))
      .filter(Boolean),
  )].slice(0, 200) as string[];

  await ensureTable();
  await sql!.transaction([
    sql!`DELETE FROM daftar_siswa WHERE kelas = ${kelas}`,
    ...nama.map((n) => sql!`INSERT INTO daftar_siswa (kelas, nama) VALUES (${kelas}, ${n})`),
  ]);
  return json({ ok: true, jumlah: nama.length });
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
