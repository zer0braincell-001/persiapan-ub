/* Bank soal Blok 1.3 — MATERI DOSEN: Faal Sistem Pencernaan / Mekanika Saluran Pencernaan (Sinu Andhi Jusup, Lab. Fisiologi UNS), PDF 116 hlm.
   ±50 halaman hanya gambar (Guyton/Netter/McGraw-Hill) — dirender dan dibaca. Bukan naskah asli; kunci dari analisis.
   n 1–97 = bank dasar seluruh PDF; n 98–107 = butir UB asli topik mekanika, ditandai [UB asli · UB 1.3 #n]
   (#44, 47, 48, 50, 59, 62, 70, 81, 99, 101). Pendalaman topik absorpsi & pengaturan saraf–hormon ada di ub-1-3-dosen-absorpsi.
   Ditandai **Catatan:**: CCK "sel T" (baku: sel I, histologi dosen pun menulis sel I); "sel leher mukus (goblet cell)";
   kecepatan peristaltik "25 cm/dtk"; pH lambung 1,6–2,4 vs 1,5–2,5 (biokim); UB #44 pembahasan kating keliru soal bikarbonat
   lambung; UB #47 kating menulis LES "hilang" (yang hilang mekanisme katup); UB #70 tidak semua enzim pencernaan zimogen;
   UB #81 opsi "reflek enterik" diganti; UB #99 tanpa kunci di sumber + opsi kembar.
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }.
   Markup **tebal** saja (bukan HTML). Nomor n jangan diubah: progres localStorage dikunci per n. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-fisio"] = [
 {
  "n": 1,
  "modul": "Fisiologi · Dasar Motilitas & Persarafan",
  "q": "Otot polos GIT berfungsi sebagai sinsitium karena…",
  "opsi": [
   "Serat dihubungkan desmosom yang menyalurkan potensial aksi hanya ke arah anal secara berurutan",
   "Serat bergaris seperti otot rangka sehingga kontraksi serentak",
   "Serat bersambungan lewat gap junction sehingga potensial aksi menjalar cepat",
   "Tiap serat dipersarafi neuron motorik sendiri sehingga kontraksi seragam",
   "Serat hanya berkontraksi bila hormon GI beredar di darah"
  ],
  "kunciIndex": 2,
  "kunci": "Serat bersambungan lewat gap junction sehingga potensial aksi menjalar cepat",
  "rationale": "Kuliah: otot polos GIT secara fungsional sinsitium; tiap serat bersambungan lewat gap junction, sehingga potensial aksi di satu tempat segera menjalar ke segala arah.  —  **Diskriminator:** gap junction = kopling listrik → satu lembar otot bekerja bersama.",
  "grup": "Dasar Motilitas & Persarafan",
  "bahas": "Kuliah: otot polos GIT secara fungsional sinsitium; tiap serat bersambungan lewat gap junction, sehingga potensial aksi di satu tempat segera menjalar ke segala arah.",
  "diskriminator": "gap junction = kopling listrik → satu lembar otot bekerja bersama.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Fisiologi · Dasar Motilitas & Persarafan",
  "q": "Sel punca GI menurut kuliah adalah sel yang…",
  "opsi": [
   "Lambat membelah, menghasilkan HCl, terletak di leher kelenjar",
   "Tidak membelah, menyimpan glikogen, terletak di submukosa",
   "Sudah berdiferensiasi penuh, tidak membelah, tersebar di puncak vili",
   "Cepat membelah, belum berdiferensiasi, memproduksi epitel baru di kripte",
   "Cepat membelah, sudah berdiferensiasi, terletak di tunica serosa"
  ],
  "kunciIndex": 3,
  "kunci": "Cepat membelah, belum berdiferensiasi, memproduksi epitel baru di kripte",
  "rationale": "Kuliah: sel punca GI = sel yang cepat membelah dan tidak berdiferensiasi, terus-menerus membelah dan memproduksi epitel baru di kripte dan kelenjar lambung.  —  **Diskriminator:** punca = sumber pembaruan epitel; letaknya di kripte, bukan di permukaan.",
  "grup": "Dasar Motilitas & Persarafan",
  "bahas": "Kuliah: sel punca GI = sel yang cepat membelah dan tidak berdiferensiasi, terus-menerus membelah dan memproduksi epitel baru di kripte dan kelenjar lambung.",
  "diskriminator": "punca = sumber pembaruan epitel; letaknya di kripte, bukan di permukaan.",
  "level": "easy"
 },
 {
  "n": 3,
  "modul": "Fisiologi · Dasar Motilitas & Persarafan",
  "q": "Plexus submukosa (Meissner) terutama mengatur…",
  "opsi": [
   "Aktivitas motorik peristaltik, tonus sfingter, dan kontraksi lapisan sirkuler sepanjang saluran",
   "Refleks menelan dan peristaltik esofagus",
   "Tonus sfingter dan kontraksi lapisan otot sirkuler",
   "Sekresi intestinal, absorpsi lokal, kontraksi muskularis mukosa",
   "Kontraksi sfingter ani eksternus saat defekasi"
  ],
  "kunciIndex": 3,
  "kunci": "Sekresi intestinal, absorpsi lokal, kontraksi muskularis mukosa",
  "rationale": "Kuliah inervasi GIT: plexus submukosa/Meissner → pengaturan sekresi intestinal, absorpsi lokal, kontraksi muskularis mukosa; plexus mienterikus/Auerbach → aktivitas motorik.  —  **Diskriminator:** Meissner dekat mukosa → urusan mukosa (sekresi, absorpsi); Auerbach di antara otot → gerak.",
  "grup": "Dasar Motilitas & Persarafan",
  "bahas": "Kuliah inervasi GIT: plexus submukosa/Meissner → pengaturan sekresi intestinal, absorpsi lokal, kontraksi muskularis mukosa; plexus mienterikus/Auerbach → aktivitas motorik.",
  "diskriminator": "Meissner dekat mukosa → urusan mukosa (sekresi, absorpsi); Auerbach di antara otot → gerak.",
  "level": "easy"
 },
 {
  "n": 4,
  "modul": "Fisiologi · Dasar Motilitas & Persarafan",
  "q": "Persarafan simpatis GIT berasal dari medula spinalis segmen…",
  "opsi": [
   "S2–S4 saja",
   "C1–C8",
   "L3–S1",
   "Th5–L2",
   "Kranial dan sakral"
  ],
  "kunciIndex": 3,
  "kunci": "Th5–L2",
  "rationale": "Kuliah: ekstrinsik/otonom: parasimpatis kranial & sakral; simpatis medula spinalis Th5–L2.  —  **Diskriminator:** kraniosakral = parasimpatis; torakolumbal = simpatis.",
  "grup": "Dasar Motilitas & Persarafan",
  "bahas": "Kuliah: ekstrinsik/otonom: parasimpatis kranial & sakral; simpatis medula spinalis Th5–L2.",
  "diskriminator": "kraniosakral = parasimpatis; torakolumbal = simpatis.",
  "level": "easy"
 },
 {
  "n": 5,
  "modul": "Fisiologi · Dasar Motilitas & Persarafan",
  "q": "Kaidah umum otonom pada GIT adalah…",
  "opsi": [
   "Simpatis merangsang fungsi GIT, parasimpatis menghambat sekresi dan motilitas",
   "Keduanya merangsang",
   "Keduanya menghambat",
   "Simpatis merangsang, parasimpatis menghambat",
   "Parasimpatis merangsang fungsi GIT, simpatis menghambat"
  ],
  "kunciIndex": 4,
  "kunci": "Parasimpatis merangsang fungsi GIT, simpatis menghambat",
  "rationale": "Tabel kuliah (General Rule): parasympathetic → stimulates gastrointestinal function; sympathetic → inhibits.  —  **Diskriminator:** rest-and-digest = parasimpatis.",
  "grup": "Dasar Motilitas & Persarafan",
  "bahas": "Tabel kuliah (General Rule): parasympathetic → stimulates gastrointestinal function; sympathetic → inhibits.",
  "diskriminator": "rest-and-digest = parasimpatis.",
  "level": "easy"
 },
 {
  "n": 6,
  "modul": "Fisiologi · Dasar Motilitas & Persarafan",
  "q": "Menurut tabel kuliah, perangsangan simpatis pada sfingter GIT menyebabkan sfingter…",
  "opsi": [
   "Relaksasi",
   "Bersekresi",
   "Atrofi",
   "Berkontraksi",
   "Tidak berubah"
  ],
  "kunciIndex": 3,
  "kunci": "Berkontraksi",
  "rationale": "Tabel simpatis/parasimpatis: motilitas & tonus menurun oleh simpatis, tetapi sfingter berkontraksi (α1); parasimpatis merelaksasi sfingter dan meningkatkan motilitas.  —  **Diskriminator:** simpatis = 'tahan' isi usus: dinding diam, pintu ditutup.",
  "grup": "Dasar Motilitas & Persarafan",
  "bahas": "Tabel simpatis/parasimpatis: motilitas & tonus menurun oleh simpatis, tetapi sfingter berkontraksi (α1); parasimpatis merelaksasi sfingter dan meningkatkan motilitas.",
  "diskriminator": "simpatis = 'tahan' isi usus: dinding diam, pintu ditutup.",
  "level": "medium"
 },
 {
  "n": 7,
  "modul": "Fisiologi · Dasar Motilitas & Persarafan",
  "q": "Rasa takut dan nyeri menurut kuliah memengaruhi GIT melalui…",
  "opsi": [
   "Simpatis, sehingga dapat menimbulkan obstipasi",
   "Parasimpatis, sehingga aktivitas GIT meningkat dan timbul diare",
   "Hormon gastrin",
   "N. phrenicus",
   "Plexus Meissner langsung"
  ],
  "kunciIndex": 0,
  "kunci": "Simpatis, sehingga dapat menimbulkan obstipasi",
  "rationale": "Kuliah pengaruh SSP: nyeri, takut, excitement → simpatis → obstipasi; susah, kesal, cemas → parasimpatis → aktivitas GIT meningkat.  —  **Diskriminator:** takut = fight-or-flight = simpatis = usus melambat.",
  "grup": "Dasar Motilitas & Persarafan",
  "bahas": "Kuliah pengaruh SSP: nyeri, takut, excitement → simpatis → obstipasi; susah, kesal, cemas → parasimpatis → aktivitas GIT meningkat.",
  "diskriminator": "takut = fight-or-flight = simpatis = usus melambat.",
  "level": "medium"
 },
 {
  "n": 8,
  "modul": "Fisiologi · Hormon GI",
  "q": "Hormon yang menyebabkan kontraksi vesica fellea, menghambat motilitas lambung, dan meningkatkan sekresi pankreas adalah…",
  "opsi": [
   "Gastrin",
   "Sekretin dari sel S duodenum",
   "Ghrelin",
   "Motilin",
   "Kolesistokinin"
  ],
  "kunciIndex": 4,
  "kunci": "Kolesistokinin",
  "rationale": "Kuliah: CCK disekresi mukosa duodenum dan jejunum; efek: kontraksi vesica fellea, hambat motilitas lambung, naikkan sekresi pankreas. **Catatan:** kuliah fisiologi menulis CCK dari 'sel T'; yang baku (dan ditulis kuliah histologi dosen) adalah sel I.  —  **Diskriminator:** kolesisto-kinin = 'penggerak kantong empedu'.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: CCK disekresi mukosa duodenum dan jejunum; efek: kontraksi vesica fellea, hambat motilitas lambung, naikkan sekresi pankreas. **Catatan:** kuliah fisiologi menulis CCK dari 'sel T'; yang baku (dan ditulis kuliah histologi dosen) adalah sel I.",
  "diskriminator": "kolesisto-kinin = 'penggerak kantong empedu'.",
  "level": "easy"
 },
 {
  "n": 9,
  "modul": "Fisiologi · Hormon GI",
  "q": "Sel penghasil kolesistokinin pada mukosa duodenum dan jejunum adalah…",
  "opsi": [
   "Sel I",
   "Sel K",
   "Sel S mukosa duodenum bagian atas",
   "Sel D",
   "Sel G"
  ],
  "kunciIndex": 0,
  "kunci": "Sel I",
  "rationale": "Kuliah histologi (Suyatmi): I cells mensekresi CCK di duodenum-jejunum sebagai respons terhadap lemak. **Catatan:** slide fisiologi menulis 'sel T' — keliru.  —  **Diskriminator:** I = CCK; S = sekretin; G = gastrin; K = GIP; D = somatostatin.",
  "grup": "Hormon GI",
  "bahas": "Kuliah histologi (Suyatmi): I cells mensekresi CCK di duodenum-jejunum sebagai respons terhadap lemak. **Catatan:** slide fisiologi menulis 'sel T' — keliru.",
  "diskriminator": "I = CCK; S = sekretin; G = gastrin; K = GIP; D = somatostatin.",
  "level": "easy"
 },
 {
  "n": 10,
  "modul": "Fisiologi · Hormon GI",
  "q": "Sekretin disekresi oleh sel S mukosa duodenum dan efek utamanya adalah…",
  "opsi": [
   "Meningkatkan sekresi HCl dan merangsang motilitas lambung",
   "Mengontraksikan vesica fellea dan merangsang motilitas usus",
   "Merangsang rasa lapar dan memicu kompleks motor bermigrasi",
   "Menghambat bikarbonat pankreas dan mempercepat pengosongan",
   "Meningkatkan bikarbonat pankreas dan menghambat motilitas GIT"
  ],
  "kunciIndex": 4,
  "kunci": "Meningkatkan bikarbonat pankreas dan menghambat motilitas GIT",
  "rationale": "Kuliah: sekretin dari sel S mukosa duodenum; efek hambat motilitas GIT, menaikkan sekresi bikarbonat dan enzim pankreas serta empedu.  —  **Diskriminator:** asam masuk duodenum → sekretin → bikarbonat menetralkan.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: sekretin dari sel S mukosa duodenum; efek hambat motilitas GIT, menaikkan sekresi bikarbonat dan enzim pankreas serta empedu.",
  "diskriminator": "asam masuk duodenum → sekretin → bikarbonat menetralkan.",
  "level": "easy"
 },
 {
  "n": 11,
  "modul": "Fisiologi · Hormon GI",
  "q": "Gastrin disekresi oleh…",
  "opsi": [
   "Sel parietal fundus",
   "Sel S duodenum",
   "Sel G mukosa antrum lambung",
   "Sel parietal mukosa fundus dan korpus lambung",
   "Sel D antrum"
  ],
  "kunciIndex": 2,
  "kunci": "Sel G mukosa antrum lambung",
  "rationale": "Kuliah: gastrin disekresi sel G mukosa lambung bagian antrum; efek merangsang sekresi HCl dan pepsin, pertumbuhan mukosa, dan gerakan lambung.  —  **Diskriminator:** gastrin = kelenjar pilorik/antrum, bukan fundus.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: gastrin disekresi sel G mukosa lambung bagian antrum; efek merangsang sekresi HCl dan pepsin, pertumbuhan mukosa, dan gerakan lambung.",
  "diskriminator": "gastrin = kelenjar pilorik/antrum, bukan fundus.",
  "level": "easy"
 },
 {
  "n": 12,
  "modul": "Fisiologi · Hormon GI",
  "q": "Efek gastrin yang disebut kuliah adalah…",
  "opsi": [
   "Mengontraksikan vesica fellea dan menghambat lambung",
   "Menghambat HCl dan merangsang bikarbonat pankreas",
   "Merangsang bikarbonat dan menghambat pertumbuhan mukosa",
   "Merangsang HCl, pepsin, pertumbuhan mukosa, dan gerakan lambung",
   "Menghambat pengosongan lambung dan sekresi pepsin"
  ],
  "kunciIndex": 3,
  "kunci": "Merangsang HCl, pepsin, pertumbuhan mukosa, dan gerakan lambung",
  "rationale": "Kuliah: gastrin merangsang sekresi HCl dan pepsin, pertumbuhan mukosa lambung, usus halus dan usus besar, serta gerakan lambung (pompa pilorus).  —  **Diskriminator:** gastrin = hormon lambung yang 'menyalakan' lambung.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: gastrin merangsang sekresi HCl dan pepsin, pertumbuhan mukosa lambung, usus halus dan usus besar, serta gerakan lambung (pompa pilorus).",
  "diskriminator": "gastrin = hormon lambung yang 'menyalakan' lambung.",
  "level": "easy"
 },
 {
  "n": 13,
  "modul": "Fisiologi · Hormon GI",
  "q": "Peptida penghambat lambung (GIP) disekresi oleh…",
  "opsi": [
   "Mukosa antrum lambung",
   "Sel G mukosa antrum lambung bagian bawah",
   "Mukosa usus halus atas",
   "Mukosa fundus lambung",
   "Mukosa kolon"
  ],
  "kunciIndex": 2,
  "kunci": "Mukosa usus halus atas",
  "rationale": "Kuliah: peptida penghambat lambung disekresi mukosa usus halus bagian atas (histologi: sel K). Bersama CCK menghambat pengosongan lambung.  —  **Diskriminator:** namanya: penghambat LAMBUNG, sumbernya usus.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: peptida penghambat lambung disekresi mukosa usus halus bagian atas (histologi: sel K). Bersama CCK menghambat pengosongan lambung.",
  "diskriminator": "namanya: penghambat LAMBUNG, sumbernya usus.",
  "level": "easy"
 },
 {
  "n": 14,
  "modul": "Fisiologi · Hormon GI",
  "q": "Hormon yang sekresinya meningkat sebelum makan, menurun setelah makan, dan mengatur rasa lapar adalah…",
  "opsi": [
   "Kolesistokinin",
   "Gastrin",
   "Ghrelin",
   "Sekretin",
   "Somatostatin"
  ],
  "kunciIndex": 2,
  "kunci": "Ghrelin",
  "rationale": "Kuliah: hormon ghrelin, sekresi meningkat sebelum makan dan menurun setelah makan → mengatur rasa lapar. **Catatan:** slide menaruhnya di kelenjar pilorik; literatur umum menyebut sumber utama ghrelin adalah mukosa oksintik fundus.  —  **Diskriminator:** ghrelin = 'growl' perut lapar.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: hormon ghrelin, sekresi meningkat sebelum makan dan menurun setelah makan → mengatur rasa lapar. **Catatan:** slide menaruhnya di kelenjar pilorik; literatur umum menyebut sumber utama ghrelin adalah mukosa oksintik fundus.",
  "diskriminator": "ghrelin = 'growl' perut lapar.",
  "level": "easy"
 },
 {
  "n": 15,
  "modul": "Fisiologi · Hormon GI",
  "q": "Sel D di kelenjar lambung menghasilkan…",
  "opsi": [
   "Pepsinogen",
   "Somatostatin",
   "Gastrin",
   "HCl",
   "Histamin dan serotonin (5-HT)"
  ],
  "kunciIndex": 1,
  "kunci": "Somatostatin",
  "rationale": "Kuliah: kelenjar pilorik juga berisi sel D (somatostatin), sel ECL (histamin dan 5-HT), sel G (gastrin).  —  **Diskriminator:** D = somatostatin (rem universal).",
  "grup": "Hormon GI",
  "bahas": "Kuliah: kelenjar pilorik juga berisi sel D (somatostatin), sel ECL (histamin dan 5-HT), sel G (gastrin).",
  "diskriminator": "D = somatostatin (rem universal).",
  "level": "easy"
 },
 {
  "n": 16,
  "modul": "Fisiologi · Hormon GI",
  "q": "Sel ECL (enterochromaffin-like) di lambung menghasilkan…",
  "opsi": [
   "Gastrin",
   "Sekretin",
   "Somatostatin",
   "Histamin",
   "Faktor intrinsik"
  ],
  "kunciIndex": 3,
  "kunci": "Histamin",
  "rationale": "Kuliah: ECL cell menghasilkan histamin dan 5-hidroksitriptamin (serotonin). Histamin bekerja parakrin pada reseptor H2 sel parietal.  —  **Diskriminator:** histamin = parakrin dari ECL ke sel parietal di dekatnya.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: ECL cell menghasilkan histamin dan 5-hidroksitriptamin (serotonin). Histamin bekerja parakrin pada reseptor H2 sel parietal.",
  "diskriminator": "histamin = parakrin dari ECL ke sel parietal di dekatnya.",
  "level": "easy"
 },
 {
  "n": 17,
  "modul": "Fisiologi · Gerakan GIT & Refleks",
  "q": "Fungsi kontraksi segmental (konstriktif) usus adalah…",
  "opsi": [
   "Menutup valvula ileocaecal setelah makan",
   "Membersihkan sisa isi usus saat periode puasa",
   "Mencampur isi usus dengan memotongnya menjadi segmen",
   "Mendorong massa feses dari kolon ke rektum",
   "Mendorong isi usus ke arah anal secara bertahap"
  ],
  "kunciIndex": 2,
  "kunci": "Mencampur isi usus dengan memotongnya menjadi segmen",
  "rationale": "Kuliah: gerakan propulsif/peristaltik → makanan bergerak ke anal; kontraksi segmental/konstriktif → makanan tercampur, memotong isi usus menjadi segmen.  —  **Diskriminator:** peristaltik = dorong; segmental = campur.",
  "grup": "Gerakan GIT & Refleks",
  "bahas": "Kuliah: gerakan propulsif/peristaltik → makanan bergerak ke anal; kontraksi segmental/konstriktif → makanan tercampur, memotong isi usus menjadi segmen.",
  "diskriminator": "peristaltik = dorong; segmental = campur.",
  "level": "medium"
 },
 {
  "n": 18,
  "modul": "Fisiologi · Gerakan GIT & Refleks",
  "q": "Kompleks Motor Bermigrasi (MMC) terjadi…",
  "opsi": [
   "Di antara jam makan saat usus kosong; membersihkan isi usus",
   "Selama makan; mencampur makanan dengan getah usus",
   "Setelah makan; mendorong massa feses di kolon",
   "Saat defekasi; mengosongkan rektum",
   "Segera setelah makan, saat lambung penuh; mencampur kimus dengan getah pankreas"
  ],
  "kunciIndex": 0,
  "kunci": "Di antara jam makan saat usus kosong; membersihkan isi usus",
  "rationale": "Kuliah: KMB = gerakan usus di antara jam makan saat usus kosong, berfungsi pembersih isi usus. Kuliah histologi: dipicu motilin tiap ±90 menit, dihambat saat makan.  —  **Diskriminator:** MMC = 'housekeeper' saat puasa (motilin).",
  "grup": "Gerakan GIT & Refleks",
  "bahas": "Kuliah: KMB = gerakan usus di antara jam makan saat usus kosong, berfungsi pembersih isi usus. Kuliah histologi: dipicu motilin tiap ±90 menit, dihambat saat makan.",
  "diskriminator": "MMC = 'housekeeper' saat puasa (motilin).",
  "level": "easy"
 },
 {
  "n": 19,
  "modul": "Fisiologi · Gerakan GIT & Refleks",
  "q": "Peristaltik terjadi dengan pola…",
  "opsi": [
   "Kontraksi serentak di sisi oral dan distal segmen teregang",
   "Kontraksi di sisi oral segmen teregang, relaksasi reseptif di sisi distal",
   "Relaksasi di sisi oral dan distal, kontraksi di segmen teregang",
   "Kontraksi berpindah-pindah tanpa arah tetap",
   "Kontraksi di sisi distal segmen teregang, relaksasi di sisi oral"
  ],
  "kunciIndex": 1,
  "kunci": "Kontraksi di sisi oral segmen teregang, relaksasi reseptif di sisi distal",
  "rationale": "Kuliah: timbul cincin kontraksi di sebelah oral segmen yang teregang dan relaksasi di sebelah distalnya (relaksasi reseptif), sehingga makanan terdorong ke anal.  —  **Diskriminator:** dorong dari belakang, buka pintu di depan.",
  "grup": "Gerakan GIT & Refleks",
  "bahas": "Kuliah: timbul cincin kontraksi di sebelah oral segmen yang teregang dan relaksasi di sebelah distalnya (relaksasi reseptif), sehingga makanan terdorong ke anal.",
  "diskriminator": "dorong dari belakang, buka pintu di depan.",
  "level": "medium"
 },
 {
  "n": 20,
  "modul": "Fisiologi · Gerakan GIT & Refleks",
  "q": "Peristaltik tidak terjadi bila tidak ada…",
  "opsi": [
   "Plexus submukosa Meissner dan sel goblet",
   "Hormon gastrin",
   "Sel goblet",
   "Plexus myentericus",
   "N. vagus"
  ],
  "kunciIndex": 3,
  "kunci": "Plexus myentericus",
  "rationale": "Kuliah: mekanisme peristaltik ini tidak timbul bila tidak ada pleksus myenterikus (dasar penyakit Hirschsprung).  —  **Diskriminator:** Auerbach = motor; tanpa dia tak ada refleks peristaltik.",
  "grup": "Gerakan GIT & Refleks",
  "bahas": "Kuliah: mekanisme peristaltik ini tidak timbul bila tidak ada pleksus myenterikus (dasar penyakit Hirschsprung).",
  "diskriminator": "Auerbach = motor; tanpa dia tak ada refleks peristaltik.",
  "level": "medium"
 },
 {
  "n": 21,
  "modul": "Fisiologi · Gerakan GIT & Refleks",
  "q": "Rangsang utama gerakan peristaltik menurut kuliah adalah…",
  "opsi": [
   "Kadar glukosa darah rendah dan puasa lama",
   "Rangsang simpatis, norepinefrin, dan epinefrin",
   "Hormon insulin, glukagon, dan kortisol",
   "Penurunan suhu inti, cahaya, dan suara",
   "Regangan usus, iritasi epitel, sinyal saraf ekstrinsik"
  ],
  "kunciIndex": 4,
  "kunci": "Regangan usus, iritasi epitel, sinyal saraf ekstrinsik",
  "rationale": "Kuliah: peristaltik dirangsang regangan usus, iritasi epitel, sinyal saraf ekstrinsik.  —  **Diskriminator:** regangan = rangsang paling dasar.",
  "grup": "Gerakan GIT & Refleks",
  "bahas": "Kuliah: peristaltik dirangsang regangan usus, iritasi epitel, sinyal saraf ekstrinsik.",
  "diskriminator": "regangan = rangsang paling dasar.",
  "level": "easy"
 },
 {
  "n": 22,
  "modul": "Fisiologi · Gerakan GIT & Refleks",
  "q": "Refleks gastrokolik, enterogastrik, dan kolonoileal termasuk refleks yang berjalan…",
  "opsi": [
   "Seluruhnya di dalam sistem saraf enterik tanpa melibatkan ganglion di luar dinding usus",
   "Dari ginjal ke usus",
   "Dari kulit ke usus",
   "Dari usus ke medula spinalis/batang otak lalu kembali",
   "Dari usus ke ganglion simpatis prevertebra lalu kembali ke GIT"
  ],
  "kunciIndex": 4,
  "kunci": "Dari usus ke ganglion simpatis prevertebra lalu kembali ke GIT",
  "rationale": "Kuliah: refleks di dalam SSE (sekresi, gerakan); refleks usus → ganglion simpatis prevertebra → GIT (gastrokolik, enterogastrik, kolonoileal); refleks usus → MS/BO → GIT (defekasi, nyeri, aktivitas motorik-sekresi lambung).  —  **Diskriminator:** tiga tingkat refleks: enterik, prevertebra, sentral.",
  "grup": "Gerakan GIT & Refleks",
  "bahas": "Kuliah: refleks di dalam SSE (sekresi, gerakan); refleks usus → ganglion simpatis prevertebra → GIT (gastrokolik, enterogastrik, kolonoileal); refleks usus → MS/BO → GIT (defekasi, nyeri, aktivitas motorik-sekresi lambung).",
  "diskriminator": "tiga tingkat refleks: enterik, prevertebra, sentral.",
  "level": "medium"
 },
 {
  "n": 23,
  "modul": "Fisiologi · Gerakan GIT & Refleks",
  "q": "Refleks defekasi termasuk refleks yang melibatkan…",
  "opsi": [
   "Hanya sistem saraf enterik di dinding usus",
   "Medula spinalis/batang otak, lalu kembali ke GIT",
   "Korteks saja tanpa jalur spinal",
   "Ganglion coeliacum, lalu kembali ke lambung",
   "Ganglion simpatis prevertebra, lalu kembali ke GIT"
  ],
  "kunciIndex": 1,
  "kunci": "Medula spinalis/batang otak, lalu kembali ke GIT",
  "rationale": "Kuliah: refleks dari usus ke MS/BO, kembali ke GIT: refleks defekasi, refleks nyeri yang menghambat GIT, refleks aktivitas motorik dan sekresi lambung.  —  **Diskriminator:** defekasi melibatkan segmen sakral + kontrol sadar.",
  "grup": "Gerakan GIT & Refleks",
  "bahas": "Kuliah: refleks dari usus ke MS/BO, kembali ke GIT: refleks defekasi, refleks nyeri yang menghambat GIT, refleks aktivitas motorik dan sekresi lambung.",
  "diskriminator": "defekasi melibatkan segmen sakral + kontrol sadar.",
  "level": "medium"
 },
 {
  "n": 24,
  "modul": "Fisiologi · Gerakan GIT & Refleks",
  "q": "Kecepatan gelombang peristaltik yang tercantum di slide adalah…",
  "opsi": [
   "90 menit sekali",
   "25 cm/detik",
   "1 m/detik",
   "0,5–2 cm/detik",
   "3 kali/menit"
  ],
  "kunciIndex": 1,
  "kunci": "25 cm/detik",
  "rationale": "Slide gerakan propulsif mencantumkan 25 cm/dtk. **Catatan:** Guyton menyebut peristaltik usus halus bergerak 0,5–2 cm/detik; angka slide jauh lebih cepat. Bila ditanya 'menurut slide', pakai 25 cm/dtk.  —  **Diskriminator:** 3 kali/menit = frekuensi slow wave lambung, bukan kecepatan.",
  "grup": "Gerakan GIT & Refleks",
  "bahas": "Slide gerakan propulsif mencantumkan 25 cm/dtk. **Catatan:** Guyton menyebut peristaltik usus halus bergerak 0,5–2 cm/detik; angka slide jauh lebih cepat. Bila ditanya 'menurut slide', pakai 25 cm/dtk.",
  "diskriminator": "3 kali/menit = frekuensi slow wave lambung, bukan kecepatan.",
  "level": "easy"
 },
 {
  "n": 25,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Otot pengunyah dipersarafi oleh…",
  "opsi": [
   "N. glossopharyngeus",
   "N. facialis cabang motorik (sama dengan m. buccinator)",
   "N. trigeminus (cabang motorik)",
   "N. vagus (plexus pharyngeus)",
   "N. hypoglossus"
  ],
  "kunciIndex": 2,
  "kunci": "N. trigeminus (cabang motorik)",
  "rationale": "Kuliah: otot pengunyah diinervasi cabang motorik n. trigeminus; gaya seluruh otot pengunyah 90–180 kg.  —  **Diskriminator:** mastikasi = V3.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Kuliah: otot pengunyah diinervasi cabang motorik n. trigeminus; gaya seluruh otot pengunyah 90–180 kg.",
  "diskriminator": "mastikasi = V3.",
  "level": "easy"
 },
 {
  "n": 26,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Manfaat mengunyah menurut kuliah adalah…",
  "opsi": [
   "Mencerna protein, mengaktifkan pepsinogen, mempercepat absorpsi",
   "Memecah selulosa menjadi glukosa yang diserap di mulut",
   "Mencerna lemak, mengemulsi, mempermudah kerja lipase",
   "Memecah selulosa, mengecilkan partikel, mempermudah pengosongan lambung",
   "Menetralkan asam lambung dan mencegah refluks"
  ],
  "kunciIndex": 3,
  "kunci": "Memecah selulosa, mengecilkan partikel, mempermudah pengosongan lambung",
  "rationale": "Kuliah: manfaat mengunyah: memecah selaput selulosa, memecah makanan jadi partikel kecil (bolus), cita rasa, mencegah ekskoriasi GIT, mempermudah pengosongan lambung.  —  **Diskriminator:** selulosa tak tercerna enzim manusia → perlu dipecah mekanis agar isi sel sayur terbuka.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Kuliah: manfaat mengunyah: memecah selaput selulosa, memecah makanan jadi partikel kecil (bolus), cita rasa, mencegah ekskoriasi GIT, mempermudah pengosongan lambung.",
  "diskriminator": "selulosa tak tercerna enzim manusia → perlu dipecah mekanis agar isi sel sayur terbuka.",
  "level": "easy"
 },
 {
  "n": 27,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Produksi saliva per hari menurut kuliah adalah…",
  "opsi": [
   "1–1,5 liter",
   "5 liter",
   "100–200 ml, sama dengan volume cairan empedu",
   "50 ml",
   "10 liter"
  ],
  "kunciIndex": 0,
  "kunci": "1–1,5 liter",
  "rationale": "Kuliah: kelenjar saliva memproduksi 1–1,5 L/hari. Tabel water turnover: saliva 1500 ml.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Kuliah: kelenjar saliva memproduksi 1–1,5 L/hari. Tabel water turnover: saliva 1500 ml.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 28,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Kelenjar yang menyumbang sekitar 70 % saliva adalah…",
  "opsi": [
   "Glandula parotis, kelenjar ludah terbesar",
   "Kelenjar von Ebner",
   "Glandula sublingualis",
   "Kelenjar bukal",
   "Glandula submandibularis"
  ],
  "kunciIndex": 4,
  "kunci": "Glandula submandibularis",
  "rationale": "Kuliah: parotis 25 % (serous), submandibular 70 % (seromukous), sublingual 5 % (seromukous), bukal (mukous).  —  **Diskriminator:** parotis terbesar ukurannya, tapi penyumbang volume terbesar submandibularis.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Kuliah: parotis 25 % (serous), submandibular 70 % (seromukous), sublingual 5 % (seromukous), bukal (mukous).",
  "diskriminator": "parotis terbesar ukurannya, tapi penyumbang volume terbesar submandibularis.",
  "level": "easy"
 },
 {
  "n": 29,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Sekresi serous saliva mengandung…",
  "opsi": [
   "Lipase pankreas",
   "Pepsinogen",
   "Musin sebagai pelumas dan pelindung mukosa",
   "Ptialin (α-amilase saliva)",
   "Lisozim saja"
  ],
  "kunciIndex": 3,
  "kunci": "Ptialin (α-amilase saliva)",
  "rationale": "Kuliah: sekresi serous mengandung ptialin (salivary α-amilase), mencerna amilum → disakarida (3–5 %); sekresi mukous mengandung musin sebagai pelumas.  —  **Diskriminator:** serous = enzim; mukous = musin.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Kuliah: sekresi serous mengandung ptialin (salivary α-amilase), mencerna amilum → disakarida (3–5 %); sekresi mukous mengandung musin sebagai pelumas.",
  "diskriminator": "serous = enzim; mukous = musin.",
  "level": "easy"
 },
 {
  "n": 30,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Bakterisidal dalam saliva menurut kuliah adalah…",
  "opsi": [
   "Pepsin dan HCl yang ikut tertelan dari lambung",
   "Ion tiosianat dan lisozim",
   "Gastrin dan histamin",
   "Bikarbonat dan empedu",
   "HCl dan pepsin"
  ],
  "kunciIndex": 1,
  "kunci": "Ion tiosianat dan lisozim",
  "rationale": "Kuliah fungsi saliva: protektif — membuang bakteri patogen dan metabolitnya; mengandung bakterisidal ion tiosianat dan enzim proteolitik (lisozim); cegah larutnya Ca gigi.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Kuliah fungsi saliva: protektif — membuang bakteri patogen dan metabolitnya; mengandung bakterisidal ion tiosianat dan enzim proteolitik (lisozim); cegah larutnya Ca gigi.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 31,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Perangsang sekresi saliva menurut kuliah adalah…",
  "opsi": [
   "Gastrin dan histamin",
   "Simpatis dan epinefrin sebagai perangsang utama",
   "Sekretin dan CCK",
   "Parasimpatis dan bradikinin",
   "Insulin dan glukagon"
  ],
  "kunciIndex": 3,
  "kunci": "Parasimpatis dan bradikinin",
  "rationale": "Kuliah: perangsangan sekresi saliva oleh parasimpatis dan hormon bradikinin; fase sekresi: sefalik, bukal, gastrointestinal.  —  **Diskriminator:** air liur menetes saat santai/lapar = parasimpatis.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Kuliah: perangsangan sekresi saliva oleh parasimpatis dan hormon bradikinin; fase sekresi: sefalik, bukal, gastrointestinal.",
  "diskriminator": "air liur menetes saat santai/lapar = parasimpatis.",
  "level": "easy"
 },
 {
  "n": 32,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Grafik komposisi ion saliva menunjukkan bahwa dibanding plasma, saliva…",
  "opsi": [
   "Hipertonis; Na+ di atas plasma, K+ di bawah plasma",
   "Hipotonis; Na+ turun saat aliran makin cepat",
   "Hipotonis; Na+ dan Cl− di bawah plasma, K+ di atas, Na+ naik saat aliran cepat",
   "Hipotonis; K+ di bawah plasma, HCO3− konstan",
   "Isotonis; Na+ dan Cl− setara plasma di semua laju aliran"
  ],
  "kunciIndex": 2,
  "kunci": "Hipotonis; Na+ dan Cl− di bawah plasma, K+ di atas, Na+ naik saat aliran cepat",
  "rationale": "Grafik 'Inorganic composition of saliva – depends on rate of secretion': Na+, Cl−, HCO3− naik seiring laju aliran tetapi tetap di bawah plasma; K+ di atas plasma.  —  **Diskriminator:** duktus menyerap Na+/Cl− → makin cepat aliran makin sedikit waktu menyerap → Na+ naik.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Grafik 'Inorganic composition of saliva – depends on rate of secretion': Na+, Cl−, HCO3− naik seiring laju aliran tetapi tetap di bawah plasma; K+ di atas plasma.",
  "diskriminator": "duktus menyerap Na+/Cl− → makin cepat aliran makin sedikit waktu menyerap → Na+ naik.",
  "level": "hard"
 },
 {
  "n": 33,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Pusat menelan terletak di…",
  "opsi": [
   "Hipotalamus",
   "Pons dan medula oblongata",
   "Medula spinalis sakral",
   "Korteks motorik primer dan ganglia basalis",
   "Serebelum"
  ],
  "kunciIndex": 1,
  "kunci": "Pons dan medula oblongata",
  "rationale": "Kuliah: pusat menelan di pons dan medula oblongata; impuls motorik lewat n. kranial V, IX, X, XII dan saraf cervical superior.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Kuliah: pusat menelan di pons dan medula oblongata; impuls motorik lewat n. kranial V, IX, X, XII dan saraf cervical superior.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 34,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Tahap menelan yang volunter adalah…",
  "opsi": [
   "Peristaltik sekunder",
   "Tahap oral",
   "Fase faringeal",
   "Relaksasi sfingter bawah",
   "Fase esofageal"
  ],
  "kunciIndex": 1,
  "kunci": "Tahap oral",
  "rationale": "Kuliah: menelan dibedakan tahap volunter dan tahap involunter (fase faringeal, fase esofageal).  —  **Diskriminator:** begitu bolus menyentuh reseptor taktil faring, sisanya refleks.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Kuliah: menelan dibedakan tahap volunter dan tahap involunter (fase faringeal, fase esofageal).",
  "diskriminator": "begitu bolus menyentuh reseptor taktil faring, sisanya refleks.",
  "level": "easy"
 },
 {
  "n": 35,
  "modul": "Fisiologi · Mulut, Saliva & Menelan",
  "q": "Peristaltik esofagus dibedakan menjadi…",
  "opsi": [
   "Massa dan haustral",
   "Segmental dan haustral",
   "Primer dan sekunder",
   "Antral dan pilorik",
   "Retropulsif dan propulsif"
  ],
  "kunciIndex": 2,
  "kunci": "Primer dan sekunder",
  "rationale": "Kuliah: gerak peristaltik esofagus 2 tipe: primer (lanjutan gelombang menelan) dan sekunder (dipicu regangan bila bolus tertinggal); sekresi esofagus mukoid.  —  **Diskriminator:** primer = dari menelan; sekunder = dari regangan esofagus sendiri.",
  "grup": "Mulut, Saliva & Menelan",
  "bahas": "Kuliah: gerak peristaltik esofagus 2 tipe: primer (lanjutan gelombang menelan) dan sekunder (dipicu regangan bila bolus tertinggal); sekresi esofagus mukoid.",
  "diskriminator": "primer = dari menelan; sekunder = dari regangan esofagus sendiri.",
  "level": "easy"
 },
 {
  "n": 36,
  "modul": "Fisiologi · Lambung: Motilitas & Pengosongan",
  "q": "Faktor pencegah refluks gastroesofageal menurut kuliah adalah…",
  "opsi": [
   "Sfingter gastroesofageal, katup esofagus distal, gastrin tinggi, lig. phrenoesofageal",
   "Sfingter atas esofagus, gastrin rendah, relaksasi diafragma",
   "Sfingter gastroesofageal, somatostatin tinggi, tekanan intra-abdomen rendah",
   "Sfingter gastroesofageal, sekretin tinggi, CCK tinggi, lig. phrenoesofageal",
   "Peristaltik sekunder saja tanpa peran sfingter"
  ],
  "kunciIndex": 0,
  "kunci": "Sfingter gastroesofageal, katup esofagus distal, gastrin tinggi, lig. phrenoesofageal",
  "rationale": "Kuliah: faktor pencegah refluks: sfingter gastroesofageal; mekanisme katup bagian distal esofagus; konsentrasi gastrin tinggi meningkatkan tonus sfingter; lig. phrenoesofageal (pinchcock).  —  **Diskriminator:** gastrin menaikkan tonus LES — mudah terlewat.",
  "grup": "Lambung: Motilitas & Pengosongan",
  "bahas": "Kuliah: faktor pencegah refluks: sfingter gastroesofageal; mekanisme katup bagian distal esofagus; konsentrasi gastrin tinggi meningkatkan tonus sfingter; lig. phrenoesofageal (pinchcock).",
  "diskriminator": "gastrin menaikkan tonus LES — mudah terlewat.",
  "level": "easy"
 },
 {
  "n": 37,
  "modul": "Fisiologi · Lambung: Motilitas & Pengosongan",
  "q": "Fungsi lambung yang disebut kuliah adalah…",
  "opsi": [
   "Menyimpan, mengemulsi lemak, menyerap asam amino utama",
   "Menyimpan, membentuk kimus, membunuh kuman, mulai cerna protein, serap alkohol",
   "Menyerap B12 langsung, mencerna amilum, membentuk feses",
   "Mencerna lemak utama, menyerap air utama, membunuh kuman",
   "Menyimpan, membentuk kimus, menyerap glukosa utama, memproduksi empedu"
  ],
  "kunciIndex": 1,
  "kunci": "Menyimpan, membentuk kimus, membunuh kuman, mulai cerna protein, serap alkohol",
  "rationale": "Kuliah: fungsi lambung: simpan makanan & keluarkan periodik; campur dengan HCl, pepsin, musin → kimus; 99 % kuman mati; mulai pencernaan protein; absorpsi alkohol dan beberapa obat (aspirin).  —  **Diskriminator:** lambung menyerap sedikit: alkohol dan aspirin (larut lemak).",
  "grup": "Lambung: Motilitas & Pengosongan",
  "bahas": "Kuliah: fungsi lambung: simpan makanan & keluarkan periodik; campur dengan HCl, pepsin, musin → kimus; 99 % kuman mati; mulai pencernaan protein; absorpsi alkohol dan beberapa obat (aspirin).",
  "diskriminator": "lambung menyerap sedikit: alkohol dan aspirin (larut lemak).",
  "level": "easy"
 },
 {
  "n": 38,
  "modul": "Fisiologi · Lambung: Motilitas & Pengosongan",
  "q": "Pompa pilorus terbentuk karena…",
  "opsi": [
   "Duodenum menghisap kimus dengan tekanan negatif",
   "Kontraksi diafragma menekan lambung saat inspirasi",
   "Pilorus terbuka lebar sehingga seluruh isi lambung keluar sekaligus",
   "Gravitasi mengalirkan kimus saat posisi tegak",
   "Peristaltik kuat mendorong sedikit kimus melewati pilorus yang berkontraksi tonik"
  ],
  "kunciIndex": 4,
  "kunci": "Peristaltik kuat mendorong sedikit kimus melewati pilorus yang berkontraksi tonik",
  "rationale": "Kuliah: tiap gelombang peristaltik kuat mendorong beberapa ml kimus ke duodenum melewati pilorus yang berkontraksi tonik → pompa pilorus. Gerakan retropulsif = campuran kontraksi konstriktif dan peristaltik, mekanisme pencampuran penting.  —  **Diskriminator:** pilorus setengah tertutup → hanya sedikit lolos, sisanya terlempar balik (retropulsi = mencampur).",
  "grup": "Lambung: Motilitas & Pengosongan",
  "bahas": "Kuliah: tiap gelombang peristaltik kuat mendorong beberapa ml kimus ke duodenum melewati pilorus yang berkontraksi tonik → pompa pilorus. Gerakan retropulsif = campuran kontraksi konstriktif dan peristaltik, mekanisme pencampuran penting.",
  "diskriminator": "pilorus setengah tertutup → hanya sedikit lolos, sisanya terlempar balik (retropulsi = mencampur).",
  "level": "medium"
 },
 {
  "n": 39,
  "modul": "Fisiologi · Lambung: Motilitas & Pengosongan",
  "q": "Pacemaker lambung menghasilkan slow wave dengan frekuensi sekitar…",
  "opsi": [
   "1 kali per jam",
   "25 kali per detik",
   "60 kali per menit",
   "12 kali per menit",
   "3 kali per menit"
  ],
  "kunciIndex": 4,
  "kunci": "3 kali per menit",
  "rationale": "Gambar 'Control of gastric emptying': pacemaker of stomach, slow waves 3/minute, selalu ada; saat puasa tidak mencapai ambang, saat makan mencapai ambang → gelombang kontraksi.  —  **Diskriminator:** lambung 3/menit (kuliah histologi: GIT umumnya 3–12/menit).",
  "grup": "Lambung: Motilitas & Pengosongan",
  "bahas": "Gambar 'Control of gastric emptying': pacemaker of stomach, slow waves 3/minute, selalu ada; saat puasa tidak mencapai ambang, saat makan mencapai ambang → gelombang kontraksi.",
  "diskriminator": "lambung 3/menit (kuliah histologi: GIT umumnya 3–12/menit).",
  "level": "easy"
 },
 {
  "n": 40,
  "modul": "Fisiologi · Lambung: Motilitas & Pengosongan",
  "q": "Sinyal dari lambung yang meningkatkan pengosongan lambung adalah…",
  "opsi": [
   "Peregangan dinding lambung dan gastrin",
   "Sekretin dan somatostatin",
   "CCK dan GIP dari duodenum",
   "Lemak dan asam di duodenum",
   "Refleks enterogastrik dari duodenum dan hormon CCK"
  ],
  "kunciIndex": 0,
  "kunci": "Peregangan dinding lambung dan gastrin",
  "rationale": "Kuliah: dari lambung → meningkatkan pengosongan: efek volume/peregangan dinding, gastrin (meningkatkan pompa pilorus). Dari duodenum → menghambat: refleks enterogastrik, hormon CCK dan GIP.  —  **Diskriminator:** lambung = gas; duodenum = rem.",
  "grup": "Lambung: Motilitas & Pengosongan",
  "bahas": "Kuliah: dari lambung → meningkatkan pengosongan: efek volume/peregangan dinding, gastrin (meningkatkan pompa pilorus). Dari duodenum → menghambat: refleks enterogastrik, hormon CCK dan GIP.",
  "diskriminator": "lambung = gas; duodenum = rem.",
  "level": "medium"
 },
 {
  "n": 41,
  "modul": "Fisiologi · Lambung: Motilitas & Pengosongan",
  "q": "Sinyal yang menghambat pengosongan lambung berasal dari…",
  "opsi": [
   "Duodenum: refleks enterogastrik, CCK, dan GIP",
   "Lambung: gastrin dan histamin",
   "Lambung: peregangan dinding oleh volume makanan dan gastrin",
   "Duodenum: motilin dan ghrelin",
   "Kolon: refleks gastrokolik dan sekretin"
  ],
  "kunciIndex": 0,
  "kunci": "Duodenum: refleks enterogastrik, CCK, dan GIP",
  "rationale": "Kuliah: duodenum → menghambat pengosongan lambung lewat refleks enterogastrik dan hormon dari duodenum-jejunum (CCK dan GIP). Gambar: sensor pengosongan ada di usus halus, mengukur komposisi kimus yang keluar.  —  **Diskriminator:** duodenum yang menilai kimus → duodenum yang mengerem.",
  "grup": "Lambung: Motilitas & Pengosongan",
  "bahas": "Kuliah: duodenum → menghambat pengosongan lambung lewat refleks enterogastrik dan hormon dari duodenum-jejunum (CCK dan GIP). Gambar: sensor pengosongan ada di usus halus, mengukur komposisi kimus yang keluar.",
  "diskriminator": "duodenum yang menilai kimus → duodenum yang mengerem.",
  "level": "medium"
 },
 {
  "n": 42,
  "modul": "Fisiologi · Lambung: Motilitas & Pengosongan",
  "q": "Refleks enterogastrik diaktifkan oleh…",
  "opsi": [
   "Regangan, gastrin, dan protein di lambung",
   "Regangan, iritasi, keasaman, osmolalitas, lemak dan protein di duodenum",
   "Regangan rektum dan gerakan massa kolon",
   "Glukosa darah rendah dan puasa panjang",
   "Rasa, bau, dan pikiran tentang makanan"
  ],
  "kunciIndex": 1,
  "kunci": "Regangan, iritasi, keasaman, osmolalitas, lemak dan protein di duodenum",
  "rationale": "Kuliah: refleks enterogastrik memperlambat pengosongan lambung agar kimus ke duodenum tidak melebihi kecepatan pencernaan; diaktifkan regangan duodenum, iritasi mukosa duodenum, keasaman, osmolalitas, lemak dan protein.  —  **Diskriminator:** semua pemicunya ada di DUODENUM.",
  "grup": "Lambung: Motilitas & Pengosongan",
  "bahas": "Kuliah: refleks enterogastrik memperlambat pengosongan lambung agar kimus ke duodenum tidak melebihi kecepatan pencernaan; diaktifkan regangan duodenum, iritasi mukosa duodenum, keasaman, osmolalitas, lemak dan protein.",
  "diskriminator": "semua pemicunya ada di DUODENUM.",
  "level": "medium"
 },
 {
  "n": 43,
  "modul": "Fisiologi · Lambung: Motilitas & Pengosongan",
  "q": "Hunger contraction menurut kuliah meningkat pada…",
  "opsi": [
   "Orang tua dan saat kadar gula darah tinggi setelah makan",
   "Orang muda dan gula darah rendah",
   "Setelah makan besar",
   "Orang muda dan gula darah tinggi",
   "Orang tua dan gula darah tinggi"
  ],
  "kunciIndex": 1,
  "kunci": "Orang muda dan gula darah rendah",
  "rationale": "Kuliah: hunger contraction = peristaltis ritmis di korpus lambung, meningkat pada orang muda dan kadar gula rendah; hunger pangs terkuat pada hari II dan IV masa kelaparan lalu menurun.",
  "grup": "Lambung: Motilitas & Pengosongan",
  "bahas": "Kuliah: hunger contraction = peristaltis ritmis di korpus lambung, meningkat pada orang muda dan kadar gula rendah; hunger pangs terkuat pada hari II dan IV masa kelaparan lalu menurun.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 44,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Sel parietal kelenjar oksintik mensekresi…",
  "opsi": [
   "HCl dan faktor intrinsik",
   "Mukus dan bikarbonat",
   "Gastrin dan somatostatin",
   "Pepsinogen dan lipase lambung (zimogen)",
   "HCl dan pepsinogen"
  ],
  "kunciIndex": 0,
  "kunci": "HCl dan faktor intrinsik",
  "rationale": "Kuliah: kelenjar oksintik (korpus & fundus): sel parietal → HCl dan faktor intrinsik; sel peptik (chief) → pepsinogen; sel leher mukus → mukus dan sedikit pepsinogen. **Catatan:** slide menyebut sel leher mukus sebagai 'goblet cell' — keduanya berbeda; goblet cell tidak ada di epitel lambung normal.  —  **Diskriminator:** faktor intrinsik ikut sel parietal → gastrektomi/atrofi korpus = defisiensi B12.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: kelenjar oksintik (korpus & fundus): sel parietal → HCl dan faktor intrinsik; sel peptik (chief) → pepsinogen; sel leher mukus → mukus dan sedikit pepsinogen. **Catatan:** slide menyebut sel leher mukus sebagai 'goblet cell' — keduanya berbeda; goblet cell tidak ada di epitel lambung normal.",
  "diskriminator": "faktor intrinsik ikut sel parietal → gastrektomi/atrofi korpus = defisiensi B12.",
  "level": "easy"
 },
 {
  "n": 45,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Kelenjar oksintik (gastrik) terletak di…",
  "opsi": [
   "Antrum dan pilorus",
   "Antrum dan korpus",
   "Korpus dan fundus",
   "Kardia saja",
   "Pilorus dan duodenum"
  ],
  "kunciIndex": 2,
  "kunci": "Korpus dan fundus",
  "rationale": "Kuliah: kelenjar oksintik di korpus dan fundus; kelenjar pilorik di antrum (mukus, gastrin/sel G, sedikit pepsinogen).  —  **Diskriminator:** oksintik = penghasil asam = fundus/korpus.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: kelenjar oksintik di korpus dan fundus; kelenjar pilorik di antrum (mukus, gastrin/sel G, sedikit pepsinogen).",
  "diskriminator": "oksintik = penghasil asam = fundus/korpus.",
  "level": "easy"
 },
 {
  "n": 46,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "pH lambung menurut kuliah fisiologi adalah…",
  "opsi": [
   "6,35–6,85",
   "4–5",
   "8–9",
   "7–8",
   "1,6–2,4"
  ],
  "kunciIndex": 4,
  "kunci": "1,6–2,4",
  "rationale": "Kuliah: pH lambung 1,6–2,4 berfungsi denaturasi protein, mengaktifkan pepsinogen, membuat pepsin lebih aktif. **Catatan:** kuliah biokimia menulis pH optimum pepsin 1,5–2,5, dan gambar HCl menyebut pH sekresi lambung ≈1.  —  **Diskriminator:** HCl tidak mencerna protein langsung; ia mendenaturasi dan mengaktifkan pepsin.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: pH lambung 1,6–2,4 berfungsi denaturasi protein, mengaktifkan pepsinogen, membuat pepsin lebih aktif. **Catatan:** kuliah biokimia menulis pH optimum pepsin 1,5–2,5, dan gambar HCl menyebut pH sekresi lambung ≈1.",
  "diskriminator": "HCl tidak mencerna protein langsung; ia mendenaturasi dan mengaktifkan pepsin.",
  "level": "easy"
 },
 {
  "n": 47,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Pernyataan yang benar tentang HCl lambung menurut kuliah adalah…",
  "opsi": [
   "HCl mencerna amilum",
   "HCl memecah protein menjadi asam amino",
   "HCl tidak secara langsung mencerna protein",
   "HCl memutus ikatan peptida sehingga protein menjadi asam amino bebas",
   "HCl mengemulsi lemak"
  ],
  "kunciIndex": 2,
  "kunci": "HCl tidak secara langsung mencerna protein",
  "rationale": "Kuliah: pH lambung berfungsi denaturasi protein dan aktivasi pepsinogen; HCl tidak secara langsung mencerna protein.  —  **Diskriminator:** pemutus ikatan peptida = pepsin, bukan HCl.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: pH lambung berfungsi denaturasi protein dan aktivasi pepsinogen; HCl tidak secara langsung mencerna protein.",
  "diskriminator": "pemutus ikatan peptida = pepsin, bukan HCl.",
  "level": "medium"
 },
 {
  "n": 48,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Pompa H+/K+-ATPase sel parietal bekerja dengan…",
  "opsi": [
   "1 ATP: 1 HCO3− ke lumen, 1 Cl− masuk sel",
   "1 ATP: 1 H+ keluar ke lumen, 1 K+ masuk sel",
   "1 ATP: 3 Na+ keluar, 2 K+ masuk sel",
   "1 ATP: 1 H+ masuk sel, 1 K+ keluar ke lumen",
   "1 ATP: 3 Na+ keluar sel, 2 K+ masuk sel (seperti pompa Na+/K+)"
  ],
  "kunciIndex": 1,
  "kunci": "1 ATP: 1 H+ keluar ke lumen, 1 K+ masuk sel",
  "rationale": "Kuliah: tiap satu ATP memompa 1 ion H+ keluar sel dan ion K+ ke dalam sel parietal; cukup energi untuk memekatkan H+ sejuta kali.  —  **Diskriminator:** H+/K+ = 1:1, bedakan dengan Na+/K+ 3:2.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: tiap satu ATP memompa 1 ion H+ keluar sel dan ion K+ ke dalam sel parietal; cukup energi untuk memekatkan H+ sejuta kali.",
  "diskriminator": "H+/K+ = 1:1, bedakan dengan Na+/K+ 3:2.",
  "level": "medium"
 },
 {
  "n": 49,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Sel parietal memekatkan H+ dibanding plasma sekitar…",
  "opsi": [
   "10^9 kali",
   "10^3 kali (seribu kali)",
   "10^2 kali",
   "10^6 kali",
   "10 kali"
  ],
  "kunciIndex": 3,
  "kunci": "10^6 kali",
  "rationale": "Gambar kuliah: parietal cell concentrates plasma H+ 10^6 fold = 1 million fold ([H+] lumen ±100 mM vs plasma 10^-7 M → pH sekresi ≈1).  —  **Diskriminator:** pH 7 → pH 1 = selisih 6 satuan log = 10^6.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Gambar kuliah: parietal cell concentrates plasma H+ 10^6 fold = 1 million fold ([H+] lumen ±100 mM vs plasma 10^-7 M → pH sekresi ≈1).",
  "diskriminator": "pH 7 → pH 1 = selisih 6 satuan log = 10^6.",
  "level": "easy"
 },
 {
  "n": 50,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "'Postprandial alkaline tide' terjadi karena…",
  "opsi": [
   "Tiap H+ ke lambung diikuti satu H+ ke darah",
   "Tiap H+ ke lambung diikuti satu HCO3− ke darah",
   "Saliva alkalis yang tertelan diserap ke darah",
   "Pankreas mensekresi bikarbonat langsung ke darah",
   "Ginjal membuang asam berlebih setelah makan"
  ],
  "kunciIndex": 1,
  "kunci": "Tiap H+ ke lambung diikuti satu HCO3− ke darah",
  "rationale": "Kuliah: mukosa lambung kaya karbonik anhidrase; setelah makan sekresi HCl meningkat, tiap 1 H+ ke lambung diikuti 1 HCO3− ke darah → pH darah naik, urin alkalis.  —  **Diskriminator:** asam ke lumen = basa ke darah (penukar HCO3−/Cl− basolateral).",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: mukosa lambung kaya karbonik anhidrase; setelah makan sekresi HCl meningkat, tiap 1 H+ ke lambung diikuti 1 HCO3− ke darah → pH darah naik, urin alkalis.",
  "diskriminator": "asam ke lumen = basa ke darah (penukar HCO3−/Cl− basolateral).",
  "level": "medium"
 },
 {
  "n": 51,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Tiga perangsang sekresi HCl pada reseptor sel parietal adalah…",
  "opsi": [
   "Sekretin, CCK, GIP",
   "Somatostatin, PGE2, epinefrin",
   "Gastrin, sekretin, histamin",
   "Asetilkolin, gastrin, histamin",
   "Asetilkolin, somatostatin, histamin"
  ],
  "kunciIndex": 3,
  "kunci": "Asetilkolin, gastrin, histamin",
  "rationale": "Kuliah: reseptor sel parietal yang merangsang HCl: asetilkolin → n. vagus; gastrin → hormon endokrin; histamin → parakrin. PGE2 (via Gi) justru menurunkan.  —  **Diskriminator:** ACh–gastrin–histamin; somatostatin & PGE2 = penghambat.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: reseptor sel parietal yang merangsang HCl: asetilkolin → n. vagus; gastrin → hormon endokrin; histamin → parakrin. PGE2 (via Gi) justru menurunkan.",
  "diskriminator": "ACh–gastrin–histamin; somatostatin & PGE2 = penghambat.",
  "level": "easy"
 },
 {
  "n": 52,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Obat antagonis H2 menurunkan sekresi asam karena…",
  "opsi": [
   "Memblok reseptor muskarinik sehingga Ca2+ tidak naik",
   "Memblok reseptor H2 sehingga cAMP sel parietal tidak naik",
   "Menetralkan HCl yang sudah ada di lumen",
   "Menghambat pompa H+/K+-ATPase secara ireversibel di membran apikal",
   "Memblok reseptor gastrin sehingga Ca2+ tidak naik"
  ],
  "kunciIndex": 1,
  "kunci": "Memblok reseptor H2 sehingga cAMP sel parietal tidak naik",
  "rationale": "Kuliah: histamine analogs that block HCl secretion = H2 antagonists. Gambar regulasi: histamin → H2 → Gs → adenilat siklase → cAMP → protein kinase → H+ transport. Kuliah histologi: simetidin, ranitidin; PPI (omeprazol) menghambat pompa H+/K+.  —  **Diskriminator:** H2 blocker = di reseptor; PPI = di pompa.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: histamine analogs that block HCl secretion = H2 antagonists. Gambar regulasi: histamin → H2 → Gs → adenilat siklase → cAMP → protein kinase → H+ transport. Kuliah histologi: simetidin, ranitidin; PPI (omeprazol) menghambat pompa H+/K+.",
  "diskriminator": "H2 blocker = di reseptor; PPI = di pompa.",
  "level": "hard"
 },
 {
  "n": 53,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Pada gambar regulasi asam lambung, asetilkolin dan gastrin meningkatkan sekresi asam melalui…",
  "opsi": [
   "Penurunan cAMP via Gi",
   "Peningkatan cAMP via Gs",
   "Peningkatan cAMP melalui protein Gs dan adenilat siklase",
   "Peningkatan Ca2+ intrasel",
   "Pembukaan kanal Na+"
  ],
  "kunciIndex": 3,
  "kunci": "Peningkatan Ca2+ intrasel",
  "rationale": "Figure 26-9: ACh (reseptor M) dan gastrin bekerja lewat Ca2+ intrasel; histamin (H2) lewat Gs → cAMP; PGE2 lewat Gi → menurunkan cAMP.  —  **Diskriminator:** histamin = cAMP; ACh & gastrin = Ca2+.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Figure 26-9: ACh (reseptor M) dan gastrin bekerja lewat Ca2+ intrasel; histamin (H2) lewat Gs → cAMP; PGE2 lewat Gi → menurunkan cAMP.",
  "diskriminator": "histamin = cAMP; ACh & gastrin = Ca2+.",
  "level": "hard"
 },
 {
  "n": 54,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Mekanisme umpan balik 'chemostat' pada antrum mempertahankan pH sekitar 1,5 dengan cara…",
  "opsi": [
   "Gastrin menghambat sel parietal",
   "H+ di antrum merangsang sel G melepaskan lebih banyak gastrin",
   "H+ merangsang sekresi gastrin",
   "H+ di antrum menghambat sekresi gastrin",
   "H+ merangsang sekresi histamin"
  ],
  "kunciIndex": 3,
  "kunci": "H+ di antrum menghambat sekresi gastrin",
  "rationale": "Gambar 'Control HCl secretion': chemostat feedback maintains pH in antrum ≈1,5 — H+ menghambat sekresi gastrin dari sel G antrum.  —  **Diskriminator:** asam cukup → matikan gastrin (umpan balik negatif).",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Gambar 'Control HCl secretion': chemostat feedback maintains pH in antrum ≈1,5 — H+ menghambat sekresi gastrin dari sel G antrum.",
  "diskriminator": "asam cukup → matikan gastrin (umpan balik negatif).",
  "level": "hard"
 },
 {
  "n": 55,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Mukosa lambung tahan terhadap HCl dan pepsin karena…",
  "opsi": [
   "Bikarbonat darah, epitel berlapis, regenerasi lambat",
   "Mukus alkali, tight junction, regenerasi tinggi",
   "Mukus alkali, epitel berkeratin, tanpa tight junction",
   "pH lumen netral, tight junction, pepsin inaktif",
   "Epitel berkeratin, mukus asam, regenerasi lambat"
  ],
  "kunciIndex": 1,
  "kunci": "Mukus alkali, tight junction, regenerasi tinggi",
  "rationale": "Kuliah: mukosa lambung resisten terhadap HCl dan pepsin karena lapisan mukosa yang alkali, tight junction, daya regenerasi tinggi.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: mukosa lambung resisten terhadap HCl dan pepsin karena lapisan mukosa yang alkali, tight junction, daya regenerasi tinggi.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 56,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Pengatur sekresi lambung secara neural menurut kuliah adalah…",
  "opsi": [
   "N. pudendus",
   "N. phrenicus dan refleks spinal sakral",
   "N. X dan refleks enterik setempat",
   "N. trigeminus dan refleks enterik",
   "Simpatis saja"
  ],
  "kunciIndex": 2,
  "kunci": "N. X dan refleks enterik setempat",
  "rationale": "Kuliah: pengaturan sekresi lambung neural: N. X, refleks enterik setempat; hormonal: gastrin, histamin, prostaglandin, glukokortikoid, epinefrin & norepinefrin, kafein, alkohol, asam amino.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: pengaturan sekresi lambung neural: N. X, refleks enterik setempat; hormonal: gastrin, histamin, prostaglandin, glukokortikoid, epinefrin & norepinefrin, kafein, alkohol, asam amino.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 57,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Fase sekresi lambung yang dipicu pusat vagus di medula sebelum makanan masuk lambung adalah…",
  "opsi": [
   "Fase interdigestif",
   "Fase sefalik",
   "Fase pasca-absorptif",
   "Fase gastrik",
   "Fase intestinal"
  ],
  "kunciIndex": 1,
  "kunci": "Fase sefalik",
  "rationale": "Gambar 'Fase sekresi lambung': fase sefalik melalui vagus; fase gastrik: refleks sekretoris saraf setempat, refleks vagus, perangsangan gastrin; fase intestinal: mekanisme saraf dan hormonal.  —  **Diskriminator:** sefalik = dari otak (vagus).",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Gambar 'Fase sekresi lambung': fase sefalik melalui vagus; fase gastrik: refleks sekretoris saraf setempat, refleks vagus, perangsangan gastrin; fase intestinal: mekanisme saraf dan hormonal.",
  "diskriminator": "sefalik = dari otak (vagus).",
  "level": "easy"
 },
 {
  "n": 58,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Basal Acid Output (BAO) adalah…",
  "opsi": [
   "Sekresi HCl maksimal 20–40 mEq/jam setelah makan",
   "Sekresi HCl 1–5 mEq/jam saat fase gastrik",
   "Sekresi bikarbonat pankreas saat interdigestif",
   "Sekresi pepsin saat fase sefalik",
   "Sekresi HCl lambat 1–5 mEq/jam saat interdigestif"
  ],
  "kunciIndex": 4,
  "kunci": "Sekresi HCl lambat 1–5 mEq/jam saat interdigestif",
  "rationale": "Kuliah: selama interdigestif sekresi HCl tetap berlangsung lambat 1–5 mEq/jam = BAO (terutama mukus, sedikit asam dan pepsin). Emosi kuat lewat vagus dapat menaikkan BAO.  —  **Diskriminator:** basal = saat tidak makan.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: selama interdigestif sekresi HCl tetap berlangsung lambat 1–5 mEq/jam = BAO (terutama mukus, sedikit asam dan pepsin). Emosi kuat lewat vagus dapat menaikkan BAO.",
  "diskriminator": "basal = saat tidak makan.",
  "level": "easy"
 },
 {
  "n": 59,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Perbedaan klinis tukak duodenum dan tukak lambung menurut kuliah adalah…",
  "opsi": [
   "BAO tidak berbeda dan tidak berarti",
   "BAO tinggi pada tukak lambung, normal atau rendah pada tukak duodenum",
   "Keduanya BAO rendah",
   "Keduanya BAO tinggi",
   "BAO tinggi pada tukak duodenum, normal pada tukak lambung"
  ],
  "kunciIndex": 4,
  "kunci": "BAO tinggi pada tukak duodenum, normal pada tukak lambung",
  "rationale": "Kuliah: tukak duodenum BAO tinggi, tukak lambung BAO normal → secara klinis berbeda. Tukak lambung lebih berhubungan dengan lemahnya pertahanan mukosa.  —  **Diskriminator:** duodenum = 'kebanyakan asam'; lambung = 'pertahanan lemah'.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: tukak duodenum BAO tinggi, tukak lambung BAO normal → secara klinis berbeda. Tukak lambung lebih berhubungan dengan lemahnya pertahanan mukosa.",
  "diskriminator": "duodenum = 'kebanyakan asam'; lambung = 'pertahanan lemah'.",
  "level": "medium"
 },
 {
  "n": 60,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Lokasi di duodenum yang paling sering terkena ulkus peptikum menurut kuliah adalah…",
  "opsi": [
   "Flexura duodenojejunalis",
   "Pars horizontalis",
   "Papilla duodeni major",
   "Pars ascendens",
   "Duodenal bulb"
  ],
  "kunciIndex": 4,
  "kunci": "Duodenal bulb",
  "rationale": "Kuliah: duodenal bulb = lokasi di duodenum yang paling sering terkena ulkus peptikum. Penyebab ulkus di slide: kandungan asam dan peptik tinggi, iritasi, suplai darah buruk, sekresi mukus buruk, infeksi.  —  **Diskriminator:** bulbus = tempat pertama kimus asam mendarat.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "Kuliah: duodenal bulb = lokasi di duodenum yang paling sering terkena ulkus peptikum. Penyebab ulkus di slide: kandungan asam dan peptik tinggi, iritasi, suplai darah buruk, sekresi mukus buruk, infeksi.",
  "diskriminator": "bulbus = tempat pertama kimus asam mendarat.",
  "level": "easy"
 },
 {
  "n": 61,
  "modul": "Fisiologi · Usus Halus",
  "q": "Duodenum dilindungi dari asam lambung oleh…",
  "opsi": [
   "Sel parietal duodenum yang mensekresi bikarbonat dan pepsin penetral",
   "Pepsin yang mencerna kelebihan asam",
   "Lapisan keratin dan mukus asam",
   "Buffer bikarbonat dan mukus alkalis kelenjar Brunner",
   "Lapisan lemak dan empedu asam"
  ],
  "kunciIndex": 3,
  "kunci": "Buffer bikarbonat dan mukus alkalis kelenjar Brunner",
  "rationale": "Kuliah: duodenum dilindungi aktivitas asam oleh daya buffer bikarbonat; di duodenum bermuara getah pankreas dan empedu, dan ada kelenjar Brunner yang mensekresi mukus alkalis.  —  **Diskriminator:** Brunner = kelenjar khas duodenum.",
  "grup": "Usus Halus",
  "bahas": "Kuliah: duodenum dilindungi aktivitas asam oleh daya buffer bikarbonat; di duodenum bermuara getah pankreas dan empedu, dan ada kelenjar Brunner yang mensekresi mukus alkalis.",
  "diskriminator": "Brunner = kelenjar khas duodenum.",
  "level": "easy"
 },
 {
  "n": 62,
  "modul": "Fisiologi · Usus Halus",
  "q": "Tiga tipe kontraksi usus halus menurut kuliah adalah…",
  "opsi": [
   "Gerakan massa, haustral, dan defekasi",
   "Peristaltik, kontraksi konstriktif, dan gerakan vili",
   "Primer, sekunder, dan tersier",
   "Gerakan massa, kontraksi haustral, dan refleks defekasi",
   "Retropulsif, pompa pilorus, dan hunger contraction"
  ],
  "kunciIndex": 1,
  "kunci": "Peristaltik, kontraksi konstriktif, dan gerakan vili",
  "rationale": "Kuliah: usus halus mempunyai 3 tipe kontraksi: peristaltik, kontraksi konstriktif, gerakan vili.  —  **Diskriminator:** gerakan massa & haustral = milik kolon.",
  "grup": "Usus Halus",
  "bahas": "Kuliah: usus halus mempunyai 3 tipe kontraksi: peristaltik, kontraksi konstriktif, gerakan vili.",
  "diskriminator": "gerakan massa & haustral = milik kolon.",
  "level": "easy"
 },
 {
  "n": 63,
  "modul": "Fisiologi · Usus Halus",
  "q": "Enterosit di dalam kripte Lieberkühn berfungsi…",
  "opsi": [
   "Mensekresi HCl",
   "Menyerap glukosa dan asam amino bersama Na+",
   "Mensekresi air dan elektrolit",
   "Menyerap sari makanan",
   "Mensekresi enzim pankreas"
  ],
  "kunciIndex": 2,
  "kunci": "Mensekresi air dan elektrolit",
  "rationale": "Kuliah: enterosit di permukaan vili untuk absorpsi sari makanan; di dalam kripte mensekresi air dan elektrolit; sel goblet mensekresi mukus.  —  **Diskriminator:** vili = serap; kripte = sekresi.",
  "grup": "Usus Halus",
  "bahas": "Kuliah: enterosit di permukaan vili untuk absorpsi sari makanan; di dalam kripte mensekresi air dan elektrolit; sel goblet mensekresi mukus.",
  "diskriminator": "vili = serap; kripte = sekresi.",
  "level": "medium"
 },
 {
  "n": 64,
  "modul": "Fisiologi · Usus Halus",
  "q": "Enzim brush border enterosit yang mengaktifkan tripsinogen adalah…",
  "opsi": [
   "Enterokinase",
   "Maltase",
   "Fosfatase",
   "Laktase",
   "Aminopeptidase"
  ],
  "kunciIndex": 0,
  "kunci": "Enterokinase",
  "rationale": "Kuliah: enterosit mengandung peptidase (aminopeptidase, dipeptidase, nukleopeptidase, nukleosidase, enterokinase yang mengaktifkan tripsinogen), disakaridase (maltase, laktase, sukrase, isomaltase), fosfatase, lipase intestinum.  —  **Diskriminator:** enterokinase = kunci rantai aktivasi zimogen pankreas.",
  "grup": "Usus Halus",
  "bahas": "Kuliah: enterosit mengandung peptidase (aminopeptidase, dipeptidase, nukleopeptidase, nukleosidase, enterokinase yang mengaktifkan tripsinogen), disakaridase (maltase, laktase, sukrase, isomaltase), fosfatase, lipase intestinum.",
  "diskriminator": "enterokinase = kunci rantai aktivasi zimogen pankreas.",
  "level": "easy"
 },
 {
  "n": 65,
  "modul": "Fisiologi · Usus Halus",
  "q": "Pengaturan sekresi usus halus secara ekstrinsik adalah…",
  "opsi": [
   "Simpatis meningkatkan sekresi, parasimpatis menghambat sekresi",
   "Hanya hormonal",
   "Hanya refleks enterik",
   "Simpatis meningkatkan, parasimpatis menghambat",
   "Parasimpatis meningkatkan, simpatis menghambat sekresi"
  ],
  "kunciIndex": 4,
  "kunci": "Parasimpatis meningkatkan, simpatis menghambat sekresi",
  "rationale": "Kuliah: neural — sistem enterik (rangsang taktil, iritasi, regangan) dan ekstrinsik (parasimpatik meningkatkan, simpatis menghambat sekresi); humoral.",
  "grup": "Usus Halus",
  "bahas": "Kuliah: neural — sistem enterik (rangsang taktil, iritasi, regangan) dan ekstrinsik (parasimpatik meningkatkan, simpatis menghambat sekresi); humoral.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 66,
  "modul": "Fisiologi · Kolon & Defekasi",
  "q": "Fungsi kolon menurut kuliah adalah…",
  "opsi": [
   "Sekresi enzim pencernaan, absorpsi asam amino",
   "Absorpsi B12 bersama faktor intrinsik, absorpsi lemak",
   "Absorpsi air–elektrolit, sekresi empedu, absorpsi glukosa",
   "Absorpsi air–elektrolit, penimbunan feses, vitamin dari mikrobiota",
   "Pencernaan protein, absorpsi glukosa, penimbunan feses"
  ],
  "kunciIndex": 3,
  "kunci": "Absorpsi air–elektrolit, penimbunan feses, vitamin dari mikrobiota",
  "rationale": "Kuliah: fungsi kolon: absorpsi air & elektrolit; penimbunan feses; produksi dan absorpsi vitamin (B kompleks dan K) oleh mikrobiota usus.  —  **Diskriminator:** B12 diserap di ileum, bukan kolon.",
  "grup": "Kolon & Defekasi",
  "bahas": "Kuliah: fungsi kolon: absorpsi air & elektrolit; penimbunan feses; produksi dan absorpsi vitamin (B kompleks dan K) oleh mikrobiota usus.",
  "diskriminator": "B12 diserap di ileum, bukan kolon.",
  "level": "easy"
 },
 {
  "n": 67,
  "modul": "Fisiologi · Kolon & Defekasi",
  "q": "Fungsi valvula ileocaecal menurut kuliah adalah…",
  "opsi": [
   "Mensekresi mukus untuk melicinkan feses",
   "Mencegah regurgitasi ileum ke jejunum",
   "Mendorong isi ileum ke kolon secepat mungkin",
   "Mengatur aliran empedu ke ileum",
   "Mencegah regurgitasi kolon dan menahan isi ileum agar absorpsi sempurna"
  ],
  "kunciIndex": 4,
  "kunci": "Mencegah regurgitasi kolon dan menahan isi ileum agar absorpsi sempurna",
  "rationale": "Kuliah: fungsi valvula ileocekal: mencegah regurgitasi isi kolon; menghambat pengosongan isi ileum sehingga absorpsi ileum lebih sempurna.  —  **Diskriminator:** katup satu arah + rem agar ileum sempat menyerap.",
  "grup": "Kolon & Defekasi",
  "bahas": "Kuliah: fungsi valvula ileocekal: mencegah regurgitasi isi kolon; menghambat pengosongan isi ileum sehingga absorpsi ileum lebih sempurna.",
  "diskriminator": "katup satu arah + rem agar ileum sempat menyerap.",
  "level": "medium"
 },
 {
  "n": 68,
  "modul": "Fisiologi · Kolon & Defekasi",
  "q": "Divertikulum kolon menurut kuliah terbentuk bila…",
  "opsi": [
   "Taenia coli memanjang sehingga haustra hilang",
   "Muskularis eksterna haustra lemah sehingga dinding menggelembung",
   "Mukosa kolon membentuk vili tinggi",
   "Sfingter ani internus lemah sehingga rektum melebar",
   "Kontraksi haustra terlalu kuat sehingga lumen menyempit"
  ],
  "kunciIndex": 1,
  "kunci": "Muskularis eksterna haustra lemah sehingga dinding menggelembung",
  "rationale": "Kuliah: kontraksi gabungan taenia dan sirkuler membentuk haustra; bila muskularis eksterna haustra lemah → menggelembung = divertikulum.",
  "grup": "Kolon & Defekasi",
  "bahas": "Kuliah: kontraksi gabungan taenia dan sirkuler membentuk haustra; bila muskularis eksterna haustra lemah → menggelembung = divertikulum.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 69,
  "modul": "Fisiologi · Kolon & Defekasi",
  "q": "Gerakan massa kolon setelah makan ditimbulkan oleh…",
  "opsi": [
   "Refleks enterogastrik dan kolonoileal",
   "Refleks renointestinal",
   "Refleks gastrokolik dan duodenokolik",
   "Motilin saat puasa",
   "Hormon sekretin dan CCK"
  ],
  "kunciIndex": 2,
  "kunci": "Refleks gastrokolik dan duodenokolik",
  "rationale": "Kuliah: timbulnya gerakan massa sesudah makan disebabkan refleks gastrokolik dan duodenokolik akibat perangsangan lambung dan duodenum; iritasi kolon juga dapat menimbulkannya.  —  **Diskriminator:** makan → lambung meregang → kolon mendorong (sebab ingin BAB setelah makan).",
  "grup": "Kolon & Defekasi",
  "bahas": "Kuliah: timbulnya gerakan massa sesudah makan disebabkan refleks gastrokolik dan duodenokolik akibat perangsangan lambung dan duodenum; iritasi kolon juga dapat menimbulkannya.",
  "diskriminator": "makan → lambung meregang → kolon mendorong (sebab ingin BAB setelah makan).",
  "level": "medium"
 },
 {
  "n": 70,
  "modul": "Fisiologi · Kolon & Defekasi",
  "q": "Sekresi kolon menurut kuliah berupa…",
  "opsi": [
   "Enzim pencerna protein dan amilase dalam mukus",
   "Enzim pencernaan protein",
   "Empedu",
   "Mukus yang kaya ion bikarbonat",
   "HCl"
  ],
  "kunciIndex": 3,
  "kunci": "Mukus yang kaya ion bikarbonat",
  "rationale": "Kuliah: sekresi kolon hanya berupa mukus kaya bikarbonat: mencegah ekskoriasi, melekatkan bahan feses, melindungi dari bakteri dan dari asam dalam feses.  —  **Diskriminator:** kolon tidak mensekresi enzim.",
  "grup": "Kolon & Defekasi",
  "bahas": "Kuliah: sekresi kolon hanya berupa mukus kaya bikarbonat: mencegah ekskoriasi, melekatkan bahan feses, melindungi dari bakteri dan dari asam dalam feses.",
  "diskriminator": "kolon tidak mensekresi enzim.",
  "level": "easy"
 },
 {
  "n": 71,
  "modul": "Fisiologi · Kolon & Defekasi",
  "q": "Pada refleks defekasi, sfingter ani internus relaksasi karena…",
  "opsi": [
   "Perintah sadar korteks melalui n. pudendus",
   "Hormon gastrin yang dilepas setelah makan",
   "Rangsang simpatis lumbal yang merelaksasi otot polos",
   "Sinyal penghambat pleksus mienterikus saat gelombang peristaltik mendekat",
   "Kontraksi sfingter eksternus yang menariknya terbuka"
  ],
  "kunciIndex": 3,
  "kunci": "Sinyal penghambat pleksus mienterikus saat gelombang peristaltik mendekat",
  "rationale": "Kuliah: regangan rektum → sinyal aferen menyebar lewat pleksus mienterikus → peristaltik di kolon desenden, sigmoid, rektum; saat mendekati anus sfingter internus relaksasi oleh sinyal penghambat pleksus mienterikus, dan secara sadar sfingter eksternus juga relaksasi.  —  **Diskriminator:** internus = polos, refleks; eksternus = lurik, sadar.",
  "grup": "Kolon & Defekasi",
  "bahas": "Kuliah: regangan rektum → sinyal aferen menyebar lewat pleksus mienterikus → peristaltik di kolon desenden, sigmoid, rektum; saat mendekati anus sfingter internus relaksasi oleh sinyal penghambat pleksus mienterikus, dan secara sadar sfingter eksternus juga relaksasi.",
  "diskriminator": "internus = polos, refleks; eksternus = lurik, sadar.",
  "level": "medium"
 },
 {
  "n": 72,
  "modul": "Fisiologi · Kolon & Defekasi",
  "q": "Sfingter ani eksternus berbeda dari internus karena eksternus merupakan…",
  "opsi": [
   "Lanjutan muskularis mukosa",
   "Otot polos involunter yang dipersarafi pleksus mienterikus",
   "Jaringan ikat elastis",
   "Otot lurik yang dapat dikendalikan secara sadar",
   "Otot polos yang dipersarafi pleksus mienterikus"
  ],
  "kunciIndex": 3,
  "kunci": "Otot lurik yang dapat dikendalikan secara sadar",
  "rationale": "Kuliah: pendorongan feses terus-menerus dicegah oleh sfingter ani internus (otot polos) dan sfingter ani eksternus (otot lurik).",
  "grup": "Kolon & Defekasi",
  "bahas": "Kuliah: pendorongan feses terus-menerus dicegah oleh sfingter ani internus (otot polos) dan sfingter ani eksternus (otot lurik).",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 73,
  "modul": "Fisiologi · Kolon & Defekasi",
  "q": "Appendix menurut kuliah fisiologi…",
  "opsi": [
   "Tanpa fungsi pencernaan, tetapi mengandung nodus limfatikus",
   "Menyerap vitamin B12 dan asam empedu",
   "Menyimpan empedu di antara jam makan",
   "Menghasilkan enzim pencerna selulosa",
   "Mensekresi mukus alkali untuk kolon"
  ],
  "kunciIndex": 0,
  "kunci": "Tanpa fungsi pencernaan, tetapi mengandung nodus limfatikus",
  "rationale": "Kuliah: appendix tidak mempunyai fungsi dalam sistem pencernaan, mengandung nodus limfatikus, bila radang → appendicitis.",
  "grup": "Kolon & Defekasi",
  "bahas": "Kuliah: appendix tidak mempunyai fungsi dalam sistem pencernaan, mengandung nodus limfatikus, bila radang → appendicitis.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 74,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Dasar utama proses pencernaan kimiawi adalah…",
  "opsi": [
   "Oksidasi",
   "Reduksi",
   "Fosforilasi",
   "Hidrolisis",
   "Kondensasi"
  ],
  "kunciIndex": 3,
  "kunci": "Hidrolisis",
  "rationale": "Kuliah: proses pencernaan membutuhkan enzim spesifik; dasar utama proses pencernaan adalah hidrolisis.  —  **Diskriminator:** memecah ikatan dengan menambahkan air.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: proses pencernaan membutuhkan enzim spesifik; dasar utama proses pencernaan adalah hidrolisis.",
  "diskriminator": "memecah ikatan dengan menambahkan air.",
  "level": "easy"
 },
 {
  "n": 75,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Hasil kerja amilase pankreas pada amilum adalah…",
  "opsi": [
   "Maltosa, laktosa, dan sukrosa",
   "Maltosa, maltotriosa, dan oligosakarida",
   "Glukosa bebas dan glikogen",
   "Sukrosa, maltosa, dan glukosa",
   "Glukosa, fruktosa, dan galaktosa yang langsung diserap"
  ],
  "kunciIndex": 1,
  "kunci": "Maltosa, maltotriosa, dan oligosakarida",
  "rationale": "Kuliah: pencernaan KH diteruskan di duodenum oleh amilase pankreas (α-amilase), menghasilkan disakarida maltosa, trisakarida maltotriosa, dan oligosakarida; kemudian dihidrolisis enzim brush border menjadi monosakarida.  —  **Diskriminator:** amilase tidak menghasilkan glukosa bebas dalam jumlah berarti; brush border yang menuntaskan.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: pencernaan KH diteruskan di duodenum oleh amilase pankreas (α-amilase), menghasilkan disakarida maltosa, trisakarida maltotriosa, dan oligosakarida; kemudian dihidrolisis enzim brush border menjadi monosakarida.",
  "diskriminator": "amilase tidak menghasilkan glukosa bebas dalam jumlah berarti; brush border yang menuntaskan.",
  "level": "medium"
 },
 {
  "n": 76,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Laktase memecah laktosa menjadi…",
  "opsi": [
   "Galaktosa dan fruktosa",
   "Glukosa dan galaktosa",
   "Glukosa dan fruktosa",
   "Maltosa",
   "Dua glukosa"
  ],
  "kunciIndex": 1,
  "kunci": "Glukosa dan galaktosa",
  "rationale": "Kuliah: maltosa —maltase→ 2 glukosa; sukrosa —sukrase→ glukosa + fruktosa; laktosa —laktase→ glukosa + galaktosa.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: maltosa —maltase→ 2 glukosa; sukrosa —sukrase→ glukosa + fruktosa; laktosa —laktase→ glukosa + galaktosa.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 77,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Absorpsi glukosa di usus terjadi melalui…",
  "opsi": [
   "Kotranspor aktif dengan Na+ dan solvent drag",
   "Difusi terfasilitasi lewat GLUT-5 tanpa bergantung Na+",
   "Difusi sederhana dan pinositosis",
   "Transpor aktif primer dengan ATP langsung",
   "GLUT-5 tanpa Na+ dan solvent drag"
  ],
  "kunciIndex": 0,
  "kunci": "Kotranspor aktif dengan Na+ dan solvent drag",
  "rationale": "Kuliah: absorpsi glukosa dengan kotranspor aktif dengan Na dan solvent drag; galaktosa mirip glukosa; fruktosa difusi fasilitasi.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: absorpsi glukosa dengan kotranspor aktif dengan Na dan solvent drag; galaktosa mirip glukosa; fruktosa difusi fasilitasi.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 78,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Konsentrasi Na+ yang rendah di permukaan epitel usus akan…",
  "opsi": [
   "Mempercepat absorpsi fruktosa lewat SGLT-1",
   "Mempercepat absorpsi glukosa karena gradien glukosa naik",
   "Menghambat absorpsi glukosa karena SGLT-1 membawa Na+ dan glukosa bersama",
   "Tidak berpengaruh karena glukosa diserap lewat GLUT-5",
   "Menghambat absorpsi lemak karena misel butuh Na+"
  ],
  "kunciIndex": 2,
  "kunci": "Menghambat absorpsi glukosa karena SGLT-1 membawa Na+ dan glukosa bersama",
  "rationale": "Kuliah: Na tinggi di permukaan epitel mempermudah absorpsi glukosa, Na rendah menghambat, karena memakai symport SGLT-1 yang sama; Na lalu dipompa keluar sel, glukosa ke interstisium lewat GLUT-2.  —  **Diskriminator:** dasar oralit: glukosa + Na bersama-sama.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: Na tinggi di permukaan epitel mempermudah absorpsi glukosa, Na rendah menghambat, karena memakai symport SGLT-1 yang sama; Na lalu dipompa keluar sel, glukosa ke interstisium lewat GLUT-2.",
  "diskriminator": "dasar oralit: glukosa + Na bersama-sama.",
  "level": "hard"
 },
 {
  "n": 79,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Fruktosa diserap dari lumen ke enterosit melalui…",
  "opsi": [
   "SGLT-1, kotranspor aktif sekunder bersama Na+ seperti glukosa",
   "SGLT-1, kotranspor dengan Na+",
   "GLUT-2, transpor aktif sekunder",
   "GLUT-4, bergantung insulin",
   "GLUT-5, difusi terfasilitasi tanpa Na+"
  ],
  "kunciIndex": 4,
  "kunci": "GLUT-5, difusi terfasilitasi tanpa Na+",
  "rationale": "Kuliah: penyerapan fruktosa tidak bergantung Na; difusi fasilitasi lewat GLUT-5 lalu keluar ke interstisium lewat GLUT-2; sebagian fruktosa diubah jadi glukosa di enterosit.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: penyerapan fruktosa tidak bergantung Na; difusi fasilitasi lewat GLUT-5 lalu keluar ke interstisium lewat GLUT-2; sebagian fruktosa diubah jadi glukosa di enterosit.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 80,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Transporter glukosa yang dirangsang insulin dan terdapat di otot rangka, jantung, dan jaringan adiposa adalah…",
  "opsi": [
   "GLUT-4",
   "GLUT-2 (sensor glukosa sel B)",
   "GLUT-1",
   "GLUT-5",
   "GLUT-3"
  ],
  "kunciIndex": 0,
  "kunci": "GLUT-4",
  "rationale": "Tabel transporter: GLUT-1 ambilan basal (plasenta, otak, eritrosit, ginjal, kolon); GLUT-2 sensor glukosa sel B dan keluarnya glukosa dari epitel usus-ginjal; GLUT-3 basal (otak, plasenta, ginjal); GLUT-4 dirangsang insulin (otot, jantung, adiposa); GLUT-5 penyerapan makanan (jejunum).  —  **Diskriminator:** 4 = insulin; 2 = sensor sel B & basolateral usus; 5 = fruktosa.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Tabel transporter: GLUT-1 ambilan basal (plasenta, otak, eritrosit, ginjal, kolon); GLUT-2 sensor glukosa sel B dan keluarnya glukosa dari epitel usus-ginjal; GLUT-3 basal (otak, plasenta, ginjal); GLUT-4 dirangsang insulin (otot, jantung, adiposa); GLUT-5 penyerapan makanan (jejunum).",
  "diskriminator": "4 = insulin; 2 = sensor sel B & basolateral usus; 5 = fruktosa.",
  "level": "easy"
 },
 {
  "n": 81,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "GLUT-2 berfungsi sebagai…",
  "opsi": [
   "Transporter yang dirangsang insulin di otot dan adiposa",
   "Transporter basal glukosa di otak dan plasenta",
   "Sensor glukosa sel B dan pengeluar glukosa dari epitel usus–ginjal",
   "Kotransporter Na+–glukosa di sisi lumen usus",
   "Transporter fruktosa di sisi lumen jejunum"
  ],
  "kunciIndex": 2,
  "kunci": "Sensor glukosa sel B dan pengeluar glukosa dari epitel usus–ginjal",
  "rationale": "Tabel kuliah: GLUT-2 = sensor glukosa sel B, membawa keluar glukosa dari sel epitel usus dan ginjal; tempat: sel B pankreas, hati, epitel usus dan ginjal.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Tabel kuliah: GLUT-2 = sensor glukosa sel B, membawa keluar glukosa dari sel epitel usus dan ginjal; tempat: sel B pankreas, hati, epitel usus dan ginjal.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 82,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Proporsi karbohidrat yang diabsorpsi menurut kuliah adalah…",
  "opsi": [
   "Fruktosa ±80 %, glukosa dan galaktosa ±20 %",
   "Glukosa ±80 %, galaktosa dan fruktosa ±20 %",
   "Glukosa ±50 %, disakarida ±50 %",
   "Disakarida ±80 %, monosakarida ±20 % karena brush border lambat",
   "Galaktosa ±80 %, glukosa dan fruktosa ±20 %"
  ],
  "kunciIndex": 1,
  "kunci": "Glukosa ±80 %, galaktosa dan fruktosa ±20 %",
  "rationale": "Kuliah: KH diabsorpsi terutama dalam bentuk monosakarida, sedikit disakarida, tidak pernah molekul yang lebih besar; glukosa 80 %, galaktosa dan fruktosa 20 %.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: KH diabsorpsi terutama dalam bentuk monosakarida, sedikit disakarida, tidak pernah molekul yang lebih besar; glukosa 80 %, galaktosa dan fruktosa 20 %.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 83,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Selulosa, hemiselulosa, dan lignin di usus…",
  "opsi": [
   "Tidak dicerna dan tidak diserap; menjadi bahan feses",
   "Dicerna laktase menjadi galaktosa",
   "Diserap utuh di kolon sebagai serat",
   "Dicerna amilase pankreas menjadi glukosa",
   "Dicerna bakteri lalu diserap utuh di ileum"
  ],
  "kunciIndex": 0,
  "kunci": "Tidak dicerna dan tidak diserap; menjadi bahan feses",
  "rationale": "Kuliah: selulosa, hemiselulosa, lignin tidak dicerna dan tidak diabsorpsi, berfungsi sebagai bahan pembentuk feses.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: selulosa, hemiselulosa, lignin tidak dicerna dan tidak diabsorpsi, berfungsi sebagai bahan pembentuk feses.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 84,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Protein yang terutama dicerna pepsin menurut kuliah adalah…",
  "opsi": [
   "Albumin",
   "Kolagen",
   "Keratin",
   "Kasein susu dan albumin telur",
   "Elastin"
  ],
  "kunciIndex": 1,
  "kunci": "Kolagen",
  "rationale": "Kuliah: pencernaan protein dimulai di lambung oleh pepsin (hidrolisis ikatan peptida → polipeptida rantai pendek); pepsin terutama mencerna kolagen — penting untuk menembus jaringan ikat daging.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: pencernaan protein dimulai di lambung oleh pepsin (hidrolisis ikatan peptida → polipeptida rantai pendek); pepsin terutama mencerna kolagen — penting untuk menembus jaringan ikat daging.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 85,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Sumber protein yang dicerna di usus menurut kuliah adalah…",
  "opsi": [
   "75 % makanan, 25 % deskuamasi mukosa",
   "25 % makanan, 50 % getah pencernaan, 25 % bakteri",
   "50 % makanan, 25 % getah pencernaan, 25 % deskuamasi mukosa",
   "50 % makanan, 50 % deskuamasi mukosa",
   "75 % makanan, 25 % bakteri kolon yang mati dan tercerna kembali"
  ],
  "kunciIndex": 2,
  "kunci": "50 % makanan, 25 % getah pencernaan, 25 % deskuamasi mukosa",
  "rationale": "Kuliah: sumber protein 50 % makanan, 25 % getah pencernaan, 25 % deskuamasi sel mukosa GIT.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: sumber protein 50 % makanan, 25 % getah pencernaan, 25 % deskuamasi sel mukosa GIT.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 86,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Asam amino diabsorpsi melalui…",
  "opsi": [
   "Kilomikron limfe",
   "Kotranspor aktif dengan Na+",
   "Difusi pasif mengikuti gradien konsentrasi",
   "GLUT-5",
   "Pinositosis"
  ],
  "kunciIndex": 1,
  "kunci": "Kotranspor aktif dengan Na+",
  "rationale": "Kuliah: asam amino diabsorpsi secara kotranspor aktif dengan Na. Gambar: di- dan tripeptida masuk lewat H+-peptide symport; di dalam sel dihidrolisis sehingga darah porta hanya berisi asam amino.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: asam amino diabsorpsi secara kotranspor aktif dengan Na. Gambar: di- dan tripeptida masuk lewat H+-peptide symport; di dalam sel dihidrolisis sehingga darah porta hanya berisi asam amino.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 87,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Emulsifikasi lemak di usus dilakukan oleh…",
  "opsi": [
   "Lipase pankreas yang memutus trigliserida menjadi butir kecil",
   "Amilase dan bikarbonat",
   "Lipase pankreas dan kolipase",
   "Pepsin dan HCl",
   "Misel: garam empedu, lesitin, kolesterol"
  ],
  "kunciIndex": 4,
  "kunci": "Misel: garam empedu, lesitin, kolesterol",
  "rationale": "Kuliah: misel (garam empedu, lesitin, kolesterol) memecah lemak menjadi butir halus (emulsifikasi), memperluas permukaan yang kontak dengan lipase.  —  **Diskriminator:** emulsi = fisik (memperluas permukaan); pemutus ikatan = lipase.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: misel (garam empedu, lesitin, kolesterol) memecah lemak menjadi butir halus (emulsifikasi), memperluas permukaan yang kontak dengan lipase.",
  "diskriminator": "emulsi = fisik (memperluas permukaan); pemutus ikatan = lipase.",
  "level": "medium"
 },
 {
  "n": 88,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Di dalam enterosit, asam lemak rantai panjang (C > 12)…",
  "opsi": [
   "Diesterifikasi lalu langsung masuk kapiler darah vili",
   "Diesterifikasi jadi trigliserida, dikemas kilomikron, masuk lakteal",
   "Langsung masuk vena porta tanpa diubah",
   "Dikemas misel lalu masuk vena porta",
   "Dioksidasi seluruhnya di dalam enterosit"
  ],
  "kunciIndex": 1,
  "kunci": "Diesterifikasi jadi trigliserida, dikemas kilomikron, masuk lakteal",
  "rationale": "Kuliah: asam lemak rantai panjang diesterifikasi kembali → trigliserida → kilomikron → limfatik (central lacteal) → sirkulasi lewat duktus torasikus; rantai pendek dan sedang langsung ke sistem porta.  —  **Diskriminator:** panjang → limfe; pendek/sedang → porta.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: asam lemak rantai panjang diesterifikasi kembali → trigliserida → kilomikron → limfatik (central lacteal) → sirkulasi lewat duktus torasikus; rantai pendek dan sedang langsung ke sistem porta.",
  "diskriminator": "panjang → limfe; pendek/sedang → porta.",
  "level": "medium"
 },
 {
  "n": 89,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Asam lemak rantai pendek dan sedang diabsorpsi ke…",
  "opsi": [
   "Sirkulasi sistem porta secara langsung",
   "Duktus torasikus",
   "Pembuluh limfe sebagai kilomikron",
   "Pembuluh limfe (lakteal) setelah dikemas menjadi kilomikron",
   "Kolon"
  ],
  "kunciIndex": 0,
  "kunci": "Sirkulasi sistem porta secara langsung",
  "rationale": "Kuliah: asam lemak rantai pendek dan sedang tidak diresintesis menjadi trigliserida, langsung diabsorpsi ke sirkulasi sistem porta.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: asam lemak rantai pendek dan sedang tidak diresintesis menjadi trigliserida, langsung diabsorpsi ke sirkulasi sistem porta.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 90,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Lemak (monogliserida dan asam lemak) melintasi membran enterosit dengan cara…",
  "opsi": [
   "Transpor aktif primer",
   "Endositosis kilomikron",
   "GLUT-5",
   "Difusi pasif",
   "Kotranspor dengan Na+"
  ],
  "kunciIndex": 3,
  "kunci": "Difusi pasif",
  "rationale": "Kuliah: trigliserida → (lipase pankreas, lipase intestinal) monogliserida + asam lemak; fosfolipid → (fosfolipase) asam lemak + lisolesitin; diabsorpsi secara difusi pasif.  —  **Diskriminator:** lemak larut dalam membran lipid → difusi.",
  "grup": "Digesti & Absorpsi",
  "bahas": "Kuliah: trigliserida → (lipase pankreas, lipase intestinal) monogliserida + asam lemak; fosfolipid → (fosfolipase) asam lemak + lisolesitin; diabsorpsi secara difusi pasif.",
  "diskriminator": "lemak larut dalam membran lipid → difusi.",
  "level": "easy"
 },
 {
  "n": 91,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Absorpsi air di usus terjadi secara…",
  "opsi": [
   "Endositosis, terutama di ileum",
   "Transpor aktif primer air oleh pompa ATP, terutama di kolon",
   "Filtrasi tekanan, terutama di duodenum",
   "Difusi mengikuti osmosis, terutama di jejunum",
   "Transpor aktif primer, terutama di kolon"
  ],
  "kunciIndex": 3,
  "kunci": "Difusi mengikuti osmosis, terutama di jejunum",
  "rationale": "Kuliah: air diabsorpsi langsung tanpa pencernaan; difusi mengikuti hukum osmosis; absorpsi air terutama di jejunum; ion monovalen lebih mudah diabsorpsi.  —  **Diskriminator:** air ikut zat terlarut.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: air diabsorpsi langsung tanpa pencernaan; difusi mengikuti hukum osmosis; absorpsi air terutama di jejunum; ion monovalen lebih mudah diabsorpsi.",
  "diskriminator": "air ikut zat terlarut.",
  "level": "easy"
 },
 {
  "n": 92,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Total cairan yang masuk GIT per hari (makanan + sekresi) menurut tabel kuliah adalah sekitar…",
  "opsi": [
   "7000 ml",
   "2000 ml (sesuai jumlah yang diminum dan dimakan)",
   "200 ml",
   "9000 ml",
   "1500 ml"
  ],
  "kunciIndex": 3,
  "kunci": "9000 ml",
  "rationale": "Tabel water turnover: ingested 2000; sekresi endogen 7000 (saliva 1500, lambung 2500, empedu 500, pankreas 1500, usus 1000); total input 9000; direabsorpsi 8800 (jejunum 5500, ileum 2000, kolon 1300); feses 200.  —  **Diskriminator:** 2000 masuk mulut + 7000 sekresi = 9000; yang keluar feses hanya 200.",
  "grup": "Air & Elektrolit",
  "bahas": "Tabel water turnover: ingested 2000; sekresi endogen 7000 (saliva 1500, lambung 2500, empedu 500, pankreas 1500, usus 1000); total input 9000; direabsorpsi 8800 (jejunum 5500, ileum 2000, kolon 1300); feses 200.",
  "diskriminator": "2000 masuk mulut + 7000 sekresi = 9000; yang keluar feses hanya 200.",
  "level": "easy"
 },
 {
  "n": 93,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Sekresi endogen terbesar ke dalam GIT menurut tabel kuliah berasal dari…",
  "opsi": [
   "Pankreas (1500 ml)",
   "Usus (1000 ml)",
   "Lambung (2500 ml)",
   "Saliva (1500 ml)",
   "Empedu (500 ml)"
  ],
  "kunciIndex": 2,
  "kunci": "Lambung (2500 ml)",
  "rationale": "Tabel: saliva 1500, lambung 2500, empedu 500, pankreas 1500, usus 1000 ml/hari.",
  "grup": "Air & Elektrolit",
  "bahas": "Tabel: saliva 1500, lambung 2500, empedu 500, pankreas 1500, usus 1000 ml/hari.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 94,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Segmen yang mereabsorpsi air terbanyak menurut tabel kuliah adalah…",
  "opsi": [
   "Lambung",
   "Kolon (1300 ml)",
   "Jejunum (5500 ml)",
   "Kolon (karena fungsi utamanya absorpsi air)",
   "Ileum (2000 ml)"
  ],
  "kunciIndex": 2,
  "kunci": "Jejunum (5500 ml)",
  "rationale": "Tabel: reabsorbed jejunum 5500, ileum 2000, colon 1300 = 8800 ml.  —  **Diskriminator:** kolon terkenal 'menyerap air', tetapi volumenya paling kecil dari ketiganya.",
  "grup": "Air & Elektrolit",
  "bahas": "Tabel: reabsorbed jejunum 5500, ileum 2000, colon 1300 = 8800 ml.",
  "diskriminator": "kolon terkenal 'menyerap air', tetapi volumenya paling kecil dari ketiganya.",
  "level": "medium"
 },
 {
  "n": 95,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Hormon yang meningkatkan absorpsi Na+ di usus menurut kuliah adalah…",
  "opsi": [
   "Antidiuretic hormone (ADH)",
   "Insulin",
   "Aldosteron",
   "Gastrin",
   "Sekretin"
  ],
  "kunciIndex": 2,
  "kunci": "Aldosteron",
  "rationale": "Kuliah: Na+ diabsorpsi transpor aktif bergabung dengan Cl−; K+ atau H+ ditukar dengan Na+; aldosteron meningkatkan absorpsi Na.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: Na+ diabsorpsi transpor aktif bergabung dengan Cl−; K+ atau H+ ditukar dengan Na+; aldosteron meningkatkan absorpsi Na.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 96,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Enterosit ileum banyak mengandung bikarbonat untuk…",
  "opsi": [
   "Menetralkan asam hasil bakteri",
   "Membantu absorpsi B12",
   "Mencerna lemak sisa",
   "Mengaktifkan pepsin sisa",
   "Mengaktifkan kembali pepsin yang masuk dari lambung"
  ],
  "kunciIndex": 0,
  "kunci": "Menetralkan asam hasil bakteri",
  "rationale": "Kuliah: bikarbonat diabsorpsi di duodenum & jejunum; enterosit ileum mengandung banyak bikarbonat → menetralkan asam yang dibentuk bakteri.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: bikarbonat diabsorpsi di duodenum & jejunum; enterosit ileum mengandung banyak bikarbonat → menetralkan asam yang dibentuk bakteri.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 97,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Bakteri kolon menurut kuliah mensintesis…",
  "opsi": [
   "Vitamin K dan D; gas O2 dan CO2",
   "Vitamin K, B12, tiamin, riboflavin; gas CO2, H2, metan",
   "Vitamin C, D, A; gas O2 dan N2",
   "Vitamin B12 dan C; gas N2 dan metan",
   "Empedu, vitamin E; gas H2S saja"
  ],
  "kunciIndex": 1,
  "kunci": "Vitamin K, B12, tiamin, riboflavin; gas CO2, H2, metan",
  "rationale": "Kuliah: bakteri di kolon mensintesis vitamin K, B12, tiamin, riboflavin, dan gas terutama CO2, hidrogen, metan.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: bakteri di kolon mensintesis vitamin K, B12, tiamin, riboflavin, dan gas terutama CO2, hidrogen, metan.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 98,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Mukosa lambung resisten terhadap HCl karena…",
  "opsi": [
   "Tight junction antarsel epitel mukosa lambung",
   "Mukosa lambung yang bersifat asam",
   "Daya regenerasi mukosa yang rendah",
   "Buffer bikarbonat dari kelenjar Brunner",
   "Lapisan muskularis mukosa yang tebal"
  ],
  "kunciIndex": 0,
  "kunci": "Tight junction antarsel epitel mukosa lambung",
  "rationale": "**[UB asli · UB 1.3 #44]** Kuliah: mukosa lambung resisten terhadap HCl dan aktivitas pepsin karena lapisan mukosa yang alkali, tight junction, dan daya regenerasi tinggi. Mukosa bersifat alkali (bukan asam) dan regenerasinya tinggi (bukan rendah); kelenjar Brunner adalah kelenjar duodenum. **Catatan:** opsi sumber \"semua jawaban benar\" diganti, dan opsi \"memiliki buffer bikarbonat\" diperjelas menjadi bikarbonat kelenjar Brunner. Pembahasan kating menyatakan buffer bikarbonat hanya ada di duodenum; itu keliru — literatur (Guyton) menyebut sel mukus permukaan lambung mensekresi mukus kental yang mengandung bikarbonat, dan itulah \"lapisan mukosa yang alkali\" di slide. Dengan bunyi asli, opsi bikarbonat juga dapat dibenarkan.  —  **Diskriminator:** Tiga pertahanan menurut slide: mukus alkali + tight junction + regenerasi tinggi.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "**[UB asli · UB 1.3 #44]** Kuliah: mukosa lambung resisten terhadap HCl dan aktivitas pepsin karena lapisan mukosa yang alkali, tight junction, dan daya regenerasi tinggi. Mukosa bersifat alkali (bukan asam) dan regenerasinya tinggi (bukan rendah); kelenjar Brunner adalah kelenjar duodenum. **Catatan:** opsi sumber \"semua jawaban benar\" diganti, dan opsi \"memiliki buffer bikarbonat\" diperjelas menjadi bikarbonat kelenjar Brunner. Pembahasan kating menyatakan buffer bikarbonat hanya ada di duodenum; itu keliru — literatur (Guyton) menyebut sel mukus permukaan lambung mensekresi mukus kental yang mengandung bikarbonat, dan itulah \"lapisan mukosa yang alkali\" di slide. Dengan bunyi asli, opsi bikarbonat juga dapat dibenarkan.",
  "diskriminator": "Tiga pertahanan menurut slide: mukus alkali + tight junction + regenerasi tinggi.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #44"
 },
 {
  "n": 99,
  "modul": "Fisiologi · Lambung: Motilitas & Pengosongan",
  "q": "Hernia hiatus esofagus (tipe sliding) dapat menyebabkan GERD karena…",
  "opsi": [
   "Hilangnya fungsi fisiologis katup di perbatasan gastroesofageal",
   "Sfingter esofagus bawah (LES) melemah secara intrinsik",
   "Ligamentum phrenoesofageal melemah",
   "Sekresi gastrin turun sehingga tonus sfingter berkurang",
   "Peristaltik primer esofagus hilang sama sekali"
  ],
  "kunciIndex": 0,
  "kunci": "Hilangnya fungsi fisiologis katup di perbatasan gastroesofageal",
  "rationale": "**[UB asli · UB 1.3 #47]** Kuliah: faktor pencegah refluks gastroesofageal = sfingter gastroesofageal, mekanisme katup pada bagian distal esofagus (sudut lancip gastroesofageal yang berefek katup-penutup), gastrin tinggi menaikkan tonus sfingter, dan ligamentum phrenoesofageal yang memberi efek katup \"pinchcock\"; bagan juga menunjukkan efek tekanan intraabdominal. Pada gambar hernia hiatus sliding, perbatasan gastroesofageal naik ke atas diafragma, sehingga sudut lancip, jepitan diafragma, dan tekanan intraabdominal pada segmen esofagus bawah hilang — fungsi katupnya hilang, walaupun otot sfingternya sendiri bisa normal. Ligamentum phrenoesofageal yang longgar menjelaskan terbentuknya hernia, bukan mekanisme refluksnya. **Catatan:** pembahasan kating menulis LES \"hilang (cekungannya hilang)\"; yang hilang adalah mekanisme katup/sudutnya, bukan sfingter esofagus bawah. Kunci kating dipertahankan. Opsi sumber hanya tiga; dua pengecoh ditambahkan.  —  **Diskriminator:** Hernia hiatus = sfingter tergeser ke toraks → kehilangan pembantu ekstrinsik (sudut, diafragma, tekanan abdomen).",
  "grup": "Lambung: Motilitas & Pengosongan",
  "bahas": "**[UB asli · UB 1.3 #47]** Kuliah: faktor pencegah refluks gastroesofageal = sfingter gastroesofageal, mekanisme katup pada bagian distal esofagus (sudut lancip gastroesofageal yang berefek katup-penutup), gastrin tinggi menaikkan tonus sfingter, dan ligamentum phrenoesofageal yang memberi efek katup \"pinchcock\"; bagan juga menunjukkan efek tekanan intraabdominal. Pada gambar hernia hiatus sliding, perbatasan gastroesofageal naik ke atas diafragma, sehingga sudut lancip, jepitan diafragma, dan tekanan intraabdominal pada segmen esofagus bawah hilang — fungsi katupnya hilang, walaupun otot sfingternya sendiri bisa normal. Ligamentum phrenoesofageal yang longgar menjelaskan terbentuknya hernia, bukan mekanisme refluksnya. **Catatan:** pembahasan kating menulis LES \"hilang (cekungannya hilang)\"; yang hilang adalah mekanisme katup/sudutnya, bukan sfingter esofagus bawah. Kunci kating dipertahankan. Opsi sumber hanya tiga; dua pengecoh ditambahkan.",
  "diskriminator": "Hernia hiatus = sfingter tergeser ke toraks → kehilangan pembantu ekstrinsik (sudut, diafragma, tekanan abdomen).",
  "level": "hard",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #47"
 },
 {
  "n": 100,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Efek obat ranitidin terhadap sekresi asam lambung adalah…",
  "opsi": [
   "Menghambat reseptor H2 secara selektif dan reversibel",
   "Menghambat reseptor H1 secara selektif dan reversibel",
   "Menghambat pompa H+/K+ (kanal H-K) sel parietal",
   "Menghambat reseptor muskarinik asetilkolin sel parietal",
   "Menetralkan HCl yang sudah berada di lumen lambung"
  ],
  "kunciIndex": 0,
  "kunci": "Menghambat reseptor H2 secara selektif dan reversibel",
  "rationale": "**[UB asli · UB 1.3 #48]** Kuliah: histamin (parakrin dari sel ECL) merangsang sel parietal lewat reseptor H2 → Gs → adenilil siklase → cAMP; slide berikutnya: \"Histamine analogs that block HCl secretion: H2 antagonists\". Ranitidin adalah antagonis H2 kompetitif yang reversibel (literatur; kuliah lisan dr. Sinu menurut pembahasan kating). Penghambat pompa H+/K+ adalah golongan PPI (omeprazol); antimuskarinik dan antasida bekerja di titik lain. Reseptor H1 tidak mengatur sekresi asam. Opsi sumber hanya tiga; dua pengecoh ditambahkan.  —  **Diskriminator:** Akhiran -tidin (ranitidin, simetidin) = antagonis H2; akhiran -prazol = penghambat pompa proton.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "**[UB asli · UB 1.3 #48]** Kuliah: histamin (parakrin dari sel ECL) merangsang sel parietal lewat reseptor H2 → Gs → adenilil siklase → cAMP; slide berikutnya: \"Histamine analogs that block HCl secretion: H2 antagonists\". Ranitidin adalah antagonis H2 kompetitif yang reversibel (literatur; kuliah lisan dr. Sinu menurut pembahasan kating). Penghambat pompa H+/K+ adalah golongan PPI (omeprazol); antimuskarinik dan antasida bekerja di titik lain. Reseptor H1 tidak mengatur sekresi asam. Opsi sumber hanya tiga; dua pengecoh ditambahkan.",
  "diskriminator": "Akhiran -tidin (ranitidin, simetidin) = antagonis H2; akhiran -prazol = penghambat pompa proton.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #48"
 },
 {
  "n": 101,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Zat yang menghambat sekresi asam lambung adalah…",
  "opsi": [
   "Prostaglandin",
   "Kolesistokinin",
   "Asetilkolin",
   "Histamin",
   "Kafein"
  ],
  "kunciIndex": 0,
  "kunci": "Prostaglandin",
  "rationale": "**[UB asli · UB 1.3 #50]** Kuliah (Figure 26-9): asetilkolin (M1, Ca2+) dan gastrin (Ca2+) serta histamin (H2, Gs, cAMP) meningkatkan sekresi asam; PGE2 bekerja lewat Gi menurunkan aktivitas adenilil siklase dan cAMP sehingga sekresi asam turun. Slide pengaturan hormonal mendaftar kafein di antara zat yang memengaruhi sekresi lambung (literatur: merangsang). CCK di kuliah disebut menghambat motilitas lambung, bukan sekresi asam. **Catatan:** slide pengaturan sekresi lambung mencantumkan prostaglandin sederet dengan perangsang tanpa menyebut arahnya; arah penghambatnya ada pada gambar sel parietal.  —  **Diskriminator:** Perangsang sel parietal = ACh, gastrin, histamin; penghambat = PGE2 (Gi) dan somatostatin.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "**[UB asli · UB 1.3 #50]** Kuliah (Figure 26-9): asetilkolin (M1, Ca2+) dan gastrin (Ca2+) serta histamin (H2, Gs, cAMP) meningkatkan sekresi asam; PGE2 bekerja lewat Gi menurunkan aktivitas adenilil siklase dan cAMP sehingga sekresi asam turun. Slide pengaturan hormonal mendaftar kafein di antara zat yang memengaruhi sekresi lambung (literatur: merangsang). CCK di kuliah disebut menghambat motilitas lambung, bukan sekresi asam. **Catatan:** slide pengaturan sekresi lambung mencantumkan prostaglandin sederet dengan perangsang tanpa menyebut arahnya; arah penghambatnya ada pada gambar sel parietal.",
  "diskriminator": "Perangsang sel parietal = ACh, gastrin, histamin; penghambat = PGE2 (Gi) dan somatostatin.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #50"
 },
 {
  "n": 102,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Gangguan sel parietal menimbulkan defisiensi vitamin B12 yang berujung anemia pernisiosa. Fungsi sel parietal yang terganggu adalah…",
  "opsi": [
   "Sekresi HCl",
   "Produksi mukus",
   "Sekresi faktor intrinsik",
   "Sekresi bikarbonat",
   "Konversi pepsinogen menjadi pepsin"
  ],
  "kunciIndex": 2,
  "kunci": "Sekresi faktor intrinsik",
  "rationale": "**[UB asli · UB 1.3 #59]** Kuliah: sel parietal kelenjar oksintik mensekresi HCl dan faktor intrinsik. Literatur: faktor intrinsik mengikat vitamin B12 agar dapat diserap di ileum terminal; tanpa faktor intrinsik (anemia pernisiosa, autoimun terhadap sel parietal), B12 tidak terserap. Hilangnya HCl (aklorhidria) menyertai, tetapi bukan penyebab langsung defisiensi B12. Mukus dari sel leher mukus; konversi pepsinogen terjadi di lumen oleh asam. Batang soal dirapikan.  —  **Diskriminator:** Sel parietal = dua produk: HCl dan faktor intrinsik; yang berkaitan dengan B12 adalah faktor intrinsik.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "**[UB asli · UB 1.3 #59]** Kuliah: sel parietal kelenjar oksintik mensekresi HCl dan faktor intrinsik. Literatur: faktor intrinsik mengikat vitamin B12 agar dapat diserap di ileum terminal; tanpa faktor intrinsik (anemia pernisiosa, autoimun terhadap sel parietal), B12 tidak terserap. Hilangnya HCl (aklorhidria) menyertai, tetapi bukan penyebab langsung defisiensi B12. Mukus dari sel leher mukus; konversi pepsinogen terjadi di lumen oleh asam. Batang soal dirapikan.",
  "diskriminator": "Sel parietal = dua produk: HCl dan faktor intrinsik; yang berkaitan dengan B12 adalah faktor intrinsik.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #59"
 },
 {
  "n": 103,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Karboksipeptidase mencerna makromolekul…",
  "opsi": [
   "Karbohidrat",
   "Lemak",
   "Protein",
   "Mineral",
   "Vitamin"
  ],
  "kunciIndex": 2,
  "kunci": "Protein",
  "rationale": "**[UB asli · UB 1.3 #62]** Bagan kuliah pencernaan protein: proteosa, pepton, polipeptida besar dipecah tripsin, kimotripsin, karboksipeptidase, dan proelastase (elastase) menjadi polipeptida kecil dan tripeptida. Nama -peptidase berarti pemutus ikatan peptida; karboksi- menunjuk ujung karboksil rantai.  —  **Diskriminator:** Akhiran -peptidase = protein; -ase gula (amilase, maltase) = karbohidrat; lipase = lemak.",
  "grup": "Digesti & Absorpsi",
  "bahas": "**[UB asli · UB 1.3 #62]** Bagan kuliah pencernaan protein: proteosa, pepton, polipeptida besar dipecah tripsin, kimotripsin, karboksipeptidase, dan proelastase (elastase) menjadi polipeptida kecil dan tripeptida. Nama -peptidase berarti pemutus ikatan peptida; karboksi- menunjuk ujung karboksil rantai.",
  "diskriminator": "Akhiran -peptidase = protein; -ase gula (amilase, maltase) = karbohidrat; lipase = lemak.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #62"
 },
 {
  "n": 104,
  "modul": "Fisiologi · Digesti & Absorpsi",
  "q": "Ciri khas enzim pencernaan (yang membedakannya dari enzim pada umumnya) adalah…",
  "opsi": [
   "Dipengaruhi oleh suhu",
   "Dikeluarkan dalam bentuk zimogen",
   "Dipengaruhi oleh pH",
   "Bekerja tanpa memerlukan substrat spesifik",
   "Disekresikan ke darah sebelum mencapai lumen"
  ],
  "kunciIndex": 1,
  "kunci": "Dikeluarkan dalam bentuk zimogen",
  "rationale": "**[UB asli · UB 1.3 #70]** Kuliah: sel peptik mensekresi pepsinogen yang diaktifkan asam; enterokinase mengaktifkan tripsinogen; bagan protein memuat proelastase. Sekresi dalam bentuk zimogen (prekursor tidak aktif) melindungi sel penghasil dari autodigesti. Suhu dan pH memengaruhi semua enzim, jadi bukan ciri khas. Kuliah juga menyatakan proses pencernaan membutuhkan enzim yang spesifik. **Catatan:** tidak semua enzim pencernaan berupa zimogen — amilase saliva/pankreas dan lipase pankreas disekresi dalam bentuk aktif (literatur); \"ciri khas\" ini terutama berlaku untuk protease. Kunci kating dipertahankan. Opsi sumber hanya tiga; dua pengecoh ditambahkan.  —  **Diskriminator:** Sifat semua enzim (suhu, pH) bukan ciri khas; zimogen = proteksi khas organ pencerna protein.",
  "grup": "Digesti & Absorpsi",
  "bahas": "**[UB asli · UB 1.3 #70]** Kuliah: sel peptik mensekresi pepsinogen yang diaktifkan asam; enterokinase mengaktifkan tripsinogen; bagan protein memuat proelastase. Sekresi dalam bentuk zimogen (prekursor tidak aktif) melindungi sel penghasil dari autodigesti. Suhu dan pH memengaruhi semua enzim, jadi bukan ciri khas. Kuliah juga menyatakan proses pencernaan membutuhkan enzim yang spesifik. **Catatan:** tidak semua enzim pencernaan berupa zimogen — amilase saliva/pankreas dan lipase pankreas disekresi dalam bentuk aktif (literatur); \"ciri khas\" ini terutama berlaku untuk protease. Kunci kating dipertahankan. Opsi sumber hanya tiga; dua pengecoh ditambahkan.",
  "diskriminator": "Sifat semua enzim (suhu, pH) bukan ciri khas; zimogen = proteksi khas organ pencerna protein.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #70"
 },
 {
  "n": 105,
  "modul": "Fisiologi · Lambung: Motilitas & Pengosongan",
  "q": "Pengosongan lambung meningkat karena…",
  "opsi": [
   "Refleks gastrointestinal",
   "Refleks gastrokolik",
   "Peregangan dinding lambung",
   "Refleks enterogastrik",
   "Refleks kolonoileal dari kolon asendens"
  ],
  "kunciIndex": 2,
  "kunci": "Peregangan dinding lambung",
  "rationale": "**[UB asli · UB 1.3 #81]** Kuliah: sinyal dari lambung meningkatkan pengosongan — efek volume makanan/peregangan dinding lambung dan efek gastrin pada pompa pilorus; sinyal dari duodenum (refleks enterogastrik, CCK, GIP) menghambatnya. Refleks gastrokolik bekerja pada kolon (gerakan massa), kolonoileal menghambat pengosongan ileum. **Catatan:** opsi sumber \"reflek enterik\" diganti refleks enterogastrik, karena peregangan lambung sendiri bekerja antara lain lewat refleks mienterik lokal (literatur, Guyton) sehingga opsi itu tidak sepenuhnya salah.  —  **Diskriminator:** Sinyal dari lambung = mempercepat; sinyal dari duodenum = mengerem.",
  "grup": "Lambung: Motilitas & Pengosongan",
  "bahas": "**[UB asli · UB 1.3 #81]** Kuliah: sinyal dari lambung meningkatkan pengosongan — efek volume makanan/peregangan dinding lambung dan efek gastrin pada pompa pilorus; sinyal dari duodenum (refleks enterogastrik, CCK, GIP) menghambatnya. Refleks gastrokolik bekerja pada kolon (gerakan massa), kolonoileal menghambat pengosongan ileum. **Catatan:** opsi sumber \"reflek enterik\" diganti refleks enterogastrik, karena peregangan lambung sendiri bekerja antara lain lewat refleks mienterik lokal (literatur, Guyton) sehingga opsi itu tidak sepenuhnya salah.",
  "diskriminator": "Sinyal dari lambung = mempercepat; sinyal dari duodenum = mengerem.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #81"
 },
 {
  "n": 106,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "HCl penting untuk pencernaan di lambung. Keadaan ketika lambung tidak mensekresi HCl disebut…",
  "opsi": [
   "Asidosis metabolik",
   "Asidosis respiratorik",
   "Aklorhidria",
   "Alkalosis metabolik",
   "Gastritis"
  ],
  "kunciIndex": 2,
  "kunci": "Aklorhidria",
  "rationale": "**[UB asli · UB 1.3 #99]** Aklorhidria (a- = tanpa, klor-hidria = HCl) adalah tidak adanya sekresi HCl lambung; berkurangnya disebut hipoklorhidria (literatur). Asidosis dan alkalosis adalah gangguan asam-basa darah; kehilangan HCl lewat muntah justru menimbulkan alkalosis metabolik, dan kuliah menjelaskan sekresi HCl menaikkan pH darah (postprandial alkaline tide). Gastritis (terutama atrofik) dapat menjadi penyebab aklorhidria, bukan nama keadaannya. **Catatan:** kunci tidak tercatat di sumber (ditentukan analisis); sumber memuat dua opsi kembar \"aklorhydria\" dan \"akloridia\" (salah eja), satu diganti alkalosis metabolik; batang soal (\"penting untuk metabolisme\") dirapikan.  —  **Diskriminator:** Bongkar nama: a-klor-hidria = tanpa asam klorida.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "**[UB asli · UB 1.3 #99]** Aklorhidria (a- = tanpa, klor-hidria = HCl) adalah tidak adanya sekresi HCl lambung; berkurangnya disebut hipoklorhidria (literatur). Asidosis dan alkalosis adalah gangguan asam-basa darah; kehilangan HCl lewat muntah justru menimbulkan alkalosis metabolik, dan kuliah menjelaskan sekresi HCl menaikkan pH darah (postprandial alkaline tide). Gastritis (terutama atrofik) dapat menjadi penyebab aklorhidria, bukan nama keadaannya. **Catatan:** kunci tidak tercatat di sumber (ditentukan analisis); sumber memuat dua opsi kembar \"aklorhydria\" dan \"akloridia\" (salah eja), satu diganti alkalosis metabolik; batang soal (\"penting untuk metabolisme\") dirapikan.",
  "diskriminator": "Bongkar nama: a-klor-hidria = tanpa asam klorida.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #99"
 },
 {
  "n": 107,
  "modul": "Fisiologi · Sekresi Lambung & HCl",
  "q": "Zat yang menurunkan sekresi HCl dan pepsin adalah…",
  "opsi": [
   "Kafein",
   "Histamin",
   "Prostaglandin",
   "Gastrin",
   "Asetilkolin"
  ],
  "kunciIndex": 2,
  "kunci": "Prostaglandin",
  "rationale": "**[UB asli · UB 1.3 #101]** Kuliah (Figure 26-9): PGE2 bekerja lewat Gi, menurunkan cAMP sel parietal sehingga sekresi H+ turun; histamin, gastrin, dan asetilkolin merangsang. Pembahasan kating: prostaglandin mengikat reseptor EP3 sel parietal. Literatur: NSAID menghambat COX sehingga prostaglandin turun — sekresi asam naik dan proteksi mukosa berkurang (dasar ulkus akibat NSAID). Butir ini kembar isi dengan UB 1.3 #50.  —  **Diskriminator:** PGE2 = rem asam + pelindung mukosa; hilang pada pemakaian NSAID.",
  "grup": "Sekresi Lambung & HCl",
  "bahas": "**[UB asli · UB 1.3 #101]** Kuliah (Figure 26-9): PGE2 bekerja lewat Gi, menurunkan cAMP sel parietal sehingga sekresi H+ turun; histamin, gastrin, dan asetilkolin merangsang. Pembahasan kating: prostaglandin mengikat reseptor EP3 sel parietal. Literatur: NSAID menghambat COX sehingga prostaglandin turun — sekresi asam naik dan proteksi mukosa berkurang (dasar ulkus akibat NSAID). Butir ini kembar isi dengan UB 1.3 #50.",
  "diskriminator": "PGE2 = rem asam + pelindung mukosa; hilang pada pemakaian NSAID.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #101"
 }
];
