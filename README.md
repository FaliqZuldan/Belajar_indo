# Membaca Pemahaman — Web Modul

Versi web dari *Modul Membaca Pemahaman* (siswa SMP Kelas VIII, kearifan lokal Cirebon), dibuat dengan [Astro](https://astro.build).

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
3. Guru membuka **/guru** dan masuk dengan kata sandi.
   - Sekali di awal: isi **daftar siswa per kelas** (tempel nama, satu per baris).
   - Tabel menunjukkan status **Sudah / Belum** mengirim tiap siswa. Kiriman yang namanya tidak cocok
     dengan daftar diberi tanda agar ejaannya bisa diperiksa.
   - **Salin nama yang belum** untuk ditempel di grup WhatsApp kelas.
   - **PDF** per siswa atau **Unduh PDF yang tampil** (satu kelas), lalu pilih *Simpan sebagai PDF*.

## Pengaturan di Vercel (sekali saja)

1. Project → **Storage** → **Create Database** → pilih **Neon (Postgres)** → hubungkan ke project ini.
   Ini otomatis mengisi variabel `DATABASE_URL`. Tabel dibuat otomatis saat kiriman pertama.
2. Project → **Settings → Environment Variables** → tambahkan `GURU_PASSWORD` berisi kata sandi guru.
3. **Deployments** → **Redeploy** agar variabel baru terbaca.


## Simulasi pemakaian (opsional, untuk pengembang)

Menguji semua fitur dengan database sementara di komputer sendiri, tanpa menyentuh data asli:

```
npm run dev:db      # terminal 1 — web lokal + database sementara, kata sandi guru: sim-guru
npm run simulasi    # terminal 2 — guru & puluhan siswa disimulasikan lewat browser Edge
```
