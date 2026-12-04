
/* ===== DATA ===== */
const U = {
  monas: {
    theme: 'monas', emo: '🗼', unit: 'Unit 1', judul: 'Mengenal Teks Deskripsi', lokasi: 'Monumen Nasional (Monas)',
    kata: [['Monumen', 'Bangunan atau tempat yang dibuat untuk memperingati peristiwa penting.'], ['Diorama', 'Gambaran suatu peristiwa atau keadaan dalam bentuk tiga dimensi.'], ['Ikon', 'Sesuatu yang menjadi ciri khas atau pengenal suatu tempat.'], ['Puncak', 'Bagian paling atas dari suatu benda atau bangunan.'], ['Museum', 'Tempat menyimpan, merawat, dan memamerkan benda bernilai sejarah.'], ['Kemerdekaan', 'Keadaan suatu bangsa yang bebas dari penjajahan.']],
    teks: ['<mark class="kw" data-k="Monumen">Monumen</mark> Nasional atau Monas adalah <mark class="kw" data-k="Ikon">ikon</mark> kebanggaan Jakarta. Letaknya di kawasan Medan Merdeka, Jakarta Pusat. Tugu setinggi 132 meter ini dibangun untuk mengenang perjuangan bangsa Indonesia meraih <mark class="kw" data-k="Kemerdekaan">kemerdekaan</mark>.', 'Di <mark class="kw" data-k="Puncak">puncak</mark> tugu terdapat lidah api berlapis emas yang menyala megah. Di bagian bawah, <mark class="kw" data-k="Museum">museum</mark> sejarah menyajikan <mark class="kw" data-k="Diorama">diorama</mark> perjalanan bangsa. Taman di sekelilingnya luas, hijau, dan nyaman untuk keluarga.'],
    quiz: [['Apa objek utama yang dibahas dalam teks?', ['Monumen Nasional', 'Kota Tua', 'Pantai Ancol'], 0], ['Di mana letak Monas?', ['Jakarta Utara', 'Medan Merdeka, Jakarta Pusat', 'Jakarta Timur'], 1], ['Apa yang ada di puncak Monas?', ['Bendera raksasa', 'Lidah api berlapis emas', 'Patung burung'], 1], ['Mengapa Monas menjadi ikon Jakarta?', ['Karena sangat tua', 'Karena melambangkan perjuangan dan menjadi ciri khas kota', 'Karena paling tinggi di dunia'], 1]]
  },
  tua: {
    theme: 'tua', emo: '🏛️', unit: 'Unit 2', judul: 'Membaca Teks: Kota Tua', lokasi: 'Kota Tua Jakarta',
    kata: [['Batavia', 'Nama Jakarta pada masa pemerintahan kolonial Belanda.'], ['Arsitektur', 'Seni dan ilmu merancang serta membangun gedung.'], ['Koleksi', 'Kumpulan benda yang disimpan atau dipamerkan.'], ['Warisan budaya', 'Kebiasaan, benda, dan tradisi yang diwariskan antargenerasi.']],
    teks: ['Kota Tua Jakarta adalah kawasan bersejarah di Jakarta Barat. Dahulu bernama <mark class="kw" data-k="Batavia">Batavia</mark> dan menjadi pusat pemerintahan serta perdagangan. Hingga kini suasana masa lalu masih terasa lewat bangunan-bangunan lama.', 'Salah satu titik paling dikenal adalah Taman Fatahillah. Di sekitarnya berdiri Museum Sejarah Jakarta dengan <mark class="kw" data-k="Arsitektur">arsitektur</mark> khas dan <mark class="kw" data-k="Koleksi">koleksi</mark> yang menyimpan <mark class="kw" data-k="Warisan budaya">warisan budaya</mark> kota.'],
    quiz: [['Di wilayah Jakarta mana Kota Tua berada?', ['Jakarta Barat', 'Jakarta Selatan', 'Jakarta Timur'], 0], ['Apa nama Jakarta pada masa kolonial?', ['Betawi', 'Batavia', 'Jayakarta Baru'], 1], ['Mengapa Kota Tua bernilai bagi masyarakat?', ['Banyak pusat belanja modern', 'Menyimpan jejak sejarah perkembangan Jakarta', 'Memiliki pantai luas'], 1]]
  },
  tmii: {
    theme: 'tmii', emo: '🏡', unit: 'Unit 2', judul: 'Membaca Teks: TMII', lokasi: 'Taman Mini Indonesia Indah',
    kata: [['Anjungan', 'Bangunan atau tempat yang mewakili ciri suatu daerah.'], ['Tradisional', 'Berkaitan dengan adat atau kebiasaan turun-temurun.'], ['Ornamen', 'Hiasan untuk memperindah benda atau bangunan.'], ['Keragaman', 'Keadaan yang menunjukkan adanya banyak perbedaan.'], ['Pelestarian', 'Upaya menjaga agar tetap ada dan tidak rusak.']],
    teks: ['Taman Mini Indonesia Indah (TMII) berada di Jakarta Timur. Kawasan luas ini dibangun untuk memperkenalkan <mark class="kw" data-k="Keragaman">keragaman</mark> budaya Indonesia dalam satu tempat.', 'Setiap <mark class="kw" data-k="Anjungan">anjungan</mark> memiliki rumah adat <mark class="kw" data-k="Tradisional">tradisional</mark> dengan <mark class="kw" data-k="Ornamen">ornamen</mark> khas daerahnya. Melalui kunjungan ke sini, kita ikut dalam <mark class="kw" data-k="Pelestarian">pelestarian</mark> budaya bangsa.'],
    quiz: [['Di mana TMII berada?', ['Jakarta Timur', 'Jakarta Pusat', 'Jakarta Utara'], 0], ['Apa tujuan utama pembangunan TMII?', ['Tempat belanja', 'Memperkenalkan keragaman budaya Indonesia', 'Pusat olahraga'], 1], ['Apa yang dimiliki setiap anjungan?', ['Rumah adat khas daerah', 'Pantai buatan', 'Gedung pencakar langit'], 0]]
  },
  mangrove: {
    theme: 'mangrove', emo: '🐊', unit: 'Unit 3', judul: 'Struktur Teks Deskripsi', lokasi: 'Hutan Mangrove Angke Kapuk',
    kata: [['Mangrove', 'Tumbuhan yang hidup di wilayah pesisir, terutama daerah berlumpur.'], ['Bakau', 'Salah satu jenis tumbuhan mangrove.'], ['Pesisir', 'Wilayah pertemuan antara daratan dan laut.'], ['Ekosistem', 'Hubungan timbal balik makhluk hidup dan lingkungannya.'], ['Habitat', 'Tempat hidup alami suatu makhluk hidup.']],
    teks: ['Hutan Mangrove Angke Kapuk adalah kawasan wisata alam di <mark class="kw" data-k="Pesisir">pesisir</mark> Jakarta Utara.', 'Pepohonan <mark class="kw" data-k="Mangrove">mangrove</mark> tumbuh rapat, daunnya hijau, dan akarnya menjulur dari lumpur. Jalur kayu membuat pengunjung nyaman berjalan di antara pepohonan.', 'Hutan ini menjadi <mark class="kw" data-k="Habitat">habitat</mark> burung dan ikan serta menjaga <mark class="kw" data-k="Ekosistem">ekosistem</mark> pesisir. Mari ikut menjaga kebersihan dan kelestariannya.'],
    quiz: [['Di mana Hutan Mangrove Angke Kapuk berada?', ['Jakarta Utara', 'Jakarta Selatan', 'Jakarta Pusat'], 0], ['Apa manfaat mangrove bagi lingkungan pesisir?', ['Menambah polusi', 'Menjaga ekosistem dan menjadi habitat satwa', 'Menghalangi wisatawan'], 1]],
    struktur: [['Hutan Mangrove Angke Kapuk adalah kawasan wisata alam di pesisir Jakarta Utara.', 'Identifikasi'], ['Pepohonan mangrove tumbuh rapat, daunnya hijau, dan akarnya menjulur dari lumpur.', 'Deskripsi bagian'], ['Mari ikut menjaga kebersihan dan kelestariannya.', 'Penutup']]
  },
  ancol: {
    theme: 'ancol', emo: '🏖️', unit: 'Unit 4', judul: 'Kaidah Kebahasaan', lokasi: 'Pantai Ancol',
    kata: [['Pantai', 'Daerah pertemuan antara daratan dan laut.'], ['Pemandangan', 'Sesuatu yang dapat dilihat dan memberi kesan tertentu.'], ['Rekreasi', 'Kegiatan untuk menyegarkan diri dan mengisi waktu luang.'], ['Visual', 'Sesuatu yang berkaitan dengan penglihatan.'], ['Augmented Reality (AR)', 'Teknologi yang menampilkan objek digital dalam lingkungan nyata.']],
    teks: ['Pantai Ancol adalah kawasan rekreasi di <mark class="kw" data-k="Pantai">pantai</mark> utara Jakarta. Ombaknya tenang dan pasirnya lembut.', 'Saat sore, langit berubah jingga dan <mark class="kw" data-k="Pemandangan">pemandangan</mark> matahari terbenam tampak indah. Pengunjung dapat berjalan santai, bersepeda, atau menikmati <mark class="kw" data-k="Rekreasi">rekreasi</mark> keluarga.'],
    quiz: [['Apa daya tarik utama Pantai Ancol pada sore hari?', ['Pasar malam', 'Pemandangan matahari terbenam', 'Salju buatan'], 1], ['Kata "tenang" pada kalimat pertama termasuk jenis kata…', ['Kata benda', 'Kata sifat', 'Kata lokasi'], 1]],
    kaidah: [['pantai', 'Kata benda'], ['lembut', 'Kata sifat'], ['utara Jakarta', 'Kata lokasi'], ['ombak', 'Kata benda'], ['indah', 'Kata sifat']]
  }
};
const REFLEKSI = ['Saya dapat menemukan informasi tersurat dalam teks deskripsi.', 'Saya dapat menentukan ide pokok dalam paragraf.', 'Saya dapat membedakan identifikasi, deskripsi bagian, dan penutup.', 'Saya dapat menemukan kata benda, kata sifat, dan kata lokasi.', 'Saya dapat menjelaskan objek wisata dengan kalimat sendiri.', 'Saya dapat menghubungkan teks dengan gambar atau media AR.'];
const PUSTAKA = ['Azuma, R. T. (1997). A survey of augmented reality. Presence: Teleoperators and Virtual Environments, 6(4), 355–385.', 'Badan Standar, Kurikulum, dan Asesmen Pendidikan. (2024). Capaian Pembelajaran Bahasa Indonesia. Kemendikbudristek.', 'Dinas Lingkungan Hidup Provinsi DKI Jakarta. (2026). Informasi kawasan Taman Wisata Alam Angke Kapuk.', 'Kementerian Kebudayaan RI. (t.t.). Monumen Nasional. museum.kemdikbud.go.id', 'Sen, A., & Liew, S. H. (2019). Augmented reality and its use in education. Springer.', 'Zhang, Y., & Zhao, Q. (2017). Interactive augmented reality to support education. Springer.'];

/* ===== HALAMAN ===== */
const P = [];
const add = (t, theme, html, init) => P.push({ t, theme, html, init });
const kartu = (h, b) => `<div class="card">${h ? `<h3>${h}</h3>` : ''}${b}</div>`;
const judul = (t, s) => `<h1 class="title">${t}</h1>${s ? `<p style="text-align:center;margin:0">${s}</p>` : ''}`;

add('Beranda', 'monas', `<div class="hero"><span class="badge">Pembelajaran Membaca Pemahaman</span><h1 class="title" style="font-size:42px">EKSPLORASI JAKARTA</h1><span class="emo">🗼</span><h2>Jelajahi Keindahan Jakarta melalui Membaca!</h2><p>Siap menjadi penjelajah cerdas? Mari mengenal berbagai tempat menarik di Jakarta melalui teks deskripsi, gambar, dan pengalaman Augmented Reality (AR).</p><p>Amati, baca, temukan informasi, dan ungkap keunikan setiap tempat yang kamu jelajahi!</p><button class="btn primary" data-go="1">MULAI PETUALANGAN</button></div>`);
add('Profil Pengembang', 'monas', judul('Profil Pengembang', 'Kenali orang-orang di balik media pembelajaran ini.') + `<div class="profile-grid">${[
  ['img/1.png', 'Monica Syafitri, S.Pd.', 'Pengembang', 'NIM. 1214826015'],
  ['img/2.png', 'N. Lia Marliana, S.Pd., M.Phil. (Ling.)', 'Dosen Pembimbing', 'NIP. 197503292001122001'],
  ['img/3.png', 'Dr. Edi Puryanto, S.Pd., M.Pd.', 'Dosen Pembimbing', 'NIP. 197203052006041002']
].map(([photo, name, role, id]) => `<article class="profile-card"><div class="profile-photo"><img class="profile-image" src="${photo}" alt="Foto ${name}" loading="lazy"></div><div class="profile-info"><span class="profile-role">${role}</span><h2>${name}</h2><p class="profile-id">${id}</p></div></article>`).join('')}</div>`);
add('Pilih Mode Pembelajaran', 'monas', `<section class="mode-page">
  <div class="mode-intro">
    <span class="badge">Eksplorasi Jakarta</span>
    <h1 class="title">Pilih Mode Pembelajaran</h1>
    <p>Selamat datang di Explorasi Jakarta! Pilih pengalaman belajar sesuai dengan peranmu.</p>
  </div>
  <div class="mode-grid">
    <article class="mode-card mode-student">
      <div class="mode-illustration" aria-hidden="true">🎒📖</div>
      <h2>Mode Murid</h2>
      <p>Jelajahi Jakarta, temukan informasi menarik, pelajari teks deskripsi, dan uji pemahamanmu melalui pengalaman belajar interaktif.</p>
      <button class="btn primary" data-go="0">Mulai Belajar</button>
    </article>
    <article class="mode-card mode-teacher">
      <div class="mode-illustration" aria-hidden="true">👩‍🏫💻</div>
      <h2>Mode Guru</h2>
      <p>Temukan panduan mengajar, strategi pembelajaran multiliterasi, pemanfaatan Augmented Reality, serta perangkat penilaian membaca pemahaman.</p>
      <a class="btn primary" href="guru/guru.html">Buka Panduan Guru</a>
    </article>
  </div>
</section>`);
add('Peta Belajar', 'monas', judul('Roadmap Daftar Isi', 'Ketuk untuk melompat ke bagian mana pun.') + '<ul class="road" id="roadList"></ul>', roadInit);
add('Tujuan Belajar', 'monas', judul('Capaian & Tujuan') + `<div class="tabs" id="tabs"><button class="on" data-t="0">Pendahuluan</button><button data-t="1">Capaian</button><button data-t="2">Tujuan</button></div><div id="tabBody"></div>`, tabInit);
add('Petunjuk', 'monas', judul('Petunjuk Belajar') + `<div class="grid2">${[['📖', 'Bacalah materi pembelajaran secara berurutan.'], ['🌏', 'Pilih menu Eksplorasi Keberagaman Wisata Indonesia.'], ['📱', 'Pelajari informasi dan amati objek Augmented Reality (AR).'], ['✏️', 'Kerjakan latihan sesuai dengan materi.'], ['📝', 'Tuliskan hasil membaca pada menu Ruang Menulis.'], ['✅', 'Periksa kembali hasil tulisan.']].map(([e, t]) => `<div class="tile"><b>${e}</b>${t}</div>`).join('')}</div>`);

Object.entries(U).forEach(([k, u]) => {
  add(u.unit + ' – ' + u.judul, u.theme, `<div class="hero"><span class="badge">${u.unit}</span><h1 class="title">${u.judul}</h1><h3 style="text-align:center">${u.lokasi}</h3><span class="emo">${u.emo}</span></div>`);
  if (k === 'monas') add('Pertanyaan Pemantik', 'monas',
    kartu('AYO MEMULAI PETUALANGAN!', `
      <p>Pernahkah kamu mengunjungi tempat wisata di Jakarta? Coba ingat kembali pengalamanmu ketika berada di tempat tersebut!</p>
      <p>Jakarta memiliki banyak tempat menarik, mulai dari bangunan bersejarah, museum, taman rekreasi, hingga kawasan pantai.</p>
      <p>Ketika mengunjungi suatu tempat, pernahkah kamu memperhatikan bentuk bangunan, warna, suasana, atau aktivitas orang-orang di sekitarnya?</p>
      <p>Nah, berbagai hal yang kamu amati tersebut dapat diceritakan melalui teks deskripsi.</p>
      <p>Sekarang, bersiaplah menjelajahi Jakarta dan temukan bagaimana sebuah teks dapat membuat pembaca seolah-olah melihat langsung tempat yang diceritakan!</p>
    `) +
    kartu('AYO BERPIKIR KRITIS!', `
      <ul>
        <li>Jika kamu menjadi pemandu wisata di Jakarta, tempat wisata apa yang akan kamu perkenalkan kepada pengunjung? Mengapa memilih tempat tersebut?</li>
        <li>Apakah tempat wisata yang indah secara visual selalu memiliki nilai sejarah atau budaya? Jelaskan pendapatmu!</li>
        <li>Menurutmu, informasi apa yang paling penting agar seseorang dapat mengenali suatu tempat meskipun belum pernah mengunjunginya?</li>
        <li>Bagaimana pemilihan kata dalam teks deskripsi dapat memengaruhi imajinasi pembaca?</li>
        <li>Apakah gambar saja sudah cukup untuk menggambarkan suatu tempat? Mengapa teks deskripsi tetap diperlukan?</li>
      </ul>
    `)
  );
  add('Kosakata: ' + u.lokasi, u.theme, judul('Mengenal Kosakata', 'Ketuk kartu untuk melihat maknanya.') + `<div class="grid2" style="margin-top:12px">${u.kata.map(([a, b]) => `<button class="flip"><div><span class="f">${a}</span><span class="b">${b}</span></div></button>`).join('')}</div>`, flipInit);
  add('Baca: ' + u.lokasi, u.theme, `<span class="badge">Membaca teks deskripsi</span><h2 class="title" style="text-align:left;font-size:24px">${u.lokasi}</h2>` + kartu('', (TEKS[k] || u.teks).map(p => fmt(p, u)).join('') + '<p style="font-size:12px;opacity:.7">💡 Ketuk kata bertanda kuning untuk melihat artinya.</p>') + '<div class="tip" id="tip"></div>', () => tipInit(u));
  add('Kuis: ' + u.lokasi, u.theme,
    judul(k === 'monas' ? 'AYO UJI PEMAHAMANMU!' : 'Ayo Memahami!') +
    (k === 'monas' ? kartu('', `
      <p>Setelah membaca teks tentang Monumen Nasional, jawablah pertanyaan berikut!</p>
      <ol>
        <li>Apa objek utama yang dibahas dalam teks?</li>
        <li>Di mana lokasi Monumen Nasional?</li>
        <li>Mengapa Monumen Nasional menjadi salah satu ikon penting bagi masyarakat Jakarta?</li>
        <li>Informasi apa dalam teks yang menunjukkan keunikan bangunan Monas?</li>
        <li>Menurutmu, apakah informasi yang disampaikan dalam teks sudah cukup untuk membuat pembaca membayangkan bentuk Monas? Jelaskan alasanmu!</li>
        <li>Jika kamu diminta menambahkan satu informasi untuk melengkapi teks tersebut, informasi apa yang akan kamu tambahkan? Mengapa?</li>
      </ol>
    `) : '') +
    kartu('Kuis tentang ' + u.lokasi, quizHTML(QUIZ[k] || u.quiz)) +
    `<div class="score" id="score"></div>`,
    () => quizInit((QUIZ[k] || u.quiz).length)
  );
  if (k === 'monas') add('Rangkuman Monas', 'monas', judul('RANGKUMAN UNIT 1: MONAS', 'Setelah menjelajahi materi, mari ingat kembali hal-hal penting berikut!') + `<div class="monas-recap">${[
    ['📝', 'Teks deskripsi merupakan teks yang menggambarkan objek secara terperinci.'],
    ['🏞️', 'Objek dalam teks deskripsi dapat berupa tempat wisata, bangunan, benda, atau suasana.'],
    ['📍', 'Teks deskripsi memuat informasi mengenai lokasi, bentuk, ciri-ciri, dan keunikan objek.'],
    ['🗼', 'Monumen Nasional merupakan salah satu ikon wisata dan sejarah di Jakarta.']
  ].map(([icon, text], i) => `<article class="monas-recap-item"><span class="monas-recap-number">${String(i + 1).padStart(2, '0')}</span><span class="monas-recap-icon">${icon}</span><p>${text}</p></article>`).join('')}</div>` +
    kartu('', '<p>Informasi dalam teks dapat dipahami lebih lengkap melalui pengamatan gambar, peta, video, dan media AR.</p>') +
    kartu('Coba Ingat Kembali!', `
      <ul>
        <li>Informasi apa yang paling mudah kamu temukan dalam teks?</li>
        <li>Informasi apa yang membutuhkan pemahaman lebih mendalam?</li>
        <li>Bagaimana cara menghubungkan informasi dalam teks dengan visual AR?</li>
      </ul>
    `) +
    `<div class="monas-recap-note">💡 Kamu sudah menyelesaikan Unit Monas. Lanjutkan perjalanan belajar ke objek wisata Jakarta lainnya!</div>`);
  if (k === 'monas') add(
    'Augmented Reality Monas',
    'monas',
    judul('MENGENAL MONUMEN NASIONAL (MONAS)') +

    kartu('Mengenal Monumen Nasional (Monas)', `
    <p>Pernahkah kamu melihat Monumen Nasional secara langsung?</p>
    <p>Monumen Nasional atau Monas merupakan salah satu ikon Kota Jakarta yang menjadi simbol perjuangan bangsa Indonesia. Bangunan ini memiliki tinggi 132 meter dan bagian puncaknya dihiasi lidah api berlapis emas.</p>
    <p>Monas terletak di kawasan Medan Merdeka, Jakarta Pusat.</p>
    <p>Sekarang, coba amati objek Monas melalui fitur Augmented Reality (AR) yang tersedia!</p>
  `) +

    kartu('Petunjuk Eksplorasi AR', `
    <ol>
      <li>Buka model AR Monas.</li>
      <li>Putar objek untuk melihat bentuknya dari berbagai arah.</li>
      <li>Amati bagian dasar, badan tugu, dan puncaknya.</li>
      <li>Perhatikan warna, bentuk, dan keunikan bangunan.</li>
      <li>Hubungkan hasil pengamatan dengan informasi dalam teks.</li>
    </ol>
  `) +

    `<div class="card ar-embed-card">
    <div class="ar-embed-frame">
      <iframe src="https://v2.editor.assemblrworld.com/Embed/-sS7Q5mxg7yoyb47ZjHX"
      title="Model Augmented Reality Monas"
      allow="camera; microphone; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; fullscreen"
      allowfullscreen></iframe>
    </div>
    <p class="ar-embed-hint">📱 Putar dan amati model Monas dari berbagai arah.</p>
  </div>` +

    kartu('AYO EKSPLORASI!', `
      <ul>
        <li>Bagian apa yang pertama kali menarik perhatianmu ketika mengamati objek Monas?</li>
        <li>Apa keunikan bentuk bangunan Monas berdasarkan pengamatanmu?</li>
        <li>Apakah tampilan AR memberikan informasi yang sama dengan teks yang telah kamu baca?</li>
        <li>Bagaimana tampilan visual AR membantumu memahami deskripsi Monas?</li>
      </ul>
    `) +

    kartu('Yuk, Tulis Hasil Pengamatanmu!', `
    <p>Bagaimana bentuk Monas yang kamu lihat? Jelaskan bagian-bagian bangunan, warna, dan ciri khasnya.</p>
  `)
  );
  if (k === 'tua') add(
    'Augmented Reality Kota Tua',
    'tua',
    judul('Jelajahi Kota Tua Jakarta', 'Amati peninggalan sejarah melalui model Augmented Reality.') +

    kartu('Mengenal Kota Tua Jakarta', `
    <p>Kota Tua Jakarta merupakan kawasan bersejarah yang dahulu dikenal dengan nama Batavia. Kawasan ini memiliki bangunan-bangunan lama dengan arsitektur khas peninggalan masa kolonial.</p>
    <p>Salah satu kawasan yang terkenal adalah Taman Fatahillah yang dikelilingi bangunan bersejarah dan museum.</p>
  `) +

    kartu('Petunjuk Eksplorasi AR', `
    <ol>
      <li>Buka model AR Kota Tua.</li>
      <li>Amati bentuk bangunan dari berbagai arah.</li>
      <li>Perhatikan bagian depan, atap, jendela, dan pintu.</li>
      <li>Identifikasi ciri arsitektur bangunan.</li>
      <li>Hubungkan pengamatan dengan informasi sejarah Kota Tua.</li>
    </ol>
  `) +

    `<div class="card ar-embed-card">
    <div class="ar-embed-frame">
      <iframe src="https://viewer-edu.assemblrworld.com/Embed/-sS7Q5mxg7yoyb47ZjHX"
      title="Model Augmented Reality Kota Tua Jakarta"
      allow="camera; microphone; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; fullscreen"
      allowfullscreen></iframe>
    </div>
    <p class="ar-embed-hint">📱 Amati model Kota Tua dari berbagai sudut pandang.</p>
  </div>` +

    kartu('Yuk, Tulis Hasil Pengamatanmu!', `
    <p>Deskripsikan bangunan yang kamu amati. Jelaskan bentuk, bagian bangunan, ciri arsitektur, dan kesan yang kamu rasakan.</p>
  `)
  );
  if (u.struktur) add('Analisis Struktur', 'mangrove', judul('Kenali Struktur Teks', 'Baca setiap kalimat, lalu pilih bagian teks yang sesuai.') + `<div class="word-game structure-game"><div class="word-progress"><span id="structureCount">0 dari ${u.struktur.length} kalimat</span><div class="word-track"><i id="structureFill"></i></div></div>${u.struktur.map(([sentence, answer], i) => `<article class="word-card structure-card" data-answer="${answer}" data-done="false"><div class="word-prompt structure-prompt"><span class="word-number">${String(i + 1).padStart(2, '0')}</span><span class="word-label">Bagian struktur kalimat ini…</span><p class="structure-sentence">“${sentence}”</p></div><div class="word-options structure-options">${[['Identifikasi', '🔎'], ['Deskripsi bagian', '🧩'], ['Penutup', '🌱']].map(([type, icon]) => `<button class="word-option" type="button" data-type="${type}"><span>${icon}</span>${type}</button>`).join('')}</div><p class="word-feedback" aria-live="polite"></p></article>`).join('')}<div class="word-finish" id="structureFinish" aria-live="polite"></div></div>`, structureInit);
  if (u.kaidah) {
    add('Kaidah Kebahasaan', 'ancol', judul('Temukan Jenis Kata', 'Ketuk kategori yang cocok untuk setiap kata.') + `<div class="word-game"><div class="word-progress"><span id="wordCount">0 dari ${u.kaidah.length} kata</span><div class="word-track"><i id="wordFill"></i></div></div>${u.kaidah.map(([word, answer], i) => `<article class="word-card" data-answer="${answer}" data-done="false"><div class="word-prompt"><span class="word-number">${String(i + 1).padStart(2, '0')}</span><span class="word-label">Termasuk jenis kata…</span><b class="word-chip">${word}</b></div><div class="word-options">${[['Kata benda', '📦'], ['Kata sifat', '✨'], ['Kata lokasi', '📍']].map(([type, icon]) => `<button class="word-option" type="button" data-type="${type}"><span>${icon}</span>${type}</button>`).join('')}</div><p class="word-feedback" aria-live="polite"></p></article>`).join('')}<div class="word-finish" id="wordFinish" aria-live="polite"></div></div>`, kaidahInit);
    add(
      'Augmented Reality Pantai Ancol',
      'ancol',
      judul('Jelajahi Pantai Ancol', 'Amati suasana pantai melalui media visual dan Augmented Reality.') +

      kartu('Mengenal Pantai Ancol', `
    <p>Pantai Ancol merupakan kawasan rekreasi di pesisir utara Jakarta. Pantai ini memiliki pemandangan perairan terbuka dan menjadi salah satu tujuan rekreasi masyarakat.</p>
    <p>Pada sore hari, pengunjung dapat menikmati suasana matahari terbenam di sekitar pantai.</p>
  `) +

      kartu('Petunjuk Eksplorasi AR', `
    <ol>
      <li>Buka tautan objek AR Pantai Ancol.</li>
      <li>Amati objek yang ditampilkan.</li>
      <li>Perhatikan garis pantai dan permukaan air.</li>
      <li>Amati warna dan suasana lingkungan sekitar.</li>
      <li>Catat informasi visual yang kamu temukan.</li>
    </ol>
<div class="card ar-embed-card">
  <h3>Eksplorasi 3D Pantai Ancol</h3>

  <div class="ar-embed-frame">
    <iframe
      src="https://viewer-edu.assemblrworld.com/Embed/-ZvTbQhzHnwK5XvkowFx"
      title="Augmented Reality Pantai Ancol"
      allow="camera; microphone; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; fullscreen"
      allowfullscreen>
    </iframe>
  </div>

  <p class="ar-embed-hint">
    📱 Amati objek Pantai Ancol dari berbagai arah.
    Gunakan fitur AR jika tersedia pada perangkatmu.
  </p>
</div>  `) +

      kartu('Yuk, Tulis Hasil Pengamatanmu!', `
    <p>Deskripsikan Pantai Ancol berdasarkan hasil pengamatan. Jelaskan keadaan air, garis pantai, warna, suasana, dan daya tariknya.</p>
  `)
    );
  }
});

add('Ruang Menulis', 'ancol', judul('Tantangan Menulis', 'Tulis deskripsi 5–7 kalimat tentang tempat wisata Jakarta pilihanmu.') + kartu('', `<input class="field" placeholder="Nama lengkap" aria-label="Nama lengkap"><textarea class="field" id="tulis" rows="9" placeholder="Tulis teks deskripsimu di sini…"></textarea><p id="hitung" class="fb"></p><ol style="font-size:13px"><li>Sebut nama dan lokasi objek.</li><li>Jelaskan tiga ciri khasnya.</li><li>Gunakan kata benda dan kata sifat yang tepat.</li><li>Tutup dengan pesan menjaga kebersihan.</li></ol>`), writeInit);
add('Rangkuman', 'monas', judul('Rangkuman', 'Empat hal penting yang sudah kamu pelajari.') + `<div class="summary-lead"><span>🧠</span><p>Gunakan rangkuman ini untuk mengingat kembali cara memahami dan menulis teks deskripsi.</p></div><div class="summary-list">${[
  ['🔎', '01', 'Teks deskripsi', 'Menggambarkan suatu objek secara terperinci agar pembaca seolah-olah dapat mengenalinya. Informasi dapat mencakup lokasi, ciri-ciri, suasana, kegiatan, dan keunikan.'],
  ['🧱', '02', 'Struktur teks', 'Identifikasi mengenalkan objek. Deskripsi bagian menjelaskan ciri atau bagian objek secara rinci. Penutup berisi kesan, simpulan, atau ajakan.'],
  ['✨', '03', 'Unsur kebahasaan', 'Kata benda menyebut objek, kata sifat menjelaskan cirinya, dan kata lokasi menunjukkan letaknya. Kalimat perincian membantu pembaca membayangkan objek.'],
  ['📱', '04', 'Media multiliterasi & AR', 'Teks dapat dipahami bersama gambar, video, peta, dan Augmented Reality. Amati informasi dari media, lalu hubungkan dengan deskripsi dalam bacaan.']
].map(([icon, n, title, body], i) => `<details class="summary-item" ${i === 0 ? 'open' : ''}><summary><span class="summary-icon">${icon}</span><span class="summary-heading"><small>POIN ${n}</small><b>${title}</b></span><span class="summary-toggle" aria-hidden="true">＋</span></summary><div class="summary-body"><p>${body}</p></div></details>`).join('')}</div><div class="summary-end">🌟 Kamu sudah sampai di akhir materi. Siap mencoba menulis deskripsi dengan bahasamu sendiri?</div>`);
add('Refleksi', 'monas', judul('Refleksi Pembelajaran', 'Centang pernyataan yang sesuai dengan kemampuanmu.') + `<div class="ring" id="ring" style="--p:0"><b id="rp">0%</b></div>` + kartu('', REFLEKSI.map(r => `<label class="chk"><input type="checkbox"><span>${r}</span></label>`).join('') + '<p id="refMsg" class="fb" style="font-weight:800"></p>'), reflInit);
add('Daftar Pustaka', 'monas', judul('Daftar Pustaka') + kartu('', '<div class="pustaka">' + PUSTAKA.map(p => `<p>${p}</p>`).join('') + '</div>'));

/* ===== PEMBANTU ===== */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
function quizHTML(q) { return q.map((x, i) => `<div class="q" data-i="${i}" data-a="${x[2]}"><p>${i + 1}. ${x[0]}</p>${x[1].map((o, j) => `<button class="opt" data-j="${j}">${o}</button>`).join('')}<div class="fb"></div></div>`).join('') }
function quizInit(n) {
  let ok = 0, done = 0; $$('.q').forEach(q => q.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b || q.dataset.d) return;
    const good = +b.dataset.j === +q.dataset.a; if (good) { q.dataset.d = 1; b.classList.add('ok'); $('.fb', q).textContent = '✅ Tepat sekali!'; ok++; done++; }
    else { b.classList.add('no'); b.disabled = true; $('.fb', q).textContent = '❌ Belum tepat, coba pilihan lain.'; }
    if (done === n) {
      $('#score').textContent = `🎉 Selesai! ${ok}/${n} benar`;
      launchConfetti();
    }
  }))
}
function flipInit() { $$('.flip').forEach(b => b.onclick = () => b.classList.toggle('on')) }
function tipInit(u) { const t = $('#tip'); $$('.kw').forEach(m => m.onclick = () => { const d = u.kata.find(k => k[0] === m.dataset.k); t.innerHTML = `<b>${d[0]}</b>: ${d[1]}`; t.classList.add('show') }) }
function structureInit() {
  const cards = $$('.structure-card'); let solved = 0;
  cards.forEach(card => $$('.word-option', card).forEach(button => button.onclick = () => {
    if (card.dataset.done === 'true') return;
    const right = button.dataset.type === card.dataset.answer;
    if (!right) { button.classList.remove('wrong'); void button.offsetWidth; button.classList.add('wrong'); $('.word-feedback', card).textContent = 'Belum tepat. Baca kembali kalimatnya, lalu coba lagi.'; return; }
    card.dataset.done = 'true'; card.classList.add('solved'); button.classList.add('chosen');
    $$('.word-option', card).forEach(option => option.disabled = true);
    $('.word-feedback', card).textContent = `Tepat! Kalimat ini termasuk ${card.dataset.answer.toLowerCase()}.`;
    solved++; $('#structureCount').textContent = `${solved} dari ${cards.length} kalimat`; $('#structureFill').style.width = `${solved / cards.length * 100}%`;
    if (solved === cards.length) $('#structureFinish').textContent = '🎉 Selesai! Kamu sudah mengenali semua bagian teks.';
  }));
}
function kaidahInit() {
  const cards = $$('.word-card'); let solved = 0;
  cards.forEach(card => $$('.word-option', card).forEach(button => button.onclick = () => {
    if (card.dataset.done === 'true') return;
    const right = button.dataset.type === card.dataset.answer;
    if (!right) { button.classList.remove('wrong'); void button.offsetWidth; button.classList.add('wrong'); $('.word-feedback', card).textContent = 'Belum tepat, coba kategori lainnya.'; return; }
    card.dataset.done = 'true'; card.classList.add('solved'); button.classList.add('chosen');
    $$('.word-option', card).forEach(option => option.disabled = true);
    $('.word-feedback', card).textContent = 'Tepat! Bagus, lanjut ke kata berikutnya.';
    solved++; $('#wordCount').textContent = `${solved} dari ${cards.length} kata`; $('#wordFill').style.width = `${solved / cards.length * 100}%`;
    if (solved === cards.length) $('#wordFinish').textContent = '🎉 Hebat! Semua jenis kata berhasil dikenali.';
  }));
}
function writeInit() { const t = $('#tulis'); t.oninput = () => { const n = (t.value.match(/[^.!?]+[.!?]+/g) || []).length; $('#hitung').textContent = `${n} kalimat` + (n < 5 ? ' – tambah lagi (minimal 5).' : n > 7 ? ' – terlalu panjang (maksimal 7).' : ' ✅ Jumlah kalimat sudah pas!') } }
function reflInit() {
  const c = $$('.chk input');
  let confettiPlayed = false;

  c.forEach(i => i.onchange = () => {
    const p = Math.round(
      c.filter(x => x.checked).length / c.length * 100
    );

    $('#ring').style.setProperty('--p', p);
    $('#rp').textContent = p + '%';

    $('#refMsg').textContent =
      p === 100
        ? '🌟 Hebat! Kamu menguasai semua materi.'
        : p >= 50
          ? 'Bagus, terus berlatih!'
          : 'Ulangi materi yang belum kamu kuasai.';

    // Confetti saat refleksi mencapai 100%
    if (p === 100 && !confettiPlayed) {
      launchConfetti();
      confettiPlayed = true;
    }

    // Bisa memunculkan confetti lagi jika checklist diulang
    if (p < 100) {
      confettiPlayed = false;
    }
  });
} function tabInit() {
  const T = [['Indonesia memiliki beragam destinasi wisata yang menyimpan keindahan alam, nilai sejarah, serta kekayaan budaya. Setiap tempat wisata memiliki ciri khas dan daya tarik tersendiri yang dapat dikenali melalui berbagai informasi. Jakarta sebagai ibu kota Indonesia juga memiliki beragam destinasi wisata yang menarik untuk dipelajari, mulai dari Monumen Nasional (Monas), Kota Tua Jakarta, Taman Mini Indonesia Indah (TMII), Hutan Mangrove Angke Kapuk, hingga Pantai Ancol.', 'Melalui pembelajaran teks deskripsi, peserta didik diajak mengenal berbagai tempat wisata di Jakarta serta memahami informasi mengenai nama, lokasi, keadaan, ciri-ciri, dan daya tarik suatu objek. Peserta didik akan belajar menemukan informasi penting, memahami isi bacaan, mengenali struktur dan unsur kebahasaan, serta menggunakan kata-kata yang tepat untuk menggambarkan suatu tempat secara terperinci.', 'Selain melalui bacaan, pembelajaran juga dilengkapi dengan gambar, video, dan teknologi Augmented Reality (AR). Penggunaan media tersebut membantu peserta didik memperoleh gambaran yang lebih jelas mengenai objek yang sedang dipelajari. Dengan menghubungkan informasi tertulis dan visual, peserta didik diharapkan mampu mengembangkan kemampuan membaca, mengamati, memahami, serta menyampaikan informasi secara lisan maupun tulisan.'], ['Peserta didik mampu menganalisis informasi berupa gagasan, pandangan, arahan, dan pesan dari berbagai teks visual dan audiovisual untuk menemukan makna tersurat serta menginterpretasikan informasi yang diperoleh.'], ['Setelah belajar, kamu mampu: menjelaskan pengertian dan ciri teks deskripsi; mengidentifikasi objek dan informasi penting; menyusun simpulan; mengidentifikasi struktur dan unsur kebahasaan; serta menulis teks deskripsi.']];
  const f = i => { $$('#tabs button').forEach(b => b.classList.toggle('on', +b.dataset.t === i)); $('#tabBody').innerHTML = kartu('', T[i].map(p => `<p>${p}</p>`).join('')); revealContent($('#tabBody')) }; f(0); $$('#tabs button').forEach(b => b.onclick = () => f(+b.dataset.t))
}
function roadInit() {
  const L = [['Pendahuluan', 3], ['Unit 1 – Monas', 5], ['Unit 2 – Kota Tua & TMII', 9], ['Unit 3 – Hutan Mangrove', 17], ['Unit 4 – Pantai Ancol & AR', 22], ['Daftar Pustaka', P.findIndex(p => p.t === 'Daftar Pustaka')]];
  $('#roadList').innerHTML = L.map(([t, i], n) => `<li><button data-go="${i}" class="${seen.has(i) ? 'done' : ''}"><span class="badge">${n + 1}</span><span>${t}</span></button></li>`).join('')
}
function launchConfetti() {
  if (typeof confetti !== 'function') return;

  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.65 },
    colors: ['#FF9F1C', '#FFD166', '#06D6A0', '#4D96FF', '#FF6B9A']
  });

  setTimeout(() => {
    confetti({
      particleCount: 70,
      angle: 60,
      spread: 65,
      origin: { x: 0 }
    });

    confetti({
      particleCount: 70,
      angle: 120,
      spread: 65,
      origin: { x: 1 }
    });
  }, 250);
}

/* ===== NAVIGASI ===== */
let cur = 0; const seen = new Set(); const app = $('#app'), scr = $('#screen');
const motionObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('motion-visible');
    motionObserver.unobserve(entry.target);
  }), { root: scr, rootMargin: '0px 0px -6% 0px', threshold: .08 })
  : null;
function revealContent(root = scr) {
  const targets = $$('.title, .hero, .card, .grid2 > *, .tabs, .word-card, .profile-card, .summary-item, .monas-recap-item, .road li, .extra-tile, .extra-callout', root);
  targets.forEach((element, index) => {
    element.classList.add('motion-item');
    element.style.setProperty('--motion-order', Math.min(index, 7));
    if (motionObserver) motionObserver.observe(element);
    else element.classList.add('motion-visible');
  });
}
function go(i) {
  cur = Math.max(0, Math.min(P.length - 1, i)); const p = P[cur]; seen.add(cur);
  app.dataset.theme = p.theme; scr.innerHTML = `<section class="scr">${p.html}</section>`; scr.scrollTop = 0; p.init && p.init(); revealContent();
  const pct = Math.round(seen.size / P.length * 100); $('#progFill').style.width = pct + '%'; $('#progTxt').textContent = pct + '%';
  $('#pageNo').textContent = `${cur + 1} / ${P.length}`; $('#btnPrev').disabled = cur === 0; $('#btnNext').disabled = cur === P.length - 1; closeDrawer();
}
function closeDrawer() { $('#drawer').classList.remove('open'); $('#scrim').classList.remove('open') }
$('#btnPrev').onclick = () => go(cur - 1); $('#btnNext').onclick = () => go(cur + 1);
$('#btnMenu').onclick = () => { $('#drawer').classList.add('open'); $('#scrim').classList.add('open') }; $('#scrim').onclick = closeDrawer;
$('#toc').innerHTML = P.map((p, i) => `<li><button data-go="${i}">${p.t}</button></li>`).join('');
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(+g.dataset.go) });
document.addEventListener('keydown', e => { if (e.target.matches('input,textarea,select')) return; if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1) });
go(0);

function fmt(p, u) {
  if (p.startsWith('## ')) return `<h3 class="sub">${p.slice(3)}</h3>`;
  const t = u.kata.map(k => k[0]).sort((a, b) => b.length - a.length), esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (p.includes('<mark')) return `<p>${p}</p>`;
  const re = new RegExp('(' + t.map(esc).join('|') + ')', 'gi');
  return `<p>${p.replace(re, m => `<mark class="kw" data-k="${t.find(x => x.toLowerCase() === m.toLowerCase())}">${m}</mark>`)}</p>`
}
