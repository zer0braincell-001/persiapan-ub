/* Bank soal Blok 1.3 — MATERI DOSEN: Struktur Histologi Organa Assesoria (Dr. Lies / Endang Listyaningsih, 2026), PDF 54 hlm.
   80 soal (n 1–47 versi awal; n berikutnya tambahan Des 2026, termasuk 7 butir UB asli). Field `level` (easy/medium/hard) di semua soal.
   Disusun sendiri dari teks + render halaman bergambar (gambar TIDAK disalin ke repo). Bukan naskah asli; kunci dari analisis berkas.
   Butir UB asli ditandai [UB asli · UB 1.3 #n] (#29, 37, 38, 39, 40, 60, 61).
   Ditandai **Catatan:**: sublingual "seromukous"/submandibular "mukoserous" (terbalik dari buku baku bila nama dibaca "dominan
   disebut pertama"; cocok bila dibaca "dominan disebut terakhir" seperti penjelasan kating UB #40); duktus interkalatus parotis
   "pseudokolumner"; hepatosit "RE sedikit"; zona lobulus "permanent response"; otot vesica fellea "paling tebal";
   gastrin sebagai hormon pulau Langerhans (baku: sel delta = somatostatin); UB #40 punya dua opsi benar (mukoserous & seromukous
   sama-sama berdemilun menurut slide) → dilebur jadi "campuran"; UB #29 angka 60–80 % tidak ada di slide (literatur).
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }.
   Markup **tebal** saja (bukan HTML). Nomor n jangan diubah: progres localStorage dikunci per n. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-histo-acc"] = [
 {
  "n": 1,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Kelenjar saliva yang bermuara di vestibulum oris menurut slide adalah…",
  "opsi": [
   "Glandula submandibularis dan sublingualis",
   "Glandula glossopalatina",
   "Glandula lingualis anterior dan posterior",
   "Kelenjar Brunner",
   "Glandula parotis, labialis, dan buccalis"
  ],
  "kunciIndex": 4,
  "kunci": "Glandula parotis, labialis, dan buccalis",
  "rationale": "Slide 'berdasarkan muaranya': dasar cavum oris → submandibularis, sublingualis; vestibulum oris → parotis, labialis, buccalis; lidah → lingualis anterior & posterior; palatina → glossopalatina.  —  **Diskriminator:** parotis (pipi) bermuara ke celah pipi–gigi.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide 'berdasarkan muaranya': dasar cavum oris → submandibularis, sublingualis; vestibulum oris → parotis, labialis, buccalis; lidah → lingualis anterior & posterior; palatina → glossopalatina.",
  "diskriminator": "parotis (pipi) bermuara ke celah pipi–gigi.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Kelenjar saliva yang bermuara di dasar cavum oris adalah…",
  "opsi": [
   "Glandula labialis dan buccalis",
   "Glandula lingualis anterior dan posterior",
   "Glandula glossopalatina dan parotis",
   "Glandula submandibularis dan sublingualis",
   "Glandula parotis dan buccalis (melalui duktus Stensen)"
  ],
  "kunciIndex": 3,
  "kunci": "Glandula submandibularis dan sublingualis",
  "rationale": "Slide muara: dasar cavum oris → submandibularis dan sublingualis.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide muara: dasar cavum oris → submandibularis dan sublingualis.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 3,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Kelenjar saliva yang hanya mengandung sel serous adalah…",
  "opsi": [
   "Glandula labialis",
   "Glandula parotis",
   "Glandula submandibularis",
   "Kelenjar Weber",
   "Glandula sublingualis"
  ],
  "kunciIndex": 1,
  "kunci": "Glandula parotis",
  "rationale": "Slide 'berdasarkan tipe sel sekretorisnya': serous saja → parotis; campuran → sublingual dan submandibularis.  —  **Diskriminator:** parotis = serous murni (encer, kaya amilase).",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide 'berdasarkan tipe sel sekretorisnya': serous saja → parotis; campuran → sublingual dan submandibularis.",
  "diskriminator": "parotis = serous murni (encer, kaya amilase).",
  "level": "easy"
 },
 {
  "n": 4,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Menurut slide Dr. Lies, glandula sublingualis tergolong seromukous dan submandibularis mukoserous. Menurut buku histologi baku…",
  "opsi": [
   "Keduanya campuran dengan dominansi mukous",
   "Keduanya campuran dengan dominansi serous",
   "Submandibularis dominan mukous, sublingualis dominan serous",
   "Submandibularis serous murni, sublingualis mukous murni",
   "Submandibularis dominan serous, sublingualis dominan mukous"
  ],
  "kunciIndex": 4,
  "kunci": "Submandibularis dominan serous, sublingualis dominan mukous",
  "rationale": "**Catatan:** slide menulis sublingual 'seromukous' dan submandibular 'mukoserous'. Junqueira (rujukan slide sendiri): submandibularis campuran dengan dominan asinus serous, sublingualis dominan mukous dengan demilun serous. Bila soal menanyakan 'menurut slide', ikuti slide; bila menanyakan dominansi sel, pakai buku.  —  **Diskriminator:** urutan dari serous ke mukous: parotis → submandibularis → sublingualis.",
  "grup": "Kelenjar Saliva",
  "bahas": "**Catatan:** slide menulis sublingual 'seromukous' dan submandibular 'mukoserous'. Junqueira (rujukan slide sendiri): submandibularis campuran dengan dominan asinus serous, sublingualis dominan mukous dengan demilun serous. Bila soal menanyakan 'menurut slide', ikuti slide; bila menanyakan dominansi sel, pakai buku.",
  "diskriminator": "urutan dari serous ke mukous: parotis → submandibularis → sublingualis.",
  "level": "hard"
 },
 {
  "n": 5,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Ciri sel serous menurut slide adalah…",
  "opsi": [
   "Piramida, inti pipih di basal, mucigen pucat",
   "Piramida tak teratur, inti pipih di basal, butir mucigen pucat",
   "Silindris, inti lonjong di tengah, bersilia",
   "Kuboid, inti bulat di basal, sitoplasma pucat",
   "Piramida, inti bulat di tengah, granula zimogen"
  ],
  "kunciIndex": 4,
  "kunci": "Piramida, inti bulat di tengah, granula zimogen",
  "rationale": "Slide sel serous: epitel piramida, batas sel tidak jelas, inti bulat cenderung di tengah, granula zimogen. Sel mukous: piramid tak teratur, butir mucigen pucat, inti pipih terdesak ke basal.  —  **Diskriminator:** inti BULAT = serous; inti PIPIH di basal = mukous.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide sel serous: epitel piramida, batas sel tidak jelas, inti bulat cenderung di tengah, granula zimogen. Sel mukous: piramid tak teratur, butir mucigen pucat, inti pipih terdesak ke basal.",
  "diskriminator": "inti BULAT = serous; inti PIPIH di basal = mukous.",
  "level": "easy"
 },
 {
  "n": 6,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Ciri sel mukous menurut slide adalah…",
  "opsi": [
   "Sitoplasma eosinofilik, inti bulat di basal",
   "Granula zimogen, inti bulat di tengah",
   "Granula zimogen, inti pipih di apikal",
   "Mucigen pucat, inti bulat di tengah",
   "Mucigen pucat, inti pipih terdesak ke basal"
  ],
  "kunciIndex": 4,
  "kunci": "Mucigen pucat, inti pipih terdesak ke basal",
  "rationale": "Slide sel mukous: piramid tak teratur, sitoplasma (slide: basofil), mengandung butir mucigen pucat, inti pipih terdesak pada basal.  —  **Diskriminator:** mucigen mendorong inti ke basal.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide sel mukous: piramid tak teratur, sitoplasma (slide: basofil), mengandung butir mucigen pucat, inti pipih terdesak pada basal.",
  "diskriminator": "mucigen mendorong inti ke basal.",
  "level": "easy"
 },
 {
  "n": 7,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Demilun Giannuzzi adalah…",
  "opsi": [
   "Sel mioepitel yang memeluk asinus serous",
   "Duktus interkalatus yang berbentuk sabit",
   "Sel duktus bercorak yang menempel pada asinus",
   "Sel mukous yang menudungi ujung asinus serous",
   "Sel serous yang menudungi ujung asinus mukous"
  ],
  "kunciIndex": 4,
  "kunci": "Sel serous yang menudungi ujung asinus mukous",
  "rationale": "Slide campuran sel serous & mukous: ditemukan demilunes Gianuzzi (S = sel serosa, M = sel mukosa). Demilun = kelompok sel serous yang menudungi asinus mukous.  —  **Diskriminator:** demilun = 'setengah bulan' serous di atas mukous → hanya pada kelenjar campuran.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide campuran sel serous & mukous: ditemukan demilunes Gianuzzi (S = sel serosa, M = sel mukosa). Demilun = kelompok sel serous yang menudungi asinus mukous.",
  "diskriminator": "demilun = 'setengah bulan' serous di atas mukous → hanya pada kelenjar campuran.",
  "level": "easy"
 },
 {
  "n": 8,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Demilun Giannuzzi dapat ditemukan pada…",
  "opsi": [
   "Glandula submandibularis dan sublingualis",
   "Glandula parotis dan pankreas eksokrin (serous murni)",
   "Glandula parotis dan submandibularis",
   "Pankreas eksokrin dan hepar",
   "Glandula parotis saja"
  ],
  "kunciIndex": 0,
  "kunci": "Glandula submandibularis dan sublingualis",
  "rationale": "Slide: submandibularis dan sublingualis = epitel sekretorius campuran dengan demilun Giannuzzi; parotis serous murni tanpa demilun.  —  **Diskriminator:** tanpa sel mukous tidak ada demilun.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide: submandibularis dan sublingualis = epitel sekretorius campuran dengan demilun Giannuzzi; parotis serous murni tanpa demilun.",
  "diskriminator": "tanpa sel mukous tidak ada demilun.",
  "level": "medium"
 },
 {
  "n": 9,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Glandula parotis menurut slide memiliki duktus ekskretorius yang disebut…",
  "opsi": [
   "Duktus Hering",
   "Duktus Rivinus",
   "Duktus Stensen",
   "Duktus Bartholin",
   "Duktus Wharton"
  ],
  "kunciIndex": 2,
  "kunci": "Duktus Stensen",
  "rationale": "Slide: parotis → duktus Stensen; submandibularis → duktus Wharton; sublingualis → duktus Bartholin (besar) dan Rivinus (kecil).  —  **Diskriminator:** S-tensen = parotis (Stenon); W-harton = submandibularis.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide: parotis → duktus Stensen; submandibularis → duktus Wharton; sublingualis → duktus Bartholin (besar) dan Rivinus (kecil).",
  "diskriminator": "S-tensen = parotis (Stenon); W-harton = submandibularis.",
  "level": "easy"
 },
 {
  "n": 10,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Duktus ekskretorius glandula submandibularis adalah…",
  "opsi": [
   "Duktus Stensen",
   "Duktus Bartholin",
   "Duktus Wharton",
   "Duktus Luschka",
   "Duktus Rivinus"
  ],
  "kunciIndex": 2,
  "kunci": "Duktus Wharton",
  "rationale": "Slide: gld. submandibularis → duktus Wharton.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide: gld. submandibularis → duktus Wharton.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 11,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Glandula sublingualis memiliki duktus ekskretorius…",
  "opsi": [
   "Bartholin (besar) dan Rivinus (kecil)",
   "Wirsung (besar) dan Santorini (kecil)",
   "Stensen (besar) dan Rivinus (kecil)",
   "Wharton (besar) dan Bartholin (kecil)",
   "Stensen (besar) dan Wharton (kecil), sama dengan parotis"
  ],
  "kunciIndex": 0,
  "kunci": "Bartholin (besar) dan Rivinus (kecil)",
  "rationale": "Slide: sublingualis kecil, dua macam ukuran; duktus ekskretorius yang besar Bartholin dan yang kecil Rivinian; duktus interkalatus tidak ada; sekresi 5 % saliva.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide: sublingualis kecil, dua macam ukuran; duktus ekskretorius yang besar Bartholin dan yang kecil Rivinian; duktus interkalatus tidak ada; sekresi 5 % saliva.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 12,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Kelenjar saliva dengan duktus interkalatus paling panjang dan bercabang adalah…",
  "opsi": [
   "Glandula labialis",
   "Glandula submandibularis",
   "Glandula parotis",
   "Glandula sublingualis",
   "Glandula buccalis"
  ],
  "kunciIndex": 2,
  "kunci": "Glandula parotis",
  "rationale": "Slide: parotis duktus interkalatus panjang, sempit, bercabang; submandibularis lebih pendek; sublingualis tidak ada. **Catatan:** slide menyebut epitel duktus interkalatus parotis 'pseudokolumner'; buku baku menyebut duktus interkalatus berepitel kuboid rendah/simpleks.  —  **Diskriminator:** panjang duktus interkalatus menurun: parotis > submandibularis > sublingualis (tidak ada).",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide: parotis duktus interkalatus panjang, sempit, bercabang; submandibularis lebih pendek; sublingualis tidak ada. **Catatan:** slide menyebut epitel duktus interkalatus parotis 'pseudokolumner'; buku baku menyebut duktus interkalatus berepitel kuboid rendah/simpleks.",
  "diskriminator": "panjang duktus interkalatus menurun: parotis > submandibularis > sublingualis (tidak ada).",
  "level": "medium"
 },
 {
  "n": 13,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Kontribusi tiap kelenjar terhadap volume saliva menurut slide adalah…",
  "opsi": [
   "Ketiganya sama besar",
   "Parotis 25 %, submandibularis 70 %, sublingualis 5 %",
   "Parotis 70 %, submandibularis 25 %, sublingualis 5 %",
   "Parotis 5 %, submandibularis 25 %, sublingualis 70 %",
   "Parotis 50 %, submandibularis 45 %, sublingualis 5 %"
  ],
  "kunciIndex": 1,
  "kunci": "Parotis 25 %, submandibularis 70 %, sublingualis 5 %",
  "rationale": "Slide: parotis 25 %, submandibularis 70 %, sublingualis 5 % (sama dengan angka kuliah fisiologi).",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide: parotis 25 %, submandibularis 70 %, sublingualis 5 % (sama dengan angka kuliah fisiologi).",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 14,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Glandula parotis menurut slide tersusun sebagai kelenjar…",
  "opsi": [
   "Asinar bercabang, tanpa kapsul, campuran",
   "Tubuloalveolar bercabang, berkapsul, mukous murni",
   "Tubular simpleks, tanpa kapsul, serous murni",
   "Tubuloalveolar bercabang, berkapsul, serous murni",
   "Tubuloalveolar bercabang, berkapsul, campuran berdemilun"
  ],
  "kunciIndex": 3,
  "kunci": "Tubuloalveolar bercabang, berkapsul, serous murni",
  "rationale": "Slide parotis: besar, tubuloalveoler bercabang, mempunyai kapsul, tersusun sel serous, duktus Stensen.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide parotis: besar, tubuloalveoler bercabang, mempunyai kapsul, tersusun sel serous, duktus Stensen.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 15,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Komponen saluran penyalur kelenjar saliva menurut slide adalah…",
  "opsi": [
   "Kanalikuli biliferus, duktus Hering, dan sel sentroasiner",
   "Kanalikuli biliferus dan duktus Hering",
   "Sinusoid dan celah Disse",
   "Sel sentroasiner dan duktus interkalatus",
   "Duktus interkalatus dan saluran bercorak"
  ],
  "kunciIndex": 4,
  "kunci": "Duktus interkalatus dan saluran bercorak",
  "rationale": "Slide: secara mikroskopis terdiri dari stroma, sel parenkim, adenomer (sel kelenjar/alveoli) dan saluran penyalur (duktus interkalatus, saluran bercorak).  —  **Diskriminator:** saluran bercorak = ciri kelenjar ludah; pankreas tidak punya (slide pankreas).",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide: secara mikroskopis terdiri dari stroma, sel parenkim, adenomer (sel kelenjar/alveoli) dan saluran penyalur (duktus interkalatus, saluran bercorak).",
  "diskriminator": "saluran bercorak = ciri kelenjar ludah; pankreas tidak punya (slide pankreas).",
  "level": "medium"
 },
 {
  "n": 16,
  "modul": "Histologi · Hepar",
  "q": "Kapsul pembungkus hepar disebut…",
  "opsi": [
   "Tunica albuginea",
   "Kapsula Glisson",
   "Kapsula Bowman",
   "Kapsula Tenon",
   "Kapsula fibrosa Gerota"
  ],
  "kunciIndex": 1,
  "kunci": "Kapsula Glisson",
  "rationale": "Slide: hati — kapsula Glisson (sabut-sabut kolagen dan elastis).",
  "grup": "Hepar",
  "bahas": "Slide: hati — kapsula Glisson (sabut-sabut kolagen dan elastis).",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 17,
  "modul": "Histologi · Hepar",
  "q": "Pada potongan melintang, lobulus hepar klasik tampak…",
  "opsi": [
   "Belah ketupat: vena sentralis di dua sudut",
   "Heksagonal: kanalis portae di pusat, vena sentralis di sudut",
   "Segitiga: vena sentralis di sudut, kanalis portae di pusat",
   "Heksagonal: vena sentralis di pusat, kanalis portae di sudut",
   "Bulat: vena sentralis dan kanalis portae di pusat"
  ],
  "kunciIndex": 3,
  "kunci": "Heksagonal: vena sentralis di pusat, kanalis portae di sudut",
  "rationale": "Slide lobuli hepar: bentuk prisma poligonal, diameter 0,7–2 mm, potongan melintang heksagon, pusat vena sentralis, sudut luar kanalis portae.  —  **Diskriminator:** lobulus klasik = vena sentralis di tengah; asinus/portal lobule = porta di tengah.",
  "grup": "Hepar",
  "bahas": "Slide lobuli hepar: bentuk prisma poligonal, diameter 0,7–2 mm, potongan melintang heksagon, pusat vena sentralis, sudut luar kanalis portae.",
  "diskriminator": "lobulus klasik = vena sentralis di tengah; asinus/portal lobule = porta di tengah.",
  "level": "medium"
 },
 {
  "n": 18,
  "modul": "Histologi · Hepar",
  "q": "Diameter lobulus hepar menurut slide adalah…",
  "opsi": [
   "2–5 cm",
   "0,7–2 mm",
   "1 µm",
   "7–20 mm",
   "0,07–0,2 mm"
  ],
  "kunciIndex": 1,
  "kunci": "0,7–2 mm",
  "rationale": "Slide: diameter lobulus hepar 0,7–2 mm.",
  "grup": "Hepar",
  "bahas": "Slide: diameter lobulus hepar 0,7–2 mm.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 19,
  "modul": "Histologi · Hepar",
  "q": "Susunan hepatosit di dalam lobulus menurut slide adalah…",
  "opsi": [
   "Lempeng satu lapis sel dari vena sentralis ke tepi, diselingi sinusoid",
   "Folikel berisi koloid yang dikelilingi sinusoid",
   "Asinus bundar dengan lumen sentral berisi empedu",
   "Tali sel tersusun acak tanpa arah radial",
   "Lempeng berlapis banyak dari tepi ke kanalis portae, tanpa sinusoid"
  ],
  "kunciIndex": 0,
  "kunci": "Lempeng satu lapis sel dari vena sentralis ke tepi, diselingi sinusoid",
  "rationale": "Slide parenkim hepar: sel hepar tersusun sebagai spons berupa lempengan satu lapis; meluas dari vena sentralis ke tepi lobulus; mengandung sinusoid.",
  "grup": "Hepar",
  "bahas": "Slide parenkim hepar: sel hepar tersusun sebagai spons berupa lempengan satu lapis; meluas dari vena sentralis ke tepi lobulus; mengandung sinusoid.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 20,
  "modul": "Histologi · Hepar",
  "q": "Ciri sel hepar (hepatosit) menurut slide adalah…",
  "opsi": [
   "Kuboid, nukleus pipih, sitoplasma basofilik",
   "Silindris, nukleus basal, sitoplasma bergranula zimogen",
   "Pipih, nukleus kecil gelap, sitoplasma tipis",
   "Stelata, nukleus besar, sitoplasma bervakuola",
   "Poligonal, nukleus besar bulat, sitoplasma eosinofilik"
  ],
  "kunciIndex": 4,
  "kunci": "Poligonal, nukleus besar bulat, sitoplasma eosinofilik",
  "rationale": "Slide sel hepar: bentuk poligonal, nukleus besar bulat permukaan halus, sitoplasma eosinofilik; mitokondria banyak. **Catatan:** slide menulis 'retikulum endoplasmik sedikit'; buku baku menyebut hepatosit kaya RE kasar dan halus (sintesis protein plasma, detoksifikasi).",
  "grup": "Hepar",
  "bahas": "Slide sel hepar: bentuk poligonal, nukleus besar bulat permukaan halus, sitoplasma eosinofilik; mitokondria banyak. **Catatan:** slide menulis 'retikulum endoplasmik sedikit'; buku baku menyebut hepatosit kaya RE kasar dan halus (sintesis protein plasma, detoksifikasi).",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 21,
  "modul": "Histologi · Hepar",
  "q": "Celah Disse adalah…",
  "opsi": [
   "Celah tubulus antara dua hepatosit yang hanya dibatasi membran sel, tempat empedu",
   "Celah antara dua hepatosit, tempat empedu mengalir",
   "Lumen vena sentralis yang menampung darah sinusoid",
   "Ruang antara dua lobulus, berisi jaringan ikat",
   "Ruang antara endotel sinusoid dan hepatosit, penampung cairan limfe"
  ],
  "kunciIndex": 4,
  "kunci": "Ruang antara endotel sinusoid dan hepatosit, penampung cairan limfe",
  "rationale": "Slide sinusoid: celah Disse memisahkan endotel sinusoid (dari hepatosit), sebagai ruang pengumpul cairan limfe yang dihasilkan hepatosit.  —  **Diskriminator:** Disse = darah↔hepatosit; kanalikulus = antar-hepatosit untuk empedu.",
  "grup": "Hepar",
  "bahas": "Slide sinusoid: celah Disse memisahkan endotel sinusoid (dari hepatosit), sebagai ruang pengumpul cairan limfe yang dihasilkan hepatosit.",
  "diskriminator": "Disse = darah↔hepatosit; kanalikulus = antar-hepatosit untuk empedu.",
  "level": "medium"
 },
 {
  "n": 22,
  "modul": "Histologi · Hepar",
  "q": "Dinding sinusoid hepar dibatasi oleh…",
  "opsi": [
   "Sel endotel dan sel Kupffer",
   "Sel endotel dan sel mesotel",
   "Epitel kuboid dan sel Kupffer",
   "Hepatosit dan sel mesotel",
   "Sel otot polos dan endotel"
  ],
  "kunciIndex": 0,
  "kunci": "Sel endotel dan sel Kupffer",
  "rationale": "Slide: sinusoid = pembuluh darah yang melebar tidak teratur, satu lapis sel endotel, dibatasi sel endotel & sel Kupffer.",
  "grup": "Hepar",
  "bahas": "Slide: sinusoid = pembuluh darah yang melebar tidak teratur, satu lapis sel endotel, dibatasi sel endotel & sel Kupffer.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 23,
  "modul": "Histologi · Hepar",
  "q": "Sel Kupffer adalah…",
  "opsi": [
   "Sel epitel pelapis duktus Hering",
   "Sel penyimpan lemak di celah Disse",
   "Sel endotel pipih berinti gelap yang tidak menyerap perak nitrat",
   "Sel endotel pipih di dinding sinusoid",
   "Sel fagositik stelata di dinding sinusoid"
  ],
  "kunciIndex": 4,
  "kunci": "Sel fagositik stelata di dinding sinusoid",
  "rationale": "Slide sel Kupffer: sel fagositik, bentuk stelata lebih besar dari endotel, nukleus besar; dapat dicat lithium carmine, trypan blue, tinta India.  —  **Diskriminator:** Kupffer = makrofag hati → menelan tinta India/trypan blue.",
  "grup": "Hepar",
  "bahas": "Slide sel Kupffer: sel fagositik, bentuk stelata lebih besar dari endotel, nukleus besar; dapat dicat lithium carmine, trypan blue, tinta India.",
  "diskriminator": "Kupffer = makrofag hati → menelan tinta India/trypan blue.",
  "level": "easy"
 },
 {
  "n": 24,
  "modul": "Histologi · Hepar",
  "q": "Zat yang dipakai untuk menandai sel Kupffer menurut slide adalah…",
  "opsi": [
   "Giemsa, Wright, Leishman",
   "Perak nitrat, trypan blue, PAS",
   "PAS, alcian blue, mucicarmine",
   "Perak nitrat, Sudan III, dan PAS untuk glikogen",
   "Lithium carmine, trypan blue, tinta India"
  ],
  "kunciIndex": 4,
  "kunci": "Lithium carmine, trypan blue, tinta India",
  "rationale": "Slide: sel Kupffer tercat dengan lithium carmine, trypan blue, tinta India (difagosit). Endotel sinusoid berbeda dari endotel biasa karena tidak menyerap perak nitrat.  —  **Diskriminator:** partikel yang ditelan = tanda sel fagositik.",
  "grup": "Hepar",
  "bahas": "Slide: sel Kupffer tercat dengan lithium carmine, trypan blue, tinta India (difagosit). Endotel sinusoid berbeda dari endotel biasa karena tidak menyerap perak nitrat.",
  "diskriminator": "partikel yang ditelan = tanda sel fagositik.",
  "level": "medium"
 },
 {
  "n": 25,
  "modul": "Histologi · Hepar",
  "q": "Sel endotel sinusoid hepar berbeda dari endotel biasa karena…",
  "opsi": [
   "Berinti besar pucat",
   "Tidak menyerap perak nitrat",
   "Bersifat fagositik kuat dan menelan tinta India",
   "Bersilia",
   "Berlapis-lapis"
  ],
  "kunciIndex": 1,
  "kunci": "Tidak menyerap perak nitrat",
  "rationale": "Slide sel endotel: berbeda dengan endotel biasa karena tidak menyerap perak nitrat; sitoplasma meluas sebagai film tipis; nukleus padat kecil gelap.  —  **Diskriminator:** inti kecil gelap = endotel; inti besar = Kupffer.",
  "grup": "Hepar",
  "bahas": "Slide sel endotel: berbeda dengan endotel biasa karena tidak menyerap perak nitrat; sitoplasma meluas sebagai film tipis; nukleus padat kecil gelap.",
  "diskriminator": "inti kecil gelap = endotel; inti besar = Kupffer.",
  "level": "medium"
 },
 {
  "n": 26,
  "modul": "Histologi · Hepar",
  "q": "Kapiler empedu (kanalikuli biliferus) adalah…",
  "opsi": [
   "Cabang sinusoid yang membawa empedu",
   "Celah antara dua hepatosit, hanya dibatasi membran sel",
   "Pembuluh berdinding endotel di antara hepatosit",
   "Saluran berepitel kuboid di trigonum portae",
   "Celah antara endotel dan hepatosit, berisi limfe"
  ],
  "kunciIndex": 1,
  "kunci": "Celah antara dua hepatosit, hanya dibatasi membran sel",
  "rationale": "Slide kapiler empedu: celah tubulus antara dua hepatosit yang saling berdekatan dan hanya dibatasi membran sel; makin aktif sel, makin besar kanalikulus.  —  **Diskriminator:** kanalikulus tidak punya dinding sendiri.",
  "grup": "Hepar",
  "bahas": "Slide kapiler empedu: celah tubulus antara dua hepatosit yang saling berdekatan dan hanya dibatasi membran sel; makin aktif sel, makin besar kanalikulus.",
  "diskriminator": "kanalikulus tidak punya dinding sendiri.",
  "level": "medium"
 },
 {
  "n": 27,
  "modul": "Histologi · Hepar",
  "q": "Arah aliran empedu di lobulus hepar adalah…",
  "opsi": [
   "Tengah ke tepi: duktus Hering → kanalikuli → sinusoid",
   "Tengah ke tepi: sinusoid → vena sentralis → duktus biliaris",
   "Tengah ke tepi: kanalikuli → duktus Hering → duktus biliaris portae",
   "Tepi ke tengah: duktus biliaris → duktus Hering → kanalikuli",
   "Tepi ke tengah: kanalikuli → vena sentralis → duktus Hering"
  ],
  "kunciIndex": 2,
  "kunci": "Tengah ke tepi: kanalikuli → duktus Hering → duktus biliaris portae",
  "rationale": "Slide: empedu mengalir dari tengah lobulus ke tepi; empedu → duktus Hering → duktus biliaris di trigonum portae.  —  **Diskriminator:** empedu berlawanan arah dengan darah (darah tepi → tengah).",
  "grup": "Hepar",
  "bahas": "Slide: empedu mengalir dari tengah lobulus ke tepi; empedu → duktus Hering → duktus biliaris di trigonum portae.",
  "diskriminator": "empedu berlawanan arah dengan darah (darah tepi → tengah).",
  "level": "medium"
 },
 {
  "n": 28,
  "modul": "Histologi · Hepar",
  "q": "Arah aliran darah vena di hepar menurut slide adalah…",
  "opsi": [
   "V. sentralis → sinusoid → v. porta → v. cava inferior",
   "V. porta → v. sentralis → sinusoid → v. hepatica",
   "V. porta → sinusoid → v. sentralis → v. hepatica → v. cava inferior",
   "V. hepatica → sinusoid → v. sentralis → v. porta",
   "V. porta → sinusoid → v. hepatica → v. sentralis"
  ],
  "kunciIndex": 2,
  "kunci": "V. porta → sinusoid → v. sentralis → v. hepatica → v. cava inferior",
  "rationale": "Slide suplai darah hepar: aliran vena v. porta → sinusoid → v. sentralis → v. hepatica → v. cava inferior; aliran arteri a. hepatica → a. interlobularis → sinusoid.  —  **Diskriminator:** darah tepi → tengah; empedu tengah → tepi.",
  "grup": "Hepar",
  "bahas": "Slide suplai darah hepar: aliran vena v. porta → sinusoid → v. sentralis → v. hepatica → v. cava inferior; aliran arteri a. hepatica → a. interlobularis → sinusoid.",
  "diskriminator": "darah tepi → tengah; empedu tengah → tepi.",
  "level": "medium"
 },
 {
  "n": 29,
  "modul": "Histologi · Hepar",
  "q": "Isi kanalis porta (trigonum Kiernan) adalah…",
  "opsi": [
   "V. sentralis, a. hepatica, duktus biliferus (+ limfe)",
   "Cabang v. porta, v. sentralis, kanalikuli biliferus",
   "V. hepatica, a. hepatica, duktus Hering",
   "Cabang v. porta, a. hepatica, duktus biliferus (+ limfe, saraf)",
   "Sinusoid, celah Disse, kanalikuli biliferus"
  ],
  "kunciIndex": 3,
  "kunci": "Cabang v. porta, a. hepatica, duktus biliferus (+ limfe, saraf)",
  "rationale": "Slide kanalis porta: jaringan pengikat dengan portal triad/trigonum Kiernan: cabang v. portae, a. hepatica, duktus biliferus; pembuluh limfe & saraf.  —  **Diskriminator:** triad = vena + arteri + duktus.",
  "grup": "Hepar",
  "bahas": "Slide kanalis porta: jaringan pengikat dengan portal triad/trigonum Kiernan: cabang v. portae, a. hepatica, duktus biliferus; pembuluh limfe & saraf.",
  "diskriminator": "triad = vena + arteri + duktus.",
  "level": "easy"
 },
 {
  "n": 30,
  "modul": "Histologi · Hepar",
  "q": "Tiga zona lobulus hepar menurut slide adalah…",
  "opsi": [
   "Kortikal, medular, dan hilus",
   "Permanent function, intermediate, dan 'permanent response'",
   "Periportal, sentrilobular, dan subkapsular",
   "Zona 1 sentrilobular, zona 2 intermediat, zona 3 periportal",
   "Permanent function, permanent rest, dan kapsular"
  ],
  "kunciIndex": 1,
  "kunci": "Permanent function, intermediate, dan 'permanent response'",
  "rationale": "Slide: lobuli hepar terbagi 3 zona: zone of permanent function, intermediate zone, zone of permanent response. **Catatan:** pada terminologi lama, pasangan 'permanent function' adalah 'zone of permanent repose' (zona istirahat, sentrilobular); 'response' kemungkinan salah tulis.  —  **Diskriminator:** zona fungsi tetap = dekat porta (darah paling kaya O2 & nutrien).",
  "grup": "Hepar",
  "bahas": "Slide: lobuli hepar terbagi 3 zona: zone of permanent function, intermediate zone, zone of permanent response. **Catatan:** pada terminologi lama, pasangan 'permanent function' adalah 'zone of permanent repose' (zona istirahat, sentrilobular); 'response' kemungkinan salah tulis.",
  "diskriminator": "zona fungsi tetap = dekat porta (darah paling kaya O2 & nutrien).",
  "level": "medium"
 },
 {
  "n": 31,
  "modul": "Histologi · Hepar",
  "q": "Fungsi hepar sebagai kelenjar eksokrin menurut slide adalah…",
  "opsi": [
   "Detoksifikasi dan inaktivasi obat",
   "Fagositosis oleh sel Kupffer",
   "Sekresi asam dan pigmen empedu, diekskresi bersama feses",
   "Sintesis protein plasma yang dilepas langsung ke sinusoid",
   "Penyimpanan glikogen dan vitamin"
  ],
  "kunciIndex": 2,
  "kunci": "Sekresi asam dan pigmen empedu, diekskresi bersama feses",
  "rationale": "Slide fungsi hepar: endokrin → sintesis protein; eksokrin → sekresi asam & pigmen empedu (diekskresi bersama feses); lain → detoksifikasi, inaktivasi, fagositosis, menyimpan metabolit lemak, glikogen, vitamin, enzim, hormon.  —  **Diskriminator:** eksokrin = lewat saluran (empedu ke usus).",
  "grup": "Hepar",
  "bahas": "Slide fungsi hepar: endokrin → sintesis protein; eksokrin → sekresi asam & pigmen empedu (diekskresi bersama feses); lain → detoksifikasi, inaktivasi, fagositosis, menyimpan metabolit lemak, glikogen, vitamin, enzim, hormon.",
  "diskriminator": "eksokrin = lewat saluran (empedu ke usus).",
  "level": "easy"
 },
 {
  "n": 32,
  "modul": "Histologi · Vesica Fellea",
  "q": "Lapisan dinding vesica fellea menurut slide adalah…",
  "opsi": [
   "Mukosa, muskularis mukosa, submukosa, serosa",
   "Mukosa, muskularis, serosa/adventitia (tanpa submukosa)",
   "Mukosa, submukosa, serosa (tanpa muskularis)",
   "Mukosa, submukosa, muskularis, serosa/adventitia",
   "Mukosa dan adventitia saja"
  ],
  "kunciIndex": 1,
  "kunci": "Mukosa, muskularis, serosa/adventitia (tanpa submukosa)",
  "rationale": "Slide: dinding vesica fellea terdiri dari tunika mukosa, tunika muskularis, dan tunika serosa/adventitia.  —  **Diskriminator:** tidak ada submukosa dan muskularis mukosa — pembeda dari saluran cerna.",
  "grup": "Vesica Fellea",
  "bahas": "Slide: dinding vesica fellea terdiri dari tunika mukosa, tunika muskularis, dan tunika serosa/adventitia.",
  "diskriminator": "tidak ada submukosa dan muskularis mukosa — pembeda dari saluran cerna.",
  "level": "medium"
 },
 {
  "n": 33,
  "modul": "Histologi · Vesica Fellea",
  "q": "Epitel mukosa vesica fellea adalah…",
  "opsi": [
   "Transisional",
   "Kolumner simpleks",
   "Pseudokompleks bersilia",
   "Kuboid berlapis",
   "Skuamosa berlapis"
  ],
  "kunciIndex": 1,
  "kunci": "Kolumner simpleks",
  "rationale": "Slide: tunika mukosa berlipat-lipat (rugae) seperti sarang tawon, epitel permukaan kolumner simpleks.",
  "grup": "Vesica Fellea",
  "bahas": "Slide: tunika mukosa berlipat-lipat (rugae) seperti sarang tawon, epitel permukaan kolumner simpleks.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 34,
  "modul": "Histologi · Vesica Fellea",
  "q": "Fungsi vesica fellea menurut slide adalah…",
  "opsi": [
   "Mensekresi lipase dan bikarbonat ke duodenum",
   "Menimbun empedu lalu mengencerkannya dengan sekresi air",
   "Menyerap lemak teremulsi dari duodenum",
   "Menimbun empedu lalu memekatkannya dengan menyerap air dan garam",
   "Memproduksi empedu lalu mengalirkannya ke duodenum"
  ],
  "kunciIndex": 3,
  "kunci": "Menimbun empedu lalu memekatkannya dengan menyerap air dan garam",
  "rationale": "Slide: fungsi sebagai tempat penimbun cairan empedu yang dihasilkan hepar, kemudian memekatkannya dengan mereabsorpsi air dan garam mineral.  —  **Diskriminator:** produksi = hepar; simpan + pekatkan = vesica fellea.",
  "grup": "Vesica Fellea",
  "bahas": "Slide: fungsi sebagai tempat penimbun cairan empedu yang dihasilkan hepar, kemudian memekatkannya dengan mereabsorpsi air dan garam mineral.",
  "diskriminator": "produksi = hepar; simpan + pekatkan = vesica fellea.",
  "level": "easy"
 },
 {
  "n": 35,
  "modul": "Histologi · Vesica Fellea",
  "q": "Sinus Rokitansky-Aschoff adalah…",
  "opsi": [
   "Duktus normal yang menghubungkan hepar dan vesica",
   "Lekukan mukosa patologis akibat overdistensi lama",
   "Saluran limfe di tunika serosa",
   "Kelenjar mukus normal di leher vesica fellea",
   "Lipatan mukosa normal (rugae) berbentuk sarang tawon pada vesica fellea"
  ],
  "kunciIndex": 1,
  "kunci": "Lekukan mukosa patologis akibat overdistensi lama",
  "rationale": "Slide: sinus Rokitansky-Aschoff = kantung/lekukan sebagai perubahan patologis pada dinding, mungkin karena overdistensi pada dinding yang lemah dan lama.  —  **Diskriminator:** Rokitansky = lekukan mukosa ke dalam dinding (patologis); rugae = lipatan normal.",
  "grup": "Vesica Fellea",
  "bahas": "Slide: sinus Rokitansky-Aschoff = kantung/lekukan sebagai perubahan patologis pada dinding, mungkin karena overdistensi pada dinding yang lemah dan lama.",
  "diskriminator": "Rokitansky = lekukan mukosa ke dalam dinding (patologis); rugae = lipatan normal.",
  "level": "medium"
 },
 {
  "n": 36,
  "modul": "Histologi · Vesica Fellea",
  "q": "Duktus Luschka pada dinding vesica fellea adalah…",
  "opsi": [
   "Cabang duktus cysticus di dalam dinding",
   "Mirip duktus, berhubungan dengan duktus biliferus, tidak dengan lumen vesica",
   "Kanalikuli biliferus yang menembus kapsul",
   "Duktus yang bermuara langsung ke lumen vesica fellea",
   "Lekukan mukosa patologis akibat overdistensi"
  ],
  "kunciIndex": 1,
  "kunci": "Mirip duktus, berhubungan dengan duktus biliferus, tidak dengan lumen vesica",
  "rationale": "Slide: duktus dari Luschka mirip duktus, beberapa berhubungan dengan duktus biliferus, tetapi tidak pernah berhubungan dengan lumen vesica fellea.",
  "grup": "Vesica Fellea",
  "bahas": "Slide: duktus dari Luschka mirip duktus, beberapa berhubungan dengan duktus biliferus, tetapi tidak pernah berhubungan dengan lumen vesica fellea.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 37,
  "modul": "Histologi · Vesica Fellea",
  "q": "Menurut slide, lapisan otot polos vesica fellea…",
  "opsi": [
   "Paling tebal, diselingi jaringan pengikat elastis",
   "Berupa muskularis mukosa di bawah epitel",
   "Paling tipis, tanpa jaringan elastis",
   "Berupa otot rangka di leher vesica",
   "Tiga lapis oblik–sirkuler–longitudinal seperti lambung"
  ],
  "kunciIndex": 0,
  "kunci": "Paling tebal, diselingi jaringan pengikat elastis",
  "rationale": "Slide tunika muskularis: lapisan otot polosnya paling tebal, di antaranya terdapat JP elastis. **Catatan:** buku baku menggambarkan otot vesica fellea tipis dan tersusun longgar, dengan lapisan jaringan ikat perimuskular yang lebih tebal; ikuti slide bila ditanya 'menurut slide'.",
  "grup": "Vesica Fellea",
  "bahas": "Slide tunika muskularis: lapisan otot polosnya paling tebal, di antaranya terdapat JP elastis. **Catatan:** buku baku menggambarkan otot vesica fellea tipis dan tersusun longgar, dengan lapisan jaringan ikat perimuskular yang lebih tebal; ikuti slide bila ditanya 'menurut slide'.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 38,
  "modul": "Histologi · Vesica Fellea",
  "q": "Saluran empedu di luar hepar menurut slide adalah…",
  "opsi": [
   "Duktus hepatikus, cysticus, choledochus",
   "Kanalikuli biliferus, duktus Hering, duktus biliaris",
   "Duktus Stensen, Wharton, cysticus",
   "Duktus Wirsung, Santorini, choledochus",
   "Duktus hepatikus, Hering, Luschka"
  ],
  "kunciIndex": 0,
  "kunci": "Duktus hepatikus, cysticus, choledochus",
  "rationale": "Slide: saluran empedu di luar hepar = duktus hepatikus, duktus cysticus, duktus choledochus.",
  "grup": "Vesica Fellea",
  "bahas": "Slide: saluran empedu di luar hepar = duktus hepatikus, duktus cysticus, duktus choledochus.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 39,
  "modul": "Histologi · Vesica Fellea",
  "q": "Peran garam empedu pada diagram slide adalah…",
  "opsi": [
   "Mengendapkan lemak agar dibuang bersama feses",
   "Menurunkan tegangan permukaan, membantu emulsi, dan membentuk kompleks mudah larut",
   "Menaikkan tegangan permukaan agar butir lemak menyatu",
   "Mengaktifkan lipase dengan memutus ikatan peptida",
   "Menghidrolisis trigliserida menjadi asam lemak dan gliserol"
  ],
  "kunciIndex": 1,
  "kunci": "Menurunkan tegangan permukaan, membantu emulsi, dan membentuk kompleks mudah larut",
  "rationale": "Diagram slide: garam empedu → tegangan permukaan turun → membantu emulsi lemak → memudahkan pencernaan; garam empedu + asam empedu → kompleks yang lebih mudah larut dan diserap.  —  **Diskriminator:** empedu = deterjen, bukan enzim.",
  "grup": "Vesica Fellea",
  "bahas": "Diagram slide: garam empedu → tegangan permukaan turun → membantu emulsi lemak → memudahkan pencernaan; garam empedu + asam empedu → kompleks yang lebih mudah larut dan diserap.",
  "diskriminator": "empedu = deterjen, bukan enzim.",
  "level": "medium"
 },
 {
  "n": 40,
  "modul": "Histologi · Pankreas",
  "q": "Struktur makroskopis-histologis pankreas menurut slide adalah…",
  "opsi": [
   "Tanpa kapsul, tanpa lobuli; caput dan cauda",
   "Kapsul tipis, lobulus bervena sentralis; caput, corpus, cauda",
   "Kapsul tipis, septa membagi lobuli; caput, corpus, cauda",
   "Kapsul tebal, folikel berkoloid; isthmus dan lobus",
   "Kapsul tebal Glisson, lobulus heksagonal; lobus kanan dan kiri"
  ],
  "kunciIndex": 2,
  "kunci": "Kapsul tipis, septa membagi lobuli; caput, corpus, cauda",
  "rationale": "Slide pankreas: kapsul tipis; terdiri caput, corpus, cauda; lobus diliputi septa yang menembus organ membentuk lobuli; campuran kelenjar eksokrin dan endokrin.",
  "grup": "Pankreas",
  "bahas": "Slide pankreas: kapsul tipis; terdiri caput, corpus, cauda; lobus diliputi septa yang menembus organ membentuk lobuli; campuran kelenjar eksokrin dan endokrin.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 41,
  "modul": "Histologi · Pankreas",
  "q": "Sel sentroasiner merupakan ciri khas…",
  "opsi": [
   "Glandula sublingualis",
   "Pankreas eksokrin",
   "Hepar",
   "Vesica fellea",
   "Glandula parotis"
  ],
  "kunciIndex": 1,
  "kunci": "Pankreas eksokrin",
  "rationale": "Slide pankreas eksokrin: sel-sel sentroasiner; nukleus sel kelenjar sferis, letak agak basal; kanalikuli sekretoris terbuka ke lumen; tidak terdapat saluran bercorak.  —  **Diskriminator:** sentroasiner (awal duktus interkalatus di tengah asinus) membedakan pankreas dari parotis.",
  "grup": "Pankreas",
  "bahas": "Slide pankreas eksokrin: sel-sel sentroasiner; nukleus sel kelenjar sferis, letak agak basal; kanalikuli sekretoris terbuka ke lumen; tidak terdapat saluran bercorak.",
  "diskriminator": "sentroasiner (awal duktus interkalatus di tengah asinus) membedakan pankreas dari parotis.",
  "level": "medium"
 },
 {
  "n": 42,
  "modul": "Histologi · Pankreas",
  "q": "Pembeda histologis pankreas eksokrin dari glandula parotis yang sama-sama serous adalah…",
  "opsi": [
   "Pankreas: sel sentroasiner dan pulau Langerhans, tanpa saluran bercorak",
   "Pankreas: demilun Giannuzzi dan saluran bercorak",
   "Parotis: tanpa duktus interkalatus dan tanpa kapsul",
   "Pankreas: sel mukous dominan dan saluran bercorak",
   "Parotis: sel sentroasiner dan pulau Langerhans"
  ],
  "kunciIndex": 0,
  "kunci": "Pankreas: sel sentroasiner dan pulau Langerhans, tanpa saluran bercorak",
  "rationale": "Slide: pankreas eksokrin dengan sel sentroasiner, tanpa saluran bercorak; endokrin = pulau Langerhans. Parotis serous murni dengan duktus interkalatus panjang dan saluran bercorak.  —  **Diskriminator:** dua kelenjar serous: cari sentroasiner/pulau (pankreas) vs saluran bercorak (parotis).",
  "grup": "Pankreas",
  "bahas": "Slide: pankreas eksokrin dengan sel sentroasiner, tanpa saluran bercorak; endokrin = pulau Langerhans. Parotis serous murni dengan duktus interkalatus panjang dan saluran bercorak.",
  "diskriminator": "dua kelenjar serous: cari sentroasiner/pulau (pankreas) vs saluran bercorak (parotis).",
  "level": "hard"
 },
 {
  "n": 43,
  "modul": "Histologi · Pankreas",
  "q": "Enzim yang dihasilkan pankreas eksokrin menurut slide adalah…",
  "opsi": [
   "Pepsin, tripsin, amilase, lipase",
   "Ptialin, lisozim, lipase, kimotripsin",
   "Insulin, glukagon, tripsin, amilase",
   "Laktase, sukrase, maltase, lipase",
   "Tripsin, kimotripsin, karboksipeptidase, amilase, lipase"
  ],
  "kunciIndex": 4,
  "kunci": "Tripsin, kimotripsin, karboksipeptidase, amilase, lipase",
  "rationale": "Slide: pars sekretorius menghasilkan getah pencernaan: trypsin, chemotripsin, carboxypeptidase; amilase pankreas; lipase.  —  **Diskriminator:** insulin/glukagon = bagian endokrin.",
  "grup": "Pankreas",
  "bahas": "Slide: pars sekretorius menghasilkan getah pencernaan: trypsin, chemotripsin, carboxypeptidase; amilase pankreas; lipase.",
  "diskriminator": "insulin/glukagon = bagian endokrin.",
  "level": "easy"
 },
 {
  "n": 44,
  "modul": "Histologi · Pankreas",
  "q": "Pulau Langerhans berbeda dari asinus pankreas karena pulau Langerhans…",
  "opsi": [
   "Tersusun sel mukous",
   "Memiliki duktus Wirsung sendiri",
   "Tidak mempunyai saluran keluar",
   "Dibungkus kapsula Glisson",
   "Mengandung sel sentroasiner"
  ],
  "kunciIndex": 2,
  "kunci": "Tidak mempunyai saluran keluar",
  "rationale": "Slide kelenjar endokrin: tidak mempunyai saluran keluar; sel pulau Langerhans terdiri atas sel alpha, beta, delta, gama; hormon insulin, glukagon, gastrin.  —  **Diskriminator:** endokrin = langsung ke darah, tanpa duktus.",
  "grup": "Pankreas",
  "bahas": "Slide kelenjar endokrin: tidak mempunyai saluran keluar; sel pulau Langerhans terdiri atas sel alpha, beta, delta, gama; hormon insulin, glukagon, gastrin.",
  "diskriminator": "endokrin = langsung ke darah, tanpa duktus.",
  "level": "medium"
 },
 {
  "n": 45,
  "modul": "Histologi · Pankreas",
  "q": "Jenis sel pulau Langerhans menurut slide adalah…",
  "opsi": [
   "Alpha, beta, delta, gama",
   "Parietal, chief, mukus, G",
   "Kupffer, endotel, Ito",
   "G, S, I, K",
   "Serous, mukous, mioepitel"
  ],
  "kunciIndex": 0,
  "kunci": "Alpha, beta, delta, gama",
  "rationale": "Slide: sel-sel pulau Langerhans terdiri atas sel alpha (asidofil), beta (basofil), delta, gama.",
  "grup": "Pankreas",
  "bahas": "Slide: sel-sel pulau Langerhans terdiri atas sel alpha (asidofil), beta (basofil), delta, gama.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 46,
  "modul": "Histologi · Pankreas",
  "q": "Pewarnaan granula sel alpha dan beta pulau Langerhans menurut slide adalah…",
  "opsi": [
   "Sel alpha asidofil, sel beta basofil",
   "Keduanya basofil",
   "Keduanya tidak terwarnai",
   "Keduanya asidofil",
   "Sel alpha basofil, sel beta asidofil (kebalikan dari slide)"
  ],
  "kunciIndex": 0,
  "kunci": "Sel alpha asidofil, sel beta basofil",
  "rationale": "Slide kelenjar endokrin: sel alpha → asidofil; sel beta → basofil; delta dan gama tidak diberi keterangan.",
  "grup": "Pankreas",
  "bahas": "Slide kelenjar endokrin: sel alpha → asidofil; sel beta → basofil; delta dan gama tidak diberi keterangan.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 47,
  "modul": "Histologi · Pankreas",
  "q": "Hormon yang dihasilkan pulau Langerhans menurut slide adalah…",
  "opsi": [
   "Sekretin, CCK, GIP",
   "Insulin, glukagon, sekretin",
   "Insulin, CCK, somatostatin",
   "Insulin, glukagon, gastrin",
   "Gastrin, motilin, ghrelin"
  ],
  "kunciIndex": 3,
  "kunci": "Insulin, glukagon, gastrin",
  "rationale": "Slide: hormon yang dihasilkan: insulin, glukagon, gastrin. (Buku baku juga mencatat somatostatin dari sel delta dan polipeptida pankreas dari sel PP/gama.)  —  **Diskriminator:** sel beta = insulin; sel alpha = glukagon.",
  "grup": "Pankreas",
  "bahas": "Slide: hormon yang dihasilkan: insulin, glukagon, gastrin. (Buku baku juga mencatat somatostatin dari sel delta dan polipeptida pankreas dari sel PP/gama.)",
  "diskriminator": "sel beta = insulin; sel alpha = glukagon.",
  "level": "medium"
 },
 {
  "n": 48,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Sekret glandula parotis bersifat…",
  "opsi": [
   "Mukous",
   "Seromukous",
   "Mukoserous",
   "Serous",
   "Campuran dengan demilun Giannuzzi"
  ],
  "kunciIndex": 3,
  "kunci": "Serous",
  "rationale": "**[UB asli · UB 1.3 #37]** Slide tipe sel sekretoris: kelenjar serous hanya mengandung sel serous, contohnya kelenjar parotis; slide glandula parotis: tersusun sel serous. Submandibularis dan sublingualis bercampur dan memiliki demilun Giannuzzi.  —  **Diskriminator:** parotis = serous murni (tanpa demilun).",
  "grup": "Kelenjar Saliva",
  "bahas": "**[UB asli · UB 1.3 #37]** Slide tipe sel sekretoris: kelenjar serous hanya mengandung sel serous, contohnya kelenjar parotis; slide glandula parotis: tersusun sel serous. Submandibularis dan sublingualis bercampur dan memiliki demilun Giannuzzi.",
  "diskriminator": "parotis = serous murni (tanpa demilun).",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #37"
 },
 {
  "n": 49,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Pada pewarnaan HE, sitoplasma sel mukous kelenjar saliva tampak pucat, berbeda dari sel serous. Penyebabnya adalah…",
  "opsi": [
   "Sel mukous tidak mempunyai retikulum endoplasma maupun aparatus Golgi",
   "Granula zimogen sel mukous mengikat eosin terlalu kuat lalu memudar",
   "Inti sel mukous bulat di tengah sehingga sitoplasma terdesak ke tepi",
   "Butir musigen larut saat pemrosesan sediaan sehingga tak terwarnai",
   "Sel mukous adalah sel mati yang sedang dilepaskan ke lumen asinus"
  ],
  "kunciIndex": 3,
  "kunci": "Butir musigen larut saat pemrosesan sediaan sehingga tak terwarnai",
  "rationale": "Slide sel mukous: piramid tak teratur, mengandung butir musigen yang pucat, inti pipih terdesak ke basal sel; sel serous: inti bulat cenderung di tengah, tampak granula zimogen. Musigen (glikoprotein sangat terhidrasi) hilang atau kurang terwarnai pada pemrosesan HE sehingga sitoplasma tampak pucat (literatur); timbunan musigen itu pula yang mendesak inti menjadi pipih di basal.  —  **Diskriminator:** pucat + inti pipih basal = mukous; bergranula + inti bulat tengah = serous.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide sel mukous: piramid tak teratur, mengandung butir musigen yang pucat, inti pipih terdesak ke basal sel; sel serous: inti bulat cenderung di tengah, tampak granula zimogen. Musigen (glikoprotein sangat terhidrasi) hilang atau kurang terwarnai pada pemrosesan HE sehingga sitoplasma tampak pucat (literatur); timbunan musigen itu pula yang mendesak inti menjadi pipih di basal.",
  "diskriminator": "pucat + inti pipih basal = mukous; bergranula + inti bulat tengah = serous.",
  "level": "medium"
 },
 {
  "n": 50,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Pada skema kelenjar saliva di slide, tampak sel pipih bercabang yang memeluk asinus dan duktus interkalatus di sisi dalam lamina basalis (sel mioepitel). Fungsinya adalah…",
  "opsi": [
   "Menghasilkan granula zimogen kaya enzim amilase saliva",
   "Membentuk demilun serous yang menudungi asinus mukous",
   "Berkontraksi memeras sekret dari asinus ke saluran",
   "Mereabsorpsi natrium di sepanjang saluran bercorak",
   "Menyusun septum jaringan ikat pembagi lobulus kelenjar"
  ],
  "kunciIndex": 2,
  "kunci": "Berkontraksi memeras sekret dari asinus ke saluran",
  "rationale": "Skema slide (alveoli serous, alveoli mukous, demilun Giannuzzi, duktus interkalatus, saluran bercorak) menandai sel mioepitel yang memeluk adenomer. Sel mioepitel terletak di antara sel sekretorik dan lamina basalis, mengandung filamen kontraktil, dan memeras sekret ke saluran (literatur). Reabsorpsi Na+ adalah tugas saluran bercorak; demilun adalah sel serous.  —  **Diskriminator:** mioepitel = sel epitel yang berkontraksi, di bawah sel sekretorik.",
  "grup": "Kelenjar Saliva",
  "bahas": "Skema slide (alveoli serous, alveoli mukous, demilun Giannuzzi, duktus interkalatus, saluran bercorak) menandai sel mioepitel yang memeluk adenomer. Sel mioepitel terletak di antara sel sekretorik dan lamina basalis, mengandung filamen kontraktil, dan memeras sekret ke saluran (literatur). Reabsorpsi Na+ adalah tugas saluran bercorak; demilun adalah sel serous.",
  "diskriminator": "mioepitel = sel epitel yang berkontraksi, di bawah sel sekretorik.",
  "level": "medium"
 },
 {
  "n": 51,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Struktur demilun Giannuzzi terdapat pada kelenjar saliva bertipe…",
  "opsi": [
   "Serous murni seperti glandula parotis",
   "Mukous murni tanpa sel serous",
   "Endokrin tanpa saluran keluar",
   "Campuran (sel serous dan sel mukous)",
   "Epitel permukaan tanpa asinus"
  ],
  "kunciIndex": 3,
  "kunci": "Campuran (sel serous dan sel mukous)",
  "rationale": "**[UB asli · UB 1.3 #40]** Slide: pada kelenjar campuran sel serous dan sel mukous ditemukan demilun Giannuzzi; demilun = sel serous yang menudungi ujung asinus mukous (penjelasan kating: sel serous terdesak ke tepi oleh asinus mukous). **Catatan:** naskah asli menawarkan \"mukoserous\" dan \"seromukous\" sebagai dua opsi terpisah dengan kunci seromukous. Slide justru menyebut KEDUANYA berdemilun (submandibularis \"mukoserous dengan demilunes Gianuzzi\", sublingualis \"seromukous dengan demilunes Gianuzzi\"), sehingga dua opsi benar; keduanya dilebur menjadi \"campuran\". Konvensi nama campuran juga tidak seragam (kating: yang dominan disebut terakhir).  —  **Diskriminator:** demilun = tudung serous pada asinus mukous → hanya ada di kelenjar campuran.",
  "grup": "Kelenjar Saliva",
  "bahas": "**[UB asli · UB 1.3 #40]** Slide: pada kelenjar campuran sel serous dan sel mukous ditemukan demilun Giannuzzi; demilun = sel serous yang menudungi ujung asinus mukous (penjelasan kating: sel serous terdesak ke tepi oleh asinus mukous). **Catatan:** naskah asli menawarkan \"mukoserous\" dan \"seromukous\" sebagai dua opsi terpisah dengan kunci seromukous. Slide justru menyebut KEDUANYA berdemilun (submandibularis \"mukoserous dengan demilunes Gianuzzi\", sublingualis \"seromukous dengan demilunes Gianuzzi\"), sehingga dua opsi benar; keduanya dilebur menjadi \"campuran\". Konvensi nama campuran juga tidak seragam (kating: yang dominan disebut terakhir).",
  "diskriminator": "demilun = tudung serous pada asinus mukous → hanya ada di kelenjar campuran.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #40"
 },
 {
  "n": 52,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Crescent (bulan sabit) dapat ditemukan dalam observasi mikroskopik…",
  "opsi": [
   "Submandibula",
   "Hepar",
   "Pankreas",
   "Parotis",
   "Vesica fellea"
  ],
  "kunciIndex": 0,
  "kunci": "Submandibula",
  "rationale": "**[UB asli · UB 1.3 #38]** Crescent = demilun Giannuzzi (demilun serous). Slide: submandibularis \"mukoserous dengan demilunes Gianuzzi\" dan sublingualis \"seromukous dengan demilunes Gianuzzi\". Parotis serous murni tanpa asinus mukous sehingga tidak ada demilun; pankreas eksokrin serous dengan sel sentroasiner; hepar dan vesica fellea bukan kelenjar asinar campuran.  —  **Diskriminator:** crescent hanya muncul bila ada asinus mukous yang ditudungi sel serous.",
  "grup": "Kelenjar Saliva",
  "bahas": "**[UB asli · UB 1.3 #38]** Crescent = demilun Giannuzzi (demilun serous). Slide: submandibularis \"mukoserous dengan demilunes Gianuzzi\" dan sublingualis \"seromukous dengan demilunes Gianuzzi\". Parotis serous murni tanpa asinus mukous sehingga tidak ada demilun; pankreas eksokrin serous dengan sel sentroasiner; hepar dan vesica fellea bukan kelenjar asinar campuran.",
  "diskriminator": "crescent hanya muncul bila ada asinus mukous yang ditudungi sel serous.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #38"
 },
 {
  "n": 53,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Duktus ekskretorius glandula submandibularis disebut…",
  "opsi": [
   "Duktus Stensen",
   "Duktus Bartholin",
   "Duktus Wharton",
   "Duktus Rivinus",
   "Duktus Wirsung"
  ],
  "kunciIndex": 2,
  "kunci": "Duktus Wharton",
  "rationale": "**[UB asli · UB 1.3 #39]** Slide: parotis → duktus Stensen; submandibularis → duktus Wharton; sublingualis → duktus Bartholin (besar) dan Rivinus (kecil). Duktus Wirsung adalah duktus pankreatikus utama (literatur).  —  **Diskriminator:** Stensen = parotis, Wharton = submandibula, Bartholin/Rivinus = sublingual.",
  "grup": "Kelenjar Saliva",
  "bahas": "**[UB asli · UB 1.3 #39]** Slide: parotis → duktus Stensen; submandibularis → duktus Wharton; sublingualis → duktus Bartholin (besar) dan Rivinus (kecil). Duktus Wirsung adalah duktus pankreatikus utama (literatur).",
  "diskriminator": "Stensen = parotis, Wharton = submandibula, Bartholin/Rivinus = sublingual.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #39"
 },
 {
  "n": 54,
  "modul": "Histologi · Kelenjar Saliva",
  "q": "Slide menyebut \"saluran bercorak\" sebagai bagian saluran penyalur kelenjar saliva. Corak (garis) pada saluran ini disebabkan oleh…",
  "opsi": [
   "Sel mioepitel yang tersusun melingkar di luar saluran",
   "Silia yang berderet rapat di permukaan apikal sel",
   "Granula zimogen yang tersusun berbaris di bagian apikal",
   "Lipatan membran basal sel berisi deretan mitokondria",
   "Serabut kolagen septum yang menembus dinding saluran"
  ],
  "kunciIndex": 3,
  "kunci": "Lipatan membran basal sel berisi deretan mitokondria",
  "rationale": "Slide: saluran penyalur terdiri atas duktus interkalatus dan saluran bercorak; skema slide menggambar \"saluran bercorak (striated duct)\". Corak basal berasal dari lipatan membran basolateral yang diisi mitokondria berjajar, perangkat transport aktif: reabsorpsi Na+ dan Cl-, sekresi K+ dan HCO3-, sehingga saliva menjadi hipotonik (literatur). Slide pankreas menegaskan pankreas tidak mempunyai saluran bercorak.  —  **Diskriminator:** garis basal = mitokondria untuk pompa ion; ciri kelenjar saliva, bukan pankreas.",
  "grup": "Kelenjar Saliva",
  "bahas": "Slide: saluran penyalur terdiri atas duktus interkalatus dan saluran bercorak; skema slide menggambar \"saluran bercorak (striated duct)\". Corak basal berasal dari lipatan membran basolateral yang diisi mitokondria berjajar, perangkat transport aktif: reabsorpsi Na+ dan Cl-, sekresi K+ dan HCO3-, sehingga saliva menjadi hipotonik (literatur). Slide pankreas menegaskan pankreas tidak mempunyai saluran bercorak.",
  "diskriminator": "garis basal = mitokondria untuk pompa ion; ciri kelenjar saliva, bukan pankreas.",
  "level": "medium"
 },
 {
  "n": 55,
  "modul": "Histologi · Saliva – Preparat dan Klinis",
  "q": "Preparat kelenjar besar berkapsul: seluruh asinus terpulas gelap dengan granula zimogen dan inti bulat, tidak ada asinus pucat, duktus interkalatus panjang bercabang, tampak saluran bercorak, dan tidak ada pulau sel pucat. Kelenjar ini adalah…",
  "opsi": [
   "Glandula parotis",
   "Glandula submandibularis",
   "Glandula sublingualis",
   "Pankreas eksokrin",
   "Kelenjar von Ebner lidah"
  ],
  "kunciIndex": 0,
  "kunci": "Glandula parotis",
  "rationale": "Slide parotis: besar, tubuloalveoler bercabang, berkapsul, tersusun sel serous, duktus interkalatus panjang, sempit, bercabang. Pankreas juga serous murni, tetapi menurut slide tidak mempunyai saluran bercorak serta memiliki sel sentroasiner dan pulau Langerhans. Submandibularis dan sublingualis memiliki asinus mukous pucat dan demilun. Kelenjar von Ebner kecil, tidak berkapsul, terbenam di antara otot lidah.  —  **Diskriminator:** serous murni + saluran bercorak = parotis; serous + sentroasiner + pulau = pankreas.",
  "grup": "Saliva – Preparat dan Klinis",
  "bahas": "Slide parotis: besar, tubuloalveoler bercabang, berkapsul, tersusun sel serous, duktus interkalatus panjang, sempit, bercabang. Pankreas juga serous murni, tetapi menurut slide tidak mempunyai saluran bercorak serta memiliki sel sentroasiner dan pulau Langerhans. Submandibularis dan sublingualis memiliki asinus mukous pucat dan demilun. Kelenjar von Ebner kecil, tidak berkapsul, terbenam di antara otot lidah.",
  "diskriminator": "serous murni + saluran bercorak = parotis; serous + sentroasiner + pulau = pankreas.",
  "level": "hard"
 },
 {
  "n": 56,
  "modul": "Histologi · Saliva – Preparat dan Klinis",
  "q": "Preparat kelenjar berkapsul berisi campuran asinus serous gelap (lebih banyak) dan asinus mukous pucat bertudung demilun, duktus interkalatus pendek, serta banyak saluran bercorak. Kelenjar ini paling mungkin…",
  "opsi": [
   "Glandula parotis",
   "Glandula sublingualis",
   "Glandula submandibularis",
   "Pankreas eksokrin",
   "Glandula labialis"
  ],
  "kunciIndex": 2,
  "kunci": "Glandula submandibularis",
  "rationale": "Slide submandibularis: ukuran intermediate, berkapsul, sel serous dan mukous dengan demilun Giannuzzi, duktus interkalatus lebih pendek daripada parotis, menyumbang 70 % saliva. Sublingualis juga campuran, tetapi kecil, duktus interkalatus tidak ada (slide), dan dominan mukous (Junqueira). Parotis tidak punya asinus mukous. **Catatan:** slide menamai submandibularis \"mukoserous\"; dominansi serous diambil dari Junqueira, rujukan slide sendiri.  —  **Diskriminator:** campuran + interkalatus pendek = submandibularis; campuran + tanpa interkalatus = sublingualis.",
  "grup": "Saliva – Preparat dan Klinis",
  "bahas": "Slide submandibularis: ukuran intermediate, berkapsul, sel serous dan mukous dengan demilun Giannuzzi, duktus interkalatus lebih pendek daripada parotis, menyumbang 70 % saliva. Sublingualis juga campuran, tetapi kecil, duktus interkalatus tidak ada (slide), dan dominan mukous (Junqueira). Parotis tidak punya asinus mukous. **Catatan:** slide menamai submandibularis \"mukoserous\"; dominansi serous diambil dari Junqueira, rujukan slide sendiri.",
  "diskriminator": "campuran + interkalatus pendek = submandibularis; campuran + tanpa interkalatus = sublingualis.",
  "level": "hard"
 },
 {
  "n": 57,
  "modul": "Histologi · Saliva – Preparat dan Klinis",
  "q": "Preparat kelenjar saliva berukuran kecil yang didominasi asinus mukous pucat, sebagian bertudung demilun serous, dan menurut slide tidak memiliki duktus interkalatus. Kelenjar ini adalah…",
  "opsi": [
   "Glandula submandibularis",
   "Glandula parotis",
   "Glandula buccalis",
   "Glandula sublingualis",
   "Kelenjar Brunner duodenum"
  ],
  "kunciIndex": 3,
  "kunci": "Glandula sublingualis",
  "rationale": "Slide sublingualis: kecil, dua macam ukuran, tubuloalveoler bercabang, sel serous dan mukous dengan demilun, duktus interkalatus tidak ada, 5 % saliva, duktus Bartholin dan Rivinus. Junqueira: sublingualis dominan mukous. Kelenjar Brunner juga mukous tetapi terletak di submukosa duodenum. **Catatan:** slide menyebut sublingualis \"seromukous\". Bila nama campuran dibaca \"yang dominan disebut terakhir\" (penjelasan kating pada UB #40), seromukous = dominan mukous dan cocok dengan Junqueira; bila dibaca \"yang dominan disebut pertama\", slide terbalik. Untuk identifikasi preparat, pakai dominansi sel.  —  **Diskriminator:** makin kecil kelenjar saliva mayor, makin mukous dan makin pendek duktus interkalatusnya.",
  "grup": "Saliva – Preparat dan Klinis",
  "bahas": "Slide sublingualis: kecil, dua macam ukuran, tubuloalveoler bercabang, sel serous dan mukous dengan demilun, duktus interkalatus tidak ada, 5 % saliva, duktus Bartholin dan Rivinus. Junqueira: sublingualis dominan mukous. Kelenjar Brunner juga mukous tetapi terletak di submukosa duodenum. **Catatan:** slide menyebut sublingualis \"seromukous\". Bila nama campuran dibaca \"yang dominan disebut terakhir\" (penjelasan kating pada UB #40), seromukous = dominan mukous dan cocok dengan Junqueira; bila dibaca \"yang dominan disebut pertama\", slide terbalik. Untuk identifikasi preparat, pakai dominansi sel.",
  "diskriminator": "makin kecil kelenjar saliva mayor, makin mukous dan makin pendek duktus interkalatusnya.",
  "level": "hard"
 },
 {
  "n": 58,
  "modul": "Histologi · Saliva – Preparat dan Klinis",
  "q": "Seorang pria 45 tahun mengeluh benjolan di bawah rahang kiri yang membengkak dan nyeri setiap kali makan; teraba batu di dasar mulut dekat frenulum lidah. Saluran yang tersumbat adalah…",
  "opsi": [
   "Duktus Wharton dari glandula submandibularis",
   "Duktus Stensen dari glandula parotis di pipi",
   "Duktus Rivinus dari glandula sublingualis",
   "Duktus Hering dari lobulus hepar ke trigonum porta",
   "Duktus Luschka di dinding vesica fellea"
  ],
  "kunciIndex": 0,
  "kunci": "Duktus Wharton dari glandula submandibularis",
  "rationale": "Slide: submandibularis terletak di bawah dasar mulut dan bermuara di dasar cavum oris lewat duktus Wharton; parotis di pipi dekat telinga, bermuara di vestibulum oris lewat duktus Stensen. Benjolan di bawah rahang yang membesar saat makan + batu dekat frenulum = sialolitiasis submandibularis, lokasi batu saliva tersering karena sekretnya lebih kental dan duktusnya naik melawan gravitasi (literatur).  —  **Diskriminator:** bengkak bawah rahang = Wharton; bengkak depan telinga = Stensen.",
  "grup": "Saliva – Preparat dan Klinis",
  "bahas": "Slide: submandibularis terletak di bawah dasar mulut dan bermuara di dasar cavum oris lewat duktus Wharton; parotis di pipi dekat telinga, bermuara di vestibulum oris lewat duktus Stensen. Benjolan di bawah rahang yang membesar saat makan + batu dekat frenulum = sialolitiasis submandibularis, lokasi batu saliva tersering karena sekretnya lebih kental dan duktusnya naik melawan gravitasi (literatur).",
  "diskriminator": "bengkak bawah rahang = Wharton; bengkak depan telinga = Stensen.",
  "level": "hard"
 },
 {
  "n": 59,
  "modul": "Histologi · Saliva – Preparat dan Klinis",
  "q": "Anak 7 tahun demam dengan bengkak nyeri di depan telinga kedua sisi (parotitis epidemika, literatur); muara duktus kelenjar yang meradang di mukosa pipi tampak kemerahan. Gambaran histologis normal kelenjar ini adalah…",
  "opsi": [
   "Campuran dominan serous dengan demilun, bermuara di dasar cavum oris",
   "Campuran dominan mukous tanpa duktus interkalatus, bermuara di dasar mulut",
   "Serous murni, duktus interkalatus panjang, bermuara di vestibulum oris",
   "Serous murni dengan sel sentroasiner, bermuara ke dalam duodenum",
   "Mukous murni di lamina propria pipi, bermuara langsung ke vestibulum"
  ],
  "kunciIndex": 2,
  "kunci": "Serous murni, duktus interkalatus panjang, bermuara di vestibulum oris",
  "rationale": "Slide: parotis di pipi dekat telinga, serous murni, duktus interkalatus panjang bercabang, duktus Stensen, bermuara di vestibulum oris (muaranya di mukosa pipi berhadapan gigi molar atas, literatur). Submandibularis dan sublingualis bermuara di dasar cavum oris. Serous dengan sel sentroasiner = pankreas.  —  **Diskriminator:** letak bengkak + letak muara menunjuk kelenjarnya.",
  "grup": "Saliva – Preparat dan Klinis",
  "bahas": "Slide: parotis di pipi dekat telinga, serous murni, duktus interkalatus panjang bercabang, duktus Stensen, bermuara di vestibulum oris (muaranya di mukosa pipi berhadapan gigi molar atas, literatur). Submandibularis dan sublingualis bermuara di dasar cavum oris. Serous dengan sel sentroasiner = pankreas.",
  "diskriminator": "letak bengkak + letak muara menunjuk kelenjarnya.",
  "level": "hard"
 },
 {
  "n": 60,
  "modul": "Histologi · Hepar – Asinus dan Aliran",
  "q": "Menurut bagan suplai darah hepar di slide, urutan aliran arteri adalah…",
  "opsi": [
   "A. hepatica → v. sentralis → sinusoid → v. hepatica",
   "A. hepatica → sinusoid → a. interlobularis → v. porta",
   "A. interlobularis → a. hepatica → kanalikuli biliferus",
   "A. hepatica → a. interlobularis → saluran porta/sinusoid",
   "A. hepatica → celah Disse → duktus Hering → v. sentralis lobulus"
  ],
  "kunciIndex": 3,
  "kunci": "A. hepatica → a. interlobularis → saluran porta/sinusoid",
  "rationale": "Slide suplai darah: aliran vena v. porta → sinusoid → v. sentralis → v. hepatica → v. cava inferior; aliran arteri a. hepatica → a. interlobularis → struktur saluran porta/sinusoid. Darah arteri dan vena porta bercampur di sinusoid, lalu keluar lewat v. sentralis.  —  **Diskriminator:** arteri dan porta masuk dari tepi (kanalis porta), bertemu di sinusoid.",
  "grup": "Hepar – Asinus dan Aliran",
  "bahas": "Slide suplai darah: aliran vena v. porta → sinusoid → v. sentralis → v. hepatica → v. cava inferior; aliran arteri a. hepatica → a. interlobularis → struktur saluran porta/sinusoid. Darah arteri dan vena porta bercampur di sinusoid, lalu keluar lewat v. sentralis.",
  "diskriminator": "arteri dan porta masuk dari tepi (kanalis porta), bertemu di sinusoid.",
  "level": "medium"
 },
 {
  "n": 61,
  "modul": "Histologi · Hepar – Asinus dan Aliran",
  "q": "Pada skema slide, \"portal lobule\" digambarkan sebagai segitiga. Pusat dan sudut segitiga itu adalah…",
  "opsi": [
   "Pusat vena sentralis; sudut tiga kanalis porta",
   "Pusat vena sentralis; sudut enam kanalis porta",
   "Pusat duktus Hering; sudut tiga sinusoid besar",
   "Pusat arteri hepatica; sudut dua vena sentralis",
   "Pusat kanalis porta; sudut tiga vena sentralis"
  ],
  "kunciIndex": 4,
  "kunci": "Pusat kanalis porta; sudut tiga vena sentralis",
  "rationale": "Skema slide (liver lobule, portal lobule, asinus): lobulus klasik heksagonal berpusat v. sentralis dengan kanalis porta di sudut; lobulus porta segitiga berpusat kanalis porta dengan tiga v. sentralis di sudutnya, menekankan fungsi eksokrin karena empedu mengalir ke duktus di pusatnya (literatur). Asinus hepar berbentuk belah ketupat.  —  **Diskriminator:** lobulus klasik = arah darah (pusat v. sentralis); lobulus porta = arah empedu (pusat duktus).",
  "grup": "Hepar – Asinus dan Aliran",
  "bahas": "Skema slide (liver lobule, portal lobule, asinus): lobulus klasik heksagonal berpusat v. sentralis dengan kanalis porta di sudut; lobulus porta segitiga berpusat kanalis porta dengan tiga v. sentralis di sudutnya, menekankan fungsi eksokrin karena empedu mengalir ke duktus di pusatnya (literatur). Asinus hepar berbentuk belah ketupat.",
  "diskriminator": "lobulus klasik = arah darah (pusat v. sentralis); lobulus porta = arah empedu (pusat duktus).",
  "level": "medium"
 },
 {
  "n": 62,
  "modul": "Histologi · Hepar – Asinus dan Aliran",
  "q": "Pada asinus hepar (zona I–III pada skema slide), zona I adalah daerah yang…",
  "opsi": [
   "Paling dekat cabang pembuluh porta, darah paling kaya O2",
   "Paling dekat vena sentralis, darah paling miskin O2",
   "Terletak di tengah antara kanalis porta dan v. sentralis",
   "Terletak di bawah kapsula Glisson, tanpa sinusoid",
   "Mengelilingi duktus Hering, khusus berisi sel Kupffer"
  ],
  "kunciIndex": 0,
  "kunci": "Paling dekat cabang pembuluh porta, darah paling kaya O2",
  "rationale": "Skema slide asinus: zona I, II, III berderet dari sumbu pembuluh interlobular (antara dua kanalis porta) ke arah v. sentralis. Zona I menerima darah pertama (paling kaya O2 dan nutrien), sejajar dengan \"zone of permanent function\" pada slide; zona III dekat v. sentralis paling miskin O2; zona II intermediat.  —  **Diskriminator:** nomor zona naik = makin jauh dari arteriol = O2 makin rendah.",
  "grup": "Hepar – Asinus dan Aliran",
  "bahas": "Skema slide asinus: zona I, II, III berderet dari sumbu pembuluh interlobular (antara dua kanalis porta) ke arah v. sentralis. Zona I menerima darah pertama (paling kaya O2 dan nutrien), sejajar dengan \"zone of permanent function\" pada slide; zona III dekat v. sentralis paling miskin O2; zona II intermediat.",
  "diskriminator": "nomor zona naik = makin jauh dari arteriol = O2 makin rendah.",
  "level": "medium"
 },
 {
  "n": 63,
  "modul": "Histologi · Hepar – Asinus dan Aliran",
  "q": "Seorang mahasiswa menggambar lobulus hepar klasik. Pernyataan tentang arah aliran yang benar adalah…",
  "opsi": [
   "Darah dan empedu sama-sama mengalir dari tepi ke arah vena sentralis",
   "Darah mengalir dari vena sentralis ke tepi, empedu dari tepi ke tengah",
   "Darah mengalir dari tepi ke vena sentralis, empedu dari tengah ke tepi",
   "Darah dan empedu sama-sama mengalir dari vena sentralis ke arah tepi",
   "Darah mengalir di kanalikuli biliferus, empedu mengalir di sinusoid"
  ],
  "kunciIndex": 2,
  "kunci": "Darah mengalir dari tepi ke vena sentralis, empedu dari tengah ke tepi",
  "rationale": "Slide: aliran vena v. porta (kanalis porta, di tepi) → sinusoid → v. sentralis (pusat); kapiler empedu: empedu mengalir dari tengah lobulus ke tepi → duktus Hering → duktus biliaris di trigonum porta. Kedua aliran berlawanan arah dan tidak bercampur karena kanalikuli hanya celah antar-hepatosit, terpisah dari sinusoid.  —  **Diskriminator:** darah masuk ke pusat, empedu keluar ke tepi.",
  "grup": "Hepar – Asinus dan Aliran",
  "bahas": "Slide: aliran vena v. porta (kanalis porta, di tepi) → sinusoid → v. sentralis (pusat); kapiler empedu: empedu mengalir dari tengah lobulus ke tepi → duktus Hering → duktus biliaris di trigonum porta. Kedua aliran berlawanan arah dan tidak bercampur karena kanalikuli hanya celah antar-hepatosit, terpisah dari sinusoid.",
  "diskriminator": "darah masuk ke pusat, empedu keluar ke tepi.",
  "level": "hard"
 },
 {
  "n": 64,
  "modul": "Histologi · Hepar – Asinus dan Aliran",
  "q": "Seorang pria dengan gagal jantung kanan kronis mengalami kongesti hepar. Biopsi menunjukkan nekrosis hepatosit paling berat di sekitar vena sentralis. Daerah ini menurut skema asinus pada slide adalah…",
  "opsi": [
   "Zona I, pertama menerima darah dan paling kaya O2",
   "Zona II, intermediat antara porta dan v. sentralis",
   "Kanalis porta yang berisi trias Kiernan dan jaringan ikat",
   "Zona III, terakhir menerima darah dan paling miskin O2",
   "Kapsula Glisson di permukaan hepar, jauh dari sinusoid"
  ],
  "kunciIndex": 3,
  "kunci": "Zona III, terakhir menerima darah dan paling miskin O2",
  "rationale": "Skema slide asinus: zona I dekat cabang porta, zona III dekat v. sentralis. Saat mencapai zona III, darah sudah kehilangan sebagian besar O2; pada gagal jantung kanan tekanan v. hepatica dan v. sentralis naik sehingga zona III paling terbendung dan hipoksik → nekrosis sentrilobular (literatur, \"nutmeg liver\"). **Catatan:** zona sentrilobular ini pada slide bernama \"zone of permanent response\" (terminologi lama: permanent repose).  —  **Diskriminator:** lesi hipoksik/kongestif = sentrilobular (zona III).",
  "grup": "Hepar – Asinus dan Aliran",
  "bahas": "Skema slide asinus: zona I dekat cabang porta, zona III dekat v. sentralis. Saat mencapai zona III, darah sudah kehilangan sebagian besar O2; pada gagal jantung kanan tekanan v. hepatica dan v. sentralis naik sehingga zona III paling terbendung dan hipoksik → nekrosis sentrilobular (literatur, \"nutmeg liver\"). **Catatan:** zona sentrilobular ini pada slide bernama \"zone of permanent response\" (terminologi lama: permanent repose).",
  "diskriminator": "lesi hipoksik/kongestif = sentrilobular (zona III).",
  "level": "hard"
 },
 {
  "n": 65,
  "modul": "Histologi · Hepar",
  "q": "Seekor tikus disuntik tinta India intravena, lalu heparnya dipotong dan diwarnai HE. Sel yang sitoplasmanya penuh partikel hitam adalah…",
  "opsi": [
   "Sel endotel yang melapisi dinding sinusoid",
   "Hepatosit pada lempeng sel hepar",
   "Sel epitel kuboid duktus biliaris porta",
   "Sel di celah Disse antara endotel dan hepatosit",
   "Sel Kupffer stelata di dinding sinusoid"
  ],
  "kunciIndex": 4,
  "kunci": "Sel Kupffer stelata di dinding sinusoid",
  "rationale": "Slide sel Kupffer: sel fagositik, bentuk stelata (lebih besar dari endotel), nukleus besar, tercat dengan lithium carmine, trypan blue, tinta India; gambar slide memperlihatkan sel bintang Kupffer dipenuhi partikel karbon. Endotel sinusoid tidak fagositik, \"tidak menyerap perak nitrat\", intinya kecil, padat, gelap.  —  **Diskriminator:** menelan partikel pewarna vital = makrofag (Kupffer).",
  "grup": "Hepar",
  "bahas": "Slide sel Kupffer: sel fagositik, bentuk stelata (lebih besar dari endotel), nukleus besar, tercat dengan lithium carmine, trypan blue, tinta India; gambar slide memperlihatkan sel bintang Kupffer dipenuhi partikel karbon. Endotel sinusoid tidak fagositik, \"tidak menyerap perak nitrat\", intinya kecil, padat, gelap.",
  "diskriminator": "menelan partikel pewarna vital = makrofag (Kupffer).",
  "level": "medium"
 },
 {
  "n": 66,
  "modul": "Histologi · Hepar",
  "q": "Pada sirosis hepar (literatur), jaringan fibrosis terutama berasal dari sel yang teraktivasi dan menghasilkan kolagen di ruang antara endotel sinusoid dan hepatosit. Ruang dan sel tersebut adalah…",
  "opsi": [
   "Celah Disse; sel stelata hepar (sel Ito)",
   "Celah Disse; sel Kupffer yang fagositik",
   "Kanalikuli biliferus; sel stelata hepar",
   "Kanalis porta; sel epitel duktus biliaris",
   "Lumen sinusoid; sel endotel bertingkap"
  ],
  "kunciIndex": 0,
  "kunci": "Celah Disse; sel stelata hepar (sel Ito)",
  "rationale": "Slide: celah Disse memisahkan endotel sinusoid dari hepatosit dan menjadi ruang pengumpul cairan limfe yang dihasilkan hepatosit. Sel stelata hepar (sel Ito, penyimpan vitamin A) berada di celah Disse; bila teraktivasi menjadi miofibroblas penghasil kolagen sehingga terjadi fibrosis (literatur; sel Ito tidak dibahas di slide). Sel Kupffer berada di dinding sinusoid dan fagositik; kanalikuli biliferus adalah celah antar-hepatosit berisi empedu.  —  **Diskriminator:** fibrosis hepar = sel Ito di celah Disse; fagositosis = Kupffer di sinusoid.",
  "grup": "Hepar",
  "bahas": "Slide: celah Disse memisahkan endotel sinusoid dari hepatosit dan menjadi ruang pengumpul cairan limfe yang dihasilkan hepatosit. Sel stelata hepar (sel Ito, penyimpan vitamin A) berada di celah Disse; bila teraktivasi menjadi miofibroblas penghasil kolagen sehingga terjadi fibrosis (literatur; sel Ito tidak dibahas di slide). Sel Kupffer berada di dinding sinusoid dan fagositik; kanalikuli biliferus adalah celah antar-hepatosit berisi empedu.",
  "diskriminator": "fibrosis hepar = sel Ito di celah Disse; fagositosis = Kupffer di sinusoid.",
  "level": "hard"
 },
 {
  "n": 67,
  "modul": "Histologi · Hepar",
  "q": "Pasien sirosis lanjut mengalami edema tungkai dan asites akibat albumin serum rendah. Menurut pembagian fungsi hepar di slide, fungsi yang terganggu termasuk kategori…",
  "opsi": [
   "Kelenjar eksokrin: sekresi asam dan pigmen empedu",
   "Kelenjar endokrin: sintesis protein",
   "Penyimpan metabolit: lemak, glikogen, vitamin",
   "Fungsi lain: detoksifikasi dan fagositosis",
   "Kelenjar eksokrin: enzim pencernaan ke duodenum"
  ],
  "kunciIndex": 1,
  "kunci": "Kelenjar endokrin: sintesis protein",
  "rationale": "Slide fungsi hepar: sebagai kelenjar endokrin → sintesis protein; sebagai kelenjar eksokrin → sekresi asam dan pigmen empedu yang diekskresikan bersama feses; menyimpan metabolit lemak, glikogen, vitamin, enzim, hormon; fungsi lain detoksifikasi, inaktivasi, fagositosis. Albumin disintesis hepatosit dan dilepas ke darah, jadi masuk kategori endokrin versi slide (literatur: hipoalbuminemia → tekanan onkotik turun → edema, asites). Enzim pencernaan ke duodenum adalah fungsi pankreas.  —  **Diskriminator:** produk ke darah = endokrin; produk ke saluran (empedu) = eksokrin.",
  "grup": "Hepar",
  "bahas": "Slide fungsi hepar: sebagai kelenjar endokrin → sintesis protein; sebagai kelenjar eksokrin → sekresi asam dan pigmen empedu yang diekskresikan bersama feses; menyimpan metabolit lemak, glikogen, vitamin, enzim, hormon; fungsi lain detoksifikasi, inaktivasi, fagositosis. Albumin disintesis hepatosit dan dilepas ke darah, jadi masuk kategori endokrin versi slide (literatur: hipoalbuminemia → tekanan onkotik turun → edema, asites). Enzim pencernaan ke duodenum adalah fungsi pankreas.",
  "diskriminator": "produk ke darah = endokrin; produk ke saluran (empedu) = eksokrin.",
  "level": "hard"
 },
 {
  "n": 68,
  "modul": "Histologi · Vesica Fellea",
  "q": "Lapisan epitel pada tunica mucosa vesica fellea adalah…",
  "opsi": [
   "Kolumner berlapis semu (pseudokompleks)",
   "Kuboid selapis",
   "Kolumner selapis tanpa sel goblet",
   "Skuamosa berlapis (kompleks)",
   "Kolumner selapis dengan banyak sel goblet"
  ],
  "kunciIndex": 2,
  "kunci": "Kolumner selapis tanpa sel goblet",
  "rationale": "**[UB asli · UB 1.3 #60]** Slide tunica mucosa vesica fellea: berlipat (rugae) seperti sarang tawon, epitel permukaan kolumner simpleks. Sel goblet melimpah adalah ciri usus, bukan vesica fellea; kolumner berlapis semu adalah epitel saluran napas. Opsi naskah asli \"pseudokompleks\" dan \"pseudokolumner\" bermakna sama sehingga dirapikan menjadi satu.  —  **Diskriminator:** vesica fellea = kolumner selapis absorptif TANPA goblet.",
  "grup": "Vesica Fellea",
  "bahas": "**[UB asli · UB 1.3 #60]** Slide tunica mucosa vesica fellea: berlipat (rugae) seperti sarang tawon, epitel permukaan kolumner simpleks. Sel goblet melimpah adalah ciri usus, bukan vesica fellea; kolumner berlapis semu adalah epitel saluran napas. Opsi naskah asli \"pseudokompleks\" dan \"pseudokolumner\" bermakna sama sehingga dirapikan menjadi satu.",
  "diskriminator": "vesica fellea = kolumner selapis absorptif TANPA goblet.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #60"
 },
 {
  "n": 69,
  "modul": "Histologi · Vesica Fellea",
  "q": "Bagian dari vesica fellea yang tidak pernah berhubungan dengan lumen vesica fellea adalah…",
  "opsi": [
   "Duktus Bartholin",
   "Duktus Stensen",
   "Duktus Rivinus",
   "Duktus Luschka",
   "Duktus Wharton"
  ],
  "kunciIndex": 3,
  "kunci": "Duktus Luschka",
  "rationale": "**[UB asli · UB 1.3 #61]** Slide tunica serosa: duktus dari Luschka mirip duktus, beberapa berhubungan dengan duktus biliferus, tetapi tidak pernah berhubungan dengan lumen vesica fellea. Duktus lain adalah saluran kelenjar saliva (Stensen parotis, Wharton submandibularis, Bartholin dan Rivinus sublingualis).  —  **Diskriminator:** Luschka = di serosa, terhubung ke duktus empedu, bukan ke lumen.",
  "grup": "Vesica Fellea",
  "bahas": "**[UB asli · UB 1.3 #61]** Slide tunica serosa: duktus dari Luschka mirip duktus, beberapa berhubungan dengan duktus biliferus, tetapi tidak pernah berhubungan dengan lumen vesica fellea. Duktus lain adalah saluran kelenjar saliva (Stensen parotis, Wharton submandibularis, Bartholin dan Rivinus sublingualis).",
  "diskriminator": "Luschka = di serosa, terhubung ke duktus empedu, bukan ke lumen.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #61"
 },
 {
  "n": 70,
  "modul": "Histologi · Vesica Fellea",
  "q": "Empedu di vesica fellea jauh lebih pekat daripada empedu hepar. Menurut slide, hal ini terjadi karena…",
  "opsi": [
   "Sel goblet mukosa mensekresi mukus yang mengentalkan",
   "Tunica muskularis memeras air keluar lewat serosa",
   "Duktus Luschka mengalirkan air kembali ke hepar",
   "Sinus Rokitansky-Aschoff menampung pigmen empedu",
   "Epitel mukosa mereabsorpsi air dan garam mineral"
  ],
  "kunciIndex": 4,
  "kunci": "Epitel mukosa mereabsorpsi air dan garam mineral",
  "rationale": "Slide: vesica fellea berfungsi sebagai penimbun cairan empedu yang dihasilkan hepar, kemudian memekatkannya dengan mereabsorpsi air dan garam mineralnya. Epitel kolumner simpleks bermikrovili mengangkut Na+ secara aktif dan air mengikutinya (literatur). Vesica fellea tidak bersel goblet; sinus Rokitansky-Aschoff adalah perubahan patologis.  —  **Diskriminator:** pemekatan = absorpsi oleh epitel, bukan sekresi.",
  "grup": "Vesica Fellea",
  "bahas": "Slide: vesica fellea berfungsi sebagai penimbun cairan empedu yang dihasilkan hepar, kemudian memekatkannya dengan mereabsorpsi air dan garam mineralnya. Epitel kolumner simpleks bermikrovili mengangkut Na+ secara aktif dan air mengikutinya (literatur). Vesica fellea tidak bersel goblet; sinus Rokitansky-Aschoff adalah perubahan patologis.",
  "diskriminator": "pemekatan = absorpsi oleh epitel, bukan sekresi.",
  "level": "medium"
 },
 {
  "n": 71,
  "modul": "Histologi · Vesica Fellea",
  "q": "Preparat organ berongga: mukosa berlipat tinggi dilapisi epitel kolumner selapis tanpa sel goblet, tanpa muscularis mucosae dan tanpa submukosa, lalu lapisan otot polos diselingi jaringan elastis, terluar serosa. Organ ini adalah…",
  "opsi": [
   "Vesica fellea",
   "Duodenum",
   "Intestinum crassum",
   "Gaster pars pylorica",
   "Duktus choledochus"
  ],
  "kunciIndex": 0,
  "kunci": "Vesica fellea",
  "rationale": "Slide vesica fellea: dinding terdiri atas tunika mukosa, muskularis, serosa/adventitia (tanpa submukosa); mukosa membentuk rugae seperti sarang tawon, epitel kolumner simpleks; otot polos diselingi jaringan pengikat elastis. Duodenum dan crassum mempunyai sel goblet, muscularis mucosae, dan submukosa; gaster mempunyai foveola dan kelenjar; duktus choledochus tidak berlipat setinggi itu.  —  **Diskriminator:** mukosa langsung menempel otot (tanpa submukosa) + tanpa goblet = vesica fellea.",
  "grup": "Vesica Fellea",
  "bahas": "Slide vesica fellea: dinding terdiri atas tunika mukosa, muskularis, serosa/adventitia (tanpa submukosa); mukosa membentuk rugae seperti sarang tawon, epitel kolumner simpleks; otot polos diselingi jaringan pengikat elastis. Duodenum dan crassum mempunyai sel goblet, muscularis mucosae, dan submukosa; gaster mempunyai foveola dan kelenjar; duktus choledochus tidak berlipat setinggi itu.",
  "diskriminator": "mukosa langsung menempel otot (tanpa submukosa) + tanpa goblet = vesica fellea.",
  "level": "hard"
 },
 {
  "n": 72,
  "modul": "Histologi · Vesica Fellea",
  "q": "Seorang wanita 50 tahun dengan riwayat kolesistitis kronis dan batu empedu menjalani kolesistektomi. Pada preparat tampak kantung-kantung mukosa yang menembus ke dalam lapisan otot. Struktur ini adalah…",
  "opsi": [
   "Duktus Luschka yang bermuara ke lumen vesica fellea",
   "Sinus Rokitansky-Aschoff akibat overdistensi kronis",
   "Kripte Lieberkühn yang memanjang hingga lapisan otot",
   "Kelenjar Brunner mukous di dalam lapisan submukosa",
   "Rugae normal sarang tawon saat kandung empedu kosong"
  ],
  "kunciIndex": 1,
  "kunci": "Sinus Rokitansky-Aschoff akibat overdistensi kronis",
  "rationale": "Slide: sinus Rokitansky-Aschoff = kantung/lekukan mukosa sebagai perubahan patologis pada dinding, mungkin karena overdistensi pada dinding yang lemah dan berlangsung lama. Duktus Luschka justru tidak pernah berhubungan dengan lumen; vesica fellea tidak mempunyai kripte Lieberkühn maupun kelenjar Brunner; rugae normal tidak menembus otot.  —  **Diskriminator:** kantung mukosa menembus otot = Rokitansky-Aschoff (patologis); saluran di serosa = Luschka.",
  "grup": "Vesica Fellea",
  "bahas": "Slide: sinus Rokitansky-Aschoff = kantung/lekukan mukosa sebagai perubahan patologis pada dinding, mungkin karena overdistensi pada dinding yang lemah dan berlangsung lama. Duktus Luschka justru tidak pernah berhubungan dengan lumen; vesica fellea tidak mempunyai kripte Lieberkühn maupun kelenjar Brunner; rugae normal tidak menembus otot.",
  "diskriminator": "kantung mukosa menembus otot = Rokitansky-Aschoff (patologis); saluran di serosa = Luschka.",
  "level": "hard"
 },
 {
  "n": 73,
  "modul": "Histologi · Vesica Fellea",
  "q": "Batu menyumbat duktus cysticus. Dibandingkan sumbatan di duktus choledochus, akibat yang lebih mungkin adalah…",
  "opsi": [
   "Ikterus obstruktif karena empedu hepar tidak dapat ke duodenum",
   "Vesica fellea mengecil karena hepar berhenti memproduksi empedu",
   "Vesica fellea membesar, empedu hepar tetap mengalir ke duodenum",
   "Kanalikuli biliferus pecah karena empedu berbalik ke sinusoid",
   "Pankreatitis karena muara bersama di papilla duodeni tertutup"
  ],
  "kunciIndex": 2,
  "kunci": "Vesica fellea membesar, empedu hepar tetap mengalir ke duodenum",
  "rationale": "Slide saluran empedu di luar hepar: duktus hepatikus, cysticus, choledochus. Duktus cysticus hanya menghubungkan vesica fellea; duktus hepatikus + cysticus bergabung menjadi choledochus ke duodenum. Sumbatan cysticus menahan empedu di vesica fellea, tetapi empedu hepar masih lewat hepatikus → choledochus → duodenum, sehingga ikterus obstruktif dan pankreatitis bilier tidak khas; keduanya ciri sumbatan choledochus/papilla (literatur).  —  **Diskriminator:** ikterus obstruktif butuh sumbatan di hilir pertemuan (choledochus), bukan di cabang (cysticus).",
  "grup": "Vesica Fellea",
  "bahas": "Slide saluran empedu di luar hepar: duktus hepatikus, cysticus, choledochus. Duktus cysticus hanya menghubungkan vesica fellea; duktus hepatikus + cysticus bergabung menjadi choledochus ke duodenum. Sumbatan cysticus menahan empedu di vesica fellea, tetapi empedu hepar masih lewat hepatikus → choledochus → duodenum, sehingga ikterus obstruktif dan pankreatitis bilier tidak khas; keduanya ciri sumbatan choledochus/papilla (literatur).",
  "diskriminator": "ikterus obstruktif butuh sumbatan di hilir pertemuan (choledochus), bukan di cabang (cysticus).",
  "level": "hard"
 },
 {
  "n": 74,
  "modul": "Histologi · Pankreas",
  "q": "Sel beta pada pulau Langerhans pankreas menyusun sekitar berapa persen sel pulau?",
  "opsi": [
   "40–50 %",
   "30–40 %",
   "15–20 %",
   "60–80 %",
   "5–10 %"
  ],
  "kunciIndex": 3,
  "kunci": "60–80 %",
  "rationale": "**[UB asli · UB 1.3 #29]** Sel beta adalah sel terbanyak pulau Langerhans (literatur Junqueira: ±70 %; sel alpha ±20 %, delta 5–10 %, PP sedikit). **Catatan:** angka persentase tidak tercantum pada berkas slide dr. Lies sesi ini (slide hanya menyebut sel alpha, beta, delta, gama dan pewarnaannya); kunci kating 60–80 % sesuai literatur. Opsi naskah \"50–70 %\" tumpang tindih dengan kunci sehingga diganti, begitu pula \"10–20 %\" diganti angka sel delta.  —  **Diskriminator:** beta mayoritas (±3/4), alpha ±1/5, delta kecil.",
  "grup": "Pankreas",
  "bahas": "**[UB asli · UB 1.3 #29]** Sel beta adalah sel terbanyak pulau Langerhans (literatur Junqueira: ±70 %; sel alpha ±20 %, delta 5–10 %, PP sedikit). **Catatan:** angka persentase tidak tercantum pada berkas slide dr. Lies sesi ini (slide hanya menyebut sel alpha, beta, delta, gama dan pewarnaannya); kunci kating 60–80 % sesuai literatur. Opsi naskah \"50–70 %\" tumpang tindih dengan kunci sehingga diganti, begitu pula \"10–20 %\" diganti angka sel delta.",
  "diskriminator": "beta mayoritas (±3/4), alpha ±1/5, delta kecil.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #29"
 },
 {
  "n": 75,
  "modul": "Histologi · Pankreas",
  "q": "Pada asinus pankreas eksokrin, letak inti dan granula zimogen sel asinar menurut slide dan gambarnya adalah…",
  "opsi": [
   "Inti pipih terdesak ke basal; musigen pucat di apikal",
   "Inti sferis di apikal; granula zimogen di bagian basal",
   "Inti di tengah sel; granula zimogen tersebar merata",
   "Inti pipih di apikal; butir glikogen di bagian basal",
   "Inti sferis agak ke basal; granula zimogen di apikal"
  ],
  "kunciIndex": 4,
  "kunci": "Inti sferis agak ke basal; granula zimogen di apikal",
  "rationale": "Slide kelenjar eksokrin pankreas: pars sekretorius — sel sentroasiner, nukleus sel kelenjar sferis, letak agak ke basal; skema slide menggambar granula zimogen di apikal sel asinar dekat lumen. Basal sel basofil (RE kasar), apikal eosinofil bergranula (literatur). Inti pipih basal + musigen pucat = sel mukous kelenjar saliva.  —  **Diskriminator:** sel zimogenik: produk di apikal (dekat lumen), mesin sintesis di basal.",
  "grup": "Pankreas",
  "bahas": "Slide kelenjar eksokrin pankreas: pars sekretorius — sel sentroasiner, nukleus sel kelenjar sferis, letak agak ke basal; skema slide menggambar granula zimogen di apikal sel asinar dekat lumen. Basal sel basofil (RE kasar), apikal eosinofil bergranula (literatur). Inti pipih basal + musigen pucat = sel mukous kelenjar saliva.",
  "diskriminator": "sel zimogenik: produk di apikal (dekat lumen), mesin sintesis di basal.",
  "level": "medium"
 },
 {
  "n": 76,
  "modul": "Histologi · Pankreas",
  "q": "Slide menyebut hormon pulau Langerhans: insulin, glukagon, gastrin, dan mencantumkan sel delta tanpa keterangan. Menurut buku histologi baku, hormon utama sel delta adalah…",
  "opsi": [
   "Somatostatin",
   "Gastrin",
   "Polipeptida pankreas",
   "Insulin",
   "Glukagon"
  ],
  "kunciIndex": 0,
  "kunci": "Somatostatin",
  "rationale": "Literatur (Junqueira): sel alpha → glukagon, sel beta → insulin, sel delta → somatostatin, sel PP (gama/F) → polipeptida pankreas. Tabel kuliah histologi GIT juga menulis D – somatostatin – menghambat sekresi endokrin, eksokrin, neurotransmiter. **Catatan:** slide mencantumkan gastrin sebagai hormon pulau Langerhans; pada orang dewasa gastrin bukan hormon utama pulau (sel G terutama di pilorus menurut tabel kuliah GIT; gastrin pulau hanya bermakna pada masa fetal atau gastrinoma, literatur).  —  **Diskriminator:** D = somatostatin di mana pun (lambung, usus, pankreas).",
  "grup": "Pankreas",
  "bahas": "Literatur (Junqueira): sel alpha → glukagon, sel beta → insulin, sel delta → somatostatin, sel PP (gama/F) → polipeptida pankreas. Tabel kuliah histologi GIT juga menulis D – somatostatin – menghambat sekresi endokrin, eksokrin, neurotransmiter. **Catatan:** slide mencantumkan gastrin sebagai hormon pulau Langerhans; pada orang dewasa gastrin bukan hormon utama pulau (sel G terutama di pilorus menurut tabel kuliah GIT; gastrin pulau hanya bermakna pada masa fetal atau gastrinoma, literatur).",
  "diskriminator": "D = somatostatin di mana pun (lambung, usus, pankreas).",
  "level": "medium"
 },
 {
  "n": 77,
  "modul": "Histologi · Pankreas",
  "q": "Pada gambar pankreas di slide, tampak struktur bulat berlapis-lapis seperti irisan bawang di jaringan ikat interlobular (berlabel Pacinian corpuscle). Struktur ini adalah…",
  "opsi": [
   "Pulau Langerhans yang terpotong melintang di lobulus",
   "Reseptor tekanan berkapsul lamel (korpuskel Pacini)",
   "Duktus interlobular berepitel kuboid dan jaringan ikat",
   "Asinus serous dengan sel sentroasiner",
   "Sel mioepitel yang memeluk asinus pankreas"
  ],
  "kunciIndex": 1,
  "kunci": "Reseptor tekanan berkapsul lamel (korpuskel Pacini)",
  "rationale": "Gambar slide pankreas (label: interlobular connective tissue, pancreatic islet, centroacinar cell, Pacinian corpuscle, intercalated duct) memperlihatkan korpuskel Pacini di jaringan ikat interlobular: ujung saraf yang dibungkus lamel konsentris, reseptor tekanan dan getaran (literatur). Pulau Langerhans tampak sebagai kelompok sel pucat tanpa saluran, bukan lamel konsentris.  —  **Diskriminator:** lamel konsentris seperti bawang = Pacini; kelompok sel pucat = pulau.",
  "grup": "Pankreas",
  "bahas": "Gambar slide pankreas (label: interlobular connective tissue, pancreatic islet, centroacinar cell, Pacinian corpuscle, intercalated duct) memperlihatkan korpuskel Pacini di jaringan ikat interlobular: ujung saraf yang dibungkus lamel konsentris, reseptor tekanan dan getaran (literatur). Pulau Langerhans tampak sebagai kelompok sel pucat tanpa saluran, bukan lamel konsentris.",
  "diskriminator": "lamel konsentris seperti bawang = Pacini; kelompok sel pucat = pulau.",
  "level": "medium"
 },
 {
  "n": 78,
  "modul": "Histologi · Pankreas",
  "q": "Seorang anak 10 tahun menderita diabetes melitus tipe 1 autoimun. Sel pulau Langerhans yang dirusak, menurut ciri pewarnaan pada slide, adalah sel…",
  "opsi": [
   "Alpha, granulanya asidofil",
   "Beta, granulanya asidofil",
   "Beta, granulanya basofil",
   "Alpha, granulanya basofil",
   "Delta, tanpa keterangan warna"
  ],
  "kunciIndex": 2,
  "kunci": "Beta, granulanya basofil",
  "rationale": "DM tipe 1 = destruksi autoimun sel beta penghasil insulin (literatur). Slide: sel alpha asidofil, sel beta basofil; delta dan gama tanpa keterangan; hormon beta → insulin, alpha → glukagon. Sel beta juga paling banyak (±60–80 %), sehingga pulau pasien tampak mengecil dan didominasi sel alpha.  —  **Diskriminator:** beta = basofil = insulin.",
  "grup": "Pankreas",
  "bahas": "DM tipe 1 = destruksi autoimun sel beta penghasil insulin (literatur). Slide: sel alpha asidofil, sel beta basofil; delta dan gama tanpa keterangan; hormon beta → insulin, alpha → glukagon. Sel beta juga paling banyak (±60–80 %), sehingga pulau pasien tampak mengecil dan didominasi sel alpha.",
  "diskriminator": "beta = basofil = insulin.",
  "level": "hard"
 },
 {
  "n": 79,
  "modul": "Histologi · Pankreas",
  "q": "Pankreas eksokrin menghasilkan tripsin dan kimotripsin (slide), tetapi pada orang sehat tidak mencerna jaringannya sendiri. Penjelasan yang tepat adalah…",
  "opsi": [
   "Enzim disekresi aktif tetapi dinetralkan bikarbonat sel sentroasiner",
   "Enzim disimpan di pulau Langerhans yang tidak mempunyai saluran",
   "Enzim hanya dihasilkan saat puasa ketika sel Mo melepas motilin",
   "Enzim disekresi sebagai zimogen inaktif dan baru aktif di duodenum",
   "Asinus dilapisi mukus tebal dari sel goblet di sekeliling lobulus"
  ],
  "kunciIndex": 3,
  "kunci": "Enzim disekresi sebagai zimogen inaktif dan baru aktif di duodenum",
  "rationale": "Slide: kelenjar eksokrin menghasilkan getah pencernaan (tripsin, kimotripsin, karboksipeptidase, amilase, lipase) yang disalurkan lewat kanalikuli sekretoris ke duodenum. Protease disimpan dalam granula zimogen sebagai prekursor inaktif (tripsinogen, kimotripsinogen) dan baru diaktifkan enteropeptidase di duodenum (literatur); aktivasi dini di dalam pankreas mendasari pankreatitis akut. Pulau Langerhans tidak menghasilkan enzim; pankreas tidak bersel goblet.  —  **Diskriminator:** granula zimogen = enzim yang belum aktif.",
  "grup": "Pankreas",
  "bahas": "Slide: kelenjar eksokrin menghasilkan getah pencernaan (tripsin, kimotripsin, karboksipeptidase, amilase, lipase) yang disalurkan lewat kanalikuli sekretoris ke duodenum. Protease disimpan dalam granula zimogen sebagai prekursor inaktif (tripsinogen, kimotripsinogen) dan baru diaktifkan enteropeptidase di duodenum (literatur); aktivasi dini di dalam pankreas mendasari pankreatitis akut. Pulau Langerhans tidak menghasilkan enzim; pankreas tidak bersel goblet.",
  "diskriminator": "granula zimogen = enzim yang belum aktif.",
  "level": "hard"
 },
 {
  "n": 80,
  "modul": "Histologi · Pankreas",
  "q": "Setelah kimus asam masuk duodenum, sekretin dari sel S (kuliah histologi GIT) meningkatkan sekresi bikarbonat pankreas. Sel pankreas yang khas dan terutama melaksanakan sekresi bikarbonat ini adalah…",
  "opsi": [
   "Sel asinar penghasil granula zimogen berisi enzim",
   "Sel alpha pulau Langerhans yang asidofil",
   "Sel mioepitel pada saluran bercorak",
   "Sel beta pulau Langerhans yang basofil",
   "Sel sentroasiner dan sel duktus interkalatus"
  ],
  "kunciIndex": 4,
  "kunci": "Sel sentroasiner dan sel duktus interkalatus",
  "rationale": "Kuliah GIT: sel S duodenum mensekresi sekretin saat getah lambung masuk duodenum; sekretin terutama menaikkan sekresi ion bikarbonat pankreas. Slide pankreas: sel sentroasiner adalah ciri pars sekretorius pankreas, dan pankreas tidak mempunyai saluran bercorak. Sel sentroasiner = awal duktus interkalatus yang masuk ke dalam asinus; sel inilah yang mensekresi cairan kaya HCO3- (literatur). Sel asinar menghasilkan enzim (dirangsang CCK).  —  **Diskriminator:** sekretin → air + HCO3- (sel duktus/sentroasiner); CCK → enzim (sel asinar).",
  "grup": "Pankreas",
  "bahas": "Kuliah GIT: sel S duodenum mensekresi sekretin saat getah lambung masuk duodenum; sekretin terutama menaikkan sekresi ion bikarbonat pankreas. Slide pankreas: sel sentroasiner adalah ciri pars sekretorius pankreas, dan pankreas tidak mempunyai saluran bercorak. Sel sentroasiner = awal duktus interkalatus yang masuk ke dalam asinus; sel inilah yang mensekresi cairan kaya HCO3- (literatur). Sel asinar menghasilkan enzim (dirangsang CCK).",
  "diskriminator": "sekretin → air + HCO3- (sel duktus/sentroasiner); CCK → enzim (sel asinar).",
  "level": "hard"
 }
];
