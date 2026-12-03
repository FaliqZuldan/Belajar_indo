# Membaca Pemahaman — Web Modul

Versi web dari *Modul Membaca Pemahaman* (SMP Kelas IX, kearifan lokal Cirebon), dibuat dengan [Astro](https://astro.build).

## Menjalankan

```
npm install
npm run dev      # http://localhost:4321
npm run build    # hasil statis di folder dist/
```

## Mengubah isi

Semua teks modul ada di `src/data/modul.ts`. Gambar ada di `public/img/`.

Jenis blok yang bisa dipakai di setiap bab: `p`, `section`, `figure`, `ol`/`ul`, `note`, `reading` (bacaan),
`tasks` (pertanyaan dengan kotak jawaban), `levels` (tabel tiga tingkat), `quiz`, `claim` (contoh berlabel).

Jawaban siswa disimpan di `localStorage` browser, lalu dapat dicetak/diunduh dari halaman **Jawabanku**.

## Pasang di GitHub Pages

Tambahkan `site` dan `base` di `astro.config.mjs`, misalnya:

```js
export default defineConfig({ site: 'https://USERNAME.github.io', base: '/membaca-pemahaman' });
```
