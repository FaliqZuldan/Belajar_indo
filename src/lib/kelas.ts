/** Menyamakan penulisan kelas, mis. "viii a", "VIII-A", dan "VIII A" menjadi "VIIIA". */
export const normKelas = (k: string) => k.toUpperCase().replace(/[^A-Z0-9]/g, '');

/** Menyamakan penulisan nama: huruf kecil, spasi berlebih dibuang. */
export const normNama = (n: string) => n.toLowerCase().replace(/\s+/g, ' ').trim();
