// Seluruh isi modul "Membaca Pemahaman" diambil dari Modul Membaca Pemahaman.docx.
// Ubah teks di sini; halaman akan menyesuaikan otomatis.

export type Level = 'tekstual' | 'inferensial' | 'kritis';

export type Block =
  | { t: 'p'; text: string }
  | { t: 'section'; title: string; blocks: Block[] }
  | { t: 'figure'; src: string; caption: string }
  | { t: 'video'; url: string; title: string; caption?: string }
  | { t: 'ol' | 'ul'; items: string[] }
  | { t: 'note'; title: string; text: string }
  | { t: 'reading'; title: string; figure?: { src: string; caption: string }; paragraphs: string[] }
  | { t: 'tasks'; id: string; title: string; intro?: string; items: string[]; level?: Level }
  | { t: 'levels' }
  | { t: 'quiz'; id: string; title: string; items: { q: string; level: Level }[] }
  | { t: 'claim'; title: string; parts: { label: string; text: string }[] };

export interface Bab {
  no: number;
  slug: string;
  title: string;
  short: string;
  adds: string;
  tujuan: string[];
  blocks: Block[];
}

export const meta = {
  title: 'Modul Membaca Kritis',
  subtitle: 'Membaca, Berpikir Kritis, dan Berdialog melalui Kearifan Lokal Cirebon',
  audience: 'Siswa SMP Kelas VIII',
};

export const pengantar = [
  'Cirebon memiliki kekayaan budaya, tradisi, pengetahuan, dan kebiasaan hidup yang diwariskan dari generasi ke generasi. Batik, seni tari topeng, keraton, tradisi pesisir, kuliner, serta kehidupan masyarakatnya menyimpan banyak cerita dan pelajaran. Semua itu dapat menjadi bahan bacaan yang dekat dengan kehidupan kita.',
  'Modul ini mengajak kamu memahami bacaan tentang kearifan lokal Cirebon sekaligus melatih cara berpikir. Kamu tidak hanya diminta menemukan informasi yang tertulis, tetapi juga menarik kesimpulan, menilai gagasan, menyampaikan alasan, dan berdialog dengan menghargai pendapat orang lain.',
  'Bacalah setiap teks dengan rasa ingin tahu. Periksa bukti sebelum menyimpulkan. Jika pendapatmu berbeda dengan teman, sampaikan alasan dengan santun. Semoga modul ini membantu kamu semakin terampil membaca dan semakin mengenal lingkungan budaya tempat kita hidup.',
];

export const petunjuk = [
  'Baca tujuan pembelajaran sebelum memulai setiap bab.',
  'Bacalah teks sampai selesai sebelum menjawab pertanyaan.',
  'Bedakan informasi yang tertulis langsung, informasi yang disimpulkan, dan penilaian pribadi.',
  'Gunakan bukti dari teks untuk mendukung jawaban.',
  'Kerjakan kegiatan secara mandiri, berpasangan, atau berkelompok.',
  'Dengarkan pendapat teman sampai selesai dan tanggapi dengan bahasa yang santun.',
];

export const levelInfo: Record<Level, { label: string; key: string; how: string }> = {
  tekstual: { label: 'Tekstual', key: 'Apa yang tertulis?', how: 'Temukan informasi langsung dalam teks.' },
  inferensial: { label: 'Inferensial', key: 'Apa yang tersirat?', how: 'Hubungkan petunjuk dan tarik kesimpulan.' },
  kritis: { label: 'Kritis', key: 'Apa penilaianmu?', how: 'Nilai gagasan dengan alasan dan bukti.' },
};

const tujuan = (items: string[]) => items;

export const babList: Bab[] = [
  {
    no: 1,
    slug: 'bab-1',
    title: 'Membaca dan Berpikir Aktif',
    short: 'Membaca dan berpikir aktif melalui tema kearifan lokal Cirebon',
    adds: 'Kebiasaan bertanya sebelum, saat, dan sesudah membaca.',
    tujuan: tujuan([
      'Menjelaskan bahwa membaca melibatkan kegiatan berpikir, bukan sekadar melafalkan kata.',
      'Membedakan membaca lancar dengan memahami isi bacaan.',
      'Membuat pertanyaan awal untuk membantu memahami teks.',
    ]),
    blocks: [
      {
        // Tempel link YouTube di sini (format youtu.be/... atau youtube.com/watch?v=... keduanya bisa).
        t: 'video', url: 'https://youtu.be/DjFF2tSwf5g', title: 'Video pengantar Bab 1',
        caption: 'Tonton video ini sebelum mulai membaca materi.',
      },
      {
        t: 'section', title: '1.1 Membaca Bukan Sekadar Melafalkan Kata', blocks: [
          { t: 'p', text: 'Pernahkah kamu membaca sebuah teks sampai selesai, tetapi ketika ditanya isinya, kamu kesulitan menjelaskan? Hal itu dapat terjadi karena membaca belum tentu berarti memahami. Membaca pemahaman membutuhkan perhatian, penghubungan informasi, dan kegiatan berpikir.' },
          { t: 'p', text: 'Saat membaca, kita perlu mengetahui siapa atau apa yang dibicarakan, menemukan informasi penting, memahami hubungan sebab-akibat, serta memeriksa apakah suatu pendapat didukung alasan yang kuat. Karena itu, pembaca yang aktif tidak hanya bertanya, “Apa bunyi kalimat ini?”, tetapi juga, “Apa maksudnya?” dan “Apa buktinya?”' },
        ],
      },
      {
        t: 'section', title: '1.2 Mengaktifkan Pikiran Sebelum Membaca', blocks: [
          { t: 'p', text: 'Sebelum membaca teks tentang batik Cirebon, misalnya, kamu dapat mengajukan pertanyaan: Apa yang sudah saya ketahui tentang batik? Motif apa yang pernah saya lihat? Mengapa sebuah motif dapat menjadi ciri suatu daerah? Pertanyaan awal seperti ini membuat pikiran lebih siap menerima informasi baru.' },
          { t: 'figure', src: 'sebelum-saat-sesudah.png', caption: 'Pertanyaan yang dapat diajukan sebelum, saat, dan sesudah membaca.' },
        ],
      },
      {
        t: 'tasks', id: 'b1-sebelum', title: 'Sebelum membaca',
        intro: 'Isi dua pertanyaan ini dulu, baru buka bacaannya.',
        items: [
          'Tuliskan dua hal yang sudah kamu ketahui tentang batik Cirebon sebelum membaca.',
          'Tuliskan satu pertanyaan yang ingin kamu temukan jawabannya dari bacaan.',
        ],
      },
      {
        t: 'reading', title: 'Bacaan 1 — Mengenal Motif Mega Mendung',
        figure: { src: 'mega-mendung.png', caption: 'Motif Mega Mendung: awan berlapis dengan warna bertingkat (ilustrasi bergaya).' },
        paragraphs: [
          'Mega Mendung merupakan salah satu motif batik yang dikenal sebagai ciri batik Cirebon. Bentuk utamanya menyerupai gumpalan awan yang berlapis-lapis. Motif ini sering digambarkan dengan susunan garis lengkung dan warna yang bertingkat. Salah satu warna yang banyak dikenal adalah biru, meskipun perkembangan batik menghadirkan pilihan warna yang beragam.',
          'Motif awan pada Mega Mendung kerap dihubungkan dengan suasana langit dan keteduhan. Dalam penafsiran budaya yang berkembang di masyarakat, bentuk awan juga sering dimaknai sebagai pengingat agar manusia mampu menjaga ketenangan dan mengendalikan diri. Makna simbol dalam tradisi dapat dijelaskan dengan beragam penafsiran, sehingga penting untuk mengenali sumber dan konteks penjelasannya.',
          'Batik bukan hanya kain bermotif. Di balik proses pembuatannya terdapat keterampilan, ketekunan, kreativitas, dan pengetahuan yang dipelajari dari para perajin. Ketika batik digunakan atau diperkenalkan kepada orang lain, masyarakat turut mengenalkan identitas budaya daerah. Namun, agar tradisi tetap hidup, batik juga perlu dipelajari, dikembangkan, dan dihargai secara adil.',
        ],
      },
      {
        t: 'tasks', id: 'b1-sesudah', title: 'Sesudah membaca',
        items: [
          'Setelah membaca, informasi baru apa yang kamu peroleh?',
          'Bagian mana yang ingin kamu ketahui lebih lanjut? Jelaskan alasannya.',
        ],
      },
      { t: 'note', title: 'Ingat!', text: 'Membaca aktif berarti menghubungkan informasi, mengajukan pertanyaan, dan memeriksa pemahaman selama membaca.' },
    ],
  },
  {
    no: 2,
    slug: 'bab-2',
    title: 'Tiga Tingkat Pemahaman dalam Membaca',
    short: 'Tiga tingkat pemahaman: tekstual, inferensial, dan kritis',
    adds: 'Kemampuan mengenali pertanyaan tekstual, inferensial, dan kritis.',
    tujuan: tujuan([
      'Mengenali pertanyaan tekstual, inferensial, dan kritis.',
      'Menjelaskan perbedaan informasi tersurat, kesimpulan, dan penilaian.',
      'Menggunakan ketiga tingkat pemahaman saat membaca.',
    ]),
    blocks: [
      {
        t: 'section', title: '2.1 Tingkat Tekstual: Menemukan Informasi', blocks: [
          { t: 'p', text: 'Pertanyaan tekstual meminta jawaban yang dinyatakan secara langsung di dalam teks. Kamu dapat menemukan jawabannya dengan membaca kembali bagian yang sesuai. Contohnya: “Motif apa yang menjadi ciri batik Cirebon?”' },
        ],
      },
      {
        t: 'section', title: '2.2 Tingkat Inferensial: Menarik Kesimpulan', blocks: [
          { t: 'p', text: 'Pertanyaan inferensial meminta pembaca menghubungkan beberapa informasi untuk memperoleh makna yang tidak dituliskan secara langsung. Jawabannya harus masuk akal dan didukung petunjuk dalam teks. Contohnya: “Mengapa keterampilan perajin penting bagi keberlanjutan batik?”' },
        ],
      },
      {
        t: 'section', title: '2.3 Tingkat Kritis: Menilai dan Merefleksikan', blocks: [
          { t: 'p', text: 'Pertanyaan kritis mengajak pembaca menilai gagasan, memeriksa alasan, membandingkan informasi, atau menghubungkannya dengan kehidupan. Jawaban dapat berbeda, tetapi harus disertai alasan yang jelas dan bukti yang relevan. Contohnya: “Apa yang dapat dilakukan remaja agar batik Cirebon tetap dikenal tanpa menghilangkan nilai budayanya?”' },
        ],
      },
      { t: 'figure', src: 'tiga-tingkat.png', caption: 'Tiga tingkat pemahaman: tersurat (tekstual), tersirat (inferensial), dan penilaian (kritis).' },
      { t: 'levels' },
      {
        t: 'quiz', id: 'b2-kuis', title: 'Uji cepat: pertanyaan ini tingkat apa?',
        items: [
          { q: 'Motif apa yang menjadi ciri batik Cirebon?', level: 'tekstual' },
          { q: 'Mengapa keterampilan perajin penting bagi keberlanjutan batik?', level: 'inferensial' },
          { q: 'Apa yang dapat dilakukan remaja agar batik Cirebon tetap dikenal tanpa menghilangkan nilai budayanya?', level: 'kritis' },
          { q: 'Sebutkan dua ciri motif Mega Mendung berdasarkan bacaan.', level: 'tekstual' },
          { q: 'Mengapa motif batik dapat menjadi identitas suatu daerah?', level: 'inferensial' },
          { q: 'Apakah pengembangan desain batik selalu berarti meninggalkan tradisi? Jelaskan pendapatmu dengan alasan.', level: 'kritis' },
        ],
      },
      {
        t: 'tasks', id: 'b2-latihan', title: 'Latihan 2',
        intro: 'Jawab berdasarkan Bacaan 1 — Mengenal Motif Mega Mendung.',
        items: [
          'Sebutkan dua ciri motif Mega Mendung berdasarkan bacaan.',
          'Mengapa motif batik dapat menjadi identitas suatu daerah?',
          'Apakah pengembangan desain batik selalu berarti meninggalkan tradisi? Jelaskan pendapatmu dengan alasan.',
        ],
      },
    ],
  },
  {
    no: 3,
    slug: 'bab-3',
    title: 'Menyusun Pertanyaan Tekstual, Inferensial, dan Kritis',
    short: 'Menyusun pertanyaan pada tiga tingkat pemahaman',
    adds: 'Pertanyaan buatan sendiri pada tiga tingkat pemahaman.',
    tujuan: tujuan([
      'Membuat pertanyaan tekstual, inferensial, dan kritis dari sebuah bacaan.',
      'Memeriksa apakah pertanyaan sesuai dengan tingkat pemahaman yang dituju.',
    ]),
    blocks: [
      { t: 'p', text: 'Pertanyaan yang baik membantu pembaca bergerak dari menemukan informasi menuju memahami makna dan menilai gagasan. Gunakan kata tanya yang sesuai, tetapi jangan hanya mengandalkan kata tanya. Perhatikan juga proses berpikir yang dibutuhkan untuk menjawabnya.' },
      {
        t: 'reading', title: 'Bacaan 2 — Tari Topeng Cirebon',
        figure: { src: 'tari-topeng.png', caption: 'Lima karakter tari topeng yang dikenal dalam beberapa tradisi pertunjukan (ilustrasi bergaya).' },
        paragraphs: [
          'Tari Topeng Cirebon merupakan salah satu kesenian tradisional yang menggunakan topeng sebagai bagian penting dari pertunjukan. Penari mengenakan topeng dengan karakter dan warna yang berbeda. Dalam beberapa tradisi pertunjukan, dikenal tokoh atau karakter seperti Panji, Samba, Rumyang, Tumenggung, dan Kelana. Urutan, bentuk penyajian, serta penafsiran karakter dapat berbeda menurut kelompok atau tradisi yang melestarikannya.',
          'Pertunjukan tari topeng memadukan gerak tubuh, iringan musik, kostum, dan ekspresi melalui topeng. Penari perlu berlatih agar gerakannya sesuai dengan karakter yang dibawakan. Bagi penonton, pertunjukan dapat menjadi hiburan sekaligus kesempatan mengenal cerita, nilai, dan keterampilan seni yang diwariskan.',
          'Pelestarian tari topeng tidak hanya bergantung pada pertunjukan dalam acara tertentu. Kegiatan belajar di sanggar, pengenalan di sekolah, dokumentasi, dan kesempatan tampil bagi generasi muda dapat membantu kesenian ini terus dikenal. Pelestarian juga perlu memberi ruang kepada para pelaku seni untuk menjelaskan tradisi mereka sendiri.',
        ],
      },
      {
        t: 'claim', title: 'Contoh tiga tingkat pertanyaan', parts: [
          { label: 'Tekstual', text: 'Unsur apa saja yang memadukan pertunjukan tari topeng?' },
          { label: 'Inferensial', text: 'Mengapa penari perlu memahami karakter topeng yang dikenakannya?' },
          { label: 'Kritis', text: 'Kegiatan apa yang paling tepat dilakukan sekolah untuk mengenalkan tari topeng kepada siswa? Jelaskan alasanmu.' },
        ],
      },
      {
        t: 'tasks', id: 'b3-latihan', title: 'Latihan 3. Buat pertanyaanmu sendiri',
        intro: 'Berdasarkan bacaan “Tari Topeng Cirebon”, buatlah masing-masing dua pertanyaan tekstual, dua inferensial, dan dua kritis. Tukarkan pertanyaan dengan teman. Periksa apakah pertanyaan tersebut benar-benar meminta proses berpikir yang sesuai.',
        items: [
          'Tuliskan satu pertanyaan tekstual dan tunjukkan bagian teks yang menjadi jawabannya.',
          'Tuliskan satu pertanyaan inferensial dan jelaskan petunjuk yang perlu dihubungkan.',
          'Tuliskan satu pertanyaan kritis yang memungkinkan lebih dari satu pendapat, tetapi tetap membutuhkan alasan.',
        ],
      },
    ],
  },
  {
    no: 4,
    slug: 'bab-4',
    title: 'Menjawab dengan Alasan dan Bukti',
    short: 'Menjawab dengan alasan dan bukti',
    adds: 'Jawaban berpola pernyataan–bukti–penalaran.',
    tujuan: tujuan([
      'Membedakan pendapat dengan bukti.',
      'Menyusun jawaban yang memuat pernyataan, bukti, dan penalaran.',
      'Menilai apakah bukti relevan dengan pertanyaan.',
    ]),
    blocks: [
      {
        t: 'section', title: '4.1 Pendapat saja belum cukup', blocks: [
          { t: 'p', text: 'Saat menjawab pertanyaan kritis, kamu boleh memiliki pendapat sendiri. Namun, pendapat perlu didukung bukti. Bukti dapat berupa informasi yang tertulis di dalam bacaan, hasil pengamatan, atau sumber tepercaya yang relevan. Jangan menganggap sebuah dugaan sebagai fakta.' },
        ],
      },
      {
        t: 'section', title: '4.2 Pola jawaban: pernyataan–bukti–penalaran', blocks: [
          { t: 'ul', items: [
            '<b>Pernyataan:</b> sampaikan jawaban atau posisi yang kamu pilih.',
            '<b>Bukti:</b> tunjukkan informasi yang mendukung jawaban.',
            '<b>Penalaran:</b> jelaskan hubungan antara bukti dan jawabanmu.',
          ] },
          { t: 'figure', src: 'pernyataan-bukti-penalaran.png', caption: 'Jawaban yang kuat memuat pernyataan, bukti, dan penalaran.' },
        ],
      },
      {
        t: 'claim', title: 'Contoh jawaban', parts: [
          { label: 'Pernyataan', text: 'Sekolah dapat mengenalkan tari topeng melalui kegiatan belajar bersama seniman.' },
          { label: 'Bukti', text: 'Bacaan menjelaskan bahwa kegiatan belajar di sanggar dan pengenalan di sekolah dapat membantu pelestarian.' },
          { label: 'Penalaran', text: 'Jika siswa berinteraksi langsung dengan pelaku seni, mereka tidak hanya melihat pertunjukan, tetapi juga dapat memahami proses dan maknanya.' },
        ],
      },
      {
        t: 'tasks', id: 'b4-latihan', title: 'Latihan 4',
        items: [
          'Tuliskan satu pendapat tentang cara mengenalkan batik Cirebon kepada remaja.',
          'Pilih satu informasi dari Bacaan 1 sebagai bukti pendukung.',
          'Jelaskan mengapa bukti tersebut relevan dengan pendapatmu.',
          'Apa kelemahan jawaban jika hanya berisi pendapat tanpa bukti?',
        ],
      },
    ],
  },
  {
    no: 5,
    slug: 'bab-5',
    title: 'Praktik Membaca dengan Tiga Tingkat Pertanyaan',
    short: 'Praktik membaca teks kearifan lokal Cirebon',
    adds: 'Jawaban lengkap tiga tingkat atas satu bacaan, lalu dibandingkan dalam kelompok.',
    tujuan: tujuan([
      'Menemukan informasi tersurat dalam bacaan tentang tradisi masyarakat Cirebon.',
      'Menarik kesimpulan berdasarkan petunjuk teks.',
      'Mengevaluasi gagasan dengan alasan dan bukti.',
    ]),
    blocks: [
      {
        t: 'reading', title: 'Bacaan 3 — Tradisi Nadran di Masyarakat Pesisir',
        figure: { src: 'nadran.png', caption: 'Suasana nadran atau sedekah laut di kampung nelayan pesisir (ilustrasi bergaya; pelaksanaannya dapat berbeda antarkampung).' },
        paragraphs: [
          'Di sejumlah wilayah pesisir Cirebon, masyarakat mengenal tradisi nadran atau sedekah laut. Tradisi ini berkaitan dengan kehidupan nelayan dan rasa syukur atas hasil laut. Bentuk pelaksanaannya dapat berbeda antara satu kampung nelayan dan kampung lainnya, mengikuti kebiasaan serta kesepakatan masyarakat setempat.',
          'Dalam pelaksanaannya, kegiatan nadran dapat melibatkan doa bersama, kegiatan sosial, pertunjukan seni, atau kegiatan budaya lain. Bagi sebagian masyarakat, tradisi ini menjadi kesempatan untuk berkumpul, mempererat hubungan antarwarga, dan menyampaikan rasa syukur. Karena berkaitan dengan laut, tradisi tersebut juga dapat menjadi pengingat tentang pentingnya menjaga lingkungan pesisir.',
          'Tradisi budaya perlu dipahami dengan melihat konteks masyarakat yang menjalankannya. Kita sebaiknya tidak langsung menyimpulkan bahwa semua kampung melaksanakan nadran dengan cara yang sama. Untuk mengetahui makna dan perubahan tradisi secara lebih tepat, kita dapat membaca sumber tepercaya dan mendengarkan penjelasan warga atau tokoh budaya setempat.',
        ],
      },
      {
        t: 'tasks', id: 'b5-a', title: 'A. Tekstual', level: 'tekstual',
        items: [
          'Apa hubungan tradisi nadran dengan kehidupan nelayan?',
          'Sebutkan dua kegiatan yang dapat menjadi bagian dari pelaksanaan nadran.',
          'Mengapa bentuk pelaksanaan nadran dapat berbeda antarkampung?',
        ],
      },
      {
        t: 'tasks', id: 'b5-b', title: 'B. Inferensial', level: 'inferensial',
        items: [
          'Mengapa tradisi nadran dapat mempererat hubungan antarwarga?',
          'Apa hubungan antara tradisi masyarakat pesisir dan kepedulian terhadap lingkungan laut?',
          'Mengapa pembaca perlu berhati-hati ketika menyatakan bahwa semua kampung memiliki tradisi yang sama?',
        ],
      },
      {
        t: 'tasks', id: 'b5-c', title: 'C. Kritis', level: 'kritis',
        items: [
          'Menurutmu, bagaimana cara menjaga tradisi nadran agar tetap bermakna bagi generasi muda?',
          'Bagaimana masyarakat dapat merayakan tradisi sekaligus memperhatikan kebersihan lingkungan pesisir?',
          'Informasi tambahan apa yang perlu dicari sebelum menulis laporan tentang nadran di suatu kampung?',
        ],
      },
      {
        t: 'section', title: 'Kegiatan kelompok', blocks: [
          { t: 'ol', items: [
            'Bentuk kelompok beranggotakan 4–5 orang.',
            'Pilih tiga pertanyaan dari bagian A, B, dan C.',
            'Cari bukti dari bacaan untuk menjawab pertanyaan.',
            'Bandingkan jawaban antarkelompok dan catat perbedaan alasan.',
            'Sampaikan satu kesimpulan kelompok di depan kelas.',
          ] },
        ],
      },
      { t: 'tasks', id: 'b5-kelompok', title: 'Catatan kelompok', items: ['Kesimpulan kelompok kami:'] },
    ],
  },
  {
    no: 6,
    slug: 'bab-6',
    title: 'Dialog untuk Berpikir Kritis, Mengevaluasi, dan Merefleksikan',
    short: 'Dialog untuk berpikir kritis, mengevaluasi, dan merefleksikan',
    adds: 'Praktik dialog berpasangan: mendengar, merangkum, lalu menanggapi.',
    tujuan: tujuan([
      'Menjelaskan perbedaan dialog dan debat.',
      'Mendengarkan serta merangkum pendapat orang lain sebelum menanggapi.',
      'Menyampaikan ketidaksetujuan dengan santun dan alasan yang jelas.',
    ]),
    blocks: [
      {
        t: 'section', title: '6.1 Dialog bukan sekadar adu pendapat', blocks: [
          { t: 'p', text: 'Dialog adalah percakapan yang bertujuan membangun pemahaman bersama. Dalam dialog, peserta tidak hanya menunggu giliran berbicara. Mereka berusaha mendengarkan, memahami alasan orang lain, mengajukan pertanyaan, dan memeriksa gagasan bersama. Dialog berbeda dari debat yang biasanya berfokus pada mempertahankan posisi atau memenangkan argumen.' },
          { t: 'figure', src: 'debat-dialog.png', caption: 'Perbedaan fokus debat dan dialog.' },
        ],
      },
      {
        t: 'section', title: '6.2 Aturan dialog yang sehat', blocks: [
          { t: 'ul', items: [
            'Dengarkan pembicara sampai selesai tanpa memotong.',
            'Rangkum pendapat teman sebelum menyampaikan tanggapan.',
            'Kritik gagasan atau alasan, bukan menyerang pribadi.',
            'Gunakan bukti dan contoh yang relevan.',
            'Berikan kesempatan berbicara secara seimbang.',
            'Terima kemungkinan bahwa pendapat kita perlu diperbaiki.',
          ] },
        ],
      },
      {
        t: 'section', title: '6.3 Enam langkah melakukan dialog', blocks: [
          { t: 'figure', src: 'langkah-dialog.png', caption: 'Enam langkah melakukan dialog.' },
          { t: 'ol', items: [
            '<b>Persiapan:</b> baca teks atau siapkan informasi tentang topik yang akan dibahas.',
            '<b>Bangun kesepakatan:</b> sepakati aturan berbicara dan cara menghargai perbedaan.',
            '<b>Baca dan pahami bersama:</b> pastikan semua peserta memahami pokok persoalan.',
            '<b>Buka dialog:</b> ajukan pertanyaan terbuka yang mendorong penjelasan.',
            '<b>Dengarkan dan rangkum:</b> ulangi inti pendapat teman dengan kata-katamu sendiri sebelum menanggapi.',
            '<b>Hargai perbedaan dan refleksikan:</b> simpulkan hal yang dipelajari serta gagasan yang berubah atau menguat.',
          ] },
        ],
      },
      {
        t: 'tasks', id: 'b6-topik', title: 'Topik dialog — Apakah budaya lokal perlu hadir di ruang digital?',
        intro: 'Bayangkan OSIS ingin membuat konten media sosial tentang kearifan lokal Cirebon. Sebagian siswa mengusulkan video singkat tentang batik Mega Mendung dan tari topeng. Siswa lain mengingatkan bahwa konten budaya harus akurat dan tidak boleh menyederhanakan makna tradisi. Ada pula yang mengusulkan wawancara dengan perajin atau seniman agar informasi berasal dari pelaku budaya.',
        items: [
          'Apa manfaat memperkenalkan budaya lokal melalui media digital?',
          'Apa risiko jika informasi budaya dibuat tanpa memeriksa sumber?',
          'Bagaimana cara memastikan konten menghargai pengetahuan para pelaku budaya?',
        ],
      },
      {
        t: 'section', title: 'Praktik dialog berpasangan', blocks: [
          { t: 'ol', items: [
            'Siswa A menyampaikan pendapat selama satu menit.',
            'Siswa B merangkum pendapat A dengan kalimat “Jika saya memahami dengan benar, kamu berpendapat bahwa…”.',
            'Siswa A mengonfirmasi atau memperbaiki rangkuman.',
            'Siswa B mengajukan satu pertanyaan untuk memperjelas alasan.',
            'Tukar peran dan lakukan langkah yang sama.',
          ] },
        ],
      },
      { t: 'note', title: 'Kalimat bantu untuk berdialog', text: '“Saya menangkap maksudmu bahwa …” • “Bukti apa yang mendukung pendapat itu?” • “Saya memiliki pandangan berbeda karena …” • “Setelah mendengar penjelasanmu, saya memahami bahwa …”' },
    ],
  },
  {
    no: 7,
    slug: 'bab-7',
    title: 'Proyek Membaca, Bertanya, Berdialog, dan Refleksi',
    short: 'Proyek membaca, bertanya, berdialog, dan refleksi',
    adds: 'Proyek mini kearifan lokal dan evaluasi akhir.',
    tujuan: tujuan([
      'Menerapkan tiga tingkat pemahaman dalam membaca teks budaya lokal.',
      'Menyusun jawaban berdasarkan bukti.',
      'Berdialog untuk membandingkan gagasan dan membuat refleksi.',
    ]),
    blocks: [
      {
        t: 'section', title: 'Proyek mini — Cerita Kearifan Lokal di Sekitar Kita', blocks: [
          { t: 'p', text: 'Pilih satu topik kearifan lokal Cirebon yang dapat kamu pelajari dari sumber tepercaya atau melalui wawancara sederhana. Contoh topik: batik Mega Mendung, tari topeng, keraton dan peninggalan sejarah, tradisi nadran di kampung pesisir, kuliner khas, bahasa dan ungkapan lokal, atau kerajinan daerah.' },
          { t: 'figure', src: 'topik-proyek.png', caption: 'Contoh topik kearifan lokal Cirebon untuk proyek mini.' },
        ],
      },
      {
        t: 'section', title: 'Tahapan proyek', blocks: [
          { t: 'figure', src: 'tahapan-proyek.png', caption: 'Tahapan proyek mini dari menentukan topik sampai menulis refleksi.' },
          { t: 'ol', items: [
            'Tentukan topik dan rumuskan hal yang ingin diketahui.',
            'Kumpulkan satu atau dua sumber yang dapat dipercaya. Jika melakukan wawancara, mintalah izin dan catat keterangan narasumber dengan benar.',
            'Buat minimal tiga pertanyaan tekstual, tiga inferensial, dan dua kritis.',
            'Baca sumber dan tandai informasi yang dapat menjadi bukti.',
            'Tulis ringkasan satu sampai dua paragraf dengan bahasa sendiri.',
            'Lakukan dialog kelompok tentang pentingnya topik tersebut bagi kehidupan sekarang.',
            'Tulis refleksi: pengetahuan baru, pendapat yang berubah, dan tindakan sederhana untuk menghargai kearifan lokal.',
          ] },
        ],
      },
      {
        t: 'tasks', id: 'b7-proyek', title: 'Lembar kerja proyek mini',
        items: [
          'Topik yang saya pilih dan hal yang ingin saya ketahui:',
          'Sumber atau narasumber yang saya gunakan:',
          'Pertanyaan saya (tiga tekstual, tiga inferensial, dua kritis):',
          'Ringkasan dengan bahasa sendiri (1–2 paragraf):',
          'Refleksi: pengetahuan baru, pendapat yang berubah, dan tindakan sederhana yang akan saya lakukan:',
        ],
      },
    ],
  },
];

export const evaluasi: { reading: Extract<Block, { t: 'reading' }>; tasks: Extract<Block, { t: 'tasks' }>[] } = {
  reading: {
    t: 'reading', title: 'Bacaan 4 — Warisan Budaya dan Generasi Muda',
    figure: { src: 'media-digital.png', caption: 'Peluang, tantangan, dan langkah bijak dalam mengenalkan budaya melalui media digital.' },
    paragraphs: [
      'Kearifan lokal tidak hanya berupa benda atau pertunjukan. Di dalamnya terdapat pengetahuan, keterampilan, nilai, dan kebiasaan yang berkembang dalam kehidupan masyarakat. Di Cirebon, kekayaan budaya dapat ditemukan dalam batik, seni pertunjukan, tradisi masyarakat pesisir, bangunan bersejarah, bahasa, serta makanan khas.',
      'Perubahan zaman membawa peluang sekaligus tantangan. Media digital dapat membantu memperkenalkan budaya kepada khalayak yang lebih luas. Sekolah juga dapat mengajak siswa membaca cerita lokal, mengunjungi tempat budaya, membuat dokumentasi, atau belajar langsung dari perajin dan seniman. Namun, informasi yang dibagikan perlu diperiksa agar tidak keliru atau menghilangkan konteks.',
      'Generasi muda tidak harus melakukan hal besar untuk ikut menghargai budaya. Mereka dapat bertanya kepada orang yang memahami tradisi, menggunakan sumber yang dapat dipercaya, mencantumkan asal informasi, dan menghormati masyarakat yang menjaga warisan tersebut. Dengan cara itu, budaya tidak hanya menjadi bahan tontonan, tetapi juga sumber pembelajaran dan identitas bersama.',
    ],
  },
  tasks: [
    { t: 'tasks', id: 'ev-a', title: 'A. Pertanyaan tekstual', level: 'tekstual', items: [
      'Sebutkan tiga bentuk kekayaan budaya yang disebutkan dalam bacaan.',
      'Apa peluang yang diberikan media digital untuk memperkenalkan budaya?',
      'Sebutkan dua kegiatan yang dapat dilakukan sekolah untuk mengenalkan budaya lokal.',
    ] },
    { t: 'tasks', id: 'ev-b', title: 'B. Pertanyaan inferensial', level: 'inferensial', items: [
      'Mengapa informasi budaya perlu diperiksa sebelum dibagikan?',
      'Apa maksud kalimat “budaya tidak hanya menjadi bahan tontonan, tetapi juga sumber pembelajaran”?',
      'Mengapa belajar langsung dari perajin atau seniman dapat memperkaya pemahaman siswa?',
    ] },
    { t: 'tasks', id: 'ev-c', title: 'C. Pertanyaan kritis', level: 'kritis', items: [
      'Menurutmu, apakah media digital merupakan cara yang efektif untuk melestarikan budaya? Jelaskan dengan bukti atau contoh.',
      'Pilih satu kegiatan sekolah yang paling bermanfaat untuk mengenalkan kearifan lokal Cirebon. Berikan alasan.',
      'Apa yang sebaiknya dilakukan jika menemukan unggahan tentang budaya Cirebon yang informasinya meragukan?',
    ] },
    { t: 'tasks', id: 'ev-d', title: 'D. Tugas menulis dan berdialog', items: [
      'Tulislah ringkasan bacaan dalam 5–7 kalimat menggunakan bahasamu sendiri.',
      'Tulislah satu pendapat tentang peran remaja dalam menghargai kearifan lokal, disertai dua bukti atau alasan.',
      'Berdialoglah dengan teman yang memiliki pendapat berbeda. Tuliskan satu hal yang kamu pelajari dari dialog tersebut.',
    ] },
  ],
};

export const rubrik = {
  header: ['Aspek', 'Sangat baik', 'Baik', 'Perlu ditingkatkan'],
  rows: [
    ['Pemahaman tekstual', 'Informasi tepat dan lengkap', 'Sebagian besar tepat', 'Banyak informasi keliru/terlewat'],
    ['Inferensi', 'Kesimpulan logis dengan petunjuk jelas', 'Kesimpulan cukup logis', 'Kesimpulan belum didukung petunjuk'],
    ['Berpikir kritis', 'Penilaian disertai alasan dan bukti relevan', 'Alasan ada, bukti terbatas', 'Pendapat tanpa alasan/bukti'],
    ['Dialog', 'Mendengarkan, merangkum, dan menanggapi santun', 'Umumnya menghargai teman', 'Sering memotong/tidak menanggapi isi'],
    ['Menulis', 'Runtut, jelas, menggunakan bahasa sendiri', 'Cukup runtut dan jelas', 'Gagasan belum runtut'],
  ],
};

export const refleksi = {
  pernyataan: [
    'Saya dapat menemukan informasi yang tertulis langsung dalam bacaan.',
    'Saya dapat menarik kesimpulan berdasarkan petunjuk teks.',
    'Saya dapat menilai gagasan dengan alasan dan bukti.',
    'Saya dapat membuat pertanyaan pada tiga tingkat pemahaman.',
    'Saya dapat mendengarkan dan merangkum pendapat teman.',
    'Saya dapat menyampaikan perbedaan pendapat dengan santun.',
  ],
  pertanyaan: [
    'Hal baru apa yang saya pelajari tentang kearifan lokal Cirebon?',
    'Keterampilan membaca apa yang paling berkembang?',
    'Bagian mana yang masih perlu saya latih?',
    'Tindakan sederhana apa yang akan saya lakukan untuk menghargai budaya lokal?',
  ],
};

export const glosarium = [
  ['Bukti', 'Informasi atau data yang digunakan untuk mendukung suatu jawaban atau pendapat.'],
  ['Dialog', 'Percakapan untuk saling memahami dan membangun pemikiran bersama.'],
  ['Inferensial', 'Cara memahami makna tersirat dengan menghubungkan petunjuk dalam teks.'],
  ['Kearifan lokal', 'Pengetahuan, nilai, keterampilan, dan kebiasaan yang berkembang dalam masyarakat setempat.'],
  ['Kritis', 'Sikap memeriksa, mempertimbangkan, dan menilai informasi atau gagasan dengan alasan.'],
  ['Refleksi', 'Kegiatan memikirkan kembali pengalaman dan pembelajaran untuk memahami hal yang sudah dan belum dikuasai.'],
  ['Tekstual', 'Informasi yang dinyatakan secara langsung di dalam teks.'],
];

export const catatanSumber =
  'Teks bacaan dalam modul ini disusun sebagai bahan pembelajaran untuk latihan membaca pemahaman. Uraian tentang budaya disajikan secara pengantar dan tidak dimaksudkan sebagai satu-satunya penjelasan tentang seluruh tradisi Cirebon. Bentuk dan makna tradisi dapat berbeda menurut komunitas, tempat, dan sumber penuturan. Untuk tugas penelitian atau publikasi, lengkapi bacaan dengan sumber lokal yang tepercaya serta keterangan dari pelaku budaya atau narasumber yang relevan.';
