import { neon } from '@neondatabase/serverless';
import { createHash, timingSafeEqual } from 'node:crypto';

// Variabel ini diisi otomatis oleh integrasi Neon di Vercel.
const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;

export const sql = url
  ? neon(url)
  : import.meta.env.DEV && process.env.LOCAL_DB
    ? await (await import('./db-local')).localSql(process.env.LOCAL_DB === 'memory' ? undefined : process.env.LOCAL_DB)
    : null;

let ready: Promise<unknown> | null = null;

/** Membuat tabel saat pertama kali dipakai. */
export function ensureTable() {
  const db = sql;
  if (!db) throw new Error('DATABASE_URL belum diatur');
  ready ??= (async () => {
    await db`
      CREATE TABLE IF NOT EXISTS pengumpulan (
        siswa_id     TEXT PRIMARY KEY,
        nama         TEXT NOT NULL,
        kelas        TEXT NOT NULL,
        sekolah      TEXT NOT NULL DEFAULT '',
        jawaban      JSONB NOT NULL,
        dikirim_pada TIMESTAMPTZ NOT NULL DEFAULT now()
      )`;
    await db`
      CREATE TABLE IF NOT EXISTS daftar_siswa (
        kelas TEXT NOT NULL,
        nama  TEXT NOT NULL,
        PRIMARY KEY (kelas, nama)
      )`;
  })().catch((e) => { ready = null; throw e; });
  return ready;
}

/** Membandingkan kata sandi guru tanpa membocorkan waktu perbandingan. */
export function isTeacher(given: string | null) {
  // Spasi di awal/akhir diabaikan: sering ikut tersalin saat menempel kata sandi.
  const expected = process.env.GURU_PASSWORD?.trim();
  given = given?.trim() ?? null;
  if (!expected || !given) return false;
  const h = (s: string) => createHash('sha256').update(s).digest();
  return timingSafeEqual(h(given), h(expected));
}

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
