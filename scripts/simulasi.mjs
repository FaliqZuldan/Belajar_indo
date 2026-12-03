// Simulasi pemakaian nyata: guru + banyak siswa, termasuk kesalahan yang umum terjadi.
// Jalankan dulu `npm run dev:db`, lalu di terminal lain: `npm run simulasi`.
// Butuh Microsoft Edge (bawaan Windows) atau Chrome (set BROWSER=chrome).
import { chromium } from 'playwright-core';

const BASE = process.env.BASE ?? 'http://localhost:4321';
const PW = process.env.GURU_PASSWORD ?? 'sim-guru';
const hasil = [];
const catat = (status, skenario, detail = '') => {
  hasil.push({ status, skenario, detail });
  console.log(`${status.padEnd(6)} ${skenario}${detail ? ' — ' + detail : ''}`);
};
const cek = (ok, skenario, detail) => catat(ok ? 'LULUS' : 'GAGAL', skenario, detail);

const browser = await chromium.launch({ channel: process.env.BROWSER ?? 'msedge' });
const ctx = () => browser.newContext({ viewport: { width: 1200, height: 900 } });
const errors = [];
const watch = (p) => p.on('pageerror', (e) => errors.push(e.message));

const api = (path, opt = {}) => fetch(BASE + path, { ...opt, headers: { 'content-type': 'application/json', ...(opt.headers ?? {}) } });
const guruApi = (method, body) => api('/api/guru', { method, headers: { 'x-guru-key': PW }, body: body && JSON.stringify(body) });
const semua = async () => (await (await guruApi('GET')).json()).data;

const tunggStatus = (p) => p.waitForSelector('.send-status.ok, .send-status.err, .send-status.warn', { timeout: 15000 });
const bacaStatus = async (p) => ({
  ok: (await p.$('.send-status.err')) === null,
  warn: (await p.$('.send-status.warn')) !== null,
  pesan: await p.textContent('.send-status'),
});

async function siswaKirim(context, { nama, kelas, sekolah = 'SMP Negeri 1 Cirebon', jawaban = { 'b1-sebelum-1': 'Motif awan berwarna biru.' } }) {
  const p = await context.newPage(); watch(p);
  await p.goto(BASE + '/');
  await p.fill('#nama', nama); await p.fill('#kelas', kelas); await p.fill('#sekolah', sekolah);
  for (const [id, v] of Object.entries(jawaban)) {
    const hal = id.startsWith('ev-') ? '/evaluasi/' : `/bab/bab-${id[1]}/`;
    if (!p.url().endsWith(hal)) await p.goto(BASE + hal);
    await p.fill('#' + id, v);
  }
  await p.goto(BASE + '/jawaban/');
  await p.click('[data-send]');
  await tunggStatus(p);
  const r = await bacaStatus(p);
  await p.close();
  return r;
}

async function guruBuka() {
  const c = await ctx();
  await c.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
  const p = await c.newPage(); watch(p);
  await p.goto(BASE + '/guru/');
  await p.fill('#pw', PW); await p.click('#login button');
  await p.waitForSelector('#panel:not([hidden])');
  return p;
}
const barisGuru = (p) => p.$$eval('#rows tr', (trs) => trs.map((t) => ({
  nama: t.cells[0]?.childNodes[0]?.textContent?.trim(), flag: t.cells[0]?.querySelector('.flag')?.textContent ?? '',
  kelas: t.cells[1]?.textContent, status: t.cells[2]?.textContent, terisi: t.cells[3]?.textContent,
})));

console.log('\n=== 1. Guru: masuk & daftar siswa ===');
{
  const c = await ctx(); const p = await c.newPage(); watch(p);
  await p.goto(BASE + '/guru/');
  await p.fill('#pw', 'salah'); await p.click('#login button');
  await p.waitForFunction(() => document.querySelector('#login-err')?.textContent);
  cek((await p.textContent('#login-err')).includes('salah'), 'Kata sandi salah ditolak');
  await p.fill('#pw', ` ${PW} `); await p.click('#login button');
  cek(await p.waitForSelector('#panel:not([hidden])', { timeout: 5000 }).then(() => true, () => false), 'Kata sandi benar (dengan spasi tak sengaja) diterima');

  await p.fill('#r-kelas', 'VIII-A');
  await p.fill('#r-nama', ['1. Andi Saputra', '2. Budi Santoso', '3. Citra Lestari', '4. Dewi Kartika', '5. Muhammad Rizki', '6. Muhammad Rizki', '7. Siti Nur Aisyah'].join('\n'));
  await p.click('#r-save'); await p.waitForSelector('#r-status.ok, #r-status.err');
  const dup = await p.textContent('#r-status');
  cek(dup.includes('nama yang sama'), 'Daftar dengan nama kembar ditolak, guru diminta membedakan', dup.slice(0, 90) + '…');
  await p.fill('#r-nama', ['1. Andi Saputra', '2. Budi Santoso', '3. Citra Lestari', '4. Dewi Kartika', '5. Muhammad Rizki A', '6. Muhammad Rizki F', '7. Siti Nur Aisyah'].join('\n'));
  await p.click('#r-save'); await p.waitForSelector('#r-status.ok');
  cek((await p.textContent('#r-status')).includes('7 siswa'), 'Daftar VIII-A tersimpan (nomor urut dari Excel dibuang)', await p.textContent('#r-status'));
  await p.fill('#r-kelas', 'VIII-B'); await p.fill('#r-nama', 'Eko Prasetyo\nFajar Nugroho\nGita Permata');
  await p.click('#r-save'); await p.waitForFunction(() => document.querySelector('#r-status')?.textContent?.includes('VIII-B'));
  await c.close();
}

console.log('\n=== 2. Siswa: alur normal lewat browser ===');
{
  const c = await ctx();
  const r = await siswaKirim(c, { nama: 'Andi Saputra', kelas: 'VIII-A', jawaban: { 'b1-sebelum-1': 'Awan', 'b2-latihan-1': 'Biru, berlapis', 'ev-a-1': 'Batik, tari, kuliner' } });
  cek(r.ok && !r.warn, 'Siswa mengisi 3 jawaban di 3 halaman lalu mengirim', r.pesan);
  const p = await c.newPage(); await p.goto(BASE + '/');
  await p.waitForFunction(() => document.querySelectorAll('#kelas-list option').length > 0, null, { timeout: 5000 }).catch(() => {});
  const opsi = await p.$$eval('#kelas-list option', (o) => o.map((x) => x.value));
  cek(opsi.includes('VIII-A') && opsi.includes('VIII-B'), 'Pilihan kelas siswa diambil dari daftar guru', opsi.join(', '));
  await c.close();
}

console.log('\n=== 3. Kesalahan umum siswa ===');
{
  let c = await ctx();
  let r = await siswaKirim(c, { nama: '', kelas: '' });
  cek(!r.ok && r.pesan.includes('nama dan kelas'), 'Kirim tanpa nama/kelas ditolak dengan pesan jelas', r.pesan);
  await c.close();

  c = await ctx();
  r = await siswaKirim(c, { nama: 'Budi Santoso', kelas: 'VIII-A', jawaban: {} });
  cek(!r.ok, 'Kirim tanpa jawaban ditolak', r.pesan);
  await c.close();

  c = await ctx();
  r = await siswaKirim(c, { nama: 'citra   lestari', kelas: 'viii a' });
  cek(r.ok && !r.warn, 'Nama huruf kecil + spasi berlebih, kelas "viii a" diterima tanpa peringatan', r.pesan);
  await c.close();

  c = await ctx();
  r = await siswaKirim(c, { nama: 'Dewi Kartika', kelas: '8A' });
  cek(r.ok && !r.warn, 'Kelas ditulis "8A" dikenali sebagai VIII-A', r.pesan);
  {
    const p = await c.newPage(); watch(p);
    await p.goto(BASE + '/');
    const kelasBaru = await p.inputValue('#kelas');
    await p.goto(BASE + '/jawaban/'); await p.click('[data-send]'); await tunggStatus(p);
    const r2 = await bacaStatus(p);
    cek(r2.ok && kelasBaru === 'VIII-A', 'Setelah "8A" dibakukan jadi VIII-A, siswa bisa kirim ulang tanpa hambatan', `kelas kini "${kelasBaru}" · ${r2.pesan}`);
    await p.close();
  }
  await c.close();

  c = await ctx();
  r = await siswaKirim(c, { nama: 'Fajar Nugroho', kelas: 'VIII-Z' });
  cek(!r.ok && r.pesan.includes('VIII-A'), 'Kelas yang tidak ada di daftar ditolak, siswa diberi pilihan kelas', r.pesan);
  await c.close();

  // Nama salah ketik: siswa diberi peringatan, memperbaiki, lalu kirim ulang
  c = await ctx();
  r = await siswaKirim(c, { nama: 'Siti Nur Aisah', kelas: 'VIII-A' });
  cek(r.warn, 'Nama salah ketik "Siti Nur Aisah" mendapat peringatan saat mengirim', r.pesan);
  {
    const p = await c.newPage(); watch(p);
    await p.goto(BASE + '/'); await p.fill('#nama', 'Siti Nur Aisyah'); await p.press('#nama', 'Tab');
    const panel = await p.isVisible('#owner-clash');
    if (panel) await p.click('#owner-same');
    await p.goto(BASE + '/jawaban/'); await p.click('[data-send]'); await tunggStatus(p);
    const r2 = await bacaStatus(p);
    const siti = (await semua()).filter((x) => x.nama.startsWith('Siti Nur Ais'));
    cek(r2.ok && !r2.warn && siti.length === 1 && siti[0].nama === 'Siti Nur Aisyah',
      'Nama diperbaiki lalu dikirim ulang: kiriman lama ikut terkoreksi, tidak dobel',
      `${siti.map((x) => x.nama).join(', ')}${panel ? ' · siswa sempat ditanya "apakah itu kamu?"' : ''}`);
    await p.close();
  }
  await c.close();

  c = await ctx();
  r = await siswaKirim(c, { nama: 'Eko Prasetyo', kelas: 'VIII-B', jawaban: { 'b1-sebelum-1': 'a'.repeat(9000) } });
  cek(r.ok, 'Jawaban sangat panjang (9.000 huruf) terkirim', r.pesan);
  await c.close();

  c = await ctx();
  r = await siswaKirim(c, { nama: '<img src=x onerror="window.__xss=1">Fajar', kelas: 'VIII-B', jawaban: { 'b1-sebelum-1': '<script>window.__xss=1</script> jawaban' } });
  catat('INFO', 'Nama & jawaban berisi kode HTML/skrip terkirim', r.pesan);
  await c.close();
}

console.log('\n=== 4. Perangkat bergantian & kiriman ulang ===');
{
  const c = await ctx();
  await siswaKirim(c, { nama: 'Gita Permata', kelas: 'VIII-B', jawaban: { 'b1-sebelum-1': 'versi 1' } });
  await siswaKirim(c, { nama: 'Gita Permata', kelas: 'VIII-B', jawaban: { 'b1-sebelum-2': 'tambahan' } });
  let d = await semua();
  const gita = d.filter((x) => x.nama === 'Gita Permata');
  cek(gita.length === 1, 'Kirim ulang dari perangkat sama memperbarui (tidak dobel)', `${gita.length} baris`);
  cek(gita[0]?.jawaban['b1-sebelum-2'] === 'tambahan', 'Kiriman ulang memuat jawaban terbaru');

  // Komputer lab: siswa berikutnya memakai browser yang sama tanpa menghapus jawaban Gita
  const p = await c.newPage(); watch(p);
  await p.goto(BASE + '/'); await p.fill('#nama', 'Muhammad Rizki A'); await p.fill('#kelas', 'VIII-A'); await p.press('#kelas', 'Tab');
  const panel = await p.isVisible('#owner-clash');
  cek(panel, 'Komputer lab: siswa ke-2 ditanya apakah jawaban tersimpan itu miliknya', panel ? (await p.textContent('#owner-clash p')).trim() : 'panel tidak muncul');
  await p.goto(BASE + '/jawaban/'); await p.click('[data-send]'); await tunggStatus(p);
  const blok = await bacaStatus(p);
  cek(!blok.ok, 'Komputer lab: kirim diblokir sampai siswa ke-2 memilih', blok.pesan);
  await p.goto(BASE + '/');
  p.once('dialog', (dlg) => dlg.accept());
  await Promise.all([p.waitForEvent('load'), p.click('#owner-new')]);
  cek((await p.inputValue('#nama')) === 'Muhammad Rizki A', 'Pilih "siswa lain": nama baru tetap terisi');
  await p.goto(BASE + '/bab/bab-1/');
  cek((await p.inputValue('#b1-sebelum-2')) === '', 'Jawaban Gita tidak terlihat lagi oleh siswa ke-2');
  await p.fill('#b1-sebelum-1', 'jawaban Rizki sendiri');
  await p.goto(BASE + '/jawaban/'); await p.click('[data-send]'); await tunggStatus(p);
  await c.close();
  d = await semua();
  const rizki = d.find((x) => x.nama === 'Muhammad Rizki A');
  cek(JSON.stringify(rizki?.jawaban) === JSON.stringify({ 'b1-sebelum-1': 'jawaban Rizki sendiri' }), 'Siswa ke-2 hanya mengirim jawabannya sendiri', JSON.stringify(rizki?.jawaban));
  cek(d.find((x) => x.nama === 'Gita Permata')?.jawaban['b1-sebelum-2'] === 'tambahan', 'Kiriman Gita tetap utuh');

  // Siswa yang sama mengirim dari HP lalu dari laptop
  const c1 = await ctx(); await siswaKirim(c1, { nama: 'Budi Santoso', kelas: 'VIII-A', jawaban: { 'b1-sebelum-1': 'dari HP' } }); await c1.close();
  const c2 = await ctx(); await siswaKirim(c2, { nama: 'Budi Santoso', kelas: 'VIII-A', jawaban: { 'b1-sebelum-1': 'dari laptop' } }); await c2.close();

  // Dobel klik tombol kirim
  const c3 = await ctx(); const q = await c3.newPage();
  await q.goto(BASE + '/'); await q.fill('#nama', 'Fajar Nugroho'); await q.fill('#kelas', 'VIII-B');
  await q.goto(BASE + '/bab/bab-1/'); await q.fill('#b1-sebelum-1', 'x');
  await q.goto(BASE + '/jawaban/'); await q.dblclick('[data-send]'); await tunggStatus(q); await q.waitForTimeout(800);
  await c3.close();
  cek((await semua()).filter((x) => x.nama === 'Fajar Nugroho').length === 1, 'Dobel klik "Kirim" tidak membuat kiriman ganda');
}

console.log('\n=== 5. Koneksi internet putus ===');
{
  const c = await ctx(); const p = await c.newPage(); watch(p);
  await p.goto(BASE + '/'); await p.fill('#nama', 'Andi Saputra'); await p.fill('#kelas', 'VIII-A');
  await p.goto(BASE + '/bab/bab-1/'); await p.fill('#b1-sebelum-1', 'jawaban penting');
  await p.route('**/api/kirim', (r) => r.abort('internetdisconnected'));
  await p.goto(BASE + '/jawaban/'); await p.click('[data-send]'); await p.waitForSelector('.send-status.err');
  const pesan = await p.textContent('.send-status');
  await p.goto(BASE + '/bab/bab-1/');
  cek(pesan.includes('koneksi') && (await p.inputValue('#b1-sebelum-1')) === 'jawaban penting', 'Saat offline: pesan jelas & jawaban tidak hilang', pesan);
  await c.close();
}

console.log('\n=== 6. 30 siswa mengirim bersamaan ===');
{
  const t0 = Date.now();
  const res = await Promise.all(Array.from({ length: 30 }, (_, i) => api('/api/kirim', {
    method: 'POST',
    body: JSON.stringify({ siswaId: `beban-${i}-xxxxxxxx`, nama: `Siswa Beban ${i + 1}`, kelas: 'VIII-B', sekolah: '', jawaban: { 'b1-sebelum-1': 'jawaban ' + i, 'ev-a-1': 'x' } }),
  })));
  cek(res.every((r) => r.ok), '30 kiriman serentak tersimpan semua', `${res.filter((r) => r.ok).length}/30 dalam ${Date.now() - t0} ms`);
}

console.log('\n=== 7. Halaman guru: rekap, filter, PDF ===');
{
  const p = await guruBuka();
  await p.evaluate(() => { window.print = () => { window.__printed = document.querySelectorAll('#print-area .sheet').length; }; });
  const rows = await barisGuru(p);
  cek(!(await p.evaluate(() => window.__xss)), 'Kode HTML/skrip dari siswa tidak dijalankan di halaman guru');
  const r = (n) => rows.filter((x) => x.nama?.toLowerCase().replace(/\s+/g, ' ') === n.toLowerCase());
  cek(r('Citra Lestari')[0]?.status === 'Sudah', 'Kiriman "citra   lestari / viii a" cocok dengan "Citra Lestari / VIII-A"');
  const dewi = r('Dewi Kartika');
  cek(dewi.length === 1 && dewi[0].status === 'Sudah' && dewi[0].kelas === 'VIII-A', 'Kiriman kelas "8A" tercatat sebagai VIII-A', JSON.stringify(dewi));
  cek(r('Siti Nur Aisyah')[0]?.status === 'Sudah' && !rows.some((x) => x.nama === 'Siti Nur Aisah'), 'Nama yang diperbaiki siswa tampil benar, tanpa baris salah ketik');
  cek(r('Muhammad Rizki A')[0]?.status === 'Sudah' && r('Muhammad Rizki F')[0]?.status === 'Belum', 'Dua "Muhammad Rizki" (A & F) terlacak terpisah');
  const budi = r('Budi Santoso');
  cek(budi.length === 1 && budi[0].status === 'Sudah', 'Budi kirim dari HP & laptop: tampil satu baris (kiriman terbaru)', JSON.stringify(budi));
  catat('INFO', 'Baris bertanda "periksa ejaan"', rows.filter((x) => x.flag).map((x) => x.nama).join(', ') || 'tidak ada');
  const eko = (await semua()).find((x) => x.nama === 'Eko Prasetyo');
  cek(eko?.jawaban['b1-sebelum-1']?.length === 9000, 'Jawaban 9.000 huruf utuh di sisi guru', `${eko?.jawaban['b1-sebelum-1']?.length} huruf`);

  await p.selectOption('#f-kelas', { label: 'VIII-A' });
  await p.selectOption('#f-status', 'belum');
  const belum = (await barisGuru(p)).map((x) => x.nama);
  catat('INFO', 'VIII-A yang belum mengirim', belum.join(', '));
  await p.click('#copy-belum'); await p.waitForTimeout(300);
  const clip = await p.evaluate(() => navigator.clipboard.readText()).catch(() => '');
  cek(belum.length > 0 && belum.every((n) => clip.includes(n)), 'Tombol "Salin nama yang belum" berisi nama yang benar');
  await p.selectOption('#f-status', 'sudah');
  const sudah = (await barisGuru(p)).length;
  await p.click('#print-all');
  const printed = await p.evaluate(() => window.__printed);
  cek(printed === sudah, 'PDF kelas: satu lembar per siswa yang sudah mengirim', `${printed} lembar untuk ${sudah} siswa`);
  await p.selectOption('#f-kelas', ''); await p.selectOption('#f-status', '');
  const t0 = Date.now(); await p.click('#print-all');
  catat('INFO', 'PDF semua kelas', `${await p.evaluate(() => window.__printed)} lembar disiapkan dalam ${Date.now() - t0} ms`);
  await p.context().close();
}

console.log('\n=== 8. Keamanan & penyalahgunaan ===');
{
  const t0 = Date.now();
  const spam = await Promise.all(Array.from({ length: 100 }, (_, i) => api('/api/kirim', { method: 'POST', body: JSON.stringify({ siswaId: `spam-${i}-xxxxxxxx`, nama: 'Spam ' + i, kelas: 'VIII-A', jawaban: { 'b1-sebelum-1': 'spam' } }) })));
  const diterima = spam.filter((r) => r.ok).length;
  catat(diterima ? 'TEMUAN' : 'LULUS', 'Kiriman palsu massal (100x sekaligus)', `${diterima} diterima dalam ${Date.now() - t0} ms; semuanya muncul sebagai "periksa ejaan" di halaman guru`);
  const t1 = Date.now();
  for (let i = 0; i < 5; i++) await api('/api/guru', { headers: { 'x-guru-key': 'tebak' + i } });
  catat('TEMUAN', 'Menebak kata sandi guru berulang', `diperlambat: 5 tebakan butuh ${Date.now() - t1} ms; tetap gunakan kata sandi yang kuat`);
  const palsu = await api('/api/kirim', { method: 'POST', body: JSON.stringify({ siswaId: 'orang-lain-xxxx', nama: 'Andi Saputra', kelas: 'VIII-A', jawaban: { 'b1-sebelum-1': 'bukan Andi' } }) });
  catat(palsu.ok ? 'TEMUAN' : 'LULUS', 'Orang lain mengirim atas nama "Andi Saputra"', palsu.ok ? 'diterima, tidak ada verifikasi identitas' : '');
  const aj = await (await api('/api/kirim', { method: 'POST', body: JSON.stringify({ siswaId: 'asing-xxxxxxxx', nama: 'Gita Permata', kelas: 'VIII-B', jawaban: { 'kunci-palsu': 'x', 'b1-sebelum-1': 'y' } }) })).json();
  cek(aj.terisi === 1, 'Isian di luar modul diabaikan server');
  const daftar = await (await api('/api/kelas')).json();
  cek(!JSON.stringify(daftar).includes('Andi'), 'Daftar kelas publik tidak membocorkan nama siswa', JSON.stringify(daftar));
}

console.log('\n=== 9. Tampilan HP (390 px) ===');
{
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p = await c.newPage(); watch(p);
  const lebar = [];
  for (const h of ['/', '/bab/bab-1/', '/bab/bab-2/', '/bab/bab-4/', '/evaluasi/', '/refleksi/', '/glosarium/', '/jawaban/', '/guru/']) {
    await p.goto(BASE + h);
    const w = await p.evaluate(() => document.documentElement.scrollWidth);
    if (w > 392) lebar.push(`${h} (${w}px)`);
  }
  cek(!lebar.length, 'Tidak ada halaman yang melebar ke samping di HP', lebar.join(', '));
  await p.goto(BASE + '/');
  await p.click('.nav-toggle');
  cek(await p.isVisible('#nav a[href$="/jawaban/"]'), 'Menu HP bisa dibuka');
  await p.screenshot({ path: 'simulasi-hp.png' });
  await c.close();
}

console.log('\n=== 10. Kebersihan data ===');
{
  const target = (await semua()).find((x) => x.nama.startsWith('Spam'));
  const del = await api(`/api/guru?id=${encodeURIComponent(target.siswa_id)}`, { method: 'DELETE', headers: { 'x-guru-key': PW } });
  cek(del.ok && !(await semua()).some((x) => x.siswa_id === target.siswa_id), 'Guru bisa menghapus kiriman uji coba');
}

console.log('\n=== Ringkasan ===');
const by = (s) => hasil.filter((h) => h.status === s).length;
console.log(`LULUS ${by('LULUS')} · GAGAL ${by('GAGAL')} · TEMUAN ${by('TEMUAN')} · INFO ${by('INFO')}`);
console.log('Error JavaScript di browser:', errors.length ? errors : 'tidak ada');
await browser.close();
process.exit(by('GAGAL') ? 1 : 0);
