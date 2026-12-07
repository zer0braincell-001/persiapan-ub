/* Bank soal Blok 1.3 — MATERI DOSEN: Metabolisme Asam Nukleat & Metabolisme Porfirin (Veronika Ika Budiastuti, Biokimia FK UNS 2026).
   Berkas: modul PDF "Metabolisme Asam Nukleat" (42 hlm, teks + render) dan PPT "Metabolisme Porfirin" (hanya teks .txt; gambar/tabel
   seperti jenis porfiria, pencetus porfiria, produk heme oksigenase tidak terbaca — tidak dikarang, fakta pengganti ditandai "(literatur)").
   Bukan naskah asli; kunci dari analisis berkas. Butir UB asli ditandai [UB asli · UB 1.3 #n] (#67, 68, 79, 86, 93, 94, 95, 96, 97).
   Ditandai **Catatan:** jembatan metin ditulis "(=NH−)" (seharusnya =CH−); bilirubin terkonjugasi ditulis "non polar/larut air"
   (seharusnya polar); fototerapi "biru/UV"/dijemur matahari (literatur: cahaya biru, bukan UV); slide pre-hepatik "kapasitas konjugasi
   masih cukup" vs kunci kating #67 "kapasitas konjugasi tidak cukup".
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-nukleat-porfirin"] = [
 {
  "n": 1,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Langkah pertama biosintesis porfirin membentuk δ-ALA dari dua substrat. Kedua substrat itu adalah…",
  "opsi": [
   "Glutamin dan aspartat",
   "Asetil-KoA dan oksaloasetat",
   "Glisin dan karbamoil fosfat",
   "Serin dan malonil-KoA",
   "Glisin dan suksinil-KoA"
  ],
  "kunciIndex": 4,
  "kunci": "Glisin dan suksinil-KoA",
  "rationale": "Slide Langkah 1: glisin + suksinil-KoA → δ-ALA + CO2 + CoA-SH, dikatalisis ALA sintase (ALAS) di mitokondria. Glutamin dan aspartat adalah donor atom cincin purin/pirimidin (kuliah asam nukleat), asetil-KoA + oksaloasetat membentuk sitrat, karbamoil fosfat + aspartat mengawali cincin pirimidin.  —  **Diskriminator:** Heme = glisin + suksinil-KoA; pirimidin = karbamoil fosfat + aspartat; purin = glisin + glutamin + aspartat + CO2 + formil-THF.",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide Langkah 1: glisin + suksinil-KoA → δ-ALA + CO2 + CoA-SH, dikatalisis ALA sintase (ALAS) di mitokondria. Glutamin dan aspartat adalah donor atom cincin purin/pirimidin (kuliah asam nukleat), asetil-KoA + oksaloasetat membentuk sitrat, karbamoil fosfat + aspartat mengawali cincin pirimidin.",
  "diskriminator": "Heme = glisin + suksinil-KoA; pirimidin = karbamoil fosfat + aspartat; purin = glisin + glutamin + aspartat + CO2 + formil-THF.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Kofaktor yang diperlukan ALA sintase (ALAS) pada langkah pertama sintesis heme adalah…",
  "opsi": [
   "Tiamin pirofosfat (vitamin B1)",
   "Biotin (vitamin B7)",
   "Tetrahidrofolat (vitamin B9)",
   "Flavin adenin dinukleotida (B2)",
   "Piridoksal fosfat (vitamin B6)"
  ],
  "kunciIndex": 4,
  "kunci": "Piridoksal fosfat (vitamin B6)",
  "rationale": "Slide: kofaktor yang diperlukan ALAS adalah piridoksal fosfat (PLP), bentuk aktif vitamin B6. PLP adalah kofaktor khas reaksi yang melibatkan asam amino (di sini glisin). TPP untuk dekarboksilasi oksidatif asam α-keto, biotin untuk karboksilasi, THF untuk transfer satu karbon.  —  **Diskriminator:** Reaksi yang memakai asam amino sebagai substrat (transaminasi, dekarboksilasi asam amino, ALAS) → PLP.",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide: kofaktor yang diperlukan ALAS adalah piridoksal fosfat (PLP), bentuk aktif vitamin B6. PLP adalah kofaktor khas reaksi yang melibatkan asam amino (di sini glisin). TPP untuk dekarboksilasi oksidatif asam α-keto, biotin untuk karboksilasi, THF untuk transfer satu karbon.",
  "diskriminator": "Reaksi yang memakai asam amino sebagai substrat (transaminasi, dekarboksilasi asam amino, ALAS) → PLP.",
  "level": "easy"
 },
 {
  "n": 3,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Menurut slide, alasan utama langkah pembentukan δ-ALA berlangsung di mitokondria adalah…",
  "opsi": [
   "Glisin hanya dapat disintesis di dalam matriks mitokondria hepatosit dan eritroblas",
   "ALA dehidratase menempel pada membran dalam mitokondria eritroblas",
   "Reaksinya memerlukan O2 dan lingkungan redoks Fe2+/Fe3+ yang kuat",
   "Piridoksal fosfat hanya dibentuk dari vitamin B6 di mitokondria",
   "Suksinil-KoA dihasilkan siklus TCA yang hanya berlangsung di mitokondria"
  ],
  "kunciIndex": 4,
  "kunci": "Suksinil-KoA dihasilkan siklus TCA yang hanya berlangsung di mitokondria",
  "rationale": "Slide Langkah 1 menjawab 'mengapa di mitokondria': suksinil-KoA tersedia dari siklus TCA yang hanya ada di mitokondria, ALAS menempel pada membran mitokondria, dan PLP bekerja optimal di sana. Kebutuhan O2 dan redoks Fe adalah alasan langkah 6–8, bukan langkah 1. ALA dehidratase justru enzim sitosol.  —  **Diskriminator:** Lokasi enzim mengikuti lokasi substratnya: suksinil-KoA (TCA) → mitokondria.",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide Langkah 1 menjawab 'mengapa di mitokondria': suksinil-KoA tersedia dari siklus TCA yang hanya ada di mitokondria, ALAS menempel pada membran mitokondria, dan PLP bekerja optimal di sana. Kebutuhan O2 dan redoks Fe adalah alasan langkah 6–8, bukan langkah 1. ALA dehidratase justru enzim sitosol.",
  "diskriminator": "Lokasi enzim mengikuti lokasi substratnya: suksinil-KoA (TCA) → mitokondria.",
  "level": "medium"
 },
 {
  "n": 4,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Tahap sintesis heme yang berlangsung di SITOSOL adalah…",
  "opsi": [
   "Kondensasi glisin dengan suksinil-KoA membentuk δ-ALA",
   "Oksidasi koproporfirinogen III menjadi protoporfirinogen IX",
   "Oksidasi protoporfirinogen IX menjadi protoporfirin IX",
   "Pembentukan PBG hingga koproporfirinogen III",
   "Penyisipan Fe2+ ke protoporfirin IX oleh ferokelatase"
  ],
  "kunciIndex": 3,
  "kunci": "Pembentukan PBG hingga koproporfirinogen III",
  "rationale": "Slide: langkah 1 (ALAS) di mitokondria; δ-ALA keluar ke sitosol untuk langkah 2–5 (ALA dehidratase → PBG, PBG deaminase → HMB, uroporfirinogen III sintase, uroporfirinogen dekarboksilase → koproporfirinogen III); koproporfirinogen kembali ke mitokondria untuk langkah 6–8 (dua oksidase dan ferokelatase).  —  **Diskriminator:** Pola lokasi: mitokondria (1) → sitosol (2–5) → mitokondria (6–8). Semua tahap 'oksidase' dan ferokelatase di mitokondria.",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide: langkah 1 (ALAS) di mitokondria; δ-ALA keluar ke sitosol untuk langkah 2–5 (ALA dehidratase → PBG, PBG deaminase → HMB, uroporfirinogen III sintase, uroporfirinogen dekarboksilase → koproporfirinogen III); koproporfirinogen kembali ke mitokondria untuk langkah 6–8 (dua oksidase dan ferokelatase).",
  "diskriminator": "Pola lokasi: mitokondria (1) → sitosol (2–5) → mitokondria (6–8). Semua tahap 'oksidase' dan ferokelatase di mitokondria.",
  "level": "medium"
 },
 {
  "n": 5,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Enzim yang menggabungkan dua molekul δ-ALA menjadi porfobilinogen (PBG) adalah…",
  "opsi": [
   "ALA sintase (ALAS)",
   "ALA dehidratase (PBG sintase)",
   "PBG deaminase (HMB sintase)",
   "Uroporfirinogen III sintase",
   "Uroporfirinogen dekarboksilase"
  ],
  "kunciIndex": 1,
  "kunci": "ALA dehidratase (PBG sintase)",
  "rationale": "Slide Langkah 2: 2 δ-ALA → PBG + 2 H2O, enzim ALA dehidratase (nama lain porfobilinogen sintase), di sitosol. Nama 'dehidratase' sudah memberi petunjuk: reaksinya melepaskan air. PBG deaminase bekerja pada langkah berikutnya (4 PBG → HMB + 4 NH3).  —  **Diskriminator:** Nama enzim = reaksinya: dehidratase lepas H2O (ALA → PBG), deaminase lepas NH3 (PBG → HMB), dekarboksilase lepas CO2 (uro → kopro).",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide Langkah 2: 2 δ-ALA → PBG + 2 H2O, enzim ALA dehidratase (nama lain porfobilinogen sintase), di sitosol. Nama 'dehidratase' sudah memberi petunjuk: reaksinya melepaskan air. PBG deaminase bekerja pada langkah berikutnya (4 PBG → HMB + 4 NH3).",
  "diskriminator": "Nama enzim = reaksinya: dehidratase lepas H2O (ALA → PBG), deaminase lepas NH3 (PBG → HMB), dekarboksilase lepas CO2 (uro → kopro).",
  "level": "easy"
 },
 {
  "n": 6,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Pasangan senyawa antara sintesis heme dan bentuk strukturnya yang BENAR adalah…",
  "opsi": [
   "Hidroksimetilbilan (HMB) – tetrapirol linear",
   "Porfobilinogen (PBG) – tetrapirol linear berantai empat",
   "δ-ALA – cincin pirol tunggal",
   "Uroporfirinogen III – tetrapirol linear",
   "Biliverdin – tetrapirol siklik"
  ],
  "kunciIndex": 0,
  "kunci": "Hidroksimetilbilan (HMB) – tetrapirol linear",
  "rationale": "Slide: δ-ALA adalah molekul linear (belum bercincin), PBG = cincin pirol tunggal, HMB = tetrapirol linear (4 PBG dirangkai), uroporfirinogen III = tetrapirol siklik (hasil siklisasi). Biliverdin adalah tetrapirol linear hasil pembukaan cincin heme oleh heme oksigenase.  —  **Diskriminator:** Jalur sintesis: linear → 1 cincin pirol → 4 pirol linear → 4 pirol siklik. Jalur katabolisme membalik: siklik → linear (biliverdin, bilirubin).",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide: δ-ALA adalah molekul linear (belum bercincin), PBG = cincin pirol tunggal, HMB = tetrapirol linear (4 PBG dirangkai), uroporfirinogen III = tetrapirol siklik (hasil siklisasi). Biliverdin adalah tetrapirol linear hasil pembukaan cincin heme oleh heme oksigenase.",
  "diskriminator": "Jalur sintesis: linear → 1 cincin pirol → 4 pirol linear → 4 pirol siklik. Jalur katabolisme membalik: siklik → linear (biliverdin, bilirubin).",
  "level": "medium"
 },
 {
  "n": 7,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Enzim yang mengubah uroporfirinogen III menjadi koproporfirinogen III, beserta kompartemennya, adalah…",
  "opsi": [
   "Uroporfirinogen dekarboksilase, di mitokondria",
   "Koproporfirinogen oksidase, di mitokondria",
   "Uroporfirinogen III sintase, di sitosol",
   "Uroporfirinogen dekarboksilase, di sitosol",
   "Protoporfirinogen oksidase, di mitokondria"
  ],
  "kunciIndex": 3,
  "kunci": "Uroporfirinogen dekarboksilase, di sitosol",
  "rationale": "Slide Langkah 5: uroporfirinogen III → koproporfirinogen III + 4 CO2 oleh uroporfirinogen dekarboksilase di sitosol (reaksinya mudah, tanpa oksidasi kuat). Setelah itu koproporfirinogen pindah ke mitokondria. Uroporfirinogen III sintase bekerja satu langkah sebelumnya (HMB → uroporfirinogen III).  —  **Diskriminator:** Uro → kopro = lepas 4 CO2 (dekarboksilase, sitosol); kopro → proto = oksidase (mitokondria).",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide Langkah 5: uroporfirinogen III → koproporfirinogen III + 4 CO2 oleh uroporfirinogen dekarboksilase di sitosol (reaksinya mudah, tanpa oksidasi kuat). Setelah itu koproporfirinogen pindah ke mitokondria. Uroporfirinogen III sintase bekerja satu langkah sebelumnya (HMB → uroporfirinogen III).",
  "diskriminator": "Uro → kopro = lepas 4 CO2 (dekarboksilase, sitosol); kopro → proto = oksidase (mitokondria).",
  "level": "medium"
 },
 {
  "n": 8,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Koproporfirinogen III harus masuk kembali ke mitokondria untuk langkah 6–8 karena…",
  "opsi": [
   "Tahap berikutnya memerlukan suksinil-KoA yang hanya tersedia dari siklus TCA",
   "Tahap berikutnya memerlukan PLP yang hanya bekerja optimal di matriks mitokondria",
   "Tahap berikutnya berupa oksidasi yang memerlukan O2 dan oksidase mitokondria",
   "Siklisasi tetrapirol linear menjadi cincin hanya dapat berlangsung di mitokondria",
   "Koproporfirinogen bersifat toksik sehingga harus disekuestrasi dalam mitokondria"
  ],
  "kunciIndex": 2,
  "kunci": "Tahap berikutnya berupa oksidasi yang memerlukan O2 dan oksidase mitokondria",
  "rationale": "Slide 'Mengapa harus kembali ke mitokondria': langkah 6–8 memerlukan oksidasi berat (butuh O2), enzim oksidase khas mitokondria (koproporfirinogen oksidase, protoporfirinogen oksidase), dan lingkungan redoks Fe2+/Fe3+ untuk ferokelatase. Suksinil-KoA dan PLP adalah alasan langkah 1; siklisasi terjadi di sitosol (langkah 4).  —  **Diskriminator:** Alasan langkah 1 = substrat (suksinil-KoA) dan PLP; alasan langkah 6–8 = O2 dan Fe.",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide 'Mengapa harus kembali ke mitokondria': langkah 6–8 memerlukan oksidasi berat (butuh O2), enzim oksidase khas mitokondria (koproporfirinogen oksidase, protoporfirinogen oksidase), dan lingkungan redoks Fe2+/Fe3+ untuk ferokelatase. Suksinil-KoA dan PLP adalah alasan langkah 1; siklisasi terjadi di sitosol (langkah 4).",
  "diskriminator": "Alasan langkah 1 = substrat (suksinil-KoA) dan PLP; alasan langkah 6–8 = O2 dan Fe.",
  "level": "medium"
 },
 {
  "n": 9,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Enzim tahap akhir sintesis heme yang memasukkan Fe2+ ke dalam protoporfirin IX adalah…",
  "opsi": [
   "Ferokelatase",
   "Heme oksigenase",
   "Protoporfirinogen oksidase",
   "Koproporfirinogen oksidase",
   "Feroksidase (seruloplasmin)"
  ],
  "kunciIndex": 0,
  "kunci": "Ferokelatase",
  "rationale": "Slide Langkah 8: protoporfirin IX + Fe2+ → heme oleh ferokelatase di membran dalam mitokondria. 'Kelat' = mengikat logam. Heme oksigenase justru enzim penguraian heme; seruloplasmin mengoksidasi Fe2+ menjadi Fe3+ di plasma untuk transferin.  —  **Diskriminator:** Ferokelatase memasang besi (sintesis); heme oksigenase membuka cincin dan melepas besi (katabolisme).",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide Langkah 8: protoporfirin IX + Fe2+ → heme oleh ferokelatase di membran dalam mitokondria. 'Kelat' = mengikat logam. Heme oksigenase justru enzim penguraian heme; seruloplasmin mengoksidasi Fe2+ menjadi Fe3+ di plasma untuk transferin.",
  "diskriminator": "Ferokelatase memasang besi (sintesis); heme oksigenase membuka cincin dan melepas besi (katabolisme).",
  "level": "easy"
 },
 {
  "n": 10,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Isoform ALA sintase yang spesifik di sel eritroid adalah…",
  "opsi": [
   "ALAS1",
   "HO-1",
   "ALAS2",
   "HO-2",
   "UGT1A1"
  ],
  "kunciIndex": 2,
  "kunci": "ALAS2",
  "rationale": "Slide Langkah 1: ALAS1 terdapat di semua jaringan, ALAS2 spesifik di sel eritroid. HO-1 dan HO-2 adalah isoform heme oksigenase (katabolisme), UGT1A1 enzim konjugasi bilirubin.  —  **Diskriminator:** ALAS1 = umum (hepar); ALAS2 = eritroid. Angka 2 = khusus darah.",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide Langkah 1: ALAS1 terdapat di semua jaringan, ALAS2 spesifik di sel eritroid. HO-1 dan HO-2 adalah isoform heme oksigenase (katabolisme), UGT1A1 enzim konjugasi bilirubin.",
  "diskriminator": "ALAS1 = umum (hepar); ALAS2 = eritroid. Angka 2 = khusus darah.",
  "level": "easy"
 },
 {
  "n": 11,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Pasien TB mendapat isoniazid berbulan-bulan tanpa suplemen piridoksin, lalu timbul anemia mikrositik hipokromik (isoniazid mengganggu vitamin B6, literatur). Tahap sintesis heme yang paling langsung terganggu adalah…",
  "opsi": [
   "Kondensasi dua δ-ALA oleh ALA dehidratase di sitosol",
   "Polimerisasi empat PBG oleh PBG deaminase di sitosol",
   "Kondensasi glisin dan suksinil-KoA oleh ALAS di mitokondria",
   "Dekarboksilasi uroporfirinogen III menjadi koproporfirinogen III di sitosol",
   "Penyisipan Fe2+ ke protoporfirin IX oleh ferokelatase"
  ],
  "kunciIndex": 2,
  "kunci": "Kondensasi glisin dan suksinil-KoA oleh ALAS di mitokondria",
  "rationale": "Satu-satunya kofaktor yang disebut slide untuk jalur ini adalah PLP (vitamin B6) pada ALAS. Kekurangan B6 menurunkan pembentukan δ-ALA sehingga heme dan hemoglobin berkurang → anemia mikrositik hipokromik. Karena hambatannya di langkah pertama, tidak ada prekursor porfirin yang menumpuk (bandingkan slide 'kekurangan substrat'). Hubungan isoniazid–B6 berasal dari literatur farmakologi.  —  **Diskriminator:** Defisiensi B6 → ALAS ↓ → heme ↓ tanpa akumulasi prekursor.",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Satu-satunya kofaktor yang disebut slide untuk jalur ini adalah PLP (vitamin B6) pada ALAS. Kekurangan B6 menurunkan pembentukan δ-ALA sehingga heme dan hemoglobin berkurang → anemia mikrositik hipokromik. Karena hambatannya di langkah pertama, tidak ada prekursor porfirin yang menumpuk (bandingkan slide 'kekurangan substrat'). Hubungan isoniazid–B6 berasal dari literatur farmakologi.",
  "diskriminator": "Defisiensi B6 → ALAS ↓ → heme ↓ tanpa akumulasi prekursor.",
  "level": "hard"
 },
 {
  "n": 12,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Porfirin tersusun atas…",
  "opsi": [
   "Empat cincin pirol yang tersusun linear tanpa penutupan cincin",
   "Satu cincin pirol dengan rantai samping asetat dan propionat",
   "Dua cincin purin yang dihubungkan ikatan fosfodiester",
   "Empat cincin pirimidin yang mengikat ion magnesium",
   "Empat cincin pirol yang dihubungkan jembatan metin"
  ],
  "kunciIndex": 4,
  "kunci": "Empat cincin pirol yang dihubungkan jembatan metin",
  "rationale": "Slide: porfirin adalah senyawa heterosiklik dari empat cincin pirol yang saling terhubung melalui jembatan metin, membentuk cincin besar (makrosiklik). Empat pirol linear adalah HMB atau bilirubin; satu cincin pirol adalah PBG. **Catatan:** slide menuliskan jembatan metin sebagai '(=NH−)'; jembatan metin yang benar adalah =CH− (gugus karbon), bukan gugus NH.  —  **Diskriminator:** Porfirin = 4 pirol SIKLIK via jembatan metin (=CH−).",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide: porfirin adalah senyawa heterosiklik dari empat cincin pirol yang saling terhubung melalui jembatan metin, membentuk cincin besar (makrosiklik). Empat pirol linear adalah HMB atau bilirubin; satu cincin pirol adalah PBG. **Catatan:** slide menuliskan jembatan metin sebagai '(=NH−)'; jembatan metin yang benar adalah =CH− (gugus karbon), bukan gugus NH.",
  "diskriminator": "Porfirin = 4 pirol SIKLIK via jembatan metin (=CH−).",
  "level": "easy"
 },
 {
  "n": 13,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Bentuk besi di pusat heme dan cara ia terikat adalah…",
  "opsi": [
   "Fe2+ (fero) diikat empat atom N cincin pirol",
   "Fe3+ (feri) diikat empat atom N cincin pirol",
   "Fe2+ (fero) diikat empat gugus karboksil propionat",
   "Fe3+ (feri) diikat transferin di pusat cincin",
   "Mg2+ diikat empat atom N cincin pirol"
  ],
  "kunciIndex": 0,
  "kunci": "Fe2+ (fero) diikat empat atom N cincin pirol",
  "rationale": "Slide Struktur Heme: cincin porfirin dengan besi ferro (Fe2+) di tengah, diikat oleh 4 nitrogen pada cincin porfirin. Fe3+ adalah bentuk simpanan (feritin) dan bentuk yang diangkut transferin; Mg2+ dalam porfirin adalah klorofil (metaloporfirin lain).  —  **Diskriminator:** Heme fungsional = Fe2+; Fe3+ = simpan/angkut (feritin, transferin).",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide Struktur Heme: cincin porfirin dengan besi ferro (Fe2+) di tengah, diikat oleh 4 nitrogen pada cincin porfirin. Fe3+ adalah bentuk simpanan (feritin) dan bentuk yang diangkut transferin; Mg2+ dalam porfirin adalah klorofil (metaloporfirin lain).",
  "diskriminator": "Heme fungsional = Fe2+; Fe3+ = simpan/angkut (feritin, transferin).",
  "level": "medium"
 },
 {
  "n": 14,
  "modul": "Biokimia · Porfirin: Biosintesis & struktur heme",
  "q": "Pasangan hemoprotein dan fungsi heme di dalamnya yang BENAR adalah…",
  "opsi": [
   "Sitokrom P450 – detoksifikasi xenobiotik",
   "Katalase – pengangkut oksigen di otot",
   "Mioglobin – transfer elektron rantai respirasi",
   "Sitokrom c – penyimpanan besi di hepatosit",
   "Hemoglobin – kofaktor penguraian H2O2"
  ],
  "kunciIndex": 0,
  "kunci": "Sitokrom P450 – detoksifikasi xenobiotik",
  "rationale": "Slide Fungsi Utama Heme: pembawa oksigen (hemoglobin, mioglobin), pusat reaksi redoks (sitokrom), kofaktor enzim (katalase, peroksidase), detoksifikasi (CYP450). Pengecoh menukar fungsi antar-hemoprotein tetangga: katalase mengurai H2O2, mioglobin menyimpan/membawa O2 di otot, sitokrom c memindahkan elektron.  —  **Diskriminator:** Globin → O2; sitokrom → elektron; katalase/peroksidase → H2O2; CYP450 → detoksifikasi.",
  "grup": "Porfirin: Biosintesis & struktur heme",
  "bahas": "Slide Fungsi Utama Heme: pembawa oksigen (hemoglobin, mioglobin), pusat reaksi redoks (sitokrom), kofaktor enzim (katalase, peroksidase), detoksifikasi (CYP450). Pengecoh menukar fungsi antar-hemoprotein tetangga: katalase mengurai H2O2, mioglobin menyimpan/membawa O2 di otot, sitokrom c memindahkan elektron.",
  "diskriminator": "Globin → O2; sitokrom → elektron; katalase/peroksidase → H2O2; CYP450 → detoksifikasi.",
  "level": "medium"
 },
 {
  "n": 15,
  "modul": "Biokimia · Porfirin: Katabolisme heme & nasib besi",
  "q": "Sumber bilirubin terbesar dalam tubuh adalah…",
  "opsi": [
   "Mioglobin otot rangka (sekitar 80–85 %)",
   "Sitokrom P450 hepatosit (sekitar 50 %)",
   "Eritropoiesis inefektif (sekitar 60 %)",
   "Katalase dan peroksidase (sekitar 15–20 %)",
   "Hemoglobin eritrosit tua (sekitar 80–85 %)"
  ],
  "kunciIndex": 4,
  "kunci": "Hemoglobin eritrosit tua (sekitar 80–85 %)",
  "rationale": "Slide 'Yang perlu diingat': ±80–85 % bilirubin berasal dari pemecahan hemoglobin eritrosit tua oleh makrofag limpa, sel Kupffer hati, dan sumsum tulang. Sisanya 15–20 % dari sumber non-hemoglobin: mioglobin, sitokrom (P450 dan mitokondria), katalase/peroksidase, dan eritropoiesis inefektif — angka 15–20 % itu untuk seluruh kelompok, bukan satu enzim.  —  **Diskriminator:** Hemoglobin ±80–85 %; semua non-hemoglobin bersama-sama ±15–20 %.",
  "grup": "Porfirin: Katabolisme heme & nasib besi",
  "bahas": "Slide 'Yang perlu diingat': ±80–85 % bilirubin berasal dari pemecahan hemoglobin eritrosit tua oleh makrofag limpa, sel Kupffer hati, dan sumsum tulang. Sisanya 15–20 % dari sumber non-hemoglobin: mioglobin, sitokrom (P450 dan mitokondria), katalase/peroksidase, dan eritropoiesis inefektif — angka 15–20 % itu untuk seluruh kelompok, bukan satu enzim.",
  "diskriminator": "Hemoglobin ±80–85 %; semua non-hemoglobin bersama-sama ±15–20 %.",
  "level": "easy"
 },
 {
  "n": 16,
  "modul": "Biokimia · Porfirin: Katabolisme heme & nasib besi",
  "q": "Menurut slide, heme bebas (tidak terikat protein) berbahaya karena…",
  "opsi": [
   "Fe3+ di dalamnya mengikat transferin sehingga besi plasma menjadi habis",
   "Cincin porfirinnya hidrofilik sehingga melarutkan protein membran sel",
   "Heme bebas menghambat TLR4 sehingga infeksi bakteri mudah meluas",
   "Fe2+ di dalamnya memicu reaksi Fenton yang menghasilkan radikal hidroksil",
   "Heme bebas menghambat heme oksigenase sehingga bilirubin tidak terbentuk"
  ],
  "kunciIndex": 3,
  "kunci": "Fe2+ di dalamnya memicu reaksi Fenton yang menghasilkan radikal hidroksil",
  "rationale": "Slide 'Heme bebas sangat berbahaya': (1) Fe2+ melakukan reaksi Fenton → radikal hidroksil (•OH); (2) cincin porfirin LIPOFILIK masuk membran → peroksidasi lipid; (3) heme MENSTIMULASI TLR4 → inflamasi; (4) memicu hemolisis lanjutan. Pengecoh membalik sifat lipofilik dan arah efek TLR4.  —  **Diskriminator:** Heme bebas: lipofilik, pro-oksidan (Fenton), proinflamasi (TLR4 ↑).",
  "grup": "Porfirin: Katabolisme heme & nasib besi",
  "bahas": "Slide 'Heme bebas sangat berbahaya': (1) Fe2+ melakukan reaksi Fenton → radikal hidroksil (•OH); (2) cincin porfirin LIPOFILIK masuk membran → peroksidasi lipid; (3) heme MENSTIMULASI TLR4 → inflamasi; (4) memicu hemolisis lanjutan. Pengecoh membalik sifat lipofilik dan arah efek TLR4.",
  "diskriminator": "Heme bebas: lipofilik, pro-oksidan (Fenton), proinflamasi (TLR4 ↑).",
  "level": "medium"
 },
 {
  "n": 17,
  "modul": "Biokimia · Porfirin: Katabolisme heme & nasib besi",
  "q": "Protein plasma yang mengikat heme bebas dengan afinitas sangat tinggi lalu dikenali reseptor CD91/LRP1 hepatosit adalah…",
  "opsi": [
   "Hemopeksin",
   "Albumin",
   "Haptoglobin",
   "Transferin",
   "Feritin"
  ],
  "kunciIndex": 0,
  "kunci": "Hemopeksin",
  "rationale": "Slide: heme bebas diikat hemopeksin (afinitas sangat tinggi); kompleks heme–hemopeksin dibawa ke hati dan diambil hepatosit melalui reseptor CD91/LRP1. Albumin juga mengikat heme tetapi afinitasnya lebih rendah — mekanisme cadangan bila hemopeksin tidak mencukupi. Haptoglobin mengikat hemoglobin bebas, bukan heme (literatur). Transferin membawa Fe3+, feritin menyimpan besi.  —  **Diskriminator:** Hemopeksin ↔ heme; haptoglobin ↔ hemoglobin; transferin ↔ Fe3+; albumin ↔ bilirubin (dan heme cadangan).",
  "grup": "Porfirin: Katabolisme heme & nasib besi",
  "bahas": "Slide: heme bebas diikat hemopeksin (afinitas sangat tinggi); kompleks heme–hemopeksin dibawa ke hati dan diambil hepatosit melalui reseptor CD91/LRP1. Albumin juga mengikat heme tetapi afinitasnya lebih rendah — mekanisme cadangan bila hemopeksin tidak mencukupi. Haptoglobin mengikat hemoglobin bebas, bukan heme (literatur). Transferin membawa Fe3+, feritin menyimpan besi.",
  "diskriminator": "Hemopeksin ↔ heme; haptoglobin ↔ hemoglobin; transferin ↔ Fe3+; albumin ↔ bilirubin (dan heme cadangan).",
  "level": "medium"
 },
 {
  "n": 18,
  "modul": "Biokimia · Porfirin: Katabolisme heme & nasib besi",
  "q": "Penguraian heme oleh heme oksigenase menghasilkan tiga produk, yaitu…",
  "opsi": [
   "Biliverdin, Fe2+, dan karbon monoksida",
   "Bilirubin, Fe3+, dan karbon dioksida",
   "Biliverdin, Fe3+, dan hidrogen peroksida",
   "Bilirubin, Fe2+, dan amonia",
   "Protoporfirin IX, Fe2+, dan CO2"
  ],
  "kunciIndex": 0,
  "kunci": "Biliverdin, Fe2+, dan karbon monoksida",
  "rationale": "Slide: heme oksigenase (HO-1, HO-2) membuka cincin porfirin → biliverdin, melepaskan besi, dan reaksinya menghasilkan tiga produk. Daftar ketiga produk di slide tidak terbaca pada berkas teks; menurut Harper (literatur) dan bagan Heme Degradation pada naskah kating, produknya biliverdin, Fe2+, dan CO (karbon monoksida) — reaksi memerlukan O2 dan NADPH. Bilirubin baru terbentuk pada langkah berikutnya oleh biliverdin reduktase.  —  **Diskriminator:** Satu-satunya reaksi tubuh yang menghasilkan CO endogen = heme oksigenase.",
  "grup": "Porfirin: Katabolisme heme & nasib besi",
  "bahas": "Slide: heme oksigenase (HO-1, HO-2) membuka cincin porfirin → biliverdin, melepaskan besi, dan reaksinya menghasilkan tiga produk. Daftar ketiga produk di slide tidak terbaca pada berkas teks; menurut Harper (literatur) dan bagan Heme Degradation pada naskah kating, produknya biliverdin, Fe2+, dan CO (karbon monoksida) — reaksi memerlukan O2 dan NADPH. Bilirubin baru terbentuk pada langkah berikutnya oleh biliverdin reduktase.",
  "diskriminator": "Satu-satunya reaksi tubuh yang menghasilkan CO endogen = heme oksigenase.",
  "level": "easy"
 },
 {
  "n": 19,
  "modul": "Biokimia · Porfirin: Katabolisme heme & nasib besi",
  "q": "Perubahan biliverdin menjadi bilirubin adalah reaksi…",
  "opsi": [
   "Oksidasi oleh heme oksigenase; hijau menjadi merah-oranye",
   "Reduksi oleh biliverdin reduktase; merah-oranye menjadi hijau",
   "Reduksi oleh biliverdin reduktase; hijau menjadi merah-oranye",
   "Konjugasi oleh UGT1A1; hijau menjadi kuning terang",
   "Oksidasi oleh bakteri usus; kuning menjadi cokelat tua"
  ],
  "kunciIndex": 2,
  "kunci": "Reduksi oleh biliverdin reduktase; hijau menjadi merah-oranye",
  "rationale": "Slide: biliverdin (tetrapirol linear, pigmen hijau) direduksi oleh biliverdin reduktase (BVR) menjadi bilirubin (pigmen merah-oranye). Heme oksigenase bekerja sebelumnya (heme → biliverdin); UGT1A1 mengonjugasi bilirubin di hepatosit; bakteri usus mereduksi bilirubin menjadi urobilinogen. Urutan warna ini terlihat pada memar yang berubah warna (literatur).  —  **Diskriminator:** Nama enzim = substrat + reaksi: biliverdin REDUKTASE mereduksi biliverdin.",
  "grup": "Porfirin: Katabolisme heme & nasib besi",
  "bahas": "Slide: biliverdin (tetrapirol linear, pigmen hijau) direduksi oleh biliverdin reduktase (BVR) menjadi bilirubin (pigmen merah-oranye). Heme oksigenase bekerja sebelumnya (heme → biliverdin); UGT1A1 mengonjugasi bilirubin di hepatosit; bakteri usus mereduksi bilirubin menjadi urobilinogen. Urutan warna ini terlihat pada memar yang berubah warna (literatur).",
  "diskriminator": "Nama enzim = substrat + reaksi: biliverdin REDUKTASE mereduksi biliverdin.",
  "level": "medium"
 },
 {
  "n": 20,
  "modul": "Biokimia · Porfirin: Katabolisme heme & nasib besi",
  "q": "Setelah pemecahan heme, apa yang terjadi pada Fe?",
  "opsi": [
   "Disimpan permanen di dalam makrofag limpa yang memfagositosis eritrosit tua tanpa pernah dilepas ke plasma darah",
   "Diikat feritin di dalam hepatosit untuk disimpan dan tidak dipakai lagi untuk sintesis heme baru",
   "Dibawa langsung sebagai Fe2+ bebas ke sumsum tulang untuk segera membentuk heme kembali",
   "Diikat protein plasma lalu dibuang melalui ginjal supaya mencegah toksisitas besi bebas",
   "Dikeluarkan dari makrofag, diikat transferin plasma ke sumsum tulang dan hepar untuk dipakai ulang atau disimpan"
  ],
  "kunciIndex": 4,
  "kunci": "Dikeluarkan dari makrofag, diikat transferin plasma ke sumsum tulang dan hepar untuk dipakai ulang atau disimpan",
  "rationale": "**[UB asli · UB 1.3 #97]** Naskah kating menandai kunci 'diikat dengan transferrin dari plasma ke hepar dan sumsum untuk disimpan atau digunakan kembali'. Slide: Fe2+ keluar dari makrofag lewat feroportin → dioksidasi seruloplasmin menjadi Fe3+ → diikat transferin → sumsum tulang (reseptor transferin) untuk heme baru; bila belum diperlukan disimpan sebagai feritin. Opsi 'dibawa langsung sebagai Fe2+ bebas' salah karena besi bebas toksik dan selalu diangkut transferin; penyimpanan di makrofag/feritin hanya sementara, bukan permanen. Opsi naskah dirapikan agar hanya satu yang benar.  —  **Diskriminator:** Besi tidak pernah dibuang: makrofag → feroportin → seruloplasmin → transferin → sumsum (pakai) / feritin (simpan).",
  "grup": "Porfirin: Katabolisme heme & nasib besi",
  "bahas": "**[UB asli · UB 1.3 #97]** Naskah kating menandai kunci 'diikat dengan transferrin dari plasma ke hepar dan sumsum untuk disimpan atau digunakan kembali'. Slide: Fe2+ keluar dari makrofag lewat feroportin → dioksidasi seruloplasmin menjadi Fe3+ → diikat transferin → sumsum tulang (reseptor transferin) untuk heme baru; bila belum diperlukan disimpan sebagai feritin. Opsi 'dibawa langsung sebagai Fe2+ bebas' salah karena besi bebas toksik dan selalu diangkut transferin; penyimpanan di makrofag/feritin hanya sementara, bukan permanen. Opsi naskah dirapikan agar hanya satu yang benar.",
  "diskriminator": "Besi tidak pernah dibuang: makrofag → feroportin → seruloplasmin → transferin → sumsum (pakai) / feritin (simpan).",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #97"
 },
 {
  "n": 21,
  "modul": "Biokimia · Porfirin: Katabolisme heme & nasib besi",
  "q": "Urutan daur ulang besi heme dari makrofag menuju sel eritroid yang BENAR adalah…",
  "opsi": [
   "Transferin → oksidasi oleh seruloplasmin → feroportin → reseptor transferin",
   "Feroportin → reduksi oleh seruloplasmin → feritin plasma → reseptor transferin",
   "Feroportin → oksidasi oleh seruloplasmin → transferin → reseptor transferin",
   "Hemopeksin → oksidasi oleh feroksidase → albumin → reseptor CD91/LRP1",
   "Feroportin → oksidasi oleh seruloplasmin → hemosiderin → reseptor feritin"
  ],
  "kunciIndex": 2,
  "kunci": "Feroportin → oksidasi oleh seruloplasmin → transferin → reseptor transferin",
  "rationale": "Slide Nasib Fe (A): (1) Fe2+ keluar makrofag lewat feroportin; (2) di luar sel dioksidasi menjadi Fe3+ oleh feroksidase seperti seruloplasmin; (3) Fe3+ diikat transferin; (4) dibawa ke sumsum tulang; (5) diambil sel eritroid via reseptor transferin; (6–7) dipakai untuk heme lalu hemoglobin baru. Hemopeksin–CD91 adalah jalur heme bebas, bukan besi.  —  **Diskriminator:** Feroportin = pintu keluar; seruloplasmin = OKSIDASI Fe2+ → Fe3+; transferin hanya membawa Fe3+.",
  "grup": "Porfirin: Katabolisme heme & nasib besi",
  "bahas": "Slide Nasib Fe (A): (1) Fe2+ keluar makrofag lewat feroportin; (2) di luar sel dioksidasi menjadi Fe3+ oleh feroksidase seperti seruloplasmin; (3) Fe3+ diikat transferin; (4) dibawa ke sumsum tulang; (5) diambil sel eritroid via reseptor transferin; (6–7) dipakai untuk heme lalu hemoglobin baru. Hemopeksin–CD91 adalah jalur heme bebas, bukan besi.",
  "diskriminator": "Feroportin = pintu keluar; seruloplasmin = OKSIDASI Fe2+ → Fe3+; transferin hanya membawa Fe3+.",
  "level": "medium"
 },
 {
  "n": 22,
  "modul": "Biokimia · Porfirin: Katabolisme heme & nasib besi",
  "q": "Pernyataan yang BENAR tentang feritin dibanding hemosiderin adalah…",
  "opsi": [
   "Feritin menyimpan Fe2+ bebas dan lebih sukar dimobilisasi dari hemosiderin",
   "Feritin menyimpan Fe3+ (sampai ±4.500 atom) dan lebih mudah dimobilisasi",
   "Hemosiderin larut air dan menjadi simpanan utama saat kadar besi normal",
   "Hemosiderin terbentuk saat feritin kosong untuk mempercepat pelepasan besi",
   "Feritin hanya beredar di plasma sebagai pengangkut besi ke sumsum tulang"
  ],
  "kunciIndex": 1,
  "kunci": "Feritin menyimpan Fe3+ (sampai ±4.500 atom) dan lebih mudah dimobilisasi",
  "rationale": "Slide: feritin adalah protein simpanan besi utama, berbentuk kapsul bola yang menampung hingga ±4.500 atom besi sebagai Fe3+ (non-toksik), banyak di hepar, lien, sumsum, makrofag; bila perlu Fe3+ dilepas lalu direduksi menjadi Fe2+. Bila feritin PENUH dan besi tetap tinggi → hemosiderin, bentuk insoluble yang lebih sukar/lambat dimobilisasi.  —  **Diskriminator:** Feritin = simpanan normal, larut, cepat dilepas; hemosiderin = simpanan berlebih, tak larut, lambat.",
  "grup": "Porfirin: Katabolisme heme & nasib besi",
  "bahas": "Slide: feritin adalah protein simpanan besi utama, berbentuk kapsul bola yang menampung hingga ±4.500 atom besi sebagai Fe3+ (non-toksik), banyak di hepar, lien, sumsum, makrofag; bila perlu Fe3+ dilepas lalu direduksi menjadi Fe2+. Bila feritin PENUH dan besi tetap tinggi → hemosiderin, bentuk insoluble yang lebih sukar/lambat dimobilisasi.",
  "diskriminator": "Feritin = simpanan normal, larut, cepat dilepas; hemosiderin = simpanan berlebih, tak larut, lambat.",
  "level": "medium"
 },
 {
  "n": 23,
  "modul": "Biokimia · Porfirin: Katabolisme heme & nasib besi",
  "q": "Pasien talasemia mayor mendapat transfusi rutin tiap bulan sejak kecil. Kini usia 17 tahun dengan hepatomegali, diabetes, dan kardiomiopati. Mekanisme yang paling sesuai adalah…",
  "opsi": [
   "Hemokromatosis herediter: absorpsi besi usus meningkat karena mutasi genetik bawaan sejak lahir",
   "Defisiensi feroportin: besi tertahan di makrofag sehingga sintesis heme menurun",
   "Defisiensi transferin: besi bebas langsung diekskresi melalui empedu ke usus",
   "Porfiria kutan: porfirin menumpuk di hati, jantung, dan pankreas penderita",
   "Hemosiderosis: besi transfusi melampaui kapasitas feritin dan menumpuk sebagai hemosiderin"
  ],
  "kunciIndex": 4,
  "kunci": "Hemosiderosis: besi transfusi melampaui kapasitas feritin dan menumpuk sebagai hemosiderin",
  "rationale": "Slide: hemosiderosis = akumulasi besi/hemosiderin akibat transfusi berulang atau perdarahan kronis; hemokromatosis = penyakit genetik dengan penyerapan besi berlebihan dari makanan. Keduanya merusak hati (fibrosis/sirosis), jantung (kardiomiopati), pankreas (diabetes), tetapi pemicunya pada pasien ini jelas transfusi. Tubuh tidak punya jalur ekskresi besi aktif, sehingga besi dari eritrosit transfusi yang dihancurkan terus menumpuk.  —  **Diskriminator:** Transfusi/perdarahan → hemosiderosis (didapat); absorpsi usus berlebih genetik → hemokromatosis.",
  "grup": "Porfirin: Katabolisme heme & nasib besi",
  "bahas": "Slide: hemosiderosis = akumulasi besi/hemosiderin akibat transfusi berulang atau perdarahan kronis; hemokromatosis = penyakit genetik dengan penyerapan besi berlebihan dari makanan. Keduanya merusak hati (fibrosis/sirosis), jantung (kardiomiopati), pankreas (diabetes), tetapi pemicunya pada pasien ini jelas transfusi. Tubuh tidak punya jalur ekskresi besi aktif, sehingga besi dari eritrosit transfusi yang dihancurkan terus menumpuk.",
  "diskriminator": "Transfusi/perdarahan → hemosiderosis (didapat); absorpsi usus berlebih genetik → hemokromatosis.",
  "level": "hard"
 },
 {
  "n": 24,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Bilirubin dipindahkan (diangkut dalam plasma) menggunakan protein…",
  "opsi": [
   "Hemopeksin",
   "Albumin",
   "Transferin",
   "Haptoglobin",
   "Seruloplasmin"
  ],
  "kunciIndex": 1,
  "kunci": "Albumin",
  "rationale": "**[UB asli · UB 1.3 #68]** Kunci naskah kating (teks merah): albumin. Slide: bilirubin tidak terkonjugasi bersifat lipofilik/nonpolar sehingga tidak dapat beredar bebas dalam plasma; ia diikat albumin membentuk kompleks bilirubin–albumin dan diangkut ke hati. Hemopeksin mengikat heme, transferin mengikat Fe3+, haptoglobin mengikat hemoglobin bebas, seruloplasmin mengoksidasi besi. Naskah hanya memuat satu opsi; empat pengecoh ditambahkan.  —  **Diskriminator:** Albumin = taksi bilirubin indirek (dan cadangan pengikat heme).",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "**[UB asli · UB 1.3 #68]** Kunci naskah kating (teks merah): albumin. Slide: bilirubin tidak terkonjugasi bersifat lipofilik/nonpolar sehingga tidak dapat beredar bebas dalam plasma; ia diikat albumin membentuk kompleks bilirubin–albumin dan diangkut ke hati. Hemopeksin mengikat heme, transferin mengikat Fe3+, haptoglobin mengikat hemoglobin bebas, seruloplasmin mengoksidasi besi. Naskah hanya memuat satu opsi; empat pengecoh ditambahkan.",
  "diskriminator": "Albumin = taksi bilirubin indirek (dan cadangan pengikat heme).",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #68"
 },
 {
  "n": 25,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Pada ikterus hemolitik, bilirubin urin biasanya negatif. Penjelasannya adalah…",
  "opsi": [
   "Bilirubin indirek larut air tetapi direabsorpsi seluruhnya oleh sel tubulus proksimal ginjal",
   "Bilirubin indirek diubah menjadi urobilin di plasma sebelum mencapai ginjal",
   "Bilirubin direk terikat albumin sehingga tidak dapat melewati glomerulus",
   "Bilirubin indirek lipofilik dan terikat albumin sehingga tidak difiltrasi glomerulus",
   "Bilirubin indirek dikonjugasi di ginjal lalu dikirim ke empedu untuk dibuang"
  ],
  "kunciIndex": 3,
  "kunci": "Bilirubin indirek lipofilik dan terikat albumin sehingga tidak difiltrasi glomerulus",
  "rationale": "Slide: bilirubin tidak terkonjugasi tidak dapat diekskresikan ginjal karena sifat lipofiliknya; di plasma ia terikat albumin. Slide pre-hepatik: urine biasanya normal (bilirubin indirek tidak larut air). Bilirubin direk-lah yang larut air dan muncul di urin (urin gelap) pada ikterus hepatik/obstruktif.  —  **Diskriminator:** Bilirubin di URIN = selalu direk (terkonjugasi). Indirek tak pernah lolos ginjal.",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "Slide: bilirubin tidak terkonjugasi tidak dapat diekskresikan ginjal karena sifat lipofiliknya; di plasma ia terikat albumin. Slide pre-hepatik: urine biasanya normal (bilirubin indirek tidak larut air). Bilirubin direk-lah yang larut air dan muncul di urin (urin gelap) pada ikterus hepatik/obstruktif.",
  "diskriminator": "Bilirubin di URIN = selalu direk (terkonjugasi). Indirek tak pernah lolos ginjal.",
  "level": "hard"
 },
 {
  "n": 26,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Transporter yang memasukkan bilirubin tak terkonjugasi dari darah ke hepatosit adalah…",
  "opsi": [
   "OATP (mis. OATP1B1/1B3) di membran basolateral",
   "MRP2 (ABCC2) di membran kanalikular",
   "MDR3 di membran kanalikular hepatosit",
   "Feroportin di membran basolateral",
   "Reseptor CD91/LRP1 di membran kanalikular"
  ],
  "kunciIndex": 0,
  "kunci": "OATP (mis. OATP1B1/1B3) di membran basolateral",
  "rationale": "Slide: di membran basolateral (sinusoid) hepatosit bilirubin dilepas dari albumin dan diambil transporter spesifik, terutama OATP (OATP1B1, OATP1B3, OATP2B1) — 'pintu masuk' berbagai anion organik termasuk statin dan rifampisin. MRP2 adalah pompa KELUAR di membran kanalikular; MDR3 menyekresi fosfolipid ke empedu.  —  **Diskriminator:** Masuk (basolateral) = OATP; keluar ke empedu (kanalikular) = MRP2.",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "Slide: di membran basolateral (sinusoid) hepatosit bilirubin dilepas dari albumin dan diambil transporter spesifik, terutama OATP (OATP1B1, OATP1B3, OATP2B1) — 'pintu masuk' berbagai anion organik termasuk statin dan rifampisin. MRP2 adalah pompa KELUAR di membran kanalikular; MDR3 menyekresi fosfolipid ke empedu.",
  "diskriminator": "Masuk (basolateral) = OATP; keluar ke empedu (kanalikular) = MRP2.",
  "level": "easy"
 },
 {
  "n": 27,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Reaksi konjugasi bilirubin di hepatosit adalah…",
  "opsi": [
   "Sulfasi oleh sulfotransferase dengan donor PAPS",
   "Glukuronidasi oleh UGT1A1 dengan donor UDP-glukosa",
   "Asetilasi oleh N-asetiltransferase dengan donor asetil-KoA",
   "Konjugasi glisin oleh asil-KoA transferase di mitokondria",
   "Glukuronidasi oleh UGT1A1 dengan donor UDP-asam glukuronat"
  ],
  "kunciIndex": 4,
  "kunci": "Glukuronidasi oleh UGT1A1 dengan donor UDP-asam glukuronat",
  "rationale": "Slide: bilirubin + 1 atau 2 asam glukuronat (dari UDP-glukuronat) → bilirubin mono- atau diglukuronida oleh UDP-glukuronosiltransferase 1A1 (UGT1A1). Hasilnya larut air dan dapat diekskresikan ke empedu. UDP-glukosa adalah prekursor glikogen, bukan donor glukuronat. **Catatan:** slide menulis hasil konjugasi 'bilirubin non polar/larut air'; yang benar bilirubin terkonjugasi bersifat POLAR (karena itu larut air).  —  **Diskriminator:** Konjugasi bilirubin = glukuronidasi, donor UDP-GLUKURONAT, enzim UGT1A1, hasil polar.",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "Slide: bilirubin + 1 atau 2 asam glukuronat (dari UDP-glukuronat) → bilirubin mono- atau diglukuronida oleh UDP-glukuronosiltransferase 1A1 (UGT1A1). Hasilnya larut air dan dapat diekskresikan ke empedu. UDP-glukosa adalah prekursor glikogen, bukan donor glukuronat. **Catatan:** slide menulis hasil konjugasi 'bilirubin non polar/larut air'; yang benar bilirubin terkonjugasi bersifat POLAR (karena itu larut air).",
  "diskriminator": "Konjugasi bilirubin = glukuronidasi, donor UDP-GLUKURONAT, enzim UGT1A1, hasil polar.",
  "level": "medium"
 },
 {
  "n": 28,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Sekresi bilirubin terkonjugasi dari hepatosit ke kanalikulus empedu berlangsung melalui…",
  "opsi": [
   "Difusi pasif melalui OATP1B1 mengikuti gradien konsentrasi bilirubin",
   "Transport aktif oleh OATP1B3 di membran sinusoid hepatosit periportal",
   "Transport aktif oleh MRP2 (ABCC2) dengan energi ATP melawan gradien",
   "Eksositosis vesikel bersama fosfolipid melalui transporter MDR3",
   "Difusi pasif melalui tight junction di antara dua hepatosit tetangga"
  ],
  "kunciIndex": 2,
  "kunci": "Transport aktif oleh MRP2 (ABCC2) dengan energi ATP melawan gradien",
  "rationale": "Slide: MRP2/ABCC2 (keluarga ATP-binding cassette) di membran kanalikular bekerja sebagai pompa aktif berenergi ATP, mengeluarkan bilirubin terkonjugasi ke lumen kanalikulus melawan gradien konsentrasi. OATP adalah transporter ambilan di sisi sinusoid.  —  **Diskriminator:** ABC transporter = pompa aktif ATP; MRP2 = satu-satunya jalan keluar bilirubin direk ke empedu.",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "Slide: MRP2/ABCC2 (keluarga ATP-binding cassette) di membran kanalikular bekerja sebagai pompa aktif berenergi ATP, mengeluarkan bilirubin terkonjugasi ke lumen kanalikulus melawan gradien konsentrasi. OATP adalah transporter ambilan di sisi sinusoid.",
  "diskriminator": "ABC transporter = pompa aktif ATP; MRP2 = satu-satunya jalan keluar bilirubin direk ke empedu.",
  "level": "medium"
 },
 {
  "n": 29,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Pria 22 tahun dengan ikterus ringan yang hilang-timbul. Bilirubin direk meningkat, enzim hati normal; biopsi hati (literatur) memperlihatkan pigmen gelap di hepatosit. Gangguan yang paling mungkin adalah…",
  "opsi": [
   "Mutasi UGT1A1 sehingga glukuronidasi bilirubin menurun ringan",
   "Mutasi gen globin sehingga hemolisis kronik melampaui konjugasi",
   "Hemolisis autoimun sehingga produksi bilirubin indirek meningkat",
   "Batu koledokus sehingga empedu tidak dapat mencapai duodenum",
   "Mutasi ABCC2 sehingga MRP2 gagal menyekresi bilirubin terkonjugasi"
  ],
  "kunciIndex": 4,
  "kunci": "Mutasi ABCC2 sehingga MRP2 gagal menyekresi bilirubin terkonjugasi",
  "rationale": "Slide Relevansi Klinis: gangguan MRP2 (mutasi ABCC2) menyebabkan sindrom Dubin–Johnson, ditandai peningkatan bilirubin TERKONJUGASI. Konjugasi berjalan, tetapi bilirubin direk tidak dapat keluar ke empedu sehingga kembali ke darah. Gangguan UGT1A1 dan hemolisis menaikkan bilirubin INDIREK. Batu koledokus juga menaikkan bilirubin direk tetapi disertai kolik, tinja dempul, dan kenaikan enzim kolestasis; pigmen hepatosit gelap khas Dubin–Johnson (literatur).  —  **Diskriminator:** Direk ↑ + hati normal + familial → defek ekskresi kanalikular (MRP2); indirek ↑ → produksi/konjugasi.",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "Slide Relevansi Klinis: gangguan MRP2 (mutasi ABCC2) menyebabkan sindrom Dubin–Johnson, ditandai peningkatan bilirubin TERKONJUGASI. Konjugasi berjalan, tetapi bilirubin direk tidak dapat keluar ke empedu sehingga kembali ke darah. Gangguan UGT1A1 dan hemolisis menaikkan bilirubin INDIREK. Batu koledokus juga menaikkan bilirubin direk tetapi disertai kolik, tinja dempul, dan kenaikan enzim kolestasis; pigmen hepatosit gelap khas Dubin–Johnson (literatur).",
  "diskriminator": "Direk ↑ + hati normal + familial → defek ekskresi kanalikular (MRP2); indirek ↑ → produksi/konjugasi.",
  "level": "hard"
 },
 {
  "n": 30,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Pasangan komponen empedu dan asal/jalur sekresinya yang BENAR adalah…",
  "opsi": [
   "Fosfolipid (lesitin) – disekresi hepatosit melalui transporter MDR3",
   "Garam empedu sekunder – disintesis langsung hepatosit dari kolesterol",
   "Air dan elektrolit – ditambahkan terutama oleh epitel kandung empedu",
   "Bilirubin terkonjugasi – disekresi epitel duktus melalui transporter OATP",
   "Kolesterol – dibuat bakteri usus lalu kembali ke hati lewat vena porta"
  ],
  "kunciIndex": 0,
  "kunci": "Fosfolipid (lesitin) – disekresi hepatosit melalui transporter MDR3",
  "rationale": "Slide Asal Komponen Empedu: garam empedu PRIMER (kolat, kenodeoksikolat) dibuat hepatosit dari kolesterol, lalu bakteri usus mengubahnya menjadi SEKUNDER; kolesterol berasal dari sintesis hepatosit/lipoprotein; fosfolipid (lesitin) disekresi hepatosit melalui MDR3 untuk menstabilkan misel; bilirubin terkonjugasi lewat MRP2; air dan elektrolit ditambahkan epitel DUKTUS empedu, sedangkan kandung empedu justru menyerap kembali air (empedu dipekatkan 5–10×).  —  **Diskriminator:** Primer = hepatosit; sekunder = bakteri usus. Duktus menambah air; kandung empedu menyerap air.",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "Slide Asal Komponen Empedu: garam empedu PRIMER (kolat, kenodeoksikolat) dibuat hepatosit dari kolesterol, lalu bakteri usus mengubahnya menjadi SEKUNDER; kolesterol berasal dari sintesis hepatosit/lipoprotein; fosfolipid (lesitin) disekresi hepatosit melalui MDR3 untuk menstabilkan misel; bilirubin terkonjugasi lewat MRP2; air dan elektrolit ditambahkan epitel DUKTUS empedu, sedangkan kandung empedu justru menyerap kembali air (empedu dipekatkan 5–10×).",
  "diskriminator": "Primer = hepatosit; sekunder = bakteri usus. Duktus menambah air; kandung empedu menyerap air.",
  "level": "medium"
 },
 {
  "n": 31,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Pemicu dan efek kolesistokinin (CCK) pada aliran empedu menurut slide adalah…",
  "opsi": [
   "Asam lemak di duodenum → sel S → kontraksi kandung empedu dan kontraksi sfingter Oddi",
   "Asam lemak di duodenum → sel I → kontraksi kandung empedu dan relaksasi sfingter Oddi",
   "HCl di duodenum → sel I → relaksasi kandung empedu dan kontraksi sfingter Oddi",
   "Asam amino di lambung → sel G → kontraksi kandung empedu dan relaksasi sfingter Oddi",
   "Glukosa di jejunum → sel K → relaksasi kandung empedu dan relaksasi sfingter Oddi"
  ],
  "kunciIndex": 1,
  "kunci": "Asam lemak di duodenum → sel I → kontraksi kandung empedu dan relaksasi sfingter Oddi",
  "rationale": "Slide: CCK disekresi sel I di duodenum dan jejunum proksimal, dipicu asam lemak bebas, monogliserida, dan (lebih lemah) asam amino. CCK mengikat reseptor CCK-A (CCK1) otot polos → kandung empedu berkontraksi kuat, dan merelaksasi sfingter Oddi → empedu mengalir ke duodenum. Sel S menghasilkan sekretin (dipicu HCl), sel G gastrin, sel K GIP (literatur).  —  **Diskriminator:** Lemak → sel I → CCK: peras kandung empedu + buka sfingter Oddi.",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "Slide: CCK disekresi sel I di duodenum dan jejunum proksimal, dipicu asam lemak bebas, monogliserida, dan (lebih lemah) asam amino. CCK mengikat reseptor CCK-A (CCK1) otot polos → kandung empedu berkontraksi kuat, dan merelaksasi sfingter Oddi → empedu mengalir ke duodenum. Sel S menghasilkan sekretin (dipicu HCl), sel G gastrin, sel K GIP (literatur).",
  "diskriminator": "Lemak → sel I → CCK: peras kandung empedu + buka sfingter Oddi.",
  "level": "medium"
 },
 {
  "n": 32,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Pigmen yang memberi warna cokelat pada feses adalah…",
  "opsi": [
   "Sterkobilin",
   "Urobilin",
   "Biliverdin",
   "Bilirubin indirek",
   "Bilirubin diglukuronida"
  ],
  "kunciIndex": 0,
  "kunci": "Sterkobilin",
  "rationale": "Slide Transformasi Usus: bakteri usus mengubah bilirubin terkonjugasi menjadi urobilinogen; sebagian diserap kembali (enterohepatik), sebagian ke ginjal dan diubah menjadi urobilin (warna kuning urin); sisanya menjadi sterkobilin yang diekskresi melalui feses dan memberi warna cokelat. Urobilinogen sendiri tidak berwarna (literatur).  —  **Diskriminator:** STERKObilin = feses (sterkus = tinja); URObilin = urin.",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "Slide Transformasi Usus: bakteri usus mengubah bilirubin terkonjugasi menjadi urobilinogen; sebagian diserap kembali (enterohepatik), sebagian ke ginjal dan diubah menjadi urobilin (warna kuning urin); sisanya menjadi sterkobilin yang diekskresi melalui feses dan memberi warna cokelat. Urobilinogen sendiri tidak berwarna (literatur).",
  "diskriminator": "STERKObilin = feses (sterkus = tinja); URObilin = urin.",
  "level": "easy"
 },
 {
  "n": 33,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Tinja berwarna dempul (pucat, acholic) menunjukkan bahwa…",
  "opsi": [
   "Bilirubin indirek berlebih sehingga sterkobilin teroksidasi menjadi urobilin",
   "Bilirubin terkonjugasi tidak mencapai usus sehingga sterkobilin tidak terbentuk",
   "Urobilinogen seluruhnya direabsorpsi sehingga feses kehilangan pigmennya",
   "Bakteri usus mengubah semua bilirubin menjadi biliverdin yang tidak berwarna di kolon",
   "Heme oksigenase menurun sehingga produksi bilirubin turun sangat drastis"
  ],
  "kunciIndex": 1,
  "kunci": "Bilirubin terkonjugasi tidak mencapai usus sehingga sterkobilin tidak terbentuk",
  "rationale": "Slide: 'feces yang tidak ada sterkobilin — warna seperti dempul'; tinja pucat muncul pada ikterus hepatik dan post-hepatik ketika bilirubin direk terhambat masuk ke usus. Sterkobilin hanya terbentuk bila bilirubin terkonjugasi sampai ke lumen usus dan diolah bakteri.  —  **Diskriminator:** Tinja pucat = bilirubin tidak sampai usus (kolestasis/obstruksi), bukan kelebihan produksi.",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "Slide: 'feces yang tidak ada sterkobilin — warna seperti dempul'; tinja pucat muncul pada ikterus hepatik dan post-hepatik ketika bilirubin direk terhambat masuk ke usus. Sterkobilin hanya terbentuk bila bilirubin terkonjugasi sampai ke lumen usus dan diolah bakteri.",
  "diskriminator": "Tinja pucat = bilirubin tidak sampai usus (kolestasis/obstruksi), bukan kelebihan produksi.",
  "level": "medium"
 },
 {
  "n": 34,
  "modul": "Biokimia · Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "q": "Pasien mendapat antibiotik spektrum luas oral jangka panjang sehingga flora usus sangat berkurang. Perubahan yang paling diharapkan adalah…",
  "opsi": [
   "Urobilinogen urin meningkat karena reabsorpsi enterohepatik bertambah",
   "Bilirubin indirek serum meningkat karena konjugasi hepar ikut terhambat",
   "Sterkobilin feses meningkat karena reabsorpsi urobilinogen terhenti total",
   "Bilirubin direk urin meningkat karena sekresi MRP2 hepatosit terhambat",
   "Urobilinogen urin dan sterkobilin feses menurun karena flora usus berkurang"
  ],
  "kunciIndex": 4,
  "kunci": "Urobilinogen urin dan sterkobilin feses menurun karena flora usus berkurang",
  "rationale": "Slide: bilirubin terkonjugasi diubah oleh ENZIM BAKTERI usus menjadi urobilinogen; sebagian diserap kembali dan keluar di urin sebagai urobilin, sebagian menjadi sterkobilin di feses. Tanpa bakteri, langkah ini berkurang sehingga urobilinogen urin dan sterkobilin feses sama-sama turun (feses bisa lebih pucat), sementara konjugasi dan sekresi di hati tidak terganggu. Penerapan klinis ini dari literatur.  —  **Diskriminator:** Urobilinogen & sterkobilin bergantung bakteri usus; bilirubin direk/indirek bergantung hati.",
  "grup": "Porfirin: Transport, konjugasi & ekskresi bilirubin",
  "bahas": "Slide: bilirubin terkonjugasi diubah oleh ENZIM BAKTERI usus menjadi urobilinogen; sebagian diserap kembali dan keluar di urin sebagai urobilin, sebagian menjadi sterkobilin di feses. Tanpa bakteri, langkah ini berkurang sehingga urobilinogen urin dan sterkobilin feses sama-sama turun (feses bisa lebih pucat), sementara konjugasi dan sekresi di hati tidak terganggu. Penerapan klinis ini dari literatur.",
  "diskriminator": "Urobilinogen & sterkobilin bergantung bakteri usus; bilirubin direk/indirek bergantung hati.",
  "level": "hard"
 },
 {
  "n": 35,
  "modul": "Biokimia · Porfirin: Ikterus",
  "q": "Contoh penyebab ikterus pre-hepatik (hemolitik) menurut slide adalah…",
  "opsi": [
   "Hepatitis viral",
   "Sferositosis herediter",
   "Sirosis hepatis",
   "Tumor caput pankreas",
   "Koledokolitiasis"
  ],
  "kunciIndex": 1,
  "kunci": "Sferositosis herediter",
  "rationale": "Slide: pre-hepatik = hemolisis berlebihan, contoh anemia hemolitik autoimun, talasemia, sferositosis herediter. Hepatitis, sirosis, obat hepatotoksik = hepatik; batu empedu, tumor kepala pankreas, striktur = post-hepatik.  —  **Diskriminator:** Pre = eritrosit pecah; hepatik = hepatosit rusak; post = saluran tersumbat.",
  "grup": "Porfirin: Ikterus",
  "bahas": "Slide: pre-hepatik = hemolisis berlebihan, contoh anemia hemolitik autoimun, talasemia, sferositosis herediter. Hepatitis, sirosis, obat hepatotoksik = hepatik; batu empedu, tumor kepala pankreas, striktur = post-hepatik.",
  "diskriminator": "Pre = eritrosit pecah; hepatik = hepatosit rusak; post = saluran tersumbat.",
  "level": "easy"
 },
 {
  "n": 36,
  "modul": "Biokimia · Porfirin: Ikterus",
  "q": "Seorang pasien tampak menguning. Hepar normal, bilirubin indirek tinggi. Penyebabnya adalah…",
  "opsi": [
   "Pengangkutan biliverdin ke hepar terhambat",
   "Gangguan aliran empedu dari hati ke usus",
   "Sekresi bilirubin direk oleh MRP2 terhambat",
   "Beban bilirubin melampaui kapasitas konjugasi hepar",
   "Flora usus pengubah bilirubin berkurang"
  ],
  "kunciIndex": 3,
  "kunci": "Beban bilirubin melampaui kapasitas konjugasi hepar",
  "rationale": "**[UB asli · UB 1.3 #67]** Kunci naskah kating (teks merah): 'kapasitas konjugasi hepar tidak cukup' — dalam arti relatif: hati normal, tetapi produksi bilirubin (mis. hemolisis) melebihi laju ambilan dan konjugasi sehingga bilirubin indirek menumpuk. **Catatan:** slide pre-hepatik menulis 'kapasitas konjugasi hati masih cukup → hanya bilirubin indirek meningkat'; maksudnya enzimnya normal (tidak ada bilirubin direk yang naik), bukan bahwa konjugasi mampu mengimbangi seluruh beban. Gangguan aliran empedu dan MRP2 menaikkan bilirubin DIREK; biliverdin tidak diangkut ke hepar (ia direduksi di RES). Naskah memuat tiga opsi; dua pengecoh ditambahkan.  —  **Diskriminator:** Hepar normal + indirek ↑ = masalah beban (pre-hepatik), bukan masalah saluran.",
  "grup": "Porfirin: Ikterus",
  "bahas": "**[UB asli · UB 1.3 #67]** Kunci naskah kating (teks merah): 'kapasitas konjugasi hepar tidak cukup' — dalam arti relatif: hati normal, tetapi produksi bilirubin (mis. hemolisis) melebihi laju ambilan dan konjugasi sehingga bilirubin indirek menumpuk. **Catatan:** slide pre-hepatik menulis 'kapasitas konjugasi hati masih cukup → hanya bilirubin indirek meningkat'; maksudnya enzimnya normal (tidak ada bilirubin direk yang naik), bukan bahwa konjugasi mampu mengimbangi seluruh beban. Gangguan aliran empedu dan MRP2 menaikkan bilirubin DIREK; biliverdin tidak diangkut ke hepar (ia direduksi di RES). Naskah memuat tiga opsi; dua pengecoh ditambahkan.",
  "diskriminator": "Hepar normal + indirek ↑ = masalah beban (pre-hepatik), bukan masalah saluran.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #67"
 },
 {
  "n": 37,
  "modul": "Biokimia · Porfirin: Ikterus",
  "q": "Pasien mengalami ikterus. Bilirubin total meningkat, terutama bilirubin indirek, dan tidak ditemukan kelainan pada struktur hepar. Penyebab yang paling mungkin adalah…",
  "opsi": [
   "Hepatitis viral akut (ikterus hepatik)",
   "Batu di duktus koledokus (post-hepatik)",
   "Hemolisis berlebihan (ikterus pre-hepatik)",
   "Tumor caput pankreas (post-hepatik)",
   "Sirosis hati alkoholik (ikterus hepatik)"
  ],
  "kunciIndex": 2,
  "kunci": "Hemolisis berlebihan (ikterus pre-hepatik)",
  "rationale": "**[UB asli · UB 1.3 #93]** Naskah kating tidak memuat opsi maupun kunci; opsi disusun sendiri, kunci dari analisis. Struktur hepar normal menyingkirkan hepatitis dan sirosis; obstruksi (batu, tumor pankreas) menaikkan bilirubin DIREK. Bilirubin indirek dominan dengan hati normal = produksi berlebih akibat hemolisis (slide: anemia hemolitik autoimun, talasemia, sferositosis).  —  **Diskriminator:** Indirek dominan + hepar normal → pre-hepatik (hemolisis).",
  "grup": "Porfirin: Ikterus",
  "bahas": "**[UB asli · UB 1.3 #93]** Naskah kating tidak memuat opsi maupun kunci; opsi disusun sendiri, kunci dari analisis. Struktur hepar normal menyingkirkan hepatitis dan sirosis; obstruksi (batu, tumor pankreas) menaikkan bilirubin DIREK. Bilirubin indirek dominan dengan hati normal = produksi berlebih akibat hemolisis (slide: anemia hemolitik autoimun, talasemia, sferositosis).",
  "diskriminator": "Indirek dominan + hepar normal → pre-hepatik (hemolisis).",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #93"
 },
 {
  "n": 38,
  "modul": "Biokimia · Porfirin: Ikterus",
  "q": "Peningkatan bilirubin tak terkonjugasi di dalam darah paling sering disebabkan oleh…",
  "opsi": [
   "Penurunan bakteri usus yang mengubah bilirubin menjadi urobilinogen",
   "Produksi bilirubin melebihi kapasitas konjugasi hati",
   "Ketidakseimbangan uptake hepatik dan ekskresi kanalikular pada kolestasis awal",
   "Penurunan kemampuan hepatosit mempertahankan gradien konsentrasi bilirubin",
   "Peningkatan laju transport bilirubin terkonjugasi dari hepatosit ke kanalikulus"
  ],
  "kunciIndex": 1,
  "kunci": "Produksi bilirubin melebihi kapasitas konjugasi hati",
  "rationale": "**[UB asli · UB 1.3 #95]** Naskah kating tidak menandai kunci; kunci dari analisis. Slide pre-hepatik: hemolisis → produksi bilirubin meningkat → hanya bilirubin indirek naik — penyebab tersering hiperbilirubinemia tak terkonjugasi. Penurunan bakteri usus mengurangi urobilinogen, tidak menaikkan bilirubin serum; kolestasis menaikkan bilirubin direk. Opsi kelima di naskah terpotong ('Kecepatan transport bilirubin ... menjadi lemak bebas') sehingga diganti pengecoh yang utuh.  —  **Diskriminator:** Tak terkonjugasi ↑ = masalah SEBELUM/SAAT konjugasi; terkonjugasi ↑ = masalah SESUDAH konjugasi.",
  "grup": "Porfirin: Ikterus",
  "bahas": "**[UB asli · UB 1.3 #95]** Naskah kating tidak menandai kunci; kunci dari analisis. Slide pre-hepatik: hemolisis → produksi bilirubin meningkat → hanya bilirubin indirek naik — penyebab tersering hiperbilirubinemia tak terkonjugasi. Penurunan bakteri usus mengurangi urobilinogen, tidak menaikkan bilirubin serum; kolestasis menaikkan bilirubin direk. Opsi kelima di naskah terpotong ('Kecepatan transport bilirubin ... menjadi lemak bebas') sehingga diganti pengecoh yang utuh.",
  "diskriminator": "Tak terkonjugasi ↑ = masalah SEBELUM/SAAT konjugasi; terkonjugasi ↑ = masalah SESUDAH konjugasi.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #95"
 },
 {
  "n": 39,
  "modul": "Biokimia · Porfirin: Ikterus",
  "q": "Tingginya kadar bilirubin tidak terkonjugasi dengan hemoglobin dan eritrosit normal paling tepat dijelaskan oleh…",
  "opsi": [
   "Transporter MRP2 di membran kanalikular hepatosit rusak",
   "Duktus koledokus tersumbat batu sehingga empedu terbendung",
   "Flora usus berkurang sehingga urobilinogen tidak terbentuk",
   "Ambilan kembali urobilinogen di sirkulasi enterohepatik naik",
   "Aktivitas enzim konjugasi (UGT1A1) di hepatosit berkurang"
  ],
  "kunciIndex": 4,
  "kunci": "Aktivitas enzim konjugasi (UGT1A1) di hepatosit berkurang",
  "rationale": "**[UB asli · UB 1.3 #86]** Kunci naskah kating: 'enzim yang mengonjugasi berkurang' (naskah hanya memuat satu opsi; batang soal dilengkapi keterangan eritrosit normal agar hemolisis tersingkir, dan empat pengecoh ditambahkan). Slide Gangguan Konjugasi: penurunan aktivitas UDP-glukuronosiltransferase → bilirubin indirek tidak dikonjugasi → menumpuk di plasma (contoh literatur: sindrom Gilbert, Crigler–Najjar, ikterus neonatus). Kerusakan MRP2 dan obstruksi menaikkan bilirubin direk.  —  **Diskriminator:** Indirek ↑ tanpa hemolisis → curigai UGT1A1.",
  "grup": "Porfirin: Ikterus",
  "bahas": "**[UB asli · UB 1.3 #86]** Kunci naskah kating: 'enzim yang mengonjugasi berkurang' (naskah hanya memuat satu opsi; batang soal dilengkapi keterangan eritrosit normal agar hemolisis tersingkir, dan empat pengecoh ditambahkan). Slide Gangguan Konjugasi: penurunan aktivitas UDP-glukuronosiltransferase → bilirubin indirek tidak dikonjugasi → menumpuk di plasma (contoh literatur: sindrom Gilbert, Crigler–Najjar, ikterus neonatus). Kerusakan MRP2 dan obstruksi menaikkan bilirubin direk.",
  "diskriminator": "Indirek ↑ tanpa hemolisis → curigai UGT1A1.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #86"
 },
 {
  "n": 40,
  "modul": "Biokimia · Porfirin: Ikterus",
  "q": "Hambatan pada mobilisasi/transportasi bilirubin dari hepar ke usus akan menyebabkan…",
  "opsi": [
   "Bilirubin indirek serum meningkat, urin normal, dan tinja gelap",
   "Bilirubin direk serum menurun, urin pucat, dan tinja cokelat tua",
   "Bilirubin indirek serum meningkat, urin gelap, dan tinja normal",
   "Bilirubin direk serum meningkat, urin gelap, dan tinja pucat",
   "Urobilinogen urin meningkat, bilirubin urin negatif, tinja normal"
  ],
  "kunciIndex": 3,
  "kunci": "Bilirubin direk serum meningkat, urin gelap, dan tinja pucat",
  "rationale": "**[UB asli · UB 1.3 #94]** Naskah kating tidak memuat opsi maupun kunci; opsi disusun sendiri, kunci dari analisis. Hambatan aliran dari hepar ke usus = post-hepatik (obstruksi). Slide: bilirubin direk (sudah terkonjugasi) menumpuk → masuk darah; karena larut air ia keluar lewat urin (urin gelap), sedangkan usus tidak menerima bilirubin sehingga tidak ada sterkobilin (tinja pucat/dempul), sering disertai gatal.  —  **Diskriminator:** Obstruksi = direk ↑ + urin gelap + tinja dempul (+ pruritus).",
  "grup": "Porfirin: Ikterus",
  "bahas": "**[UB asli · UB 1.3 #94]** Naskah kating tidak memuat opsi maupun kunci; opsi disusun sendiri, kunci dari analisis. Hambatan aliran dari hepar ke usus = post-hepatik (obstruksi). Slide: bilirubin direk (sudah terkonjugasi) menumpuk → masuk darah; karena larut air ia keluar lewat urin (urin gelap), sedangkan usus tidak menerima bilirubin sehingga tidak ada sterkobilin (tinja pucat/dempul), sering disertai gatal.",
  "diskriminator": "Obstruksi = direk ↑ + urin gelap + tinja dempul (+ pruritus).",
  "level": "hard",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #94"
 },
 {
  "n": 41,
  "modul": "Biokimia · Porfirin: Ikterus",
  "q": "Pria 39 tahun peminum alkohol berat datang dengan ikterus, hepatomegali nyeri di kuadran kanan atas, urin gelap, dan tinja agak pucat. Bilirubin direk dan indirek sama-sama meningkat. Kategori ikterusnya adalah…",
  "opsi": [
   "Pre-hepatik (hemolitik)",
   "Post-hepatik (obstruksi ekstrahepatik)",
   "Gangguan konjugasi bawaan (Crigler–Najjar)",
   "Ikterus fisiologis akibat UGT1A1 imatur",
   "Hepatik (kerusakan hepatoseluler)"
  ],
  "kunciIndex": 4,
  "kunci": "Hepatik (kerusakan hepatoseluler)",
  "rationale": "Slide Hepatik: kerusakan hepatosit (hepatitis viral/alkoholik, sirosis, obat) mengganggu konjugasi, transport ke kanalikulus, dan aliran empedu intrahepatik → bilirubin direk DAN/ATAU indirek meningkat; gejala: ikterus, urin gelap, tinja pucat, hati membesar dan nyeri. Pre-hepatik hanya menaikkan indirek dengan urin normal; post-hepatik dominan direk tanpa gangguan konjugasi; gangguan konjugasi bawaan hanya menaikkan indirek.  —  **Diskriminator:** Direk + indirek sama-sama naik → kerusakan hepatosit (hepatik).",
  "grup": "Porfirin: Ikterus",
  "bahas": "Slide Hepatik: kerusakan hepatosit (hepatitis viral/alkoholik, sirosis, obat) mengganggu konjugasi, transport ke kanalikulus, dan aliran empedu intrahepatik → bilirubin direk DAN/ATAU indirek meningkat; gejala: ikterus, urin gelap, tinja pucat, hati membesar dan nyeri. Pre-hepatik hanya menaikkan indirek dengan urin normal; post-hepatik dominan direk tanpa gangguan konjugasi; gangguan konjugasi bawaan hanya menaikkan indirek.",
  "diskriminator": "Direk + indirek sama-sama naik → kerusakan hepatosit (hepatik).",
  "level": "hard"
 },
 {
  "n": 42,
  "modul": "Biokimia · Porfirin: Ikterus",
  "q": "Wanita 55 tahun dengan ikterus progresif, gatal hebat, tinja dempul, dan urin seperti teh. Hasil laboratorium yang paling sesuai adalah…",
  "opsi": [
   "Bilirubin indirek tinggi, bilirubin urin negatif, urobilinogen urin tinggi, feses gelap",
   "Bilirubin direk normal, bilirubin urin positif, urobilinogen urin tinggi",
   "Bilirubin direk sangat tinggi, bilirubin urin positif, urobilinogen urin rendah",
   "Bilirubin indirek tinggi, bilirubin urin positif, urobilinogen urin rendah",
   "Bilirubin direk tinggi, bilirubin urin negatif, sterkobilin feses tinggi"
  ],
  "kunciIndex": 2,
  "kunci": "Bilirubin direk sangat tinggi, bilirubin urin positif, urobilinogen urin rendah",
  "rationale": "Gambaran obstruksi post-hepatik (slide: batu empedu, tumor kepala pankreas; gejala ikterus, urin gelap, tinja pucat, pruritus). Bilirubin direk menumpuk dan larut air → bilirubin urin positif. Karena bilirubin tidak sampai ke usus, bakteri tidak membentuk urobilinogen → urobilinogen urin rendah dan sterkobilin feses tidak ada. Pola sebaliknya (indirek tinggi, bilirubin urin negatif, urobilinogen tinggi) khas hemolisis.  —  **Diskriminator:** Obstruksi: bilirubin urin (+), urobilinogen (↓). Hemolisis: bilirubin urin (−), urobilinogen (↑).",
  "grup": "Porfirin: Ikterus",
  "bahas": "Gambaran obstruksi post-hepatik (slide: batu empedu, tumor kepala pankreas; gejala ikterus, urin gelap, tinja pucat, pruritus). Bilirubin direk menumpuk dan larut air → bilirubin urin positif. Karena bilirubin tidak sampai ke usus, bakteri tidak membentuk urobilinogen → urobilinogen urin rendah dan sterkobilin feses tidak ada. Pola sebaliknya (indirek tinggi, bilirubin urin negatif, urobilinogen tinggi) khas hemolisis.",
  "diskriminator": "Obstruksi: bilirubin urin (+), urobilinogen (↓). Hemolisis: bilirubin urin (−), urobilinogen (↑).",
  "level": "hard"
 },
 {
  "n": 43,
  "modul": "Biokimia · Porfirin: Ikterus",
  "q": "Penyebab ikterus pada bayi baru lahir menurut slide adalah…",
  "opsi": [
   "Aktivitas MRP2 masih rendah dan saluran empedu belum terbuka",
   "Aktivitas UGT1A1 masih rendah dan pemecahan eritrosit fetal tinggi",
   "Albumin bayi berlebih sehingga bilirubin tertahan di dalam plasma",
   "Bakteri usus berlebih sehingga urobilinogen banyak direabsorpsi",
   "Aktivitas heme oksigenase rendah sehingga heme bebas menumpuk"
  ],
  "kunciIndex": 1,
  "kunci": "Aktivitas UGT1A1 masih rendah dan pemecahan eritrosit fetal tinggi",
  "rationale": "Slide Penyebab Ikterus Bayi Baru Lahir: hati bayi belum matang → aktivitas UGT1A1 rendah → konjugasi lambat, ditambah produksi bilirubin tinggi akibat pemecahan eritrosit fetal yang banyak → bilirubin INDIREK menumpuk. Usus neonatus justru masih miskin bakteri (literatur).  —  **Diskriminator:** Ikterus neonatus = indirek: suplai naik (eritrosit fetal) + konjugasi lemah (UGT1A1 imatur).",
  "grup": "Porfirin: Ikterus",
  "bahas": "Slide Penyebab Ikterus Bayi Baru Lahir: hati bayi belum matang → aktivitas UGT1A1 rendah → konjugasi lambat, ditambah produksi bilirubin tinggi akibat pemecahan eritrosit fetal yang banyak → bilirubin INDIREK menumpuk. Usus neonatus justru masih miskin bakteri (literatur).",
  "diskriminator": "Ikterus neonatus = indirek: suplai naik (eritrosit fetal) + konjugasi lemah (UGT1A1 imatur).",
  "level": "medium"
 },
 {
  "n": 44,
  "modul": "Biokimia · Porfirin: Ikterus",
  "q": "Bayi usia 4 hari dengan bilirubin indirek tinggi diberi fototerapi. Mekanisme fototerapi adalah…",
  "opsi": [
   "Cahaya mengubah bilirubin menjadi isomer larut air (lumirubin) yang diekskresi tanpa konjugasi",
   "Cahaya mengaktifkan UGT1A1 hati sehingga glukuronidasi bilirubin menjadi lebih cepat",
   "Cahaya mengoksidasi bilirubin kembali menjadi biliverdin yang kemudian langsung diekskresi ginjal",
   "Cahaya mengubah bilirubin direk menjadi indirek agar lebih kuat terikat albumin plasma",
   "Cahaya meningkatkan sintesis albumin hati sehingga bilirubin tak menembus sawar otak"
  ],
  "kunciIndex": 0,
  "kunci": "Cahaya mengubah bilirubin menjadi isomer larut air (lumirubin) yang diekskresi tanpa konjugasi",
  "rationale": "Slide: bilirubin menyerap energi cahaya → fotoisomerisasi → lumirubin dan isomer lain yang larut dalam plasma dan empedu → diekskresi lewat urin dan tinja TANPA konjugasi enzimatik. Fototerapi efektif untuk bilirubin indirek (tidak untuk direk), tujuannya mencegah kernikterus (bilirubin indirek menembus sawar darah otak). **Catatan:** slide menyebut 'cahaya biru/UV' dan pertanyaan 'dijemur di bawah matahari/sinar UV'; menurut literatur fototerapi memakai cahaya biru (±460–490 nm), bukan UV, dan menjemur bayi di bawah matahari tidak direkomendasikan sebagai terapi.  —  **Diskriminator:** Fototerapi = isomerisasi foto (bukan konjugasi), hanya untuk bilirubin indirek.",
  "grup": "Porfirin: Ikterus",
  "bahas": "Slide: bilirubin menyerap energi cahaya → fotoisomerisasi → lumirubin dan isomer lain yang larut dalam plasma dan empedu → diekskresi lewat urin dan tinja TANPA konjugasi enzimatik. Fototerapi efektif untuk bilirubin indirek (tidak untuk direk), tujuannya mencegah kernikterus (bilirubin indirek menembus sawar darah otak). **Catatan:** slide menyebut 'cahaya biru/UV' dan pertanyaan 'dijemur di bawah matahari/sinar UV'; menurut literatur fototerapi memakai cahaya biru (±460–490 nm), bukan UV, dan menjemur bayi di bawah matahari tidak direkomendasikan sebagai terapi.",
  "diskriminator": "Fototerapi = isomerisasi foto (bukan konjugasi), hanya untuk bilirubin indirek.",
  "level": "hard"
 },
 {
  "n": 45,
  "modul": "Biokimia · Porfirin: Porfiria & kekurangan substrat",
  "q": "Pada porfiria, jenis prekursor yang menumpuk menentukan gejala. Pasangan yang BENAR adalah…",
  "opsi": [
   "ALA/PBG – gejala neuroviseral; porfirin – gejala kulit (fotosensitivitas)",
   "ALA/PBG – gejala kulit (fotosensitivitas); porfirin – gejala neuroviseral",
   "ALA/PBG – anemia mikrositik; porfirin – ikterus dengan bilirubin direk tinggi",
   "Heme – gejala neuroviseral; biliverdin – gejala kulit (fotosensitivitas)",
   "Uroporfirinogen – gejala neuroviseral; ALA – gejala kulit (fotosensitivitas)"
  ],
  "kunciIndex": 0,
  "kunci": "ALA/PBG – gejala neuroviseral; porfirin – gejala kulit (fotosensitivitas)",
  "rationale": "Slide: porfiria = kelainan akibat defisiensi enzim sintesis heme; akumulasi metabolit memberi gejala spesifik: saraf (ALA/PBG) atau kulit (porfirin). Jenisnya akut, kutan, campuran. Porfirin (bercincin, berwarna) menyerap cahaya dan merusak kulit; ALA dan PBG (prekursor awal, tidak berwarna) bersifat neurotoksik.  —  **Diskriminator:** Prekursor AWAL (ALA, PBG) → saraf/akut; porfirin bercincin (uro-, kopro-, proto-) → kulit.",
  "grup": "Porfirin: Porfiria & kekurangan substrat",
  "bahas": "Slide: porfiria = kelainan akibat defisiensi enzim sintesis heme; akumulasi metabolit memberi gejala spesifik: saraf (ALA/PBG) atau kulit (porfirin). Jenisnya akut, kutan, campuran. Porfirin (bercincin, berwarna) menyerap cahaya dan merusak kulit; ALA dan PBG (prekursor awal, tidak berwarna) bersifat neurotoksik.",
  "diskriminator": "Prekursor AWAL (ALA, PBG) → saraf/akut; porfirin bercincin (uro-, kopro-, proto-) → kulit.",
  "level": "hard"
 },
 {
  "n": 46,
  "modul": "Biokimia · Porfirin: Porfiria & kekurangan substrat",
  "q": "Penumpukan ALA dan porfobilinogen yang menyebabkan nyeri perut hebat, urin gelap, dan kesemutan adalah…",
  "opsi": [
   "Porfiria kutanea tarda",
   "Porfiria akut",
   "Protoporfiria eritropoietik",
   "Sindrom Crigler–Najjar",
   "Anemia sideroblastik"
  ],
  "kunciIndex": 1,
  "kunci": "Porfiria akut",
  "rationale": "**[UB asli · UB 1.3 #79]** Kunci naskah kating (teks merah): porfiria akut. Slide: akumulasi ALA/PBG → gejala saraf; trias nyeri perut neuroviseral, neuropati (kesemutan), dan urin gelap (PBG teroksidasi menjadi pigmen, literatur) khas porfiria akut. Porfiria kutanea tarda dan protoporfiria eritropoietik adalah tipe kutan (porfirin menumpuk, gejala kulit). Naskah hanya memuat satu opsi; empat pengecoh ditambahkan (nama tipe porfiria dari literatur, karena tabel jenis porfiria di slide tidak terbaca).  —  **Diskriminator:** ALA + PBG ↑ → porfiria AKUT (neuroviseral), bukan kutan.",
  "grup": "Porfirin: Porfiria & kekurangan substrat",
  "bahas": "**[UB asli · UB 1.3 #79]** Kunci naskah kating (teks merah): porfiria akut. Slide: akumulasi ALA/PBG → gejala saraf; trias nyeri perut neuroviseral, neuropati (kesemutan), dan urin gelap (PBG teroksidasi menjadi pigmen, literatur) khas porfiria akut. Porfiria kutanea tarda dan protoporfiria eritropoietik adalah tipe kutan (porfirin menumpuk, gejala kulit). Naskah hanya memuat satu opsi; empat pengecoh ditambahkan (nama tipe porfiria dari literatur, karena tabel jenis porfiria di slide tidak terbaca).",
  "diskriminator": "ALA + PBG ↑ → porfiria AKUT (neuroviseral), bukan kutan.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #79"
 },
 {
  "n": 47,
  "modul": "Biokimia · Porfirin: Porfiria & kekurangan substrat",
  "q": "Penyebab kadar aminolevulinat (ALA) dan porfobilinogen (PBG) sama-sama tinggi adalah…",
  "opsi": [
   "Defisiensi ALA dehidratase sehingga dua molekul δ-ALA tidak dapat bergabung menjadi PBG",
   "Defisiensi PBG deaminase (HMB sintase), seperti pada porfiria intermiten akut",
   "Defisiensi ferokelatase sehingga Fe2+ gagal masuk ke protoporfirin IX",
   "Defisiensi uroporfirinogen dekarboksilase pada porfiria kutanea tarda",
   "Defisiensi vitamin B6 sehingga ALA sintase kehilangan kofaktor PLP"
  ],
  "kunciIndex": 1,
  "kunci": "Defisiensi PBG deaminase (HMB sintase), seperti pada porfiria intermiten akut",
  "rationale": "**[UB asli · UB 1.3 #96]** Naskah kating tidak memuat opsi maupun kunci; opsi disusun sendiri, kunci dari analisis. Prinsip slide: hambatan enzim menumpukkan substrat sebelum titik hambatan. Agar ALA DAN PBG sama-sama menumpuk, blok harus berada tepat setelah PBG, yaitu PBG deaminase (HMB sintase) — pada literatur (Harper) defisiensi ini adalah porfiria intermiten akut. Blok di ALA dehidratase hanya menumpukkan ALA (PBG rendah); blok uroporfirinogen dekarboksilase atau ferokelatase menumpukkan porfirin (gejala kulit); defisiensi B6 menurunkan ALA.  —  **Diskriminator:** Prekursor yang menumpuk = semua senyawa SEBELUM enzim yang rusak.",
  "grup": "Porfirin: Porfiria & kekurangan substrat",
  "bahas": "**[UB asli · UB 1.3 #96]** Naskah kating tidak memuat opsi maupun kunci; opsi disusun sendiri, kunci dari analisis. Prinsip slide: hambatan enzim menumpukkan substrat sebelum titik hambatan. Agar ALA DAN PBG sama-sama menumpuk, blok harus berada tepat setelah PBG, yaitu PBG deaminase (HMB sintase) — pada literatur (Harper) defisiensi ini adalah porfiria intermiten akut. Blok di ALA dehidratase hanya menumpukkan ALA (PBG rendah); blok uroporfirinogen dekarboksilase atau ferokelatase menumpukkan porfirin (gejala kulit); defisiensi B6 menurunkan ALA.",
  "diskriminator": "Prekursor yang menumpuk = semua senyawa SEBELUM enzim yang rusak.",
  "level": "hard",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #96"
 },
 {
  "n": 48,
  "modul": "Biokimia · Porfirin: Porfiria & kekurangan substrat",
  "q": "Wanita dengan anemia defisiensi besi berat mengalami anemia mikrositik hipokromik, tetapi tidak ada nyeri perut maupun fotosensitivitas seperti porfiria. Penjelasan yang tepat adalah…",
  "opsi": [
   "Besi diperlukan sejak langkah pertama sehingga δ-ALA tidak pernah terbentuk",
   "Protoporfirin IX yang menumpuk segera diekskresi ginjal sebelum merusak kulit",
   "Kekurangan substrat menurunkan heme tanpa menumpukkan prekursor porfirin",
   "Kekurangan besi menghambat ALAS2 sehingga ALA dan PBG tidak dapat menumpuk",
   "Porfiria hanya dapat terjadi bila defisiensi enzim berlangsung di hepatosit"
  ],
  "kunciIndex": 2,
  "kunci": "Kekurangan substrat menurunkan heme tanpa menumpukkan prekursor porfirin",
  "rationale": "Slide 'Apa yang terjadi jika substrat kurang?': produksi heme menurun → anemia hipokromik/mikrositik dan gangguan fungsi sitokrom, tetapi TIDAK ada akumulasi prekursor → tidak terjadi porfiria klasik. Porfiria memerlukan defisiensi ENZIM yang menumpukkan metabolit sebelum titik blok. Besi baru dipakai pada langkah 8 (ferokelatase), bukan langkah pertama.  —  **Diskriminator:** Kurang substrat → heme ↓ saja (anemia); kurang enzim → heme ↓ + prekursor menumpuk (porfiria).",
  "grup": "Porfirin: Porfiria & kekurangan substrat",
  "bahas": "Slide 'Apa yang terjadi jika substrat kurang?': produksi heme menurun → anemia hipokromik/mikrositik dan gangguan fungsi sitokrom, tetapi TIDAK ada akumulasi prekursor → tidak terjadi porfiria klasik. Porfiria memerlukan defisiensi ENZIM yang menumpukkan metabolit sebelum titik blok. Besi baru dipakai pada langkah 8 (ferokelatase), bukan langkah pertama.",
  "diskriminator": "Kurang substrat → heme ↓ saja (anemia); kurang enzim → heme ↓ + prekursor menumpuk (porfiria).",
  "level": "hard"
 },
 {
  "n": 49,
  "modul": "Biokimia · Porfirin: Porfiria & kekurangan substrat",
  "q": "Serangan porfiria akut sering dicetuskan obat penginduksi sitokrom P450 (mis. barbiturat), alkohol, atau puasa (literatur). Mekanisme yang paling tepat adalah…",
  "opsi": [
   "ALAS1 terhambat sehingga glisin dan suksinil-KoA menumpuk di hepatosit",
   "Ferokelatase terinduksi sehingga protoporfirin IX menumpuk di kulit pasien",
   "Heme oksigenase terhambat sehingga heme bebas merusak serabut saraf tepi",
   "UGT1A1 menurun sehingga bilirubin indirek menembus sawar darah otak pasien",
   "Kebutuhan heme hepar naik sehingga ALAS1 terinduksi dan prekursor menumpuk"
  ],
  "kunciIndex": 4,
  "kunci": "Kebutuhan heme hepar naik sehingga ALAS1 terinduksi dan prekursor menumpuk",
  "rationale": "Slide hanya menyebut bahwa walaupun porfiria bersifat genetik, serangan sering dipicu faktor lingkungan/fisiologis (tabel pencetus tidak terbaca pada berkas teks). Literatur (Harper): ALAS1 hepar adalah enzim pengatur yang ditekan oleh heme; obat yang menginduksi CYP450 memakai heme sehingga kadar heme turun dan ALAS1 terinduksi. Bila ada blok enzim di hilir (mis. PBG deaminase), aliran yang meningkat menumpukkan ALA dan PBG → serangan neuroviseral.  —  **Diskriminator:** Heme menekan ALAS1. Heme hepar terpakai → ALAS1 naik → prekursor membanjir ke titik blok.",
  "grup": "Porfirin: Porfiria & kekurangan substrat",
  "bahas": "Slide hanya menyebut bahwa walaupun porfiria bersifat genetik, serangan sering dipicu faktor lingkungan/fisiologis (tabel pencetus tidak terbaca pada berkas teks). Literatur (Harper): ALAS1 hepar adalah enzim pengatur yang ditekan oleh heme; obat yang menginduksi CYP450 memakai heme sehingga kadar heme turun dan ALAS1 terinduksi. Bila ada blok enzim di hilir (mis. PBG deaminase), aliran yang meningkat menumpukkan ALA dan PBG → serangan neuroviseral.",
  "diskriminator": "Heme menekan ALAS1. Heme hepar terpakai → ALAS1 naik → prekursor membanjir ke titik blok.",
  "level": "hard"
 },
 {
  "n": 50,
  "modul": "Biokimia · Asam nukleat: Struktur & fungsi nukleotida",
  "q": "Basa nitrogen golongan purin dan ciri strukturnya adalah…",
  "opsi": [
   "Sitosin dan timin, berstruktur dua cincin",
   "Adenin dan guanin, berstruktur dua cincin",
   "Adenin dan guanin, berstruktur satu cincin",
   "Sitosin, timin, urasil, berstruktur dua cincin",
   "Adenin dan urasil, berstruktur satu cincin"
  ],
  "kunciIndex": 1,
  "kunci": "Adenin dan guanin, berstruktur dua cincin",
  "rationale": "Modul Bab 2: purin = adenin dan guanin (dua cincin); pirimidin = sitosin, timin, urasil (satu cincin). Timin khas DNA, urasil khas RNA.  —  **Diskriminator:** Purin = A, G (dua cincin, 'PURe As Gold'); pirimidin = C, T, U (satu cincin).",
  "grup": "Asam nukleat: Struktur & fungsi nukleotida",
  "bahas": "Modul Bab 2: purin = adenin dan guanin (dua cincin); pirimidin = sitosin, timin, urasil (satu cincin). Timin khas DNA, urasil khas RNA.",
  "diskriminator": "Purin = A, G (dua cincin, 'PURe As Gold'); pirimidin = C, T, U (satu cincin).",
  "level": "easy"
 },
 {
  "n": 51,
  "modul": "Biokimia · Asam nukleat: Struktur & fungsi nukleotida",
  "q": "Perbedaan struktur ribosa dan deoksiribosa terletak pada…",
  "opsi": [
   "Gugus –OH pada karbon 3' (deoksiribosa hanya –H)",
   "Gugus –OH pada karbon 2' (deoksiribosa hanya –H)",
   "Gugus –OH pada karbon 5' (deoksiribosa hanya –H)",
   "Gugus fosfat pada karbon 2' (deoksiribosa tanpa fosfat)",
   "Atom N pada karbon 1' (deoksiribosa tanpa basa)"
  ],
  "kunciIndex": 1,
  "kunci": "Gugus –OH pada karbon 2' (deoksiribosa hanya –H)",
  "rationale": "Modul: ribosa memiliki gugus hidroksil pada karbon 2', deoksiribosa hanya atom H pada posisi itu; perbedaan ini membuat DNA relatif lebih stabil daripada RNA. Gugus 3'-OH tetap ada pada keduanya karena dipakai membentuk ikatan fosfodiester saat polimerisasi.  —  **Diskriminator:** 'De-oksi' = kehilangan satu O di C2'. C3'-OH wajib ada pada keduanya (untuk polimerisasi).",
  "grup": "Asam nukleat: Struktur & fungsi nukleotida",
  "bahas": "Modul: ribosa memiliki gugus hidroksil pada karbon 2', deoksiribosa hanya atom H pada posisi itu; perbedaan ini membuat DNA relatif lebih stabil daripada RNA. Gugus 3'-OH tetap ada pada keduanya karena dipakai membentuk ikatan fosfodiester saat polimerisasi.",
  "diskriminator": "'De-oksi' = kehilangan satu O di C2'. C3'-OH wajib ada pada keduanya (untuk polimerisasi).",
  "level": "easy"
 },
 {
  "n": 52,
  "modul": "Biokimia · Asam nukleat: Struktur & fungsi nukleotida",
  "q": "Adenosin adalah…",
  "opsi": [
   "Nukleotida: adenin + ribosa + satu gugus fosfat",
   "Nukleotida: adenin + ribosa + tiga gugus fosfat",
   "Basa purin bebas yang belum terikat gula pentosa",
   "Nukleosida: adenin + ribosa tanpa gugus fosfat",
   "Nukleosida: adenin + deoksiribosa + gugus fosfat"
  ],
  "kunciIndex": 3,
  "kunci": "Nukleosida: adenin + ribosa tanpa gugus fosfat",
  "rationale": "Modul 2.2: nukleosida = basa nitrogen + gula pentosa TANPA fosfat; nukleotida = basa + gula + satu atau lebih fosfat. 'Jadi, adenosin bukan ATP': adenosin nukleosida, AMP/ADP/ATP nukleotida. Adenin adalah basa bebasnya.  —  **Diskriminator:** Akhiran -osin/-idin = nukleosida; bila ada '-MP/-DP/-TP' = nukleotida.",
  "grup": "Asam nukleat: Struktur & fungsi nukleotida",
  "bahas": "Modul 2.2: nukleosida = basa nitrogen + gula pentosa TANPA fosfat; nukleotida = basa + gula + satu atau lebih fosfat. 'Jadi, adenosin bukan ATP': adenosin nukleosida, AMP/ADP/ATP nukleotida. Adenin adalah basa bebasnya.",
  "diskriminator": "Akhiran -osin/-idin = nukleosida; bila ada '-MP/-DP/-TP' = nukleotida.",
  "level": "medium"
 },
 {
  "n": 53,
  "modul": "Biokimia · Asam nukleat: Struktur & fungsi nukleotida",
  "q": "Pernyataan yang BENAR tentang DNA dibanding RNA menurut modul adalah…",
  "opsi": [
   "DNA hanya ada di inti sel, lebih stabil karena memiliki –OH di C2'",
   "DNA ada di inti dan mitokondria, lebih stabil karena tanpa –OH di C2'",
   "RNA umumnya untai ganda dan memakai timin sebagai basa khasnya",
   "DNA memakai urasil dan ribosa, RNA memakai timin dan deoksiribosa",
   "RNA lebih stabil daripada DNA karena hanya terdiri atas satu untai"
  ],
  "kunciIndex": 1,
  "kunci": "DNA ada di inti dan mitokondria, lebih stabil karena tanpa –OH di C2'",
  "rationale": "Modul 1.3: DNA = deoksiribosa, A-G-C-T, dua untai (heliks ganda), menyimpan informasi genetik, terdapat di inti DAN mitokondria; RNA = ribosa, A-G-C-U, umumnya satu untai, tersebar di inti, sitoplasma, ribosom. Ketiadaan –OH pada C2' membuat DNA lebih stabil.  —  **Diskriminator:** DNA: deoksiribosa + T + dua untai + stabil. RNA: ribosa + U + satu untai + labil.",
  "grup": "Asam nukleat: Struktur & fungsi nukleotida",
  "bahas": "Modul 1.3: DNA = deoksiribosa, A-G-C-T, dua untai (heliks ganda), menyimpan informasi genetik, terdapat di inti DAN mitokondria; RNA = ribosa, A-G-C-U, umumnya satu untai, tersebar di inti, sitoplasma, ribosom. Ketiadaan –OH pada C2' membuat DNA lebih stabil.",
  "diskriminator": "DNA: deoksiribosa + T + dua untai + stabil. RNA: ribosa + U + satu untai + labil.",
  "level": "medium"
 },
 {
  "n": 54,
  "modul": "Biokimia · Asam nukleat: Struktur & fungsi nukleotida",
  "q": "Nukleotida yang mengaktifkan prekursor fosfolipid membran (membentuk CDP-kolin dan CDP-diasilgliserol) adalah…",
  "opsi": [
   "UTP",
   "GTP",
   "ATP",
   "TTP",
   "CTP"
  ],
  "kunciIndex": 4,
  "kunci": "CTP",
  "rationale": "Modul 2.5E: CTP digunakan membentuk CDP-diasilgliserol dan CDP-kolin dalam sintesis fosfolipid, sehingga berperan menjaga membran sel. UTP → UDP-glukosa (glikogen), GTP → translasi, ATP → energi.  —  **Diskriminator:** Huruf 'C' pada CDP-kolin = CTP. Pasangan: ATP energi, GTP protein, CTP lipid, UTP karbohidrat.",
  "grup": "Asam nukleat: Struktur & fungsi nukleotida",
  "bahas": "Modul 2.5E: CTP digunakan membentuk CDP-diasilgliserol dan CDP-kolin dalam sintesis fosfolipid, sehingga berperan menjaga membran sel. UTP → UDP-glukosa (glikogen), GTP → translasi, ATP → energi.",
  "diskriminator": "Huruf 'C' pada CDP-kolin = CTP. Pasangan: ATP energi, GTP protein, CTP lipid, UTP karbohidrat.",
  "level": "easy"
 },
 {
  "n": 55,
  "modul": "Biokimia · Asam nukleat: Struktur & fungsi nukleotida",
  "q": "Nukleotida yang mengaktifkan glukosa untuk sintesis glikogen, beserta bentuk aktifnya, adalah…",
  "opsi": [
   "CTP, membentuk CDP-glukosa",
   "GTP, membentuk GDP-glukosa",
   "UTP, membentuk UDP-glukosa",
   "ATP, membentuk ADP-glukosa",
   "UTP, membentuk UDP-glukuronat"
  ],
  "kunciIndex": 2,
  "kunci": "UTP, membentuk UDP-glukosa",
  "rationale": "Modul 2.5D: UTP mengaktifkan glukosa menjadi UDP-glukosa, bentuk glukosa aktif untuk sintesis glikogen; UTP juga dipakai dalam glikosilasi. UDP-glukuronat adalah donor glukuronat untuk konjugasi (mis. bilirubin), bukan untuk glikogen. ADP-glukosa adalah donor glukosa pada sintesis pati tumbuhan/bakteri (literatur).  —  **Diskriminator:** Glikogen = UDP-glukosa; konjugasi bilirubin = UDP-glukuronat.",
  "grup": "Asam nukleat: Struktur & fungsi nukleotida",
  "bahas": "Modul 2.5D: UTP mengaktifkan glukosa menjadi UDP-glukosa, bentuk glukosa aktif untuk sintesis glikogen; UTP juga dipakai dalam glikosilasi. UDP-glukuronat adalah donor glukuronat untuk konjugasi (mis. bilirubin), bukan untuk glikogen. ADP-glukosa adalah donor glukosa pada sintesis pati tumbuhan/bakteri (literatur).",
  "diskriminator": "Glikogen = UDP-glukosa; konjugasi bilirubin = UDP-glukuronat.",
  "level": "easy"
 },
 {
  "n": 56,
  "modul": "Biokimia · Asam nukleat: Struktur & fungsi nukleotida",
  "q": "Pembentukan dua second messenger nukleotida siklik yang BENAR adalah…",
  "opsi": [
   "cAMP dari AMP oleh adenilat siklase; cGMP dari GMP oleh guanilat siklase",
   "cAMP dari ATP oleh guanilat siklase; cGMP dari GTP oleh adenilat siklase",
   "cAMP dari ADP oleh adenilat kinase; cGMP dari GDP oleh nukleosida kinase",
   "cAMP dari ATP oleh adenilat siklase; cGMP dari GTP oleh guanilat siklase",
   "cAMP dari ATP oleh fosfodiesterase; cGMP dari GTP oleh fosfodiesterase"
  ],
  "kunciIndex": 3,
  "kunci": "cAMP dari ATP oleh adenilat siklase; cGMP dari GTP oleh guanilat siklase",
  "rationale": "Modul 2.5F: cAMP terbentuk dari ATP melalui adenilat siklase; cGMP dari GTP melalui guanilat siklase; keduanya meneruskan sinyal reseptor ke dalam sel (cAMP pada sinyal glukagon dan adrenalin). Substratnya nukleosida TRIfosfat (siklisasi melepas pirofosfat). Fosfodiesterase justru menguraikan nukleotida siklik (literatur).  —  **Diskriminator:** Siklase membentuk dari NTP; fosfodiesterase menghancurkan.",
  "grup": "Asam nukleat: Struktur & fungsi nukleotida",
  "bahas": "Modul 2.5F: cAMP terbentuk dari ATP melalui adenilat siklase; cGMP dari GTP melalui guanilat siklase; keduanya meneruskan sinyal reseptor ke dalam sel (cAMP pada sinyal glukagon dan adrenalin). Substratnya nukleosida TRIfosfat (siklisasi melepas pirofosfat). Fosfodiesterase justru menguraikan nukleotida siklik (literatur).",
  "diskriminator": "Siklase membentuk dari NTP; fosfodiesterase menghancurkan.",
  "level": "medium"
 },
 {
  "n": 57,
  "modul": "Biokimia · Asam nukleat: Struktur & fungsi nukleotida",
  "q": "Kelompok koenzim yang strukturnya mengandung komponen adenosin nukleotida adalah…",
  "opsi": [
   "NAD+, FAD, dan tiamin pirofosfat",
   "NAD+, FAD, dan koenzim A",
   "Biotin, FAD, dan koenzim A",
   "PLP, NAD+, dan tetrahidrofolat",
   "Asam lipoat, FMN, dan koenzim A"
  ],
  "kunciIndex": 1,
  "kunci": "NAD+, FAD, dan koenzim A",
  "rationale": "Modul 2.5G: NAD+, NADP+, dan FAD mengandung bagian adenosin nukleotida; koenzim A mengandung adenosin difosfat (dan membawa gugus asil/asetil). TPP, biotin, PLP, THF, lipoat, dan FMN tidak memiliki bagian adenosin.  —  **Diskriminator:** Koenzim ber-'A'/'D' dinukleotida (NAD, FAD) + KoA = mengandung adenosin; FMN hanya mononukleotida flavin.",
  "grup": "Asam nukleat: Struktur & fungsi nukleotida",
  "bahas": "Modul 2.5G: NAD+, NADP+, dan FAD mengandung bagian adenosin nukleotida; koenzim A mengandung adenosin difosfat (dan membawa gugus asil/asetil). TPP, biotin, PLP, THF, lipoat, dan FMN tidak memiliki bagian adenosin.",
  "diskriminator": "Koenzim ber-'A'/'D' dinukleotida (NAD, FAD) + KoA = mengandung adenosin; FMN hanya mononukleotida flavin.",
  "level": "medium"
 },
 {
  "n": 58,
  "modul": "Biokimia · Asam nukleat: Sintesis de novo purin & pirimidin",
  "q": "Ribosa-5-fosfat yang menjadi bahan PRPP untuk sintesis nukleotida berasal dari…",
  "opsi": [
   "Jalur pentosa fosfat",
   "Glikolisis",
   "Glikogenolisis",
   "Siklus asam sitrat",
   "Glukoneogenesis"
  ],
  "kunciIndex": 0,
  "kunci": "Jalur pentosa fosfat",
  "rationale": "Modul 3.2A: sintesis purin dimulai dari ribosa-5-fosfat yang berasal dari jalur pentosa fosfat; ribosa-5-fosfat + ATP → PRPP (5-fosforibosil-1-pirofosfat) oleh PRPP sintetase.  —  **Diskriminator:** Gula nukleotida (pentosa) = jalur PENTOSA fosfat.",
  "grup": "Asam nukleat: Sintesis de novo purin & pirimidin",
  "bahas": "Modul 3.2A: sintesis purin dimulai dari ribosa-5-fosfat yang berasal dari jalur pentosa fosfat; ribosa-5-fosfat + ATP → PRPP (5-fosforibosil-1-pirofosfat) oleh PRPP sintetase.",
  "diskriminator": "Gula nukleotida (pentosa) = jalur PENTOSA fosfat.",
  "level": "easy"
 },
 {
  "n": 59,
  "modul": "Biokimia · Asam nukleat: Sintesis de novo purin & pirimidin",
  "q": "Tahap komitmen (committed step) sintesis purin de novo adalah…",
  "opsi": [
   "PRPP sintetase: ribosa-5-fosfat → PRPP",
   "Karbamoil fosfat sintetase II: glutamin → karbamoil fosfat",
   "IMP dehidrogenase: IMP → XMP",
   "Glutamin-PRPP amidotransferase: PRPP → 5-fosforibosilamin",
   "Adenilosuksinat sintetase: IMP → adenilosuksinat"
  ],
  "kunciIndex": 3,
  "kunci": "Glutamin-PRPP amidotransferase: PRPP → 5-fosforibosilamin",
  "rationale": "Modul 3.2B dan 5.1: PRPP + glutamin → 5-fosforibosilamin oleh glutamin-PRPP amidotransferase adalah tahap komitmen — setelah reaksi ini molekul pasti menuju purin. PRPP sintetase bukan tahap komitmen karena PRPP juga dipakai untuk pirimidin dan salvage. CPS II adalah tahap awal pirimidin.  —  **Diskriminator:** Tahap komitmen = reaksi pertama yang produknya HANYA dipakai jalur itu (PRPP masih bersama; fosforibosilamin hanya purin).",
  "grup": "Asam nukleat: Sintesis de novo purin & pirimidin",
  "bahas": "Modul 3.2B dan 5.1: PRPP + glutamin → 5-fosforibosilamin oleh glutamin-PRPP amidotransferase adalah tahap komitmen — setelah reaksi ini molekul pasti menuju purin. PRPP sintetase bukan tahap komitmen karena PRPP juga dipakai untuk pirimidin dan salvage. CPS II adalah tahap awal pirimidin.",
  "diskriminator": "Tahap komitmen = reaksi pertama yang produknya HANYA dipakai jalur itu (PRPP masih bersama; fosforibosilamin hanya purin).",
  "level": "medium"
 },
 {
  "n": 60,
  "modul": "Biokimia · Asam nukleat: Sintesis de novo purin & pirimidin",
  "q": "Kelompok donor atom penyusun cincin purin adalah…",
  "opsi": [
   "Karbamoil fosfat dan aspartat saja",
   "Glisin, suksinil-KoA, dan ion Fe2+",
   "Glisin, glutamin, aspartat, CO2, dan N10-formil-THF",
   "Alanin, serin, glutamat, asetil-KoA, dan N5-metil-THF",
   "Glutamin, CO2, dan S-adenosilmetionin"
  ],
  "kunciIndex": 2,
  "kunci": "Glisin, glutamin, aspartat, CO2, dan N10-formil-THF",
  "rationale": "Modul 3.2C: atom cincin purin berasal dari glisin, glutamin, aspartat, CO2, dan N10-formil-tetrahidrofolat, dirakit bertahap (GAR → … → FAICAR) hingga IMP. Karbamoil fosfat + aspartat = cincin pirimidin; glisin + suksinil-KoA + Fe2+ = heme.  —  **Diskriminator:** Purin butuh folat (formil-THF); pirimidin butuh karbamoil fosfat; heme butuh suksinil-KoA.",
  "grup": "Asam nukleat: Sintesis de novo purin & pirimidin",
  "bahas": "Modul 3.2C: atom cincin purin berasal dari glisin, glutamin, aspartat, CO2, dan N10-formil-tetrahidrofolat, dirakit bertahap (GAR → … → FAICAR) hingga IMP. Karbamoil fosfat + aspartat = cincin pirimidin; glisin + suksinil-KoA + Fe2+ = heme.",
  "diskriminator": "Purin butuh folat (formil-THF); pirimidin butuh karbamoil fosfat; heme butuh suksinil-KoA.",
  "level": "medium"
 },
 {
  "n": 61,
  "modul": "Biokimia · Asam nukleat: Sintesis de novo purin & pirimidin",
  "q": "Nukleotida pertama yang terbentuk pada sintesis de novo purin dan pirimidin berturut-turut adalah…",
  "opsi": [
   "AMP pada purin dan UMP pada pirimidin",
   "IMP pada purin dan CMP pada pirimidin",
   "IMP pada purin dan UMP pada pirimidin",
   "GMP pada purin dan CMP pada pirimidin",
   "XMP pada purin dan TMP pada pirimidin"
  ],
  "kunciIndex": 2,
  "kunci": "IMP pada purin dan UMP pada pirimidin",
  "rationale": "Modul: IMP (inosin monofosfat) adalah nukleotida purin pertama dan prekursor bersama AMP dan GMP; UMP adalah produk pertama pirimidin, dari situ dibentuk UTP lalu CTP. XMP adalah antara menuju GMP; TMP (dTMP) dibentuk dari dUMP.  —  **Diskriminator:** Produk awal: purin = IMP (bukan AMP/GMP); pirimidin = UMP (bukan CMP/TMP).",
  "grup": "Asam nukleat: Sintesis de novo purin & pirimidin",
  "bahas": "Modul: IMP (inosin monofosfat) adalah nukleotida purin pertama dan prekursor bersama AMP dan GMP; UMP adalah produk pertama pirimidin, dari situ dibentuk UTP lalu CTP. XMP adalah antara menuju GMP; TMP (dTMP) dibentuk dari dUMP.",
  "diskriminator": "Produk awal: purin = IMP (bukan AMP/GMP); pirimidin = UMP (bukan CMP/TMP).",
  "level": "easy"
 },
 {
  "n": 62,
  "modul": "Biokimia · Asam nukleat: Sintesis de novo purin & pirimidin",
  "q": "Pembentukan AMP dan GMP dari IMP memerlukan…",
  "opsi": [
   "AMP: glutamin dan ATP; GMP: aspartat dan GTP",
   "AMP: aspartat dan ATP; GMP: glutamin dan GTP",
   "AMP: aspartat dan GTP; GMP: glutamin dan ATP",
   "AMP: glisin dan GTP; GMP: aspartat dan ATP",
   "AMP: glutamin dan GTP; GMP: aspartat dan ATP"
  ],
  "kunciIndex": 2,
  "kunci": "AMP: aspartat dan GTP; GMP: glutamin dan ATP",
  "rationale": "Modul 3.2D: IMP + aspartat + GTP → adenilosuksinat (adenilosuksinat sintetase) → AMP + fumarat (liase). IMP → XMP (IMP dehidrogenase), lalu XMP + glutamin + ATP → GMP (GMP sintetase). Modul 5.2: penggunaan energi silang ini (AMP pakai GTP, GMP pakai ATP) membantu menyeimbangkan kedua nukleotida.  —  **Diskriminator:** Silang: membuat A memakai G(TP), membuat G memakai A(TP). Aspartat → A (fumarat dilepas), glutamin → G.",
  "grup": "Asam nukleat: Sintesis de novo purin & pirimidin",
  "bahas": "Modul 3.2D: IMP + aspartat + GTP → adenilosuksinat (adenilosuksinat sintetase) → AMP + fumarat (liase). IMP → XMP (IMP dehidrogenase), lalu XMP + glutamin + ATP → GMP (GMP sintetase). Modul 5.2: penggunaan energi silang ini (AMP pakai GTP, GMP pakai ATP) membantu menyeimbangkan kedua nukleotida.",
  "diskriminator": "Silang: membuat A memakai G(TP), membuat G memakai A(TP). Aspartat → A (fumarat dilepas), glutamin → G.",
  "level": "medium"
 },
 {
  "n": 63,
  "modul": "Biokimia · Asam nukleat: Sintesis de novo purin & pirimidin",
  "q": "Perbedaan strategi pembentukan cincin basa pada sintesis purin dan pirimidin adalah…",
  "opsi": [
   "Pirimidin dirakit di atas PRPP; purin dibentuk dulu lalu dilekatkan ke PRPP",
   "Keduanya dirakit langsung di atas PRPP sejak tahap reaksi pertama",
   "Purin dirakit di atas PRPP; pirimidin dibentuk dulu lalu dilekatkan ke PRPP",
   "Keduanya dibentuk dulu sebagai basa bebas lalu dilekatkan ke PRPP",
   "Purin dibentuk dulu lalu dilekatkan pada ribosa-1-fosfat, bukan PRPP"
  ],
  "kunciIndex": 2,
  "kunci": "Purin dirakit di atas PRPP; pirimidin dibentuk dulu lalu dilekatkan ke PRPP",
  "rationale": "Modul 3.3: pada purin, cincin dibentuk sedikit demi sedikit langsung pada ribosa-5-fosfat teraktivasi (PRPP); pada pirimidin, cincin (orotat) dibentuk terlebih dahulu, kemudian baru dilekatkan pada PRPP membentuk OMP.  —  **Diskriminator:** Purin: PRPP DULU, cincin kemudian. Pirimidin: cincin (orotat) DULU, PRPP kemudian.",
  "grup": "Asam nukleat: Sintesis de novo purin & pirimidin",
  "bahas": "Modul 3.3: pada purin, cincin dibentuk sedikit demi sedikit langsung pada ribosa-5-fosfat teraktivasi (PRPP); pada pirimidin, cincin (orotat) dibentuk terlebih dahulu, kemudian baru dilekatkan pada PRPP membentuk OMP.",
  "diskriminator": "Purin: PRPP DULU, cincin kemudian. Pirimidin: cincin (orotat) DULU, PRPP kemudian.",
  "level": "medium"
 },
 {
  "n": 64,
  "modul": "Biokimia · Asam nukleat: Sintesis de novo purin & pirimidin",
  "q": "Perbandingan karbamoil fosfat sintetase I dan II yang BENAR adalah…",
  "opsi": [
   "CPS I di sitosol memakai N glutamin untuk pirimidin; CPS II di mitokondria memakai NH3 untuk siklus urea",
   "CPS II di mitokondria memakai N glutamin untuk pirimidin; CPS I di sitosol memakai NH3 untuk siklus urea",
   "CPS II di sitosol memakai N glutamin untuk pirimidin; CPS I di mitokondria memakai NH3 untuk siklus urea",
   "CPS II di sitosol memakai NH3 bebas untuk pirimidin; CPS I di mitokondria memakai glutamin untuk urea",
   "CPS I dan CPS II sama-sama di sitosol, memakai NH3 bebas untuk pirimidin maupun siklus urea"
  ],
  "kunciIndex": 2,
  "kunci": "CPS II di sitosol memakai N glutamin untuk pirimidin; CPS I di mitokondria memakai NH3 untuk siklus urea",
  "rationale": "Modul 3.3 Tahap 1: glutamin + CO2 + ATP → karbamoil fosfat oleh CPS II di sitoplasma untuk pirimidin. CPS I berada di mitokondria, memakai amonia bebas, untuk siklus urea.  —  **Diskriminator:** 'II' = sitosol + glutamin + pirimidin; 'I' = mitokondria + NH3 + urea.",
  "grup": "Asam nukleat: Sintesis de novo purin & pirimidin",
  "bahas": "Modul 3.3 Tahap 1: glutamin + CO2 + ATP → karbamoil fosfat oleh CPS II di sitoplasma untuk pirimidin. CPS I berada di mitokondria, memakai amonia bebas, untuk siklus urea.",
  "diskriminator": "'II' = sitosol + glutamin + pirimidin; 'I' = mitokondria + NH3 + urea.",
  "level": "medium"
 },
 {
  "n": 65,
  "modul": "Biokimia · Asam nukleat: Sintesis de novo purin & pirimidin",
  "q": "Urutan sintesis pirimidin de novo yang BENAR adalah…",
  "opsi": [
   "Karbamoil fosfat → karbamoil aspartat → dihidroorotat → orotat → OMP → UMP",
   "Karbamoil fosfat → dihidroorotat → karbamoil aspartat → orotat → OMP → UMP",
   "Karbamoil fosfat → karbamoil aspartat → orotat → dihidroorotat → OMP → UMP",
   "Karbamoil fosfat → karbamoil aspartat → dihidroorotat → orotat → UMP → OMP",
   "PRPP → karbamoil aspartat → dihidroorotat → orotat → OMP → UMP"
  ],
  "kunciIndex": 0,
  "kunci": "Karbamoil fosfat → karbamoil aspartat → dihidroorotat → orotat → OMP → UMP",
  "rationale": "Modul 3.3: (1) CPS II → karbamoil fosfat; (2) + aspartat → karbamoil aspartat (aspartat transkarbamoilase); (3) siklisasi → dihidroorotat (dihidroorotase); (4) oksidasi → orotat (dihidroorotat dehidrogenase); (5) + PRPP → OMP (orotat fosforibosiltransferase); (6) dekarboksilasi → UMP (OMP dekarboksilase). Langkah 5–6 dikerjakan satu protein bifungsional, UMP sintase.  —  **Diskriminator:** Dihidro- dulu baru dioksidasi (dehidrogenase) jadi orotat; PRPP baru masuk SETELAH cincin jadi.",
  "grup": "Asam nukleat: Sintesis de novo purin & pirimidin",
  "bahas": "Modul 3.3: (1) CPS II → karbamoil fosfat; (2) + aspartat → karbamoil aspartat (aspartat transkarbamoilase); (3) siklisasi → dihidroorotat (dihidroorotase); (4) oksidasi → orotat (dihidroorotat dehidrogenase); (5) + PRPP → OMP (orotat fosforibosiltransferase); (6) dekarboksilasi → UMP (OMP dekarboksilase). Langkah 5–6 dikerjakan satu protein bifungsional, UMP sintase.",
  "diskriminator": "Dihidro- dulu baru dioksidasi (dehidrogenase) jadi orotat; PRPP baru masuk SETELAH cincin jadi.",
  "level": "medium"
 },
 {
  "n": 66,
  "modul": "Biokimia · Asam nukleat: Sintesis de novo purin & pirimidin",
  "q": "CTP dibentuk dari…",
  "opsi": [
   "CDP melalui reduksi oleh ribonukleotida reduktase",
   "UMP melalui metilasi oleh timidilat sintase",
   "Orotat melalui orotat fosforibosiltransferase",
   "UTP melalui penambahan gugus amino oleh CTP sintetase",
   "UTP melalui dekarboksilasi oleh OMP dekarboksilase"
  ],
  "kunciIndex": 3,
  "kunci": "UTP melalui penambahan gugus amino oleh CTP sintetase",
  "rationale": "Modul 3.3C: UMP → UDP (UMP/CMP kinase) → UTP (nukleosida difosfat kinase) → CTP melalui penambahan gugus amino oleh CTP sintetase. Ribonukleotida reduktase membentuk dCDP (deoksi), timidilat sintase membentuk dTMP.  —  **Diskriminator:** Sitosin = urasil + gugus amino. CTP dibuat di tingkat TRIfosfat dari UTP.",
  "grup": "Asam nukleat: Sintesis de novo purin & pirimidin",
  "bahas": "Modul 3.3C: UMP → UDP (UMP/CMP kinase) → UTP (nukleosida difosfat kinase) → CTP melalui penambahan gugus amino oleh CTP sintetase. Ribonukleotida reduktase membentuk dCDP (deoksi), timidilat sintase membentuk dTMP.",
  "diskriminator": "Sitosin = urasil + gugus amino. CTP dibuat di tingkat TRIfosfat dari UTP.",
  "level": "medium"
 },
 {
  "n": 67,
  "modul": "Biokimia · Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "q": "Reaksi yang dikatalisis HGPRT pada jalur penyelamatan purin adalah…",
  "opsi": [
   "Hipoksantin → IMP dan guanin → GMP, memakai PRPP",
   "Adenin → AMP dan guanin → GMP, memakai PRPP",
   "Hipoksantin → xantin dan guanin → xantin",
   "Hipoksantin → IMP dan adenin → AMP, memakai PRPP",
   "Guanin → GMP memakai ribosa-1-fosfat"
  ],
  "kunciIndex": 0,
  "kunci": "Hipoksantin → IMP dan guanin → GMP, memakai PRPP",
  "rationale": "Modul 3.4A: HGPRT (hypoxanthine-guanine phosphoribosyltransferase) memindahkan fosforibosil dari PRPP ke hipoksantin → IMP dan ke guanin → GMP. Adenin diselamatkan oleh enzim lain, APRT (adenin → AMP). Hipoksantin/guanin → xantin adalah jalur katabolisme.  —  **Diskriminator:** Nama enzim memuat substratnya: H-G-PRT = Hipoksantin, Guanin; A-PRT = Adenin.",
  "grup": "Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "bahas": "Modul 3.4A: HGPRT (hypoxanthine-guanine phosphoribosyltransferase) memindahkan fosforibosil dari PRPP ke hipoksantin → IMP dan ke guanin → GMP. Adenin diselamatkan oleh enzim lain, APRT (adenin → AMP). Hipoksantin/guanin → xantin adalah jalur katabolisme.",
  "diskriminator": "Nama enzim memuat substratnya: H-G-PRT = Hipoksantin, Guanin; A-PRT = Adenin.",
  "level": "easy"
 },
 {
  "n": 68,
  "modul": "Biokimia · Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "q": "Anak laki-laki 3 tahun dengan keterlambatan motorik, gerakan involunter, menggigit bibir dan jarinya sendiri, serta kristal urat di popok. Mekanisme hiperurisemianya adalah…",
  "opsi": [
   "Xantin oksidoreduktase terhambat sehingga hipoksantin langsung diubah menjadi asam urat",
   "PRPP menumpuk dan hambatan umpan balik IMP/GMP hilang sehingga sintesis purin de novo naik",
   "Ekskresi asam urat ginjal menurun karena kristal monosodium urat menyumbat tubulus distal",
   "Adenosin deaminase defisien sehingga dATP menumpuk dan menghambat ribonukleotida reduktase",
   "UMP sintase defisien sehingga orotat menumpuk dan kemudian diubah menjadi asam urat"
  ],
  "kunciIndex": 1,
  "kunci": "PRPP menumpuk dan hambatan umpan balik IMP/GMP hilang sehingga sintesis purin de novo naik",
  "rationale": "Gambaran sindrom Lesch–Nyhan (defisiensi HGPRT, terpaut X). Modul 3.4D dan 7.2: hipoksantin dan guanin tidak diselamatkan → PRPP yang seharusnya dipakai salvage menjadi lebih tersedia, dan IMP/GMP berkurang sehingga hambatan umpan balik pada glutamin-PRPP amidotransferase melemah → sintesis purin de novo meningkat → asam urat meningkat. Defisiensi ADA memberi SCID; defisiensi UMP sintase memberi asiduria orotat.  —  **Diskriminator:** Salvage gagal → bahan PRPP menumpuk + rem umpan balik lepas → overproduksi purin → urat.",
  "grup": "Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "bahas": "Gambaran sindrom Lesch–Nyhan (defisiensi HGPRT, terpaut X). Modul 3.4D dan 7.2: hipoksantin dan guanin tidak diselamatkan → PRPP yang seharusnya dipakai salvage menjadi lebih tersedia, dan IMP/GMP berkurang sehingga hambatan umpan balik pada glutamin-PRPP amidotransferase melemah → sintesis purin de novo meningkat → asam urat meningkat. Defisiensi ADA memberi SCID; defisiensi UMP sintase memberi asiduria orotat.",
  "diskriminator": "Salvage gagal → bahan PRPP menumpuk + rem umpan balik lepas → overproduksi purin → urat.",
  "level": "hard"
 },
 {
  "n": 69,
  "modul": "Biokimia · Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "q": "Ribonukleotida reduktase bekerja pada substrat dan sumber elektron berikut…",
  "opsi": [
   "Ribonukleotida difosfat (NDP); elektron dari tioredoksin yang direduksi NADPH",
   "Ribonukleotida trifosfat (NTP); elektron dari NADH melalui FADH2 mitokondria",
   "Ribonukleotida monofosfat (NMP); elektron dari tioredoksin yang direduksi NADPH",
   "Ribonukleotida difosfat (NDP); elektron dari glutation yang direduksi FADH2",
   "Ribonukleosida bebas; elektron dari tetrahidrofolat yang direduksi oleh NADPH"
  ],
  "kunciIndex": 0,
  "kunci": "Ribonukleotida difosfat (NDP); elektron dari tioredoksin yang direduksi NADPH",
  "rationale": "Modul 3.5: ribonukleotida reduktase mengubah NDP (ADP, GDP, CDP, UDP) menjadi dNDP dengan mengganti –OH pada C2' dengan H; elektronnya dari tioredoksin atau glutaredoksin yang pada akhirnya memperoleh daya reduksi dari NADPH. dNDP kemudian difosforilasi menjadi dNTP.  —  **Diskriminator:** Reduksi ribosa terjadi di tingkat DIfosfat; daya reduksi = NADPH (via tioredoksin).",
  "grup": "Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "bahas": "Modul 3.5: ribonukleotida reduktase mengubah NDP (ADP, GDP, CDP, UDP) menjadi dNDP dengan mengganti –OH pada C2' dengan H; elektronnya dari tioredoksin atau glutaredoksin yang pada akhirnya memperoleh daya reduksi dari NADPH. dNDP kemudian difosforilasi menjadi dNTP.",
  "diskriminator": "Reduksi ribosa terjadi di tingkat DIfosfat; daya reduksi = NADPH (via tioredoksin).",
  "level": "medium"
 },
 {
  "n": 70,
  "modul": "Biokimia · Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "q": "Pembentukan dTMP dari dUMP berlangsung melalui…",
  "opsi": [
   "Timidilat sintase memindahkan gugus satu karbon dari N5,N10-metilen-THF ke dUMP",
   "Timidilat sintase memindahkan gugus metil dari S-adenosilmetionin ke dUMP",
   "Ribonukleotida reduktase memindahkan gugus formil dari N10-formil-THF ke dUDP",
   "Dihidrofolat reduktase memindahkan gugus satu karbon dari N5,N10-metilen-THF ke UMP",
   "Timidin kinase memindahkan gugus metil dari metilkobalamin ke dUMP di sitosol"
  ],
  "kunciIndex": 0,
  "kunci": "Timidilat sintase memindahkan gugus satu karbon dari N5,N10-metilen-THF ke dUMP",
  "rationale": "Modul 3.5C: timidilat sintase memindahkan gugus satu karbon dari N5,N10-metilen-THF ke dUMP sehingga urasil menjadi timin (dTMP); folatnya berubah menjadi dihidrofolat (DHF). DHFR kemudian meregenerasi DHF → THF dengan NADPH. Timidin kinase hanya memfosforilasi timidin (salvage).  —  **Diskriminator:** Timin = urasil + metil dari METILEN-THF (bukan SAM). DHFR tidak memindahkan karbon, hanya meregenerasi THF.",
  "grup": "Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "bahas": "Modul 3.5C: timidilat sintase memindahkan gugus satu karbon dari N5,N10-metilen-THF ke dUMP sehingga urasil menjadi timin (dTMP); folatnya berubah menjadi dihidrofolat (DHF). DHFR kemudian meregenerasi DHF → THF dengan NADPH. Timidin kinase hanya memfosforilasi timidin (salvage).",
  "diskriminator": "Timin = urasil + metil dari METILEN-THF (bukan SAM). DHFR tidak memindahkan karbon, hanya meregenerasi THF.",
  "level": "medium"
 },
 {
  "n": 71,
  "modul": "Biokimia · Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "q": "Pasien artritis reumatoid mendapat metotreksat (penghambat dihidrofolat reduktase, literatur), lalu timbul anemia megaloblastik dan sariawan. Mekanisme yang paling langsung adalah…",
  "opsi": [
   "Ribonukleotida reduktase terhambat langsung sehingga NDP tidak dapat menjadi dNDP",
   "UMP sintase terhambat sehingga orotat menumpuk dan pembentukan UMP turun",
   "dUTPase terhambat sehingga dUTP tidak terbentuk dari dUDP di dalam sel",
   "DHF tidak direduksi kembali menjadi THF sehingga dUMP gagal diubah menjadi dTMP",
   "THF teroksidasi berlebihan sehingga timidilat sintase kehilangan aktivitas"
  ],
  "kunciIndex": 3,
  "kunci": "DHF tidak direduksi kembali menjadi THF sehingga dUMP gagal diubah menjadi dTMP",
  "rationale": "Modul 3.5C–D: timidilat sintase mengubah N5,N10-metilen-THF menjadi DHF; DHFR harus meregenerasi DHF → THF dengan NADPH. Bila DHFR dihambat, THF habis, dUMP → dTMP terhenti, sintesis DNA dan pembelahan sel terganggu — mekanismenya sama dengan defisiensi folat yang menyebabkan anemia megaloblastik (modul). Sel yang cepat membelah (sumsum, mukosa mulut) paling terdampak.  —  **Diskriminator:** Folat terjebak sebagai DHF → dTMP ↓ → DNA ↓ → megaloblastik.",
  "grup": "Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "bahas": "Modul 3.5C–D: timidilat sintase mengubah N5,N10-metilen-THF menjadi DHF; DHFR harus meregenerasi DHF → THF dengan NADPH. Bila DHFR dihambat, THF habis, dUMP → dTMP terhenti, sintesis DNA dan pembelahan sel terganggu — mekanismenya sama dengan defisiensi folat yang menyebabkan anemia megaloblastik (modul). Sel yang cepat membelah (sumsum, mukosa mulut) paling terdampak.",
  "diskriminator": "Folat terjebak sebagai DHF → dTMP ↓ → DNA ↓ → megaloblastik.",
  "level": "hard"
 },
 {
  "n": 72,
  "modul": "Biokimia · Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "q": "Agar urasil tidak masuk ke DNA, dUTP diproses dengan cara…",
  "opsi": [
   "Langsung dimetilasi timidilat sintase menjadi dTTP",
   "Dihidrolisis dUTPase menjadi dUMP, lalu dimetilasi menjadi dTMP",
   "UTP dimetilasi timidilat sintase menjadi TTP lalu direduksi menjadi dTTP",
   "dCTP dideaminasi CTP sintetase menjadi dTTP",
   "dUTP dipasang dulu, lalu urasilnya dimetilasi di DNA"
  ],
  "kunciIndex": 1,
  "kunci": "Dihidrolisis dUTPase menjadi dUMP, lalu dimetilasi menjadi dTMP",
  "rationale": "Modul 3.5 Catatan: dUTP bukan bahan baku normal DNA. dUDP → dUTP, lalu dUTPase menghidrolisis dUTP → dUMP; dUMP dimetilasi timidilat sintase → dTMP → dTDP → dTTP. Metilasi terjadi pada tingkat MONOfosfat deoksi (dUMP), bukan trifosfat dan bukan ribonukleotida.  —  **Diskriminator:** Timidilat sintase hanya menerima dUMP (deoksi + monofosfat).",
  "grup": "Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "bahas": "Modul 3.5 Catatan: dUTP bukan bahan baku normal DNA. dUDP → dUTP, lalu dUTPase menghidrolisis dUTP → dUMP; dUMP dimetilasi timidilat sintase → dTMP → dTDP → dTTP. Metilasi terjadi pada tingkat MONOfosfat deoksi (dUMP), bukan trifosfat dan bukan ribonukleotida.",
  "diskriminator": "Timidilat sintase hanya menerima dUMP (deoksi + monofosfat).",
  "level": "medium"
 },
 {
  "n": 73,
  "modul": "Biokimia · Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "q": "Jika GMP sudah berlebih, enzim yang dihambat secara umpan balik untuk menekan pembentukan GMP adalah…",
  "opsi": [
   "Adenilosuksinat sintetase",
   "Adenilosuksinat liase",
   "IMP dehidrogenase",
   "Karbamoil fosfat sintetase II",
   "PRPP sintetase"
  ],
  "kunciIndex": 2,
  "kunci": "IMP dehidrogenase",
  "rationale": "Modul 5.2: GMP menghambat IMP dehidrogenase (IMP → XMP, prekursor GMP); AMP menghambat adenilosuksinat sintetase. Selain itu IMP, AMP, dan GMP menghambat glutamin-PRPP amidotransferase (5.1). CPS II diatur UTP (pirimidin).  —  **Diskriminator:** Tiap produk menghambat enzim pertama cabangnya sendiri: GMP ⊣ IMP dehidrogenase; AMP ⊣ adenilosuksinat sintetase.",
  "grup": "Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "bahas": "Modul 5.2: GMP menghambat IMP dehidrogenase (IMP → XMP, prekursor GMP); AMP menghambat adenilosuksinat sintetase. Selain itu IMP, AMP, dan GMP menghambat glutamin-PRPP amidotransferase (5.1). CPS II diatur UTP (pirimidin).",
  "diskriminator": "Tiap produk menghambat enzim pertama cabangnya sendiri: GMP ⊣ IMP dehidrogenase; AMP ⊣ adenilosuksinat sintetase.",
  "level": "medium"
 },
 {
  "n": 74,
  "modul": "Biokimia · Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "q": "Regulasi karbamoil fosfat sintetase II (CPS II) pada sintesis pirimidin manusia adalah…",
  "opsi": [
   "ATP menghambat; UTP dan PRPP mengaktifkan",
   "PRPP menghambat; UTP dan ATP mengaktifkan",
   "dATP menghambat; ATP dan UTP mengaktifkan",
   "UTP menghambat; ATP dan PRPP mengaktifkan",
   "IMP menghambat; GTP dan PRPP mengaktifkan"
  ],
  "kunciIndex": 3,
  "kunci": "UTP menghambat; ATP dan PRPP mengaktifkan",
  "rationale": "Modul 5.3: UTP (produk akhir) menghambat CPS II melalui umpan balik negatif; ATP dan PRPP meningkatkan aktivitas jalur. dATP adalah penghambat ribonukleotida reduktase; IMP menghambat amidotransferase purin.  —  **Diskriminator:** Produk akhir menghambat, bahan baku (ATP, PRPP) mengaktifkan.",
  "grup": "Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "bahas": "Modul 5.3: UTP (produk akhir) menghambat CPS II melalui umpan balik negatif; ATP dan PRPP meningkatkan aktivitas jalur. dATP adalah penghambat ribonukleotida reduktase; IMP menghambat amidotransferase purin.",
  "diskriminator": "Produk akhir menghambat, bahan baku (ATP, PRPP) mengaktifkan.",
  "level": "medium"
 },
 {
  "n": 75,
  "modul": "Biokimia · Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "q": "Perbedaan DNA polimerase dan RNA polimerase menurut modul adalah…",
  "opsi": [
   "RNA polimerase memerlukan primer dengan 3'-OH bebas, DNA polimerase tidak",
   "Keduanya memanjangkan rantai baru dalam arah 3' ke 5' dari cetakan",
   "DNA polimerase memakai NTP, sedangkan RNA polimerase memakai dNTP",
   "RNA polimerase memakai timin, sedangkan DNA polimerase memakai urasil",
   "DNA polimerase memerlukan primer dengan 3'-OH bebas, RNA polimerase tidak"
  ],
  "kunciIndex": 4,
  "kunci": "DNA polimerase memerlukan primer dengan 3'-OH bebas, RNA polimerase tidak",
  "rationale": "Modul 4.3: replikasi memakai DNA polimerase dengan dATP, dGTP, dCTP, dTTP; transkripsi memakai RNA polimerase dengan ATP, GTP, CTP, UTP. Keduanya memakai cetakan DNA dan memanjang 5' ke 3'. DNA polimerase memerlukan primer yang menyediakan 3'-OH bebas; RNA polimerase tidak.  —  **Diskriminator:** Arah selalu 5' → 3'. Primer hanya dibutuhkan DNA polimerase.",
  "grup": "Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "bahas": "Modul 4.3: replikasi memakai DNA polimerase dengan dATP, dGTP, dCTP, dTTP; transkripsi memakai RNA polimerase dengan ATP, GTP, CTP, UTP. Keduanya memakai cetakan DNA dan memanjang 5' ke 3'. DNA polimerase memerlukan primer yang menyediakan 3'-OH bebas; RNA polimerase tidak.",
  "diskriminator": "Arah selalu 5' → 3'. Primer hanya dibutuhkan DNA polimerase.",
  "level": "easy"
 },
 {
  "n": 76,
  "modul": "Biokimia · Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "q": "Pembentukan ikatan fosfodiester saat polimerisasi DNA/RNA terjadi ketika…",
  "opsi": [
   "5'-fosfat ujung rantai menyerang 3'-OH nukleotida masuk, melepas air",
   "3'-OH ujung rantai menyerang fosfat α nukleotida masuk, melepas pirofosfat",
   "3'-OH ujung rantai menyerang fosfat γ nukleotida masuk, melepas ADP",
   "2'-OH ujung rantai menyerang fosfat α nukleotida masuk, melepas pirofosfat",
   "3'-OH ujung rantai menyerang fosfat β nukleotida masuk, melepas fosfat"
  ],
  "kunciIndex": 1,
  "kunci": "3'-OH ujung rantai menyerang fosfat α nukleotida masuk, melepas pirofosfat",
  "rationale": "Modul 4.1–4.2: gugus 3'-OH nukleotida terakhir pada rantai bereaksi dengan fosfat ALFA nukleotida trifosfat yang masuk; dua fosfat (β dan γ) lepas sebagai pirofosfat, satu fosfat (α) menjadi bagian ikatan fosfodiester. Karena itu rantai tumbuh 5' → 3'.  —  **Diskriminator:** Fosfat α tinggal di rantai; β + γ lepas sebagai PPi; penyerangnya selalu 3'-OH.",
  "grup": "Asam nukleat: Salvage, deoksiribonukleotida & regulasi",
  "bahas": "Modul 4.1–4.2: gugus 3'-OH nukleotida terakhir pada rantai bereaksi dengan fosfat ALFA nukleotida trifosfat yang masuk; dua fosfat (β dan γ) lepas sebagai pirofosfat, satu fosfat (α) menjadi bagian ikatan fosfodiester. Karena itu rantai tumbuh 5' → 3'.",
  "diskriminator": "Fosfat α tinggal di rantai; β + γ lepas sebagai PPi; penyerangnya selalu 3'-OH.",
  "level": "medium"
 },
 {
  "n": 77,
  "modul": "Biokimia · Asam nukleat: Katabolisme & kelainan klinis",
  "q": "Produk akhir utama katabolisme purin pada manusia dan alasannya adalah…",
  "opsi": [
   "Asam urat, karena manusia tidak memiliki urikase fungsional",
   "Alantoin, karena manusia memiliki urikase fungsional",
   "β-alanin, karena cincin purin dibuka dihidropirimidinase",
   "Urea, karena seluruh nitrogen purin masuk siklus urea",
   "Xantin, karena manusia tidak memiliki xantin oksidoreduktase"
  ],
  "kunciIndex": 0,
  "kunci": "Asam urat, karena manusia tidak memiliki urikase fungsional",
  "rationale": "Modul 6.2D: pada manusia asam urat adalah produk akhir utama katabolisme purin karena tidak ada urikase fungsional untuk mengubahnya menjadi alantoin; asam urat dikeluarkan terutama lewat ginjal, sebagian lewat saluran cerna. β-alanin adalah produk katabolisme urasil (pirimidin).  —  **Diskriminator:** Purin → asam urat (sukar larut); pirimidin → β-alanin/β-aminoisobutirat (larut).",
  "grup": "Asam nukleat: Katabolisme & kelainan klinis",
  "bahas": "Modul 6.2D: pada manusia asam urat adalah produk akhir utama katabolisme purin karena tidak ada urikase fungsional untuk mengubahnya menjadi alantoin; asam urat dikeluarkan terutama lewat ginjal, sebagian lewat saluran cerna. β-alanin adalah produk katabolisme urasil (pirimidin).",
  "diskriminator": "Purin → asam urat (sukar larut); pirimidin → β-alanin/β-aminoisobutirat (larut).",
  "level": "easy"
 },
 {
  "n": 78,
  "modul": "Biokimia · Asam nukleat: Katabolisme & kelainan klinis",
  "q": "Urutan katabolisme AMP melalui jalur adenosin yang BENAR adalah…",
  "opsi": [
   "AMP → inosin (ADA) → adenosin (5'-nukleotidase) → hipoksantin (PNP) → xantin → asam urat",
   "AMP → adenosin (5'-nukleotidase) → adenin (PNP) → hipoksantin (ADA) → xantin → asam urat",
   "AMP → adenosin (ADA) → inosin (5'-nukleotidase) → xantin (PNP) → hipoksantin → asam urat",
   "AMP → adenosin (5'-nukleotidase) → inosin (ADA) → hipoksantin (PNP) → xantin → asam urat",
   "AMP → adenosin (5'-nukleotidase) → inosin (ADA) → xantin (PNP) → hipoksantin → asam urat"
  ],
  "kunciIndex": 3,
  "kunci": "AMP → adenosin (5'-nukleotidase) → inosin (ADA) → hipoksantin (PNP) → xantin → asam urat",
  "rationale": "Modul 6.2 (ringkasan katabolisme adenin): AMP → adenosin (5'-nukleotidase, lepas fosfat) → inosin (adenosin deaminase, lepas NH3) → hipoksantin + ribosa-1-fosfat (purin nukleosida fosforilase) → xantin → asam urat (keduanya oleh xantin oksidoreduktase). Jalur alternatif: AMP → IMP (AMP deaminase) → inosin.  —  **Diskriminator:** Lepas fosfat → lepas amino → lepas gula → dua kali oksidasi (hipoksantin → xantin → urat).",
  "grup": "Asam nukleat: Katabolisme & kelainan klinis",
  "bahas": "Modul 6.2 (ringkasan katabolisme adenin): AMP → adenosin (5'-nukleotidase, lepas fosfat) → inosin (adenosin deaminase, lepas NH3) → hipoksantin + ribosa-1-fosfat (purin nukleosida fosforilase) → xantin → asam urat (keduanya oleh xantin oksidoreduktase). Jalur alternatif: AMP → IMP (AMP deaminase) → inosin.",
  "diskriminator": "Lepas fosfat → lepas amino → lepas gula → dua kali oksidasi (hipoksantin → xantin → urat).",
  "level": "medium"
 },
 {
  "n": 79,
  "modul": "Biokimia · Asam nukleat: Katabolisme & kelainan klinis",
  "q": "Enzim yang mengubah guanin menjadi xantin pada katabolisme purin adalah…",
  "opsi": [
   "Xantin oksidoreduktase",
   "Adenosin deaminase",
   "Purin nukleosida fosforilase",
   "Guanin deaminase",
   "AMP deaminase"
  ],
  "kunciIndex": 3,
  "kunci": "Guanin deaminase",
  "rationale": "Modul 6.2 (katabolisme guanin): GMP → guanosin (5'-nukleotidase) → guanin (PNP) → xantin (guanin deaminase) → asam urat (xantin oksidoreduktase). Jalur adenin dan guanin bertemu di xantin.  —  **Diskriminator:** Guanin → xantin cukup dengan melepas gugus amino (deaminase), tanpa oksidasi.",
  "grup": "Asam nukleat: Katabolisme & kelainan klinis",
  "bahas": "Modul 6.2 (katabolisme guanin): GMP → guanosin (5'-nukleotidase) → guanin (PNP) → xantin (guanin deaminase) → asam urat (xantin oksidoreduktase). Jalur adenin dan guanin bertemu di xantin.",
  "diskriminator": "Guanin → xantin cukup dengan melepas gugus amino (deaminase), tanpa oksidasi.",
  "level": "easy"
 },
 {
  "n": 80,
  "modul": "Biokimia · Asam nukleat: Katabolisme & kelainan klinis",
  "q": "Pria 39 tahun mengalami nyeri hebat, bengkak, dan merah mendadak di sendi metatarsofalangeal I; aspirasi sendi menunjukkan kristal monosodium urat. Ia mendapat allopurinol untuk terapi jangka panjang. Akibat biokimia obat ini adalah…",
  "opsi": [
   "Hipoksantin menurun, sedangkan xantin dan asam urat meningkat",
   "Adenosin dan inosin menurun, sedangkan asam urat meningkat",
   "Asam urat diubah menjadi alantoin yang lebih mudah larut",
   "Sintesis IMP de novo terhenti sehingga purin tidak terbentuk",
   "Hipoksantin dan xantin meningkat, sedangkan asam urat menurun"
  ],
  "kunciIndex": 4,
  "kunci": "Hipoksantin dan xantin meningkat, sedangkan asam urat menurun",
  "rationale": "Modul 6.2E–F: gout = kristal monosodium urat di sendi, tersering MTP pertama. Allopurinol (dan febuksostat) menghambat xantin oksidoreduktase, sehingga perubahan hipoksantin → xantin dan xantin → asam urat berkurang: prekursor di depan blok (hipoksantin, xantin) naik, asam urat turun. Manusia tidak memiliki urikase, jadi alantoin tidak terbentuk.  —  **Diskriminator:** Penghambat enzim: substrat sebelum blok naik, produk sesudah blok turun.",
  "grup": "Asam nukleat: Katabolisme & kelainan klinis",
  "bahas": "Modul 6.2E–F: gout = kristal monosodium urat di sendi, tersering MTP pertama. Allopurinol (dan febuksostat) menghambat xantin oksidoreduktase, sehingga perubahan hipoksantin → xantin dan xantin → asam urat berkurang: prekursor di depan blok (hipoksantin, xantin) naik, asam urat turun. Manusia tidak memiliki urikase, jadi alantoin tidak terbentuk.",
  "diskriminator": "Penghambat enzim: substrat sebelum blok naik, produk sesudah blok turun.",
  "level": "hard"
 },
 {
  "n": 81,
  "modul": "Biokimia · Asam nukleat: Katabolisme & kelainan klinis",
  "q": "Hasil penguraian basa timin adalah…",
  "opsi": [
   "β-alanin + CO2 + NH3",
   "Asam urat + CO2 + NH3",
   "Alantoin + CO2 + NH3",
   "β-aminoisobutirat + CO2 + NH3",
   "Asam orotat + CO2 + NH3"
  ],
  "kunciIndex": 3,
  "kunci": "β-aminoisobutirat + CO2 + NH3",
  "rationale": "Modul 6.3: timin → dihidrotimin (dihidropirimidin dehidrogenase) → N-karbamoil-β-aminoisobutirat (dihidropirimidinase) → β-aminoisobutirat + CO2 + NH3 (β-ureidopropionase). Urasil (dan sitosin setelah dideaminasi menjadi urasil) menghasilkan β-alanin. Produk pirimidin larut, berbeda dari asam urat purin.  —  **Diskriminator:** Timin = urasil + metil → produknya β-alanin + metil = β-amino-ISO-butirat.",
  "grup": "Asam nukleat: Katabolisme & kelainan klinis",
  "bahas": "Modul 6.3: timin → dihidrotimin (dihidropirimidin dehidrogenase) → N-karbamoil-β-aminoisobutirat (dihidropirimidinase) → β-aminoisobutirat + CO2 + NH3 (β-ureidopropionase). Urasil (dan sitosin setelah dideaminasi menjadi urasil) menghasilkan β-alanin. Produk pirimidin larut, berbeda dari asam urat purin.",
  "diskriminator": "Timin = urasil + metil → produknya β-alanin + metil = β-amino-ISO-butirat.",
  "level": "medium"
 },
 {
  "n": 82,
  "modul": "Biokimia · Asam nukleat: Katabolisme & kelainan klinis",
  "q": "Bayi 6 bulan dengan infeksi berulang berat (jamur, virus, bakteri) dan limfopenia berat; didiagnosis defisiensi adenosin deaminase. Mekanisme kerusakan limfositnya adalah…",
  "opsi": [
   "Asam urat menumpuk dan mengendap di timus serta kelenjar limfe sehingga limfosit mengalami nekrosis",
   "PRPP menumpuk dan memacu sintesis purin sehingga limfosit kelebihan DNA dan mati",
   "dATP menumpuk dan menghambat ribonukleotida reduktase sehingga limfosit gagal berproliferasi",
   "Orotat menumpuk dan menghambat UMP sintase pada limfosit yang sedang membelah",
   "dTTP berlebih sehingga timidilat sintase terhambat umpan balik di limfosit"
  ],
  "kunciIndex": 2,
  "kunci": "dATP menumpuk dan menghambat ribonukleotida reduktase sehingga limfosit gagal berproliferasi",
  "rationale": "Modul 7.3: ADA mengubah adenosin → inosin dan deoksiadenosin → deoksiinosin. Pada defisiensi ADA, deoksiadenosin dan dATP menumpuk; dATP berlebih menghambat ribonukleotida reduktase sehingga deoksiribonukleotida lain tidak terbentuk, sintesis DNA terganggu, dan limfosit yang sangat bergantung pada proliferasi gagal → severe combined immunodeficiency (SCID). Defisiensi ADA justru menurunkan produksi asam urat.  —  **Diskriminator:** ADA ↓ → dATP ↑ ⊣ ribonukleotida reduktase → dNTP ↓ → limfosit gagal → SCID.",
  "grup": "Asam nukleat: Katabolisme & kelainan klinis",
  "bahas": "Modul 7.3: ADA mengubah adenosin → inosin dan deoksiadenosin → deoksiinosin. Pada defisiensi ADA, deoksiadenosin dan dATP menumpuk; dATP berlebih menghambat ribonukleotida reduktase sehingga deoksiribonukleotida lain tidak terbentuk, sintesis DNA terganggu, dan limfosit yang sangat bergantung pada proliferasi gagal → severe combined immunodeficiency (SCID). Defisiensi ADA justru menurunkan produksi asam urat.",
  "diskriminator": "ADA ↓ → dATP ↑ ⊣ ribonukleotida reduktase → dNTP ↓ → limfosit gagal → SCID.",
  "level": "hard"
 },
 {
  "n": 83,
  "modul": "Biokimia · Asam nukleat: Katabolisme & kelainan klinis",
  "q": "Anak 2 tahun dengan gagal tumbuh dan anemia megaloblastik yang tidak membaik dengan vitamin B12 maupun folat (literatur). Asam orotat urin sangat tinggi, kadar amonia darah normal. Diagnosis dan terapinya adalah…",
  "opsi": [
   "Defisiensi OTC (siklus urea); diterapi diet rendah protein",
   "Defisiensi HGPRT (Lesch–Nyhan); diterapi allopurinol",
   "Defisiensi ADA (SCID); diterapi suplementasi deoksiadenosin",
   "Defisiensi UMP sintase (asiduria orotat); diterapi uridin",
   "Defisiensi CPS II (pirimidin); diterapi asam orotat oral"
  ],
  "kunciIndex": 3,
  "kunci": "Defisiensi UMP sintase (asiduria orotat); diterapi uridin",
  "rationale": "Modul 7.4: asiduria orotat = defisiensi UMP sintase (orotat fosforibosiltransferase + OMP dekarboksilase) → orotat tidak menjadi UMP, menumpuk dan keluar di urin; sintesis pirimidin terganggu → anemia megaloblastik, gangguan pertumbuhan; terapi uridin (masuk jalur salvage → UMP). Pembeda dengan defisiensi OTC (tabel modul): pada OTC asam orotat juga naik tetapi amonia darah MENINGKAT dan UMP tidak defisien. Amonia normal di sini menyingkirkan OTC.  —  **Diskriminator:** Orotat urin ↑ + amonia normal + megaloblastik → UMP sintase; orotat ↑ + amonia ↑ → OTC.",
  "grup": "Asam nukleat: Katabolisme & kelainan klinis",
  "bahas": "Modul 7.4: asiduria orotat = defisiensi UMP sintase (orotat fosforibosiltransferase + OMP dekarboksilase) → orotat tidak menjadi UMP, menumpuk dan keluar di urin; sintesis pirimidin terganggu → anemia megaloblastik, gangguan pertumbuhan; terapi uridin (masuk jalur salvage → UMP). Pembeda dengan defisiensi OTC (tabel modul): pada OTC asam orotat juga naik tetapi amonia darah MENINGKAT dan UMP tidak defisien. Amonia normal di sini menyingkirkan OTC.",
  "diskriminator": "Orotat urin ↑ + amonia normal + megaloblastik → UMP sintase; orotat ↑ + amonia ↑ → OTC.",
  "level": "hard"
 }
];
