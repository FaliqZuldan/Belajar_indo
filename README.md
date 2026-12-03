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

## Alur jawaban siswa → guru

1. Siswa mengisi nama & kelas di Beranda, mengerjakan soal (tersimpan otomatis di browser).
2. Di halaman **Jawabanku**, siswa menekan **Kirim ke guru**. Kiriman ulang memperbarui kiriman sebelumnya.
3. Guru membuka **/guru**, masuk dengan kata sandi, menyaring per kelas, lalu menekan **PDF**
   (per siswa) atau **Unduh PDF semua** dan memilih *Simpan sebagai PDF*.

## Pengaturan di Vercel (sekali saja)

1. Project → **Storage** → **Create Database** → pilih **Neon (Postgres)** → hubungkan ke project ini.
   Ini otomatis mengisi variabel `DATABASE_URL`. Tabel dibuat otomatis saat kiriman pertama.
2. Project → **Settings → Environment Variables** → tambahkan `GURU_PASSWORD` berisi kata sandi guru.
3. **Deployments** → **Redeploy** agar variabel baru terbaca.

