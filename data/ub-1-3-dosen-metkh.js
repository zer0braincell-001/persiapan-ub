/* Bank soal Blok 1.3 — MATERI DOSEN: Metabolisme Karbohidrat (Jarot Subandono, FK UNS 2026), 39 slide. 85 soal.
   Disusun sendiri dari teks shape + notes + render slide (gambar Harper). Bukan naskah asli; kunci dari analisis PPT.
   Butir UB asli ditandai [UB asli · UB 1.3 #n]: #4, #56, #75, #76 (n 62–85 ditambahkan 1 Des 2026).
   Kesalahan slide (Krebs: fumarat terlewat, OAA "menjadi asetil-KoA", fungsi glukoneogenesis di slide Krebs;
   batas gula darah) ditandai **Catatan:** di rationale. Catatan baru: batang UB #56 kating menulis "perubahan genetik"
   (dirapikan jadi perubahan ekspresi gen; opsi disusun sendiri); UB #75 dirujuk kating ke PPT asistensi, opsi asli hanya dua.
   #38: teks pengecoh "Vitamin B12" diganti "Kobalamin (vitamin B12)" (prefiks "Vitamin B1"); indeks kunci tidak berubah.
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }.
   Markup **tebal** saja (bukan HTML). Nomor n jangan diubah: progres localStorage dikunci per n. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-metkh"] = [
 {
  "n": 1,
  "modul": "Biokimia · Nutrigenomik & Nutrigenetik",
  "q": "Ilmu yang mempelajari bagaimana zat gizi memengaruhi ekspresi gen disebut…",
  "opsi": [
   "Nutrigenetik",
   "Nutrigenomik",
   "Epidemiologi gizi",
   "Proteomik",
   "Farmakogenomik"
  ],
  "kunciIndex": 1,
  "kunci": "Nutrigenomik",
  "rationale": "Slide: nutrigenomik = nutrisi → gen (efek makanan pada aktivitas dan regulasi gen). Nutrigenetik arahnya terbalik.  —  **Diskriminator:** arah panah: nutrisi → gen = nutri-**genomik**; gen → respons nutrisi = nutri-**genetik**.",
  "grup": "Nutrigenomik & Nutrigenetik",
  "bahas": "Slide: nutrigenomik = nutrisi → gen (efek makanan pada aktivitas dan regulasi gen). Nutrigenetik arahnya terbalik.",
  "diskriminator": "arah panah: nutrisi → gen = nutri-**genomik**; gen → respons nutrisi = nutri-**genetik**.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Biokimia · Nutrigenomik & Nutrigenetik",
  "q": "Studi bahwa variasi gen LCT menentukan apakah seseorang toleran terhadap laktosa merupakan contoh…",
  "opsi": [
   "Transkriptomik",
   "Epigenetik lingkungan",
   "Nutrigenomik",
   "Metabolomik",
   "Nutrigenetik"
  ],
  "kunciIndex": 4,
  "kunci": "Nutrigenetik",
  "rationale": "Slide contoh penelitian: gen LCT dan toleransi laktosa = nutrigenetik, karena yang dilihat variasi genetik individu yang menentukan respons terhadap makanan.  —  **Diskriminator:** yang berbeda antarorang adalah GEN-nya (genotipe LCT) → nutrigenetik.",
  "grup": "Nutrigenomik & Nutrigenetik",
  "bahas": "Slide contoh penelitian: gen LCT dan toleransi laktosa = nutrigenetik, karena yang dilihat variasi genetik individu yang menentukan respons terhadap makanan.",
  "diskriminator": "yang berbeda antarorang adalah GEN-nya (genotipe LCT) → nutrigenetik.",
  "level": "medium"
 },
 {
  "n": 3,
  "modul": "Biokimia · Nutrigenomik & Nutrigenetik",
  "q": "Studi asam lemak omega-3 yang mengaktifkan gen anti-inflamasi merupakan contoh…",
  "opsi": [
   "Farmakogenetik",
   "Nutrigenomik",
   "Nutrigenetik",
   "Analisis SNP",
   "Genotyping"
  ],
  "kunciIndex": 1,
  "kunci": "Nutrigenomik",
  "rationale": "Slide: omega-3 mengaktifkan gen anti-inflamasi = zat gizi mengubah ekspresi gen = nutrigenomik.  —  **Diskriminator:** zat gizinya yang bekerja pada gen → nutrigenomik.",
  "grup": "Nutrigenomik & Nutrigenetik",
  "bahas": "Slide: omega-3 mengaktifkan gen anti-inflamasi = zat gizi mengubah ekspresi gen = nutrigenomik.",
  "diskriminator": "zat gizinya yang bekerja pada gen → nutrigenomik.",
  "level": "medium"
 },
 {
  "n": 4,
  "modul": "Biokimia · Nutrigenomik & Nutrigenetik",
  "q": "Teknologi yang khas untuk nutrigenetik menurut slide adalah…",
  "opsi": [
   "Kalorimetri",
   "Metabolomik",
   "Genotyping dan analisis SNP",
   "Transkriptomik dan proteomik",
   "Imunohistokimia"
  ],
  "kunciIndex": 2,
  "kunci": "Genotyping dan analisis SNP",
  "rationale": "Tabel slide: nutrigenomik memakai transcriptomics, proteomics, metabolomics; nutrigenetik memakai analisis DNA, genotyping, SNP analysis.  —  **Diskriminator:** nutrigenetik membaca VARIASI DNA (SNP); nutrigenomik membaca PRODUK ekspresi (RNA, protein, metabolit).",
  "grup": "Nutrigenomik & Nutrigenetik",
  "bahas": "Tabel slide: nutrigenomik memakai transcriptomics, proteomics, metabolomics; nutrigenetik memakai analisis DNA, genotyping, SNP analysis.",
  "diskriminator": "nutrigenetik membaca VARIASI DNA (SNP); nutrigenomik membaca PRODUK ekspresi (RNA, protein, metabolit).",
  "level": "easy"
 },
 {
  "n": 5,
  "modul": "Biokimia · Nutrigenomik & Nutrigenetik",
  "q": "Hasil aplikasi nutrigenetik yang paling tepat adalah…",
  "opsi": [
   "Rekomendasi gizi umum berbasis pemahaman ekspresi gen",
   "Standar fortifikasi pangan",
   "Daftar angka kecukupan gizi nasional",
   "Rekomendasi gizi spesifik per individu berdasarkan genotipe",
   "Pedoman diet untuk seluruh populasi"
  ],
  "kunciIndex": 3,
  "kunci": "Rekomendasi gizi spesifik per individu berdasarkan genotipe",
  "rationale": "Tabel slide: nutrigenomik → rekomendasi gizi UMUM; nutrigenetik → rekomendasi SPESIFIK per individu berdasar genotipe (personal, klinis).  —  **Diskriminator:** genotipe tiap orang beda → hasilnya personal; nutrigenomik bersifat mekanistik → hasil umum.",
  "grup": "Nutrigenomik & Nutrigenetik",
  "bahas": "Tabel slide: nutrigenomik → rekomendasi gizi UMUM; nutrigenetik → rekomendasi SPESIFIK per individu berdasar genotipe (personal, klinis).",
  "diskriminator": "genotipe tiap orang beda → hasilnya personal; nutrigenomik bersifat mekanistik → hasil umum.",
  "level": "easy"
 },
 {
  "n": 6,
  "modul": "Biokimia · Nutrigenomik & Nutrigenetik",
  "q": "Pendekatan nutrigenomik digambarkan slide sebagai…",
  "opsi": [
   "Klinis-terapeutik: penentuan dosis diet untuk pasien rawat inap",
   "Personal dan klinis: perbedaan kebutuhan nutrisi antarindividu berdasarkan genotipe",
   "Mekanistik dan molekuler: efek nutrisi pada transkripsi, translasi, dan regulasi gen",
   "Genetik populasi: frekuensi SNP pada kelompok etnis tertentu",
   "Epidemiologis: hubungan pola makan dengan prevalensi penyakit di populasi"
  ],
  "kunciIndex": 2,
  "kunci": "Mekanistik dan molekuler: efek nutrisi pada transkripsi, translasi, dan regulasi gen",
  "rationale": "Slide: nutrigenomik lebih mekanistik/molekuler; nutrigenetik lebih personal/klinis.  —  **Diskriminator:** genomik = mekanisme; genetik = individu.",
  "grup": "Nutrigenomik & Nutrigenetik",
  "bahas": "Slide: nutrigenomik lebih mekanistik/molekuler; nutrigenetik lebih personal/klinis.",
  "diskriminator": "genomik = mekanisme; genetik = individu.",
  "level": "easy"
 },
 {
  "n": 7,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Pada tahap II katabolisme nutrien penghasil energi, unit pembangun diuraikan menjadi produk umum, yaitu…",
  "opsi": [
   "Glukosa",
   "Oksaloasetat",
   "CO2 dan H2O",
   "Piruvat",
   "Asetil-KoA"
  ],
  "kunciIndex": 4,
  "kunci": "Asetil-KoA",
  "rationale": "Gambar tiga tahap katabolisme: tahap I makromolekul → unit pembangun; tahap II → produk degradasi umum asetil-KoA; tahap III siklus asam sitrat → produk akhir.  —  **Diskriminator:** 'produk UMUM' = titik temu karbohidrat, lemak, protein = asetil-KoA (piruvat hanya dari glukosa dan sebagian asam amino).",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Gambar tiga tahap katabolisme: tahap I makromolekul → unit pembangun; tahap II → produk degradasi umum asetil-KoA; tahap III siklus asam sitrat → produk akhir.",
  "diskriminator": "'produk UMUM' = titik temu karbohidrat, lemak, protein = asetil-KoA (piruvat hanya dari glukosa dan sebagian asam amino).",
  "level": "easy"
 },
 {
  "n": 8,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Tiga produk akhir utama tahap III katabolisme pada gambar slide adalah…",
  "opsi": [
   "Urea, asam urat, dan kreatinin",
   "ATP, NADH, dan FADH2",
   "Asetil-KoA, piruvat, dan laktat",
   "CO2, H2O, dan NH3",
   "Glukosa, asam lemak, dan asam amino"
  ],
  "kunciIndex": 3,
  "kunci": "CO2, H2O, dan NH3",
  "rationale": "Gambar slide: tahap III berujung pada NH3, H2O, CO2 sebagai produk akhir katabolisme yang sederhana dan berukuran kecil.  —  **Diskriminator:** produk akhir = molekul kecil buangan; NH3 datang dari gugus amino protein.",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Gambar slide: tahap III berujung pada NH3, H2O, CO2 sebagai produk akhir katabolisme yang sederhana dan berukuran kecil.",
  "diskriminator": "produk akhir = molekul kecil buangan; NH3 datang dari gugus amino protein.",
  "level": "medium"
 },
 {
  "n": 9,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Disakarida yang tersusun dari glukosa dan galaktosa adalah…",
  "opsi": [
   "Sukrosa (gula tebu/pasir)",
   "Laktosa (gula susu)",
   "Maltosa (gula malt)",
   "Trehalosa",
   "Selobiosa"
  ],
  "kunciIndex": 1,
  "kunci": "Laktosa (gula susu)",
  "rationale": "Laktosa = glukosa + galaktosa; sukrosa = glukosa + fruktosa; maltosa = glukosa + glukosa.  —  **Diskriminator:** **ga**laktosa ada di laktosa (susu, 'galacto' = susu).",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Laktosa = glukosa + galaktosa; sukrosa = glukosa + fruktosa; maltosa = glukosa + glukosa.",
  "diskriminator": "**ga**laktosa ada di laktosa (susu, 'galacto' = susu).",
  "level": "easy"
 },
 {
  "n": 10,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Sukrosa dihidrolisis menjadi…",
  "opsi": [
   "Glukosa dan fruktosa",
   "Dua molekul glukosa",
   "Fruktosa dan galaktosa",
   "Glukosa dan galaktosa",
   "Glukosa dan ribosa"
  ],
  "kunciIndex": 0,
  "kunci": "Glukosa dan fruktosa",
  "rationale": "Sukrosa (gula tebu/pasir) = glukosa + fruktosa. Enzim brush border sukrase memecahnya.  —  **Diskriminator:** satu-satunya disakarida umum yang membawa fruktosa adalah sukrosa.",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Sukrosa (gula tebu/pasir) = glukosa + fruktosa. Enzim brush border sukrase memecahnya.",
  "diskriminator": "satu-satunya disakarida umum yang membawa fruktosa adalah sukrosa.",
  "level": "easy"
 },
 {
  "n": 11,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Maltosa tersusun atas…",
  "opsi": [
   "Dua molekul glukosa",
   "Galaktosa dan fruktosa",
   "Dua molekul fruktosa",
   "Glukosa dan fruktosa",
   "Glukosa dan galaktosa"
  ],
  "kunciIndex": 0,
  "kunci": "Dua molekul glukosa",
  "rationale": "Maltosa (gula malt) = glukosa + glukosa, hasil kerja amilase pada amilum.  —  **Diskriminator:** maltosa adalah 'potongan' amilum → isinya glukosa semua.",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Maltosa (gula malt) = glukosa + glukosa, hasil kerja amilase pada amilum.",
  "diskriminator": "maltosa adalah 'potongan' amilum → isinya glukosa semua.",
  "level": "easy"
 },
 {
  "n": 12,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Contoh polisakarida yang disebut slide adalah…",
  "opsi": [
   "Maltosa dan maltotriosa",
   "Amilum dan selulosa",
   "Galaktosa dan ribosa",
   "Laktosa dan sukrosa",
   "Glukosa dan fruktosa"
  ],
  "kunciIndex": 1,
  "kunci": "Amilum dan selulosa",
  "rationale": "Slide Polisakarida: amilum, selulosa. Laktosa/sukrosa/maltosa = disakarida; glukosa/fruktosa/galaktosa = monosakarida.  —  **Diskriminator:** poli = banyak unit; disakarida hanya dua.",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Slide Polisakarida: amilum, selulosa. Laktosa/sukrosa/maltosa = disakarida; glukosa/fruktosa/galaktosa = monosakarida.",
  "diskriminator": "poli = banyak unit; disakarida hanya dua.",
  "level": "easy"
 },
 {
  "n": 13,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Monosakarida yang disebut slide sebagai sumber energi bagi sel otak dan sel otot adalah…",
  "opsi": [
   "Ribosa",
   "Laktosa",
   "Glukosa",
   "Fruktosa",
   "Galaktosa"
  ],
  "kunciIndex": 2,
  "kunci": "Glukosa",
  "rationale": "Slide Monosakarida: glukosa, fruktosa, galaktosa; glukosa sumber energi sel otak dan sel otot.  —  **Diskriminator:** laktosa disakarida, bukan monosakarida — buang dulu yang salah kelas.",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Slide Monosakarida: glukosa, fruktosa, galaktosa; glukosa sumber energi sel otak dan sel otot.",
  "diskriminator": "laktosa disakarida, bukan monosakarida — buang dulu yang salah kelas.",
  "level": "easy"
 },
 {
  "n": 14,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Katabolisme berbeda dari anabolisme karena katabolisme…",
  "opsi": [
   "Tidak melibatkan enzim",
   "Hanya terjadi di sitoplasma",
   "Hanya terjadi saat puasa",
   "Menyusun molekul kecil menjadi makromolekul dengan memakai ATP",
   "Memecah molekul besar menjadi kecil dan menghasilkan energi (ATP)"
  ],
  "kunciIndex": 4,
  "kunci": "Memecah molekul besar menjadi kecil dan menghasilkan energi (ATP)",
  "rationale": "Slide relasi lintas katabolik–anabolik: katabolisme menghasilkan energi kimia (ATP), anabolisme (biosintesis) memakainya untuk membangun makromolekul.  —  **Diskriminator:** kata-bolisme = turun/memecah (lepas energi); ana-bolisme = naik/membangun (pakai energi).",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Slide relasi lintas katabolik–anabolik: katabolisme menghasilkan energi kimia (ATP), anabolisme (biosintesis) memakainya untuk membangun makromolekul.",
  "diskriminator": "kata-bolisme = turun/memecah (lepas energi); ana-bolisme = naik/membangun (pakai energi).",
  "level": "medium"
 },
 {
  "n": 15,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Glikolisis adalah perubahan…",
  "opsi": [
   "Glukosa menjadi piruvat",
   "Glikogen menjadi glukosa",
   "Glukosa menjadi glikogen",
   "Laktat menjadi glukosa",
   "Asetil-KoA menjadi sitrat"
  ],
  "kunciIndex": 0,
  "kunci": "Glukosa menjadi piruvat",
  "rationale": "Slide: glikolisis = glukosa → piruvat; glikogenesis = glukosa → glikogen; glikogenolisis = glikogen → glukosa.  —  **Diskriminator:** -lisis = memecah; glikolisis memecah glukosa itu sendiri.",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Slide: glikolisis = glukosa → piruvat; glikogenesis = glukosa → glikogen; glikogenolisis = glikogen → glukosa.",
  "diskriminator": "-lisis = memecah; glikolisis memecah glukosa itu sendiri.",
  "level": "easy"
 },
 {
  "n": 16,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Proses yang diibaratkan slide sebagai 'menabung/nyelengi' adalah…",
  "opsi": [
   "Siklus Krebs",
   "Glukoneogenesis",
   "Glikogenesis",
   "Glikogenolisis",
   "Glikolisis"
  ],
  "kunciIndex": 2,
  "kunci": "Glikogenesis",
  "rationale": "Glikogenesis = glukosa → glikogen sebagai cadangan energi (menabung). Glikogenolisis = 'mecah celengan'.  —  **Diskriminator:** -genesis = membuat (menabung glikogen); glikogeno-lisis = membongkar tabungan.",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Glikogenesis = glukosa → glikogen sebagai cadangan energi (menabung). Glikogenolisis = 'mecah celengan'.",
  "diskriminator": "-genesis = membuat (menabung glikogen); glikogeno-lisis = membongkar tabungan.",
  "level": "easy"
 },
 {
  "n": 17,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Cadangan energi hasil glikogenesis disimpan terutama di…",
  "opsi": [
   "Jaringan adiposa subkutan dan viseral",
   "Otak",
   "Ginjal dan paru",
   "Eritrosit",
   "Hati dan otot rangka"
  ],
  "kunciIndex": 4,
  "kunci": "Hati dan otot rangka",
  "rationale": "Glikogen disimpan terutama di hati dan otot (pertanyaan slide 'disimpan di mana?'). Adiposa menyimpan trigliserida, bukan glikogen.  —  **Diskriminator:** cadangan KH = glikogen (hati, otot); cadangan lemak = trigliserida (adiposa).",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Glikogen disimpan terutama di hati dan otot (pertanyaan slide 'disimpan di mana?'). Adiposa menyimpan trigliserida, bukan glikogen.",
  "diskriminator": "cadangan KH = glikogen (hati, otot); cadangan lemak = trigliserida (adiposa).",
  "level": "medium"
 },
 {
  "n": 18,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Contoh keadaan yang disebut slide ketika glikogenolisis meningkat adalah…",
  "opsi": [
   "Saat kadar insulin tinggi",
   "Puasa",
   "Saat tidur setelah makan",
   "Sesaat setelah makan besar",
   "Saat minum larutan gula"
  ],
  "kunciIndex": 1,
  "kunci": "Puasa",
  "rationale": "Slide: glikogenolisis = 'mecah celengan', contoh saat puasa — glukosa darah dipertahankan dari cadangan glikogen.  —  **Diskriminator:** insulin tinggi = keadaan kenyang = menabung, bukan membongkar.",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Slide: glikogenolisis = 'mecah celengan', contoh saat puasa — glukosa darah dipertahankan dari cadangan glikogen.",
  "diskriminator": "insulin tinggi = keadaan kenyang = menabung, bukan membongkar.",
  "level": "easy"
 },
 {
  "n": 19,
  "modul": "Biokimia · Klasifikasi & Jalur Karbohidrat",
  "q": "Glukoneogenesis adalah…",
  "opsi": [
   "Penyimpanan kelebihan glukosa sebagai glikogen",
   "Pembentukan glukosa baru dari senyawa non-karbohidrat",
   "Pemecahan glikogen hati menjadi glukosa bebas",
   "Oksidasi asetil-KoA menjadi CO2 di mitokondria",
   "Pemecahan glukosa menjadi dua molekul piruvat"
  ],
  "kunciIndex": 1,
  "kunci": "Pembentukan glukosa baru dari senyawa non-karbohidrat",
  "rationale": "Slide: glukoneogenesis = perubahan kelompok protein dan lemak menjadi glukosa.  —  **Diskriminator:** gluko-**neo**-genesis = membuat glukosa BARU dari bahan non-KH; glikogenolisis bahannya glikogen (sudah KH).",
  "grup": "Klasifikasi & Jalur Karbohidrat",
  "bahas": "Slide: glukoneogenesis = perubahan kelompok protein dan lemak menjadi glukosa.",
  "diskriminator": "gluko-**neo**-genesis = membuat glukosa BARU dari bahan non-KH; glikogenolisis bahannya glikogen (sudah KH).",
  "level": "easy"
 },
 {
  "n": 20,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Dalam siklus glukosa-alanin, alanin di otot disintesis dengan cara…",
  "opsi": [
   "Reduksi piruvat menjadi laktat oleh LDH",
   "Hidrolisis protein otot menjadi asam amino bebas",
   "Deaminasi oksidatif glutamat di mitokondria otot",
   "Transaminasi piruvat yang berasal dari glukosa",
   "Karboksilasi piruvat menjadi oksaloasetat"
  ],
  "kunciIndex": 3,
  "kunci": "Transaminasi piruvat yang berasal dari glukosa",
  "rationale": "Slide: alanin disintesis di otot melalui transaminasi piruvat (dari glukosa), dilepas ke darah, diambil hati, kerangka karbonnya dijadikan glukosa lagi.  —  **Diskriminator:** piruvat + gugus amino = alanin (keduanya 3C); itulah sebabnya alanin mudah balik jadi glukosa.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Slide: alanin disintesis di otot melalui transaminasi piruvat (dari glukosa), dilepas ke darah, diambil hati, kerangka karbonnya dijadikan glukosa lagi.",
  "diskriminator": "piruvat + gugus amino = alanin (keduanya 3C); itulah sebabnya alanin mudah balik jadi glukosa.",
  "level": "medium"
 },
 {
  "n": 21,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Organ yang mengubah kerangka karbon alanin kembali menjadi glukosa pada siklus glukosa-alanin adalah…",
  "opsi": [
   "Hati",
   "Usus halus",
   "Ginjal",
   "Otot rangka",
   "Otak"
  ],
  "kunciIndex": 0,
  "kunci": "Hati",
  "rationale": "Alanin dari otot → darah → hati; di hati karbonnya diubah jadi glukosa dan dilepas lagi untuk otot.  —  **Diskriminator:** otot MEMBUAT alanin, hati MEMBUAT glukosa — siklusnya antar-organ.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Alanin dari otot → darah → hati; di hati karbonnya diubah jadi glukosa dan dilepas lagi untuk otot.",
  "diskriminator": "otot MEMBUAT alanin, hati MEMBUAT glukosa — siklusnya antar-organ.",
  "level": "easy"
 },
 {
  "n": 22,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Alanin digolongkan sebagai asam amino…",
  "opsi": [
   "Aromatik",
   "Glukogenik",
   "Esensial",
   "Bersulfur",
   "Ketogenik murni"
  ],
  "kunciIndex": 1,
  "kunci": "Glukogenik",
  "rationale": "Slide: alanin termasuk asam amino glikogenik, prazat glukosa dari protein yang paling penting.  —  **Diskriminator:** glukogenik = kerangkanya bisa jadi glukosa; ketogenik = jadi badan keton/asetil-KoA.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Slide: alanin termasuk asam amino glikogenik, prazat glukosa dari protein yang paling penting.",
  "diskriminator": "glukogenik = kerangkanya bisa jadi glukosa; ketogenik = jadi badan keton/asetil-KoA.",
  "level": "easy"
 },
 {
  "n": 23,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Menurut slide, saturasi glukoneogenesis hati dari alanin baru tercapai pada konsentrasi alanin sekitar…",
  "opsi": [
   "0,9 mmol/L, setara kadar fisiologis",
   "9 mmol/L, sekitar 20–30 kali kadar fisiologis",
   "Tidak ada titik saturasi",
   "2 mmol/L, dua kali kadar fisiologis",
   "90 mmol/L, ratusan kali kadar fisiologis"
  ],
  "kunciIndex": 1,
  "kunci": "9 mmol/L, sekitar 20–30 kali kadar fisiologis",
  "rationale": "Slide (Harper): kemampuan hati sangat besar; saturasi baru setelah alanin ±9 mmol/L, yaitu 20–30 kali kadar fisiologisnya.  —  **Diskriminator:** pesannya: kapasitas hati jauh di atas kebutuhan normal.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Slide (Harper): kemampuan hati sangat besar; saturasi baru setelah alanin ±9 mmol/L, yaitu 20–30 kali kadar fisiologisnya.",
  "diskriminator": "pesannya: kapasitas hati jauh di atas kebutuhan normal.",
  "level": "easy"
 },
 {
  "n": 24,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Organ utama glukoneogenesis terutama saat puasa pendek adalah…",
  "opsi": [
   "Jaringan adiposa",
   "Otot rangka",
   "Ginjal",
   "Otak",
   "Hati"
  ],
  "kunciIndex": 4,
  "kunci": "Hati",
  "rationale": "Tabel slide: hati = organ utama glukoneogenesis terutama saat puasa pendek; ginjal mendukung terutama saat puasa lama/stres.  —  **Diskriminator:** pendek → hati; lama/stres → ginjal ikut naik.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Tabel slide: hati = organ utama glukoneogenesis terutama saat puasa pendek; ginjal mendukung terutama saat puasa lama/stres.",
  "diskriminator": "pendek → hati; lama/stres → ginjal ikut naik.",
  "level": "easy"
 },
 {
  "n": 25,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Prekursor utama glukoneogenesis di ginjal menurut tabel slide adalah…",
  "opsi": [
   "Asetil-KoA dan laktat",
   "Gliserol dan propionat",
   "Glutamin (asam amino) dan laktat",
   "Asam lemak rantai genap dan badan keton",
   "Asam lemak dan gliserol"
  ],
  "kunciIndex": 2,
  "kunci": "Glutamin (asam amino) dan laktat",
  "rationale": "Tabel: ginjal → asam amino (glutamin), laktat; hati → laktat, gliserol, asam amino, propionat.  —  **Diskriminator:** glutamin = penanda khas glukoneogenesis ginjal (sekaligus sumber NH3 untuk asam-basa, cocok dengan regulasi pH di tabel).",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Tabel: ginjal → asam amino (glutamin), laktat; hati → laktat, gliserol, asam amino, propionat.",
  "diskriminator": "glutamin = penanda khas glukoneogenesis ginjal (sekaligus sumber NH3 untuk asam-basa, cocok dengan regulasi pH di tabel).",
  "level": "medium"
 },
 {
  "n": 26,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Regulasi hormonal glukoneogenesis hati menurut tabel slide adalah…",
  "opsi": [
   "Glukagon (+), kortisol (+), insulin (−)",
   "Insulin (+), kortisol (+), glukagon (−)",
   "Glukagon (−), kortisol (−), insulin (+)",
   "Insulin (+), glukagon (−), kortisol (−)",
   "Glukagon (+), insulin (+), kortisol (−)"
  ],
  "kunciIndex": 0,
  "kunci": "Glukagon (+), kortisol (+), insulin (−)",
  "rationale": "Tabel slide: hati — glukagon (+), kortisol (+), insulin (−). Ginjal — glukagon (+), insulin (−), pH asam-basa.  —  **Diskriminator:** glukoneogenesis = respons lapar/stres → hormon katabolik (+), insulin (hormon kenyang) (−).",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Tabel slide: hati — glukagon (+), kortisol (+), insulin (−). Ginjal — glukagon (+), insulin (−), pH asam-basa.",
  "diskriminator": "glukoneogenesis = respons lapar/stres → hormon katabolik (+), insulin (hormon kenyang) (−).",
  "level": "medium"
 },
 {
  "n": 27,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Yang BUKAN prekursor glukoneogenesis menurut slide adalah…",
  "opsi": [
   "Asetil-KoA",
   "Laktat",
   "Asam amino glukogenik",
   "Propionat",
   "Gliserol"
  ],
  "kunciIndex": 0,
  "kunci": "Asetil-KoA",
  "rationale": "Slide: prekursor = asam amino glukogenik, laktat (otot, eritrosit), gliserol (trigliserida), propionat. Asetil-KoA tidak ada di daftar; piruvat → asetil-KoA tidak dapat dibalik sehingga asetil-KoA tidak menghasilkan glukosa netto.  —  **Diskriminator:** dari lemak, yang bisa jadi glukosa hanya GLISEROL (dan propionat dari asam lemak rantai ganjil), bukan rantai asam lemak genapnya.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Slide: prekursor = asam amino glukogenik, laktat (otot, eritrosit), gliserol (trigliserida), propionat. Asetil-KoA tidak ada di daftar; piruvat → asetil-KoA tidak dapat dibalik sehingga asetil-KoA tidak menghasilkan glukosa netto.",
  "diskriminator": "dari lemak, yang bisa jadi glukosa hanya GLISEROL (dan propionat dari asam lemak rantai ganjil), bukan rantai asam lemak genapnya.",
  "level": "medium"
 },
 {
  "n": 28,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Laktat sebagai prekursor glukoneogenesis berasal terutama dari…",
  "opsi": [
   "Pemecahan protein otot",
   "Fermentasi bakteri kolon",
   "Oksidasi asam lemak di hati",
   "Pemecahan trigliserida di jaringan adiposa",
   "Metabolisme anaerob di otot dan eritrosit"
  ],
  "kunciIndex": 4,
  "kunci": "Metabolisme anaerob di otot dan eritrosit",
  "rationale": "Slide: laktat = hasil metabolisme anaerobik, misal dari otot dan eritrosit. Gliserol dari trigliserida; asam amino dari protein.  —  **Diskriminator:** eritrosit tanpa mitokondria → selalu menghasilkan laktat.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Slide: laktat = hasil metabolisme anaerobik, misal dari otot dan eritrosit. Gliserol dari trigliserida; asam amino dari protein.",
  "diskriminator": "eritrosit tanpa mitokondria → selalu menghasilkan laktat.",
  "level": "medium"
 },
 {
  "n": 29,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Lokasi seluler glukoneogenesis di hepatosit menurut tabel slide adalah…",
  "opsi": [
   "Mitokondria dan sitoplasma",
   "Retikulum endoplasma kasar",
   "Hanya retikulum endoplasma kasar hepatosit",
   "Hanya mitokondria",
   "Hanya sitoplasma"
  ],
  "kunciIndex": 0,
  "kunci": "Mitokondria dan sitoplasma",
  "rationale": "Tabel slide: hati → mitokondria & sitoplasma hepatosit; ginjal → korteks ginjal, mitokondria & sitoplasma.  —  **Diskriminator:** glukoneogenesis jalur dua kompartemen (langkah piruvat → oksaloasetat di mitokondria).",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Tabel slide: hati → mitokondria & sitoplasma hepatosit; ginjal → korteks ginjal, mitokondria & sitoplasma.",
  "diskriminator": "glukoneogenesis jalur dua kompartemen (langkah piruvat → oksaloasetat di mitokondria).",
  "level": "medium"
 },
 {
  "n": 30,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Gliserol sebagai prekursor glukoneogenesis berasal dari…",
  "opsi": [
   "Pemecahan glikogen",
   "Glikolisis anaerob",
   "Pemecahan trigliserida",
   "Transaminasi piruvat",
   "Hidrolisis fosfolipid membran"
  ],
  "kunciIndex": 2,
  "kunci": "Pemecahan trigliserida",
  "rationale": "Slide: gliserol (dari pemecahan trigliserida/lemak).  —  **Diskriminator:** trigliserida = gliserol + 3 asam lemak; hanya gliserolnya yang glukogenik.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Slide: gliserol (dari pemecahan trigliserida/lemak).",
  "diskriminator": "trigliserida = gliserol + 3 asam lemak; hanya gliserolnya yang glukogenik.",
  "level": "easy"
 },
 {
  "n": 31,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Siklus Krebs berlangsung di…",
  "opsi": [
   "Retikulum endoplasma",
   "Mitokondria",
   "Nukleus",
   "Sitoplasma",
   "Lisosom"
  ],
  "kunciIndex": 1,
  "kunci": "Mitokondria",
  "rationale": "Slide Siklus Asam Sitrat: di mitokondria.  —  **Diskriminator:** glikolisis di sitoplasma, Krebs di mitokondria — pasangan yang sering dibalik di opsi.",
  "grup": "Siklus Krebs",
  "bahas": "Slide Siklus Asam Sitrat: di mitokondria.",
  "diskriminator": "glikolisis di sitoplasma, Krebs di mitokondria — pasangan yang sering dibalik di opsi.",
  "level": "easy"
 },
 {
  "n": 32,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Nama lain siklus Krebs adalah…",
  "opsi": [
   "Siklus urea",
   "Siklus glukosa-alanin",
   "Siklus Cori",
   "Jalur pentosa fosfat",
   "Siklus asam sitrat"
  ],
  "kunciIndex": 4,
  "kunci": "Siklus asam sitrat",
  "rationale": "Slide: nama lain siklus Krebs = siklus asam sitrat (The Citric Acid Cycle), juga disebut siklus asam trikarboksilat.  —  **Diskriminator:** senyawa pertama yang terbentuk = sitrat → namanya.",
  "grup": "Siklus Krebs",
  "bahas": "Slide: nama lain siklus Krebs = siklus asam sitrat (The Citric Acid Cycle), juga disebut siklus asam trikarboksilat.",
  "diskriminator": "senyawa pertama yang terbentuk = sitrat → namanya.",
  "level": "easy"
 },
 {
  "n": 33,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Sebelum masuk siklus Krebs, karbohidrat, lemak, dan protein harus diubah dulu menjadi…",
  "opsi": [
   "Asetil-KoA",
   "Piruvat",
   "Suksinil-KoA",
   "Glukosa",
   "Oksaloasetat"
  ],
  "kunciIndex": 0,
  "kunci": "Asetil-KoA",
  "rationale": "Slide: ketiganya sebelum masuk siklus Krebs harus diubah menjadi asetil-KoA (produk umum).  —  **Diskriminator:** pintu masuk Krebs = asetil-KoA; glukosa hanya jalur KH.",
  "grup": "Siklus Krebs",
  "bahas": "Slide: ketiganya sebelum masuk siklus Krebs harus diubah menjadi asetil-KoA (produk umum).",
  "diskriminator": "pintu masuk Krebs = asetil-KoA; glukosa hanya jalur KH.",
  "level": "easy"
 },
 {
  "n": 34,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Fluoroasetat menghambat siklus Krebs pada enzim…",
  "opsi": [
   "Akonitase",
   "Alfa-ketoglutarat dehidrogenase",
   "Malat dehidrogenase",
   "Suksinat dehidrogenase",
   "Sitrat sintase"
  ],
  "kunciIndex": 0,
  "kunci": "Akonitase",
  "rationale": "Slide 'yang mengganggu': fluoroasetat → akonitase; arsenit → kompleks α-ketoglutarat dehidrogenase; malonat → suksinat dehidrogenase.  —  **Diskriminator:** fluoroasetat diubah jadi fluorositrat → menyerang enzim yang memproses SITRAT (akonitase).",
  "grup": "Siklus Krebs",
  "bahas": "Slide 'yang mengganggu': fluoroasetat → akonitase; arsenit → kompleks α-ketoglutarat dehidrogenase; malonat → suksinat dehidrogenase.",
  "diskriminator": "fluoroasetat diubah jadi fluorositrat → menyerang enzim yang memproses SITRAT (akonitase).",
  "level": "medium"
 },
 {
  "n": 35,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Malonat adalah inhibitor enzim…",
  "opsi": [
   "Sitrat sintase",
   "Akonitase",
   "Alfa-ketoglutarat dehidrogenase",
   "Suksinat dehidrogenase",
   "Isositrat dehidrogenase"
  ],
  "kunciIndex": 3,
  "kunci": "Suksinat dehidrogenase",
  "rationale": "Malonat menghambat suksinat dehidrogenase (slide). Malonat mirip suksinat (dikarboksilat) → inhibitor kompetitif.  —  **Diskriminator:** **mal**onat ≈ **suk**sinat (sama-sama asam dikarboksilat) → bersaing di suksinat DH.",
  "grup": "Siklus Krebs",
  "bahas": "Malonat menghambat suksinat dehidrogenase (slide). Malonat mirip suksinat (dikarboksilat) → inhibitor kompetitif.",
  "diskriminator": "**mal**onat ≈ **suk**sinat (sama-sama asam dikarboksilat) → bersaing di suksinat DH.",
  "level": "medium"
 },
 {
  "n": 36,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Arsenit menghambat siklus Krebs pada…",
  "opsi": [
   "Suksinat dehidrogenase",
   "Isositrat dehidrogenase",
   "Malat dehidrogenase",
   "Akonitase (bersama fluoroasetat)",
   "Alfa-ketoglutarat dehidrogenase"
  ],
  "kunciIndex": 4,
  "kunci": "Alfa-ketoglutarat dehidrogenase",
  "rationale": "Slide: arsenit inhibitor α-ketoglutarate dehydrogenase complex (enzim yang memakai lipoat).  —  **Diskriminator:** arsenit mengikat lipoat → menyerang kompleks dehidrogenase berlipoat (α-KG DH).",
  "grup": "Siklus Krebs",
  "bahas": "Slide: arsenit inhibitor α-ketoglutarate dehydrogenase complex (enzim yang memakai lipoat).",
  "diskriminator": "arsenit mengikat lipoat → menyerang kompleks dehidrogenase berlipoat (α-KG DH).",
  "level": "medium"
 },
 {
  "n": 37,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Kofaktor kompleks alfa-ketoglutarat dehidrogenase pada bagan slide adalah…",
  "opsi": [
   "Tiamin difosfat, biotin, NADP+, dan FMN",
   "Biotin, ATP, Mg2+, dan bikarbonat",
   "Piridoksal fosfat, NAD+, dan KoA",
   "Tiamin difosfat, lipoat, NAD+, FAD, dan KoA",
   "Lipoat, FMN, NADP+, dan asam folat"
  ],
  "kunciIndex": 3,
  "kunci": "Tiamin difosfat, lipoat, NAD+, FAD, dan KoA",
  "rationale": "Bagan slide: kofaktor = thiamin diphosphate, lipoate, NAD+, FAD & CoA.  —  **Diskriminator:** dekarboksilasi oksidatif α-keto acid selalu butuh paket 5 kofaktor yang sama dengan piruvat DH.",
  "grup": "Siklus Krebs",
  "bahas": "Bagan slide: kofaktor = thiamin diphosphate, lipoate, NAD+, FAD & CoA.",
  "diskriminator": "dekarboksilasi oksidatif α-keto acid selalu butuh paket 5 kofaktor yang sama dengan piruvat DH.",
  "level": "medium"
 },
 {
  "n": 38,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Vitamin yang disebut slide sebagai koenzim dalam siklus asam sitrat adalah…",
  "opsi": [
   "Vitamin C",
   "Vitamin B1",
   "Vitamin K",
   "Kobalamin (vitamin B12)",
   "Vitamin A"
  ],
  "kunciIndex": 1,
  "kunci": "Vitamin B1",
  "rationale": "Slide 'yang membantu': koenzim vitamin (B1) dan mineral (Fe2+, Mn2+, Mg2+).  —  **Diskriminator:** B1 = tiamin difosfat, kofaktor α-KG dehidrogenase.",
  "grup": "Siklus Krebs",
  "bahas": "Slide 'yang membantu': koenzim vitamin (B1) dan mineral (Fe2+, Mn2+, Mg2+).",
  "diskriminator": "B1 = tiamin difosfat, kofaktor α-KG dehidrogenase.",
  "level": "easy"
 },
 {
  "n": 39,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Ion mineral yang ditandai pada enzim akonitase di bagan siklus asam sitrat adalah…",
  "opsi": [
   "Zn2+",
   "Mg2+ dan Mn2+",
   "Fe2+",
   "Cu2+",
   "Ca2+"
  ],
  "kunciIndex": 2,
  "kunci": "Fe2+",
  "rationale": "Bagan slide: Fe2+ pada akonitase; Mn2+/Mg2+ pada isositrat dehidrogenase dan suksinat tiokinase.  —  **Diskriminator:** akonitase = enzim besi-sulfur → Fe.",
  "grup": "Siklus Krebs",
  "bahas": "Bagan slide: Fe2+ pada akonitase; Mn2+/Mg2+ pada isositrat dehidrogenase dan suksinat tiokinase.",
  "diskriminator": "akonitase = enzim besi-sulfur → Fe.",
  "level": "medium"
 },
 {
  "n": 40,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Pada langkah sitrat sintase dan akonitase menurut slide…",
  "opsi": [
   "Dihasilkan GTP dari sitrat",
   "Belum dihasilkan NADH, FADH2, maupun GTP",
   "Dihasilkan FADH2 oleh akonitase",
   "Dihasilkan satu NADH di tiap langkah",
   "Dihasilkan NADH dan CO2 pertama"
  ],
  "kunciIndex": 1,
  "kunci": "Belum dihasilkan NADH, FADH2, maupun GTP",
  "rationale": "Slide: asetil-KoA → sitrat (sitrat sintase) belum menghasilkan energi; sitrat → isositrat masih tanpa energi. Energi pertama (NADH) baru di isositrat dehidrogenase.  —  **Diskriminator:** energi baru keluar saat ada DEHIDROGENASE.",
  "grup": "Siklus Krebs",
  "bahas": "Slide: asetil-KoA → sitrat (sitrat sintase) belum menghasilkan energi; sitrat → isositrat masih tanpa energi. Energi pertama (NADH) baru di isositrat dehidrogenase.",
  "diskriminator": "energi baru keluar saat ada DEHIDROGENASE.",
  "level": "medium"
 },
 {
  "n": 41,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Enzim yang pertama kali menghasilkan NADH dan CO2 dalam siklus Krebs adalah…",
  "opsi": [
   "Alfa-ketoglutarat dehidrogenase",
   "Isositrat dehidrogenase",
   "Suksinat dehidrogenase",
   "Akonitase",
   "Sitrat sintase"
  ],
  "kunciIndex": 1,
  "kunci": "Isositrat dehidrogenase",
  "rationale": "Slide: isositrat dikatalisis isositrat dehidrogenase menjadi α-ketoglutarat dan mulai menghasilkan NADH, dengan gas sisa CO2.  —  **Diskriminator:** CO2 pertama + NADH pertama = isositrat DH; CO2 kedua = α-KG DH.",
  "grup": "Siklus Krebs",
  "bahas": "Slide: isositrat dikatalisis isositrat dehidrogenase menjadi α-ketoglutarat dan mulai menghasilkan NADH, dengan gas sisa CO2.",
  "diskriminator": "CO2 pertama + NADH pertama = isositrat DH; CO2 kedua = α-KG DH.",
  "level": "medium"
 },
 {
  "n": 42,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Jumlah CO2 yang dilepas per satu putaran siklus Krebs adalah…",
  "opsi": [
   "Empat",
   "Dua",
   "Satu",
   "Enam",
   "Tiga"
  ],
  "kunciIndex": 1,
  "kunci": "Dua",
  "rationale": "Slide menunjukkan CO2 dilepas pada isositrat dehidrogenase dan α-ketoglutarat dehidrogenase; dua karbon asetil masuk, dua CO2 keluar. **Catatan silang:** slide aslab menulis 4 CO2 untuk 'satu putaran'; itu angka satu glukosa (dua putaran).  —  **Diskriminator:** 2C masuk (asetil) = 2 CO2 keluar.",
  "grup": "Siklus Krebs",
  "bahas": "Slide menunjukkan CO2 dilepas pada isositrat dehidrogenase dan α-ketoglutarat dehidrogenase; dua karbon asetil masuk, dua CO2 keluar. **Catatan silang:** slide aslab menulis 4 CO2 untuk 'satu putaran'; itu angka satu glukosa (dua putaran).",
  "diskriminator": "2C masuk (asetil) = 2 CO2 keluar.",
  "level": "medium"
 },
 {
  "n": 43,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Energi kelas tinggi berupa GTP/ATP dalam siklus Krebs dihasilkan dari…",
  "opsi": [
   "Isositrat menjadi alfa-ketoglutarat",
   "Suksinil-KoA menjadi suksinat",
   "Fumarat menjadi malat",
   "Sitrat menjadi isositrat",
   "Malat menjadi oksaloasetat"
  ],
  "kunciIndex": 1,
  "kunci": "Suksinil-KoA menjadi suksinat",
  "rationale": "Slide: suksinil-KoA sebagian terkonversi menjadi energi kelas tinggi berupa GTP atau ATP (fosforilasi tingkat substrat oleh suksinat tiokinase).  —  **Diskriminator:** ikatan tioester KoA berenergi tinggi → dipakai langsung membuat GTP.",
  "grup": "Siklus Krebs",
  "bahas": "Slide: suksinil-KoA sebagian terkonversi menjadi energi kelas tinggi berupa GTP atau ATP (fosforilasi tingkat substrat oleh suksinat tiokinase).",
  "diskriminator": "ikatan tioester KoA berenergi tinggi → dipakai langsung membuat GTP.",
  "level": "medium"
 },
 {
  "n": 44,
  "modul": "Biokimia · Siklus Krebs",
  "q": "FADH2 dalam siklus Krebs dihasilkan oleh enzim…",
  "opsi": [
   "Malat dehidrogenase",
   "Alfa-ketoglutarat dehidrogenase",
   "Isositrat dehidrogenase",
   "Suksinat dehidrogenase",
   "Sitrat sintase"
  ],
  "kunciIndex": 3,
  "kunci": "Suksinat dehidrogenase",
  "rationale": "Slide: suksinat dehidrogenase menghasilkan FADH2. **Catatan:** slide menulis suksinat diubah langsung menjadi malat; sebenarnya suksinat → fumarat (FADH2), lalu fumarase mengubah fumarat → malat. Bagan siklus di slide yang sama memang memuat fumarat dan fumarase.  —  **Diskriminator:** satu-satunya FADH2 di siklus = suksinat DH (juga satu-satunya enzim Krebs yang menempel di membran dalam).",
  "grup": "Siklus Krebs",
  "bahas": "Slide: suksinat dehidrogenase menghasilkan FADH2. **Catatan:** slide menulis suksinat diubah langsung menjadi malat; sebenarnya suksinat → fumarat (FADH2), lalu fumarase mengubah fumarat → malat. Bagan siklus di slide yang sama memang memuat fumarat dan fumarase.",
  "diskriminator": "satu-satunya FADH2 di siklus = suksinat DH (juga satu-satunya enzim Krebs yang menempel di membran dalam).",
  "level": "medium"
 },
 {
  "n": 45,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Malat dehidrogenase mengubah malat menjadi oksaloasetat dengan menghasilkan…",
  "opsi": [
   "GTP",
   "CO2",
   "ATP langsung",
   "NADH",
   "FADH2"
  ],
  "kunciIndex": 3,
  "kunci": "NADH",
  "rationale": "Slide: malat → oksaloasetat oleh malat dehidrogenase menghasilkan NADH.  —  **Diskriminator:** tiga NADH: isositrat DH, α-KG DH, malat DH.",
  "grup": "Siklus Krebs",
  "bahas": "Slide: malat → oksaloasetat oleh malat dehidrogenase menghasilkan NADH.",
  "diskriminator": "tiga NADH: isositrat DH, α-KG DH, malat DH.",
  "level": "easy"
 },
 {
  "n": 46,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Dalam satu putaran siklus Krebs dihasilkan…",
  "opsi": [
   "4 NADH dan 2 CO2 tanpa FADH2",
   "3 NADH, 1 FADH2, dan 1 GTP/ATP",
   "2 NADH, 2 FADH2, 2 GTP",
   "1 NADH, 1 FADH2, 3 GTP",
   "3 NADH, 3 FADH2, 1 GTP"
  ],
  "kunciIndex": 1,
  "kunci": "3 NADH, 1 FADH2, dan 1 GTP/ATP",
  "rationale": "Hitung dari slide: NADH di isositrat DH, α-KG DH, malat DH (3); FADH2 di suksinat DH (1); GTP/ATP dari suksinil-KoA (1). **Catatan silang:** slide aslab Teori Karbohidrat menulis 2 ATP, 6 NADH, 2 FADH2, 4 CO2 sebagai hasil 'satu putaran'; angka itu sebenarnya untuk satu glukosa (dua putaran). Kunci di sini memakai per putaran.  —  **Diskriminator:** hitung dari enzimnya, jangan dihafal angka.",
  "grup": "Siklus Krebs",
  "bahas": "Hitung dari slide: NADH di isositrat DH, α-KG DH, malat DH (3); FADH2 di suksinat DH (1); GTP/ATP dari suksinil-KoA (1). **Catatan silang:** slide aslab Teori Karbohidrat menulis 2 ATP, 6 NADH, 2 FADH2, 4 CO2 sebagai hasil 'satu putaran'; angka itu sebenarnya untuk satu glukosa (dua putaran). Kunci di sini memakai per putaran.",
  "diskriminator": "hitung dari enzimnya, jangan dihafal angka.",
  "level": "medium"
 },
 {
  "n": 47,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Nasib oksaloasetat di akhir satu putaran siklus Krebs adalah…",
  "opsi": [
   "Diekspor ke sitoplasma sebagai produk akhir",
   "Direduksi menjadi laktat oleh LDH",
   "Diubah kembali menjadi asetil-KoA untuk putaran berikut",
   "Berkondensasi dengan asetil-KoA baru membentuk sitrat",
   "Dioksidasi menjadi dua CO2 di matriks"
  ],
  "kunciIndex": 3,
  "kunci": "Berkondensasi dengan asetil-KoA baru membentuk sitrat",
  "rationale": "Oksaloasetat + asetil-KoA → sitrat (sitrat sintase), sehingga siklus berputar lagi. **Catatan:** slide menulis oksaloasetat 'kembali terkonversi menjadi asetil KoA' — itu keliru; oksaloasetat adalah penerima asetil-KoA, bukan diubah menjadi asetil-KoA.  —  **Diskriminator:** siklus = oksaloasetat dipakai lalu dibentuk kembali; yang habis hanya gugus asetil.",
  "grup": "Siklus Krebs",
  "bahas": "Oksaloasetat + asetil-KoA → sitrat (sitrat sintase), sehingga siklus berputar lagi. **Catatan:** slide menulis oksaloasetat 'kembali terkonversi menjadi asetil KoA' — itu keliru; oksaloasetat adalah penerima asetil-KoA, bukan diubah menjadi asetil-KoA.",
  "diskriminator": "siklus = oksaloasetat dipakai lalu dibentuk kembali; yang habis hanya gugus asetil.",
  "level": "hard"
 },
 {
  "n": 48,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Kalimat 'memenuhi kebutuhan glukosa bila KH tak cukup dalam makanan; organ utama hati & ginjal' pada slide Krebs sebenarnya merupakan fungsi…",
  "opsi": [
   "Glikogenesis",
   "Fosforilasi oksidatif",
   "Glukoneogenesis",
   "Glikolisis",
   "Siklus Krebs"
  ],
  "kunciIndex": 2,
  "kunci": "Glukoneogenesis",
  "rationale": "**Catatan:** kalimat itu muncul di slide 'yang mengganggu' siklus Krebs, tetapi isinya cocok dengan glukoneogenesis (tabel slide glukoneogenesis: hati dan ginjal). Siklus Krebs berlangsung di semua sel bermitokondria, bukan hanya hati dan ginjal.  —  **Diskriminator:** memenuhi glukosa saat KH kurang + hati & ginjal = glukoneogenesis.",
  "grup": "Siklus Krebs",
  "bahas": "**Catatan:** kalimat itu muncul di slide 'yang mengganggu' siklus Krebs, tetapi isinya cocok dengan glukoneogenesis (tabel slide glukoneogenesis: hati dan ginjal). Siklus Krebs berlangsung di semua sel bermitokondria, bukan hanya hati dan ginjal.",
  "diskriminator": "memenuhi glukosa saat KH kurang + hati & ginjal = glukoneogenesis.",
  "level": "hard"
 },
 {
  "n": 49,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Dari daftar slide, enzim siklus Krebs yang disebut berada khusus di dalam mitokondria adalah…",
  "opsi": [
   "Sitrat sintase dan akonitase",
   "Heksokinase dan piruvat kinase",
   "Alfa-ketoglutarat dehidrogenase dan suksinat dehidrogenase",
   "Laktat dehidrogenase dan malat dehidrogenase",
   "Isositrat dehidrogenase dan fumarase"
  ],
  "kunciIndex": 2,
  "kunci": "Alfa-ketoglutarat dehidrogenase dan suksinat dehidrogenase",
  "rationale": "Slide 'yang membantu': enzim a. di luar & di dalam mitokondria; b. di dalam mitokondria (2 enzim): α-ketoglutarat dehidrogenase dan suksinat dehidrogenase.  —  **Diskriminator:** heksokinase, piruvat kinase, LDH = enzim glikolisis sitoplasma, bukan Krebs.",
  "grup": "Siklus Krebs",
  "bahas": "Slide 'yang membantu': enzim a. di luar & di dalam mitokondria; b. di dalam mitokondria (2 enzim): α-ketoglutarat dehidrogenase dan suksinat dehidrogenase.",
  "diskriminator": "heksokinase, piruvat kinase, LDH = enzim glikolisis sitoplasma, bukan Krebs.",
  "level": "medium"
 },
 {
  "n": 50,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Nilai glukosa darah puasa (GDP) normal menurut slide adalah…",
  "opsi": [
   "126–200 mg/dL",
   "< 170 mg/dL",
   "40–60 mg/dL",
   "60–110 mg/dL",
   "< 200 mg/dL"
  ],
  "kunciIndex": 3,
  "kunci": "60–110 mg/dL",
  "rationale": "Slide Gula Darah: GDP normal 60–110; GD 2 jam PP < 170; HbA1c < 6,5 (idealnya < 5,7). **Catatan:** pedoman yang umum dipakai menetapkan GDP normal sekitar 70–99 mg/dL; untuk ujian dosen ini dipakai angka slide.  —  **Diskriminator:** puasa = angka paling rendah; 170 milik 2 jam PP.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide Gula Darah: GDP normal 60–110; GD 2 jam PP < 170; HbA1c < 6,5 (idealnya < 5,7). **Catatan:** pedoman yang umum dipakai menetapkan GDP normal sekitar 70–99 mg/dL; untuk ujian dosen ini dipakai angka slide.",
  "diskriminator": "puasa = angka paling rendah; 170 milik 2 jam PP.",
  "level": "easy"
 },
 {
  "n": 51,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Batas glukosa darah 2 jam post prandial menurut slide adalah…",
  "opsi": [
   "< 126 mg/dL",
   "< 6,5 mg/dL",
   "< 170 mg/dL",
   "< 250 mg/dL",
   "< 110 mg/dL (sama dengan GDP)"
  ],
  "kunciIndex": 2,
  "kunci": "< 170 mg/dL",
  "rationale": "Slide: GD 2 jam PP < 170. **Catatan:** banyak rujukan klinis memakai < 140 mg/dL sebagai normal; angka slide berbeda.  —  **Diskriminator:** PP (setelah makan) pasti lebih tinggi dari puasa.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide: GD 2 jam PP < 170. **Catatan:** banyak rujukan klinis memakai < 140 mg/dL sebagai normal; angka slide berbeda.",
  "diskriminator": "PP (setelah makan) pasti lebih tinggi dari puasa.",
  "level": "easy"
 },
 {
  "n": 52,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Batas HbA1c menurut slide adalah…",
  "opsi": [
   "< 7,5 %, ideal < 6,5 %",
   "< 8 %, ideal < 7 %",
   "< 110 mg/dL, ideal < 100",
   "< 5,7 %, ideal < 4 %",
   "< 6,5 %, ideal < 5,7 %"
  ],
  "kunciIndex": 4,
  "kunci": "< 6,5 %, ideal < 5,7 %",
  "rationale": "Slide: HbA1c < 6,5 (idealnya < 5,7). HbA1c dinyatakan dalam persen hemoglobin terglikasi.  —  **Diskriminator:** HbA1c satuannya %, bukan mg/dL → angka kecil.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide: HbA1c < 6,5 (idealnya < 5,7). HbA1c dinyatakan dalam persen hemoglobin terglikasi.",
  "diskriminator": "HbA1c satuannya %, bukan mg/dL → angka kecil.",
  "level": "easy"
 },
 {
  "n": 53,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Metode monitoring glukosa darah yang disebut slide dilakukan dengan cara…",
  "opsi": [
   "Cairan interstisial diambil dengan jarum mikro",
   "Skinpuncture, darah kapiler diteteskan pada stik glukometer",
   "Darah arteri diperiksa dengan analisis gas darah",
   "Pungsi vena, darah disentrifugasi lalu diperiksa",
   "Urin pagi diteteskan pada stik reduksi"
  ],
  "kunciIndex": 1,
  "kunci": "Skinpuncture, darah kapiler diteteskan pada stik glukometer",
  "rationale": "Slide: monitoring blood glucose, salah satunya metode Accucheck dengan skinpuncture; darah diteteskan pada stik dan didapatkan hasil glukosa darah.  —  **Diskriminator:** glukometer = darah kapiler ujung jari.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide: monitoring blood glucose, salah satunya metode Accucheck dengan skinpuncture; darah diteteskan pada stik dan didapatkan hasil glukosa darah.",
  "diskriminator": "glukometer = darah kapiler ujung jari.",
  "level": "easy"
 },
 {
  "n": 54,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Peran reduksi urin saat ini menurut slide adalah…",
  "opsi": [
   "Hanya konfirmator; gula darah tetap lebih penting",
   "Baku emas diagnosis DM menggantikan gula darah",
   "Pengganti HbA1c untuk kontrol jangka panjang",
   "Pemeriksaan utama untuk mendeteksi hipoglikemia",
   "Satu-satunya cara monitoring DM di rumah"
  ],
  "kunciIndex": 0,
  "kunci": "Hanya konfirmator; gula darah tetap lebih penting",
  "rationale": "Slide Gula Urin: reduksi urin saat ini hanya sebagai konfirmator [yang lebih penting tetap gula darah].  —  **Diskriminator:** glukosuria baru muncul di atas ambang ginjal → tidak peka; gula darah langsung lebih akurat.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide Gula Urin: reduksi urin saat ini hanya sebagai konfirmator [yang lebih penting tetap gula darah].",
  "diskriminator": "glukosuria baru muncul di atas ambang ginjal → tidak peka; gula darah langsung lebih akurat.",
  "level": "easy"
 },
 {
  "n": 55,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Hasil reduksi urin positif 4 ditandai warna…",
  "opsi": [
   "Kuning",
   "Merah bata",
   "Biru jernih",
   "Hijau",
   "Ungu"
  ],
  "kunciIndex": 1,
  "kunci": "Merah bata",
  "rationale": "Slide: positif 4 = merah bata. Benedict biru (negatif) bergeser ke hijau, kuning, jingga, merah bata seiring kadar gula pereduksi naik.  —  **Diskriminator:** makin banyak endapan Cu2O merah → makin positif.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide: positif 4 = merah bata. Benedict biru (negatif) bergeser ke hijau, kuning, jingga, merah bata seiring kadar gula pereduksi naik.",
  "diskriminator": "makin banyak endapan Cu2O merah → makin positif.",
  "level": "easy"
 },
 {
  "n": 56,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Prinsip uji Benedict pada reduksi urin adalah…",
  "opsi": [
   "Glukosa membentuk kompleks ungu dengan biuret",
   "Glukosa dioksidasi glukosa oksidase menjadi H2O2",
   "Gula pereduksi mereduksi Cu2+ menjadi endapan Cu2O berwarna",
   "Glukosa berfluoresensi di bawah UV",
   "Glukosa mengendap oleh asam sulfat"
  ],
  "kunciIndex": 2,
  "kunci": "Gula pereduksi mereduksi Cu2+ menjadi endapan Cu2O berwarna",
  "rationale": "Benedict berisi Cu2+ (biru); dipanaskan bersama gula pereduksi → Cu2O (endapan hijau sampai merah bata). Karena itu prosedur slide wajib memanaskan.  —  **Diskriminator:** perlu PEMANASAN = reaksi reduksi tembaga (Benedict), bukan enzimatik.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Benedict berisi Cu2+ (biru); dipanaskan bersama gula pereduksi → Cu2O (endapan hijau sampai merah bata). Karena itu prosedur slide wajib memanaskan.",
  "diskriminator": "perlu PEMANASAN = reaksi reduksi tembaga (Benedict), bukan enzimatik.",
  "level": "medium"
 },
 {
  "n": 57,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Perbandingan reagen dan sampel pada prosedur reduksi urin di slide adalah…",
  "opsi": [
   "5 ml Benedict + 8 tetes urin (atau 2,5 ml + 4 tetes)",
   "5 ml urin + 8 tetes Benedict (atau 2,5 ml + 4 tetes)",
   "2,5 ml Benedict + 8 tetes urin, tanpa pemanasan",
   "8 ml Benedict + 5 tetes urin (atau 4 ml + 2,5 tetes)",
   "1 ml Benedict + 1 ml urin, tanpa pemanasan"
  ],
  "kunciIndex": 0,
  "kunci": "5 ml Benedict + 8 tetes urin (atau 2,5 ml + 4 tetes)",
  "rationale": "Slide: reagen Benedict 5 ml [2,5 ml], tetesi urin penderita DM 8 tetes [4 tetes], panaskan, goyang, arahkan mulut tabung ke tempat aman.  —  **Diskriminator:** reagen yang banyak (ml), sampel yang sedikit (tetes); versi kecil = setengahnya.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide: reagen Benedict 5 ml [2,5 ml], tetesi urin penderita DM 8 tetes [4 tetes], panaskan, goyang, arahkan mulut tabung ke tempat aman.",
  "diskriminator": "reagen yang banyak (ml), sampel yang sedikit (tetes); versi kecil = setengahnya.",
  "level": "medium"
 },
 {
  "n": 58,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Pasien DM wanita 32 tahun mengeluh lemas dan gemetar (ngewel). Langkah yang ditekankan slide adalah…",
  "opsi": [
   "Langsung beri insulin karena pasien DM",
   "Periksa HbA1c untuk menilai kondisi saat ini",
   "Beri diet rendah karbohidrat lalu evaluasi besok",
   "Pastikan hipo- atau hiperglikemia dengan glukosa darah akurat",
   "Periksa reduksi urin untuk memastikan hiperglikemia"
  ],
  "kunciIndex": 3,
  "kunci": "Pastikan hipo- atau hiperglikemia dengan glukosa darah akurat",
  "rationale": "Slide Contoh Kasus: hipoglikemi atau hiperglikemi? Pastikan dengan Monitoring Blood Glucose yang akurat.  —  **Diskriminator:** gejala lemas+gemetar bisa keduanya; memberi insulin pada hipoglikemia berbahaya → ukur dulu.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide Contoh Kasus: hipoglikemi atau hiperglikemi? Pastikan dengan Monitoring Blood Glucose yang akurat.",
  "diskriminator": "gejala lemas+gemetar bisa keduanya; memberi insulin pada hipoglikemia berbahaya → ukur dulu.",
  "level": "hard"
 },
 {
  "n": 59,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Peran insulin pada keadaan normal menurut slide DM adalah…",
  "opsi": [
   "Memecah glikogen hati menjadi glukosa saat puasa",
   "Merangsang glukoneogenesis di hati",
   "Menghambat penyerapan glukosa di usus",
   "Memasukkan glukosa darah ke dalam sel otot",
   "Membuang glukosa berlebih melalui urin"
  ],
  "kunciIndex": 3,
  "kunci": "Memasukkan glukosa darah ke dalam sel otot",
  "rationale": "Slide DM: pada keadaan normal insulin membantu memasukkan glukosa darah ke dalam otot (lewat GLUT-4, lihat juga kuliah fisiologi).  —  **Diskriminator:** insulin = hormon 'kenyang' → glukosa masuk sel dan disimpan.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide DM: pada keadaan normal insulin membantu memasukkan glukosa darah ke dalam otot (lewat GLUT-4, lihat juga kuliah fisiologi).",
  "diskriminator": "insulin = hormon 'kenyang' → glukosa masuk sel dan disimpan.",
  "level": "easy"
 },
 {
  "n": 60,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "DM tipe 2 dalam slide disebut juga…",
  "opsi": [
   "NIDDM (non-insulin dependent diabetes mellitus)",
   "Diabetes insipidus tipe sentral",
   "IDDM (insulin dependent diabetes mellitus) karena butuh insulin",
   "MODY",
   "DM gestasional"
  ],
  "kunciIndex": 0,
  "kunci": "NIDDM (non-insulin dependent diabetes mellitus)",
  "rationale": "Slide: DM tipe 1 (IDDM), DM tipe 2 (NIDDM).  —  **Diskriminator:** tipe 1 = sel beta rusak → tergantung insulin (IDDM); tipe 2 = resistensi → NIDDM.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide: DM tipe 1 (IDDM), DM tipe 2 (NIDDM).",
  "diskriminator": "tipe 1 = sel beta rusak → tergantung insulin (IDDM); tipe 2 = resistensi → NIDDM.",
  "level": "easy"
 },
 {
  "n": 61,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Komplikasi pada bayi dari ibu dengan DM gestasional yang disebut slide adalah…",
  "opsi": [
   "Bayi berat lahir rendah (< 2500 g)",
   "Bibir sumbing",
   "Anemia hemolitik",
   "Hipotiroid kongenital",
   "Bayi besar (makrosomia)"
  ],
  "kunciIndex": 4,
  "kunci": "Bayi besar (makrosomia)",
  "rationale": "Slide: penderita DM gestasional biasanya memiliki bayi dengan ukuran/BB lebih besar; di Solo pernah sampai 7 kg.  —  **Diskriminator:** glukosa ibu menembus plasenta → janin membuat insulin berlebih (hormon anabolik) → bayi besar.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide: penderita DM gestasional biasanya memiliki bayi dengan ukuran/BB lebih besar; di Solo pernah sampai 7 kg.",
  "diskriminator": "glukosa ibu menembus plasenta → janin membuat insulin berlebih (hormon anabolik) → bayi besar.",
  "level": "medium"
 },
 {
  "n": 62,
  "modul": "Biokimia · Nutrigenomik & Nutrigenetik",
  "q": "Reni membawa varian genetik bawaan yang membuat respons metabolismenya terhadap makanan tertentu berbeda dari orang lain. Pada Dito, perubahan pola makan diikuti perubahan ekspresi gennya. Bidang ilmu yang mempelajari kondisi Reni dan kondisi Dito secara berurutan adalah…",
  "opsi": [
   "Nutrigenomik pada Reni, lalu nutrigenetik pada Dito",
   "Nutrigenetik pada keduanya, karena gen yang terlibat",
   "Nutrigenomik pada keduanya, karena gizi yang terlibat",
   "Farmakogenomik pada Reni, lalu nutrigenomik pada Dito",
   "Nutrigenetik pada Reni, lalu nutrigenomik pada Dito"
  ],
  "kunciIndex": 4,
  "kunci": "Nutrigenetik pada Reni, lalu nutrigenomik pada Dito",
  "rationale": "**[UB asli · UB 1.3 #56]** Slide: nutrigenetik = variasi genetik individu memengaruhi respons terhadap nutrisi (arah gen → nutrisi), cocok untuk Reni yang sudah membawa variannya sejak awal. Nutrigenomik = nutrisi memengaruhi ekspresi gen (arah nutrisi → gen), cocok untuk Dito. Pasangan terbalik adalah pengecoh utama; farmakogenomik membahas respons terhadap obat, bukan makanan. **Catatan:** batang soal kating menulis Dito mengalami 'perubahan genetik'; yang berubah karena makanan adalah ekspresi gen, bukan urutan DNA, jadi batang dirapikan. Naskah kating tidak memuat opsi; kelima opsi disusun sendiri.  —  **Diskriminator:** tanya 'apa yang datang lebih dulu': gen bawaan → nutri-genetik; makanan dulu, gen menyesuaikan → nutri-genomik.",
  "grup": "Nutrigenomik & Nutrigenetik",
  "bahas": "**[UB asli · UB 1.3 #56]** Slide: nutrigenetik = variasi genetik individu memengaruhi respons terhadap nutrisi (arah gen → nutrisi), cocok untuk Reni yang sudah membawa variannya sejak awal. Nutrigenomik = nutrisi memengaruhi ekspresi gen (arah nutrisi → gen), cocok untuk Dito. Pasangan terbalik adalah pengecoh utama; farmakogenomik membahas respons terhadap obat, bukan makanan. **Catatan:** batang soal kating menulis Dito mengalami 'perubahan genetik'; yang berubah karena makanan adalah ekspresi gen, bukan urutan DNA, jadi batang dirapikan. Naskah kating tidak memuat opsi; kelima opsi disusun sendiri.",
  "diskriminator": "tanya 'apa yang datang lebih dulu': gen bawaan → nutri-genetik; makanan dulu, gen menyesuaikan → nutri-genomik.",
  "level": "hard",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #56"
 },
 {
  "n": 63,
  "modul": "Biokimia · Nutrigenomik & Nutrigenetik",
  "q": "Peneliti memberi tikus diet tinggi fruktosa lalu mengukur perubahan seluruh RNA yang diekspresikan sel hatinya. Bidang dan teknologi yang sesuai menurut tabel slide adalah…",
  "opsi": [
   "Nutrigenetik dengan genotyping dan analisis SNP",
   "Nutrigenetik dengan transcriptomics",
   "Nutrigenomik dengan transcriptomics",
   "Nutrigenomik dengan analisis SNP",
   "Farmakogenomik dengan proteomics"
  ],
  "kunciIndex": 2,
  "kunci": "Nutrigenomik dengan transcriptomics",
  "rationale": "Slide: nutrigenomik memakai transcriptomics, proteomics, metabolomics karena melihat efek nutrisi pada transkripsi dan translasi. Nutrigenetik memakai analisis DNA, genotyping, SNP karena mencari perbedaan genotipe antarindividu. Di sini makanan diubah lalu RNA diukur, jadi arah nutrisi → gen.  —  **Diskriminator:** mengukur RNA/protein/metabolit setelah makanan diubah = nutrigenomik; membaca urutan DNA/SNP = nutrigenetik.",
  "grup": "Nutrigenomik & Nutrigenetik",
  "bahas": "Slide: nutrigenomik memakai transcriptomics, proteomics, metabolomics karena melihat efek nutrisi pada transkripsi dan translasi. Nutrigenetik memakai analisis DNA, genotyping, SNP karena mencari perbedaan genotipe antarindividu. Di sini makanan diubah lalu RNA diukur, jadi arah nutrisi → gen.",
  "diskriminator": "mengukur RNA/protein/metabolit setelah makanan diubah = nutrigenomik; membaca urutan DNA/SNP = nutrigenetik.",
  "level": "medium"
 },
 {
  "n": 64,
  "modul": "Biokimia · Glikogenesis & Glikogenolisis",
  "q": "Pada bagan glikogenesis hati (Harper, Fig. 18-1) di slide, enzim yang menambahkan unit glukosa dengan ikatan α1→4 pada rantai glikogen adalah…",
  "opsi": [
   "Branching enzyme",
   "Glikogen fosforilase",
   "Fosfoglukomutase",
   "Glikogen sintase",
   "Debranching enzyme"
  ],
  "kunciIndex": 3,
  "kunci": "Glikogen sintase",
  "rationale": "Bagan slide: UDP-glukosa disumbangkan ke rantai oleh glikogen sintase membentuk ikatan α1→4. Branching enzyme membuat titik cabang α1→6; fosforilase dan debranching enzyme bekerja pada arah sebaliknya (glikogenolisis); fosfoglukomutase hanya memindah fosfat glukosa-1-P ⇄ glukosa-6-P.  —  **Diskriminator:** sintase = memanjangkan (α1→4); branching = mencabangkan (α1→6).",
  "grup": "Glikogenesis & Glikogenolisis",
  "bahas": "Bagan slide: UDP-glukosa disumbangkan ke rantai oleh glikogen sintase membentuk ikatan α1→4. Branching enzyme membuat titik cabang α1→6; fosforilase dan debranching enzyme bekerja pada arah sebaliknya (glikogenolisis); fosfoglukomutase hanya memindah fosfat glukosa-1-P ⇄ glukosa-6-P.",
  "diskriminator": "sintase = memanjangkan (α1→4); branching = mencabangkan (α1→6).",
  "level": "medium"
 },
 {
  "n": 65,
  "modul": "Biokimia · Glikogenesis & Glikogenolisis",
  "q": "Donor glukosil aktif yang dipakai glikogen sintase pada bagan glikogenesis di slide adalah…",
  "opsi": [
   "Glukosa-6-fosfat",
   "Glukosa-1-fosfat",
   "Uridin trifosfat (UTP) bebas dari sitosol",
   "Fruktosa-6-fosfat",
   "Uridin difosfat glukosa (UDPGlc)"
  ],
  "kunciIndex": 4,
  "kunci": "Uridin difosfat glukosa (UDPGlc)",
  "rationale": "Bagan slide: glukosa-1-fosfat + UTP diubah oleh UDPGlc pirofosforilase menjadi UDP-glukosa (melepas PPi yang dipecah menjadi 2 Pi). UDPGlc inilah yang disumbangkan ke rantai oleh glikogen sintase. Glukosa-1-fosfat adalah prazatnya, UTP hanya pemberi gugus UDP.  —  **Diskriminator:** glukosa diaktifkan dulu dengan 'menempel' UDP; yang masuk ke glikogen = UDPGlc.",
  "grup": "Glikogenesis & Glikogenolisis",
  "bahas": "Bagan slide: glukosa-1-fosfat + UTP diubah oleh UDPGlc pirofosforilase menjadi UDP-glukosa (melepas PPi yang dipecah menjadi 2 Pi). UDPGlc inilah yang disumbangkan ke rantai oleh glikogen sintase. Glukosa-1-fosfat adalah prazatnya, UTP hanya pemberi gugus UDP.",
  "diskriminator": "glukosa diaktifkan dulu dengan 'menempel' UDP; yang masuk ke glikogen = UDPGlc.",
  "level": "medium"
 },
 {
  "n": 66,
  "modul": "Biokimia · Glikogenesis & Glikogenolisis",
  "q": "Pada bagan glikogenesis di slide, protein yang berfungsi sebagai primer awal pembentukan molekul glikogen baru adalah…",
  "opsi": [
   "Glikogenin",
   "Glikogen sintase",
   "UDPGlc pirofosforilase",
   "Glukan transferase",
   "Nukleosida difosfokinase"
  ],
  "kunciIndex": 0,
  "kunci": "Glikogenin",
  "rationale": "Bagan slide: glycogenin → glycogen primer, lalu rantai diperpanjang glikogen sintase. Glikogen sintase memerlukan rantai yang sudah ada; glukan transferase adalah bagian debranching; nukleosida difosfokinase meregenerasi UTP dari UDP.  —  **Diskriminator:** '-genin' = pemula; glikogen sintase hanya memperpanjang, tidak memulai.",
  "grup": "Glikogenesis & Glikogenolisis",
  "bahas": "Bagan slide: glycogenin → glycogen primer, lalu rantai diperpanjang glikogen sintase. Glikogen sintase memerlukan rantai yang sudah ada; glukan transferase adalah bagian debranching; nukleosida difosfokinase meregenerasi UTP dari UDP.",
  "diskriminator": "'-genin' = pemula; glikogen sintase hanya memperpanjang, tidak memulai.",
  "level": "medium"
 },
 {
  "n": 67,
  "modul": "Biokimia · Glikogenesis & Glikogenolisis",
  "q": "Glikogen fosforilase memecah ikatan α1→4 glikogen. Produk langsungnya dan enzim yang membawanya ke jalur glikolisis menurut bagan slide adalah…",
  "opsi": [
   "Glukosa bebas, lalu diubah heksokinase",
   "Glukosa-6-fosfat, lalu diubah glukosa-6-fosfatase",
   "Glukosa-1-fosfat, lalu diubah fosfoglukomutase",
   "UDP-glukosa, lalu diubah UDPGlc pirofosforilase",
   "Glukosa-1-fosfat, lalu diubah glukokinase"
  ],
  "kunciIndex": 2,
  "kunci": "Glukosa-1-fosfat, lalu diubah fosfoglukomutase",
  "rationale": "Bagan slide: fosforilase menghasilkan glukosa-1-fosfat (fosforolisis, memakai Pi), lalu fosfoglukomutase (butuh Mg2+) mengubahnya menjadi glukosa-6-fosfat yang masuk glikolisis atau jalur pentosa fosfat. Glukosa bebas hanya keluar dari titik cabang lewat debranching enzyme.  —  **Diskriminator:** fosfor-ilase = memecah dengan fosfat → produknya ber-fosfat (G1P), bukan glukosa bebas.",
  "grup": "Glikogenesis & Glikogenolisis",
  "bahas": "Bagan slide: fosforilase menghasilkan glukosa-1-fosfat (fosforolisis, memakai Pi), lalu fosfoglukomutase (butuh Mg2+) mengubahnya menjadi glukosa-6-fosfat yang masuk glikolisis atau jalur pentosa fosfat. Glukosa bebas hanya keluar dari titik cabang lewat debranching enzyme.",
  "diskriminator": "fosfor-ilase = memecah dengan fosfat → produknya ber-fosfat (G1P), bukan glukosa bebas.",
  "level": "medium"
 },
 {
  "n": 68,
  "modul": "Biokimia · Glikogenesis & Glikogenolisis",
  "q": "Titik cabang α1→6 pada glikogen dibentuk dan dipecah oleh enzim yang berbeda. Pasangan enzim pembentuk dan pemecah titik cabang menurut bagan slide adalah…",
  "opsi": [
   "Glikogen sintase dan glikogen fosforilase",
   "Glikogenin dan glukan transferase",
   "Fosfoglukomutase dan glukosa-6-fosfatase",
   "Branching enzyme dan debranching enzyme",
   "Glikogen sintase dan debranching enzyme"
  ],
  "kunciIndex": 3,
  "kunci": "Branching enzyme dan debranching enzyme",
  "rationale": "Bagan slide: branching enzyme membentuk ikatan (1→6); di sisi glikogenolisis, glukan transferase + debranching enzyme (dua aktivitas satu enzim, menurut keterangan gambar) membongkar cabang dan melepaskan glukosa bebas. Sintase dan fosforilase bekerja pada ikatan α1→4.  —  **Diskriminator:** α1→4 = sintase/fosforilase; α1→6 = branching/debranching.",
  "grup": "Glikogenesis & Glikogenolisis",
  "bahas": "Bagan slide: branching enzyme membentuk ikatan (1→6); di sisi glikogenolisis, glukan transferase + debranching enzyme (dua aktivitas satu enzim, menurut keterangan gambar) membongkar cabang dan melepaskan glukosa bebas. Sintase dan fosforilase bekerja pada ikatan α1→4.",
  "diskriminator": "α1→4 = sintase/fosforilase; α1→6 = branching/debranching.",
  "level": "medium"
 },
 {
  "n": 69,
  "modul": "Biokimia · Glikogenesis & Glikogenolisis",
  "q": "Seorang mahasiswa berpuasa 10 jam sebelum ujian. Glukagon dan epinefrinnya meningkat. Menurut bagan regulasi glikogen di slide, apa yang terjadi di hepatositnya?",
  "opsi": [
   "cAMP naik; glikogen sintase diaktifkan, fosforilase dihambat",
   "cAMP turun; glikogen sintase dihambat, fosforilase diaktifkan",
   "cAMP turun; glikogen sintase dan fosforilase sama-sama aktif",
   "cAMP tetap; hanya glukosa-6-fosfatase yang diaktifkan",
   "cAMP naik; glikogen fosforilase diaktifkan, sintase dihambat"
  ],
  "kunciIndex": 4,
  "kunci": "cAMP naik; glikogen fosforilase diaktifkan, sintase dihambat",
  "rationale": "Bagan slide: glukagon/epinefrin (+) cAMP; cAMP (+) glikogen fosforilase dan (−) glikogen sintase. Hasilnya glikogenolisis dan glukosa dilepas ke darah, sesuai slide 'mecah celengan saat puasa'. Pengecoh pertama membalik efek cAMP; pengecoh kedua membalik arah cAMP.  —  **Diskriminator:** glukagon → cAMP ↑ → 'buka celengan' (fosforilase on, sintase off).",
  "grup": "Glikogenesis & Glikogenolisis",
  "bahas": "Bagan slide: glukagon/epinefrin (+) cAMP; cAMP (+) glikogen fosforilase dan (−) glikogen sintase. Hasilnya glikogenolisis dan glukosa dilepas ke darah, sesuai slide 'mecah celengan saat puasa'. Pengecoh pertama membalik efek cAMP; pengecoh kedua membalik arah cAMP.",
  "diskriminator": "glukagon → cAMP ↑ → 'buka celengan' (fosforilase on, sintase off).",
  "level": "hard"
 },
 {
  "n": 70,
  "modul": "Biokimia · Glikogenesis & Glikogenolisis",
  "q": "Setelah makan siang tinggi karbohidrat, insulin seorang pria sehat meningkat. Menurut keterangan bagan glikogen di slide, efek insulin pada hati adalah…",
  "opsi": [
   "Menurunkan cAMP yang telah dinaikkan glukagon sehingga sintase aktif",
   "Menaikkan cAMP sehingga fosforilase aktif dan glikogen terurai",
   "Menghambat UDPGlc pirofosforilase sehingga pasokan UDP-glukosa berkurang",
   "Mengaktifkan glukosa-6-fosfatase sehingga glukosa keluar sel",
   "Menurunkan cAMP sehingga fosforilase dan sintase sama-sama mati"
  ],
  "kunciIndex": 0,
  "kunci": "Menurunkan cAMP yang telah dinaikkan glukagon sehingga sintase aktif",
  "rationale": "Keterangan Fig. 18-1: insulin menurunkan kadar cAMP hanya setelah dinaikkan glukagon/epinefrin, jadi insulin melawan efek keduanya. cAMP turun → glikogen sintase tidak lagi dihambat (glikogenesis, 'menabung') dan fosforilase tidak lagi dirangsang. Glukosa-6-fosfatase melepas glukosa, kebalikan dari kebutuhan setelah makan.  —  **Diskriminator:** insulin = 'menabung' → lawan cAMP; glukagon = 'mecah celengan' → naikkan cAMP.",
  "grup": "Glikogenesis & Glikogenolisis",
  "bahas": "Keterangan Fig. 18-1: insulin menurunkan kadar cAMP hanya setelah dinaikkan glukagon/epinefrin, jadi insulin melawan efek keduanya. cAMP turun → glikogen sintase tidak lagi dihambat (glikogenesis, 'menabung') dan fosforilase tidak lagi dirangsang. Glukosa-6-fosfatase melepas glukosa, kebalikan dari kebutuhan setelah makan.",
  "diskriminator": "insulin = 'menabung' → lawan cAMP; glukagon = 'mecah celengan' → naikkan cAMP.",
  "level": "hard"
 },
 {
  "n": 71,
  "modul": "Biokimia · Glikogenesis & Glikogenolisis",
  "q": "Saat puasa panjang, glikogen otot rangka tidak dapat langsung menaikkan kadar glukosa darah, berbeda dengan glikogen hati. Penjelasan yang paling tepat adalah…",
  "opsi": [
   "Otot tidak memiliki glikogen fosforilase sehingga glikogennya tidak dapat terurai",
   "Otot tidak memiliki fosfoglukomutase sehingga G1P tidak terbentuk",
   "Otot tidak memiliki glukosa-6-fosfatase sehingga glukosa tetap terfosforilasi",
   "Otot hanya menyimpan glikogen dengan ikatan α1→6 tanpa α1→4",
   "Otot tidak memiliki reseptor insulin sehingga glikogen tak terbentuk"
  ],
  "kunciIndex": 2,
  "kunci": "Otot tidak memiliki glukosa-6-fosfatase sehingga glukosa tetap terfosforilasi",
  "rationale": "Bagan slide menunjukkan glukosa bebas keluar dari glukosa-6-fosfat lewat glukosa-6-fosfatase di hati. Otot tidak memiliki enzim ini (literatur, Harper), sehingga glukosa-6-fosfat dari glikogenolisis dipakai sendiri untuk glikolisis. Otot tetap punya fosforilase dan fosfoglukomutase. Keterangan gambar juga menyebut glukagon aktif di otot jantung tetapi tidak di otot rangka.  —  **Diskriminator:** pintu keluar glukosa ke darah = glukosa-6-fosfatase (hati, ginjal), bukan otot.",
  "grup": "Glikogenesis & Glikogenolisis",
  "bahas": "Bagan slide menunjukkan glukosa bebas keluar dari glukosa-6-fosfat lewat glukosa-6-fosfatase di hati. Otot tidak memiliki enzim ini (literatur, Harper), sehingga glukosa-6-fosfat dari glikogenolisis dipakai sendiri untuk glikolisis. Otot tetap punya fosforilase dan fosfoglukomutase. Keterangan gambar juga menyebut glukagon aktif di otot jantung tetapi tidak di otot rangka.",
  "diskriminator": "pintu keluar glukosa ke darah = glukosa-6-fosfatase (hati, ginjal), bukan otot.",
  "level": "hard"
 },
 {
  "n": 72,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Seorang penderita DM sudah mengurangi karbohidrat termasuk glukosa, tetapi dietnya masih mengandung protein dan lipid dalam jumlah agak banyak. Glukosa darah puasanya 145 mg/dL (normal menurut slide 60–110 mg/dL). Jenis metabolisme yang paling mungkin menyebabkan hasil tersebut adalah…",
  "opsi": [
   "Glikogenesis",
   "Lipogenesis",
   "Glikolisis",
   "Glukoneogenesis",
   "Transaminasi"
  ],
  "kunciIndex": 3,
  "kunci": "Glukoneogenesis",
  "rationale": "**[UB asli · UB 1.3 #76]** Glukoneogenesis membentuk glukosa dari bahan bukan karbohidrat: asam amino glukogenik, gliserol dari trigliserida, laktat, propionat (tabel slide). Pada DM, insulin yang kurang tidak lagi menekan glukoneogenesis hati, sehingga glukosa puasa tetap tinggi walau karbohidrat dikurangi. Transaminasi hanya memindah gugus amino; glikogenesis, lipogenesis, dan glikolisis justru memakai glukosa.  —  **Diskriminator:** glukosa naik padahal karbohidrat dibatasi → glukosa dibuat dari protein/lemak = glukoneogenesis.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "**[UB asli · UB 1.3 #76]** Glukoneogenesis membentuk glukosa dari bahan bukan karbohidrat: asam amino glukogenik, gliserol dari trigliserida, laktat, propionat (tabel slide). Pada DM, insulin yang kurang tidak lagi menekan glukoneogenesis hati, sehingga glukosa puasa tetap tinggi walau karbohidrat dikurangi. Transaminasi hanya memindah gugus amino; glikogenesis, lipogenesis, dan glikolisis justru memakai glukosa.",
  "diskriminator": "glukosa naik padahal karbohidrat dibatasi → glukosa dibuat dari protein/lemak = glukoneogenesis.",
  "level": "hard",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #76"
 },
 {
  "n": 73,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Menurut slide siklus glukosa-alanin, alanin mendominasi asam amino yang dilepas otot ke darah karena…",
  "opsi": [
   "Alanin paling banyak terkandung dalam protein otot",
   "Alanin satu-satunya asam amino yang bersifat glukogenik",
   "Alanin tidak dapat dipakai sendiri oleh sel otot",
   "Alanin dibentuk di otot dari asetil-KoA hasil lemak",
   "Alanin disintesis di otot lewat transaminasi piruvat"
  ],
  "kunciIndex": 4,
  "kunci": "Alanin disintesis di otot lewat transaminasi piruvat",
  "rationale": "Slide: dominasi alanin dalam aliran keluar asam amino dari otot mencerminkan sintesisnya di otot melalui transaminasi piruvat (piruvat dari glukosa). Alanin bukan satu-satunya asam amino glukogenik; asetil-KoA tidak dapat menjadi kerangka glukosa.  —  **Diskriminator:** alanin = piruvat + gugus amino; asalnya dari glukosa otot, kembali jadi glukosa di hati.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Slide: dominasi alanin dalam aliran keluar asam amino dari otot mencerminkan sintesisnya di otot melalui transaminasi piruvat (piruvat dari glukosa). Alanin bukan satu-satunya asam amino glukogenik; asetil-KoA tidak dapat menjadi kerangka glukosa.",
  "diskriminator": "alanin = piruvat + gugus amino; asalnya dari glukosa otot, kembali jadi glukosa di hati.",
  "level": "medium"
 },
 {
  "n": 74,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Seorang wanita 40 tahun memakai kortikosteroid dosis tinggi jangka panjang dan kini glukosa darah puasanya meningkat. Berdasarkan tabel glukoneogenesis di slide, mekanisme yang paling sesuai adalah…",
  "opsi": [
   "Kortisol merangsang glukoneogenesis hati dari asam amino dan gliserol",
   "Kortisol menghambat glukoneogenesis hati sehingga glikogen menumpuk",
   "Kortisol meniru kerja insulin pada glukoneogenesis ginjal",
   "Kortisol merangsang glikolisis hati sehingga piruvat dan laktat menumpuk berlebih",
   "Kortisol menghambat siklus glukosa-alanin di otot rangka"
  ],
  "kunciIndex": 0,
  "kunci": "Kortisol merangsang glukoneogenesis hati dari asam amino dan gliserol",
  "rationale": "Tabel slide: regulasi glukoneogenesis hati = glukagon (+), kortisol (+), insulin (−). Kortisol berlebih menambah pembentukan glukosa dari prekursor (asam amino glukogenik, gliserol, laktat) sehingga glukosa puasa naik. Insulin justru (−), jadi kortisol tidak 'meniru' insulin.  —  **Diskriminator:** hormon (+) glukoneogenesis = glukagon & kortisol; satu-satunya (−) = insulin.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Tabel slide: regulasi glukoneogenesis hati = glukagon (+), kortisol (+), insulin (−). Kortisol berlebih menambah pembentukan glukosa dari prekursor (asam amino glukogenik, gliserol, laktat) sehingga glukosa puasa naik. Insulin justru (−), jadi kortisol tidak 'meniru' insulin.",
  "diskriminator": "hormon (+) glukoneogenesis = glukagon & kortisol; satu-satunya (−) = insulin.",
  "level": "hard"
 },
 {
  "n": 75,
  "modul": "Biokimia · Glukoneogenesis & Siklus Glukosa-Alanin",
  "q": "Pasien dengan asidosis metabolik berat dan puasa lama. Menurut tabel glukoneogenesis di slide, organ dan prekursor yang sumbangannya paling meningkat dalam keadaan ini adalah…",
  "opsi": [
   "Hati, dengan propionat sebagai prekursor",
   "Otot rangka, dengan alanin sebagai prekursor",
   "Ginjal, dengan glutamin sebagai prekursor",
   "Hati, dengan gliserol sebagai prekursor",
   "Ginjal, dengan asetil-KoA sebagai prekursor"
  ],
  "kunciIndex": 2,
  "kunci": "Ginjal, dengan glutamin sebagai prekursor",
  "rationale": "Tabel slide: ginjal mendukung glukoneogenesis terutama saat puasa lama/stres, prekursor utama glutamin dan laktat, diatur juga oleh pH asam-basa. Pada asidosis, ginjal memecah glutamin (melepas NH3 untuk membuang asam, literatur) dan kerangka karbonnya menjadi glukosa. Otot tidak melakukan glukoneogenesis; asetil-KoA bukan prekursor glukosa.  —  **Diskriminator:** puasa pendek = hati; puasa lama/asidosis = ginjal + glutamin.",
  "grup": "Glukoneogenesis & Siklus Glukosa-Alanin",
  "bahas": "Tabel slide: ginjal mendukung glukoneogenesis terutama saat puasa lama/stres, prekursor utama glutamin dan laktat, diatur juga oleh pH asam-basa. Pada asidosis, ginjal memecah glutamin (melepas NH3 untuk membuang asam, literatur) dan kerangka karbonnya menjadi glukosa. Otot tidak melakukan glukoneogenesis; asetil-KoA bukan prekursor glukosa.",
  "diskriminator": "puasa pendek = hati; puasa lama/asidosis = ginjal + glutamin.",
  "level": "hard"
 },
 {
  "n": 76,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Arsenit pada siklus Krebs menghambat langkah…",
  "opsi": [
   "Suksinil-KoA menjadi alfa-ketoglutarat",
   "Suksinil-KoA menjadi suksinat",
   "Suksinat menjadi fumarat",
   "Alfa-ketoglutarat menjadi suksinil-KoA",
   "Isositrat menjadi alfa-ketoglutarat"
  ],
  "kunciIndex": 3,
  "kunci": "Alfa-ketoglutarat menjadi suksinil-KoA",
  "rationale": "**[UB asli · UB 1.3 #4]** Slide 'yang mengganggu': arsenit = inhibitor kompleks alfa-ketoglutarat dehidrogenase, enzim yang mengubah alfa-ketoglutarat menjadi suksinil-KoA. Arah sebaliknya tidak terjadi di siklus. Suksinat → fumarat dihambat malonat; isositrat → alfa-ketoglutarat dikerjakan isositrat dehidrogenase.  —  **Diskriminator:** arsenit ↔ alfa-KG DH (kompleks berlipoat); malonat ↔ suksinat DH; fluoroasetat ↔ akonitase.",
  "grup": "Siklus Krebs",
  "bahas": "**[UB asli · UB 1.3 #4]** Slide 'yang mengganggu': arsenit = inhibitor kompleks alfa-ketoglutarat dehidrogenase, enzim yang mengubah alfa-ketoglutarat menjadi suksinil-KoA. Arah sebaliknya tidak terjadi di siklus. Suksinat → fumarat dihambat malonat; isositrat → alfa-ketoglutarat dikerjakan isositrat dehidrogenase.",
  "diskriminator": "arsenit ↔ alfa-KG DH (kompleks berlipoat); malonat ↔ suksinat DH; fluoroasetat ↔ akonitase.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #4"
 },
 {
  "n": 77,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Seorang pria 50 tahun dengan alkoholisme kronik dan gizi buruk kekurangan vitamin B1 (tiamin). Menurut bagan siklus asam sitrat di slide, enzim siklus Krebs yang paling langsung terganggu adalah…",
  "opsi": [
   "Sitrat sintase",
   "Akonitase",
   "Suksinat dehidrogenase (kompleks II rantai respirasi)",
   "Malat dehidrogenase",
   "Kompleks alfa-ketoglutarat dehidrogenase"
  ],
  "kunciIndex": 4,
  "kunci": "Kompleks alfa-ketoglutarat dehidrogenase",
  "rationale": "Bagan slide: kofaktor kompleks alfa-ketoglutarat dehidrogenase = tiamin difosfat, lipoat, NAD+, FAD, dan KoA; slide 'yang membantu' menyebut koenzim vitamin B1. Tiamin difosfat adalah bentuk aktif vitamin B1, jadi defisiensinya melemahkan langkah ini (juga piruvat dehidrogenase, literatur). Akonitase memerlukan Fe2+; suksinat dehidrogenase memakai FAD; malat dehidrogenase memakai NAD+.  —  **Diskriminator:** tiamin difosfat dan lipoat hanya pada dehidrogenase 'kompleks' (alfa-KG DH, piruvat DH).",
  "grup": "Siklus Krebs",
  "bahas": "Bagan slide: kofaktor kompleks alfa-ketoglutarat dehidrogenase = tiamin difosfat, lipoat, NAD+, FAD, dan KoA; slide 'yang membantu' menyebut koenzim vitamin B1. Tiamin difosfat adalah bentuk aktif vitamin B1, jadi defisiensinya melemahkan langkah ini (juga piruvat dehidrogenase, literatur). Akonitase memerlukan Fe2+; suksinat dehidrogenase memakai FAD; malat dehidrogenase memakai NAD+.",
  "diskriminator": "tiamin difosfat dan lipoat hanya pada dehidrogenase 'kompleks' (alfa-KG DH, piruvat DH).",
  "level": "hard"
 },
 {
  "n": 78,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Seorang anak tidak sengaja menelan racun tikus yang mengandung fluoroasetat. Menurut bagan inhibitor siklus asam sitrat di slide, metabolit yang paling diharapkan menumpuk adalah…",
  "opsi": [
   "Sitrat",
   "Isositrat",
   "Alfa-ketoglutarat",
   "Suksinat",
   "Oksaloasetat"
  ],
  "kunciIndex": 0,
  "kunci": "Sitrat",
  "rationale": "Bagan slide: fluoroasetat menghambat akonitase, enzim yang mengubah sitrat → cis-akonitat → isositrat. Substrat sebelum blok (sitrat) menumpuk, produk sesudahnya (isositrat, alfa-ketoglutarat, dst.) berkurang. Fluoroasetat masuk sebagai fluoroasetil-KoA dan diubah menjadi fluorositrat yang menghambat akonitase (literatur).  —  **Diskriminator:** inhibitor → yang menumpuk adalah substrat TEPAT sebelum enzim yang dihambat.",
  "grup": "Siklus Krebs",
  "bahas": "Bagan slide: fluoroasetat menghambat akonitase, enzim yang mengubah sitrat → cis-akonitat → isositrat. Substrat sebelum blok (sitrat) menumpuk, produk sesudahnya (isositrat, alfa-ketoglutarat, dst.) berkurang. Fluoroasetat masuk sebagai fluoroasetil-KoA dan diubah menjadi fluorositrat yang menghambat akonitase (literatur).",
  "diskriminator": "inhibitor → yang menumpuk adalah substrat TEPAT sebelum enzim yang dihambat.",
  "level": "hard"
 },
 {
  "n": 79,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Pada percobaan mitokondria hati, ditambahkan malonat. Menurut slide, akibat yang paling tepat adalah…",
  "opsi": [
   "Sitrat menumpuk dan pembentukan NADH pertama terhenti",
   "Fumarat menumpuk dan pembentukan GTP menurun",
   "Suksinat menumpuk dan pembentukan FADH2 menurun",
   "Malat menumpuk dan pembentukan NADH terakhir terhenti",
   "Alfa-ketoglutarat menumpuk dan CO2 kedua tidak terbentuk"
  ],
  "kunciIndex": 2,
  "kunci": "Suksinat menumpuk dan pembentukan FADH2 menurun",
  "rationale": "Slide: malonat = inhibitor suksinat dehidrogenase, satu-satunya enzim siklus yang menghasilkan FADH2. Substratnya (suksinat) menumpuk dan FADH2 berkurang. Malonat mirip suksinat secara struktur sehingga bersaing di situs aktif (inhibitor kompetitif, literatur). Pengecoh lain memasangkan penumpukan metabolit dengan blok enzim yang berbeda.  —  **Diskriminator:** suksinat DH = satu-satunya penghasil FADH2 → blok di sini mengurangi FADH2.",
  "grup": "Siklus Krebs",
  "bahas": "Slide: malonat = inhibitor suksinat dehidrogenase, satu-satunya enzim siklus yang menghasilkan FADH2. Substratnya (suksinat) menumpuk dan FADH2 berkurang. Malonat mirip suksinat secara struktur sehingga bersaing di situs aktif (inhibitor kompetitif, literatur). Pengecoh lain memasangkan penumpukan metabolit dengan blok enzim yang berbeda.",
  "diskriminator": "suksinat DH = satu-satunya penghasil FADH2 → blok di sini mengurangi FADH2.",
  "level": "hard"
 },
 {
  "n": 80,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Pada bagan siklus asam sitrat di slide, langkah suksinil-KoA → suksinat yang menghasilkan ATP/GTP dikatalisis oleh enzim dan ion mineral…",
  "opsi": [
   "Suksinat dehidrogenase dengan FAD",
   "Alfa-KG dehidrogenase dengan Mn2+",
   "Akonitase dengan Fe2+",
   "Suksinat tiokinase dengan Mg2+",
   "Isositrat dehidrogenase dengan Mg2+"
  ],
  "kunciIndex": 3,
  "kunci": "Suksinat tiokinase dengan Mg2+",
  "rationale": "Bagan slide: succinate thiokinase (suksinil-KoA sintetase) mengubah suksinil-KoA menjadi suksinat, membebaskan CoA-SH dan menghasilkan ATP dari ADP + Pi, dengan Mg2+ sebagai koenzim mineral. Fe2+ menyertai akonitase; Mg2+/Mn2+ juga tampak pada isositrat dehidrogenase, tetapi langkah itu menghasilkan NADH, bukan ATP.  —  **Diskriminator:** satu-satunya fosforilasi tingkat substrat di siklus = suksinat tiokinase (memecah ikatan tioester).",
  "grup": "Siklus Krebs",
  "bahas": "Bagan slide: succinate thiokinase (suksinil-KoA sintetase) mengubah suksinil-KoA menjadi suksinat, membebaskan CoA-SH dan menghasilkan ATP dari ADP + Pi, dengan Mg2+ sebagai koenzim mineral. Fe2+ menyertai akonitase; Mg2+/Mn2+ juga tampak pada isositrat dehidrogenase, tetapi langkah itu menghasilkan NADH, bukan ATP.",
  "diskriminator": "satu-satunya fosforilasi tingkat substrat di siklus = suksinat tiokinase (memecah ikatan tioester).",
  "level": "medium"
 },
 {
  "n": 81,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Slide langkah siklus Krebs menulis suksinat diubah suksinat dehidrogenase 'menjadi malate'. Menurut bagan siklus pada slide lain, urutan yang benar adalah…",
  "opsi": [
   "Suksinat → malat langsung oleh suksinat dehidrogenase",
   "Suksinat → oksaloasetat → malat (malat dehidrogenase)",
   "Suksinat → fumarat (fumarase) → malat (suksinat DH)",
   "Suksinat → suksinil-KoA → malat (suksinat tiokinase)",
   "Suksinat → fumarat (suksinat DH) → malat (fumarase)"
  ],
  "kunciIndex": 4,
  "kunci": "Suksinat → fumarat (suksinat DH) → malat (fumarase)",
  "rationale": "Bagan slide 21: suksinat dehidrogenase (FAD → FADH2) membentuk fumarat, lalu fumarase menambahkan H2O membentuk L-malat, baru malat dehidrogenase membentuk oksaloasetat. **Catatan:** slide langkah siklus melompati fumarat dan fumarase; bagan di dek yang sama memuatnya, jadi bagan yang dipakai.  —  **Diskriminator:** dehidrogenase membuat ikatan rangkap (fumarat); fumarase menambahkan air (malat).",
  "grup": "Siklus Krebs",
  "bahas": "Bagan slide 21: suksinat dehidrogenase (FAD → FADH2) membentuk fumarat, lalu fumarase menambahkan H2O membentuk L-malat, baru malat dehidrogenase membentuk oksaloasetat. **Catatan:** slide langkah siklus melompati fumarat dan fumarase; bagan di dek yang sama memuatnya, jadi bagan yang dipakai.",
  "diskriminator": "dehidrogenase membuat ikatan rangkap (fumarat); fumarase menambahkan air (malat).",
  "level": "medium"
 },
 {
  "n": 82,
  "modul": "Biokimia · Siklus Krebs",
  "q": "Pasien syok dengan hipoksia jaringan berat. Menurut bagan Harper di slide (siklus asam sitrat dan rantai respirasi), mengapa siklus asam sitrat ikut terhenti walaupun tidak ada enzim siklus yang dihambat langsung?",
  "opsi": [
   "NADH dan FADH2 tidak dioksidasi kembali sehingga NAD+ dan FAD habis",
   "O2 adalah substrat langsung sitrat sintase",
   "Asetil-KoA tidak dapat lagi dibentuk dari asam lemak maupun dari piruvat",
   "CO2 menumpuk dan menghambat akonitase",
   "ATP berlebih menghambat seluruh dehidrogenase siklus"
  ],
  "kunciIndex": 0,
  "kunci": "NADH dan FADH2 tidak dioksidasi kembali sehingga NAD+ dan FAD habis",
  "rationale": "Bagan slide: '2H' dari dehidrogenase siklus diteruskan ke rantai respirasi (NAD, Fp, Q, sitokrom) hingga O2 menjadi H2O; tanda anaerobiosis (hipoksia, anoksia) memutus rantai ini. Tanpa O2, NADH/FADH2 tidak dioksidasi, NAD+ dan FAD tidak tersedia bagi isositrat, alfa-KG, suksinat, dan malat dehidrogenase, sehingga siklus berhenti. O2 tidak dipakai langsung oleh enzim siklus.  —  **Diskriminator:** siklus Krebs 'aerob' secara tidak langsung: ia butuh NAD+/FAD yang hanya diregenerasi rantai respirasi.",
  "grup": "Siklus Krebs",
  "bahas": "Bagan slide: '2H' dari dehidrogenase siklus diteruskan ke rantai respirasi (NAD, Fp, Q, sitokrom) hingga O2 menjadi H2O; tanda anaerobiosis (hipoksia, anoksia) memutus rantai ini. Tanpa O2, NADH/FADH2 tidak dioksidasi, NAD+ dan FAD tidak tersedia bagi isositrat, alfa-KG, suksinat, dan malat dehidrogenase, sehingga siklus berhenti. O2 tidak dipakai langsung oleh enzim siklus.",
  "diskriminator": "siklus Krebs 'aerob' secara tidak langsung: ia butuh NAD+/FAD yang hanya diregenerasi rantai respirasi.",
  "level": "hard"
 },
 {
  "n": 83,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Diabetes melitus tipe 2 (NIDDM) terutama disebabkan oleh…",
  "opsi": [
   "Defisiensi insulin absolut sejak awal",
   "Destruksi autoimun sel beta pankreas",
   "Resistensi insulin pada jaringan perifer",
   "Kelebihan sekresi glukagon oleh sel alfa",
   "Defisiensi enzim glukosa-6-fosfatase hati"
  ],
  "kunciIndex": 2,
  "kunci": "Resistensi insulin pada jaringan perifer",
  "rationale": "**[UB asli · UB 1.3 #75]** Slide DM: insulin normalnya memasukkan glukosa darah ke otot; DM tipe 2 disebut NIDDM (tidak bergantung insulin). Masalah utamanya sel tidak merespons insulin (resistensi), dengan defisiensi insulin yang relatif. Defisiensi absolut akibat destruksi autoimun sel beta = DM tipe 1 (IDDM). **Catatan:** naskah kating merujuk butir ini ke PPT asistensi biokimia; opsinya hanya dua (resistensi vs defisiensi), tiga opsi ditambahkan.  —  **Diskriminator:** tipe 1 = insulin tidak ada (IDDM); tipe 2 = insulin ada tetapi tidak 'didengar' (NIDDM).",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "**[UB asli · UB 1.3 #75]** Slide DM: insulin normalnya memasukkan glukosa darah ke otot; DM tipe 2 disebut NIDDM (tidak bergantung insulin). Masalah utamanya sel tidak merespons insulin (resistensi), dengan defisiensi insulin yang relatif. Defisiensi absolut akibat destruksi autoimun sel beta = DM tipe 1 (IDDM). **Catatan:** naskah kating merujuk butir ini ke PPT asistensi biokimia; opsinya hanya dua (resistensi vs defisiensi), tiga opsi ditambahkan.",
  "diskriminator": "tipe 1 = insulin tidak ada (IDDM); tipe 2 = insulin ada tetapi tidak 'didengar' (NIDDM).",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #75"
 },
 {
  "n": 84,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Seorang pria 45 tahun: GDP 145 mg/dL, glukosa 2 jam PP 210 mg/dL, HbA1c 7,8 %. Interpretasi yang tepat berdasarkan batas di slide adalah…",
  "opsi": [
   "Hanya GDP yang abnormal; 2 jam PP dan HbA1c masih normal",
   "GDP dan 2 jam PP abnormal, tetapi HbA1c masih di bawah ambang slide",
   "Ketiganya normal karena batas 2 jam PP menurut slide < 250 mg/dL",
   "Ketiganya melampaui batas slide; HbA1c menunjukkan hiperglikemia berbulan-bulan",
   "Hanya HbA1c yang abnormal; GDP dan 2 jam PP masih berada di dalam batas normal slide"
  ],
  "kunciIndex": 3,
  "kunci": "Ketiganya melampaui batas slide; HbA1c menunjukkan hiperglikemia berbulan-bulan",
  "rationale": "Slide: GDP normal 60–110, 2 jam PP < 170, HbA1c < 6,5 (ideal < 5,7). 145 > 110, 210 > 170, 7,8 > 6,5. HbA1c mencerminkan rerata glukosa sekitar 2–3 bulan (masa hidup eritrosit, literatur), jadi menunjukkan hiperglikemia yang menetap, bukan sesaat. **Catatan:** batas slide (60–110; < 170) berbeda dari rujukan umum (GDP ≈ 70–99; 2 jam < 140); kunci memakai angka slide, dan pada kasus ini kesimpulannya sama.  —  **Diskriminator:** GDP & 2 jam PP = potret saat ini; HbA1c = rekaman 2–3 bulan.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide: GDP normal 60–110, 2 jam PP < 170, HbA1c < 6,5 (ideal < 5,7). 145 > 110, 210 > 170, 7,8 > 6,5. HbA1c mencerminkan rerata glukosa sekitar 2–3 bulan (masa hidup eritrosit, literatur), jadi menunjukkan hiperglikemia yang menetap, bukan sesaat. **Catatan:** batas slide (60–110; < 170) berbeda dari rujukan umum (GDP ≈ 70–99; 2 jam < 140); kunci memakai angka slide, dan pada kasus ini kesimpulannya sama.",
  "diskriminator": "GDP & 2 jam PP = potret saat ini; HbA1c = rekaman 2–3 bulan.",
  "level": "hard"
 },
 {
  "n": 85,
  "modul": "Biokimia · Gula Darah & Pemeriksaan",
  "q": "Pasien wanita 32 tahun penderita DM yang memakai insulin datang lemas, gemetar (ngewel), dan berkeringat dingin. Glukometer menunjukkan 48 mg/dL. Simpulan dan langkah awal yang paling tepat adalah…",
  "opsi": [
   "Hiperglikemia; tambah dosis insulin kerja cepat",
   "Hipoglikemia; konfirmasi dulu dengan reduksi urin Benedict",
   "Normoglikemia; keluhan karena kelelahan, cukup istirahat",
   "Hiperglikemia; periksa HbA1c dahulu sebelum memberi terapi apa pun",
   "Hipoglikemia; segera beri glukosa atau karbohidrat cepat serap"
  ],
  "kunciIndex": 4,
  "kunci": "Hipoglikemia; segera beri glukosa atau karbohidrat cepat serap",
  "rationale": "Slide: pasien DM lemas dan ngewel bisa hipo- atau hiperglikemia, harus dipastikan dengan monitoring glukosa darah yang akurat. 48 mg/dL di bawah batas bawah slide (60), jadi hipoglikemia; penanganan awalnya pemberian glukosa (literatur). Reduksi urin hanya konfirmator dan tidak dapat mendeteksi hipoglikemia; HbA1c tidak menggambarkan kondisi saat ini. Menambah insulin akan memperberat keadaan.  —  **Diskriminator:** keluhan sama (lemas, ngewel) → bedakan hipo vs hiper dengan GULA DARAH, bukan urin atau HbA1c.",
  "grup": "Gula Darah & Pemeriksaan",
  "bahas": "Slide: pasien DM lemas dan ngewel bisa hipo- atau hiperglikemia, harus dipastikan dengan monitoring glukosa darah yang akurat. 48 mg/dL di bawah batas bawah slide (60), jadi hipoglikemia; penanganan awalnya pemberian glukosa (literatur). Reduksi urin hanya konfirmator dan tidak dapat mendeteksi hipoglikemia; HbA1c tidak menggambarkan kondisi saat ini. Menambah insulin akan memperberat keadaan.",
  "diskriminator": "keluhan sama (lemas, ngewel) → bedakan hipo vs hiper dengan GULA DARAH, bukan urin atau HbA1c.",
  "level": "hard"
 }
];
