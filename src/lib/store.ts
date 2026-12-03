// Penyimpanan jawaban di browser siswa. Semua akses dibungkus try/catch
// karena localStorage bisa diblokir (mode privat, pengaturan browser).
import { normKelas, normNama } from './kelas';

const PREFIX = 'mp:';
const IDENTITAS = ['nama', 'kelas', 'sekolah'];

export const store = {
  get(k: string) { try { return localStorage.getItem(PREFIX + k) ?? ''; } catch { return ''; } },
  set(k: string, v: string) { try { v ? localStorage.setItem(PREFIX + k, v) : localStorage.removeItem(PREFIX + k); } catch {} },
  keys() { try { return Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).map((k) => k.slice(PREFIX.length)); } catch { return []; } },
  clear() { store.keys().forEach((k) => store.set(k, '')); },
};

/** Kunci yang berisi jawaban (bukan identitas atau data pembantu). */
const answerKeys = () => store.keys().filter((k) => !IDENTITAS.includes(k) && !['siswa-id', 'pemilik', 'pemilik-nama', 'terkirim'].includes(k));
export const hasAnswers = () => answerKeys().length > 0;

/** Identitas saat ini dalam bentuk baku ("8a" dan "VIII-A" dianggap sama). Kosong bila nama/kelas belum lengkap. */
export const identitas = () => {
  const nama = normNama(store.get('nama'));
  const kelas = normKelas(store.get('kelas'));
  return nama && kelas ? `${nama}|${kelas}` : '';
};

/**
 * Jawaban di perangkat ini milik siapa. Dipakai untuk mencegah siswa berikutnya
 * di komputer lab ikut mengirim jawaban siswa sebelumnya.
 */
export const pemilik = {
  get: () => store.get('pemilik'),
  label: () => store.get('pemilik-nama') || store.get('pemilik').split('|')[0],
  /** true bila identitas lengkap yang diketik berbeda dari pemilik jawaban yang tersimpan. */
  bentrok: () => !!store.get('pemilik') && !!identitas() && store.get('pemilik') !== identitas() && hasAnswers(),
  /** Catat identitas saat ini sebagai pemilik (hanya bila nama & kelas sudah lengkap). */
  perbarui: () => {
    if (!identitas()) return;
    store.set('pemilik', identitas());
    store.set('pemilik-nama', store.get('nama').trim());
  },
  /** Siswa lain: hapus jawaban dan ID lama, identitas baru dipertahankan. */
  mulaiBaru() {
    const simpan = IDENTITAS.map((k) => [k, store.get(k)] as const);
    store.clear();
    simpan.forEach(([k, v]) => store.set(k, v));
    pemilik.perbarui();
  },
};

/** ID kiriman per siswa per perangkat; kiriman ulang memperbarui data yang sama di sisi guru. */
export function siswaId() {
  let id = store.get('siswa-id');
  if (!id) {
    id = crypto.randomUUID();
    store.set('siswa-id', id);
  }
  return id;
}
