const ROMAWI = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

/**
 * Menyamakan penulisan kelas agar "viii a", "VIII-A", "VIII A", dan "8A" semuanya menjadi "VIIIA".
 * Angka biasa di depan (1–12) diubah ke angka Romawi.
 */
export const normKelas = (k: string) =>
  k.toUpperCase()
    .replace(/^\s*(\d{1,2})/, (m, n) => ROMAWI[Number(n)] ?? m)
    .replace(/[^A-Z0-9]/g, '');

/** Menyamakan penulisan nama: huruf kecil, spasi berlebih dibuang. */
export const normNama = (n: string) => n.toLowerCase().replace(/\s+/g, ' ').trim();
