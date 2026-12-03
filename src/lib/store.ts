// Penyimpanan jawaban di browser siswa. Semua akses dibungkus try/catch
// karena localStorage bisa diblokir (mode privat, pengaturan browser).
const PREFIX = 'mp:';

export const store = {
  get(k: string) { try { return localStorage.getItem(PREFIX + k) ?? ''; } catch { return ''; } },
  set(k: string, v: string) { try { v ? localStorage.setItem(PREFIX + k, v) : localStorage.removeItem(PREFIX + k); } catch {} },
  clear() { try { Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => localStorage.removeItem(k)); } catch {} },
};

/**
 * ID kiriman siswa. Kiriman ulang oleh siswa yang sama memperbarui data yang sama di sisi guru.
 * Jika nama/kelas berganti (mis. komputer lab dipakai bergantian), dibuat ID baru
 * agar kiriman siswa lain tidak tertimpa.
 */
export function siswaId(nama: string, kelas: string) {
  const owner = `${nama.trim().toLowerCase()}|${kelas.trim().toLowerCase()}`;
  let id = store.get('siswa-id');
  if (!id || store.get('siswa-id-owner') !== owner) {
    id = crypto.randomUUID();
    store.set('siswa-id', id);
    store.set('siswa-id-owner', owner);
  }
  return id;
}
