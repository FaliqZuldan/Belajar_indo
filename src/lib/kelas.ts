/** Menyamakan penulisan kelas, mis. "ix a", "IX-A", dan "IX A" menjadi "IXA". */
export const normKelas = (k: string) => k.toUpperCase().replace(/[^A-Z0-9]/g, '');

/** Menyamakan penulisan nama: huruf kecil, spasi berlebih dibuang. */
export const normNama = (n: string) => n.toLowerCase().replace(/\s+/g, ' ').trim();
