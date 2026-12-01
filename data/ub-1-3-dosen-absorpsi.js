/* Bank soal Blok 1.3 — MATERI DOSEN: Absorbsi zat makanan & pengaturan sistem digesti oleh saraf dan hormon
   (Sinu Andhi Jusup, Lab. Fisiologi UNS; berkas "Faal System Pencernaan / Mekanika Saluran Pencernaan", PDF 116 hlm).
   Cakupan: hlm 13–23 (inervasi enterik & otonom, pengaruh SSP, hormon GI, refleks GIT) dan hlm 85–116 (digesti &
   absorpsi KH, protein, lemak, air, elektrolit, vitamin). Halaman gambar (Guyton/McGraw-Hill/Harper) dirender dan dibaca.
   Melengkapi bank ub-1-3-dosen-fisio (seluruh PDF, tingkat dasar) tanpa menduplikasi soalnya: fokus mekanisme transporter,
   prediksi gangguan, dan vinyet klinis. Bukan naskah asli; kunci dari analisis berkas. Butir UB asli ditandai
   [UB asli · UB 1.3 #n] (#12, #42, #43, #63, #83).
   Ditandai **Catatan:**: CCK "sel T" (baku sel I); misel disamakan dengan emulsifikasi (literatur membedakan);
   KH "sedikit diserap sebagai disakarida" vs gambar "only monosaccharide"; dua set angka absorpsi air yang berbeda
   (bagan 6700/1400/100 vs Table 25-3 5500+2000/1300/200); B12 "dari bakteri kolon" (absorpsi B12 di ileum, hulu kolon);
   GRP "dari saraf simpatis" di kuliah histologi dosen (baku: vagal).
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-absorpsi"] = [
 {
  "n": 1,
  "modul": "Fisiologi · Persarafan Enterik & Otonom",
  "q": "Plexus myentericus (Auerbach) terletak di antara…",
  "opsi": [
   "Lapisan mukosa dan submukosa, di bawah muskularis mukosa",
   "Lapisan submukosa dan otot sirkuler tunika muskularis",
   "Lapisan otot longitudinal dan sirkuler tunika muskularis",
   "Lapisan otot longitudinal dan tunika serosa di luarnya",
   "Epitel permukaan dan lamina propria tunika mukosa"
  ],
  "kunciIndex": 2,
  "kunci": "Lapisan otot longitudinal dan sirkuler tunika muskularis",
  "rationale": "Kuliah (struktur dinding GIT & inervasi): plexus mienterikus (Auerbach) berada di dalam tunika muskularis, di antara lapis sirkuler (dalam) dan longitudinal (luar), sehingga cocok mengatur aktivitas motorik. Plexus yang berada di submukosa adalah plexus Meissner, yang mengatur sekresi, absorpsi lokal, dan kontraksi muskularis mukosa.  —  **Diskriminator:** Auerbach = di antara dua lapis otot = motorik; Meissner = submukosa = sekresi/absorpsi lokal.",
  "grup": "Persarafan Enterik & Otonom",
  "bahas": "Kuliah (struktur dinding GIT & inervasi): plexus mienterikus (Auerbach) berada di dalam tunika muskularis, di antara lapis sirkuler (dalam) dan longitudinal (luar), sehingga cocok mengatur aktivitas motorik. Plexus yang berada di submukosa adalah plexus Meissner, yang mengatur sekresi, absorpsi lokal, dan kontraksi muskularis mukosa.",
  "diskriminator": "Auerbach = di antara dua lapis otot = motorik; Meissner = submukosa = sekresi/absorpsi lokal.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Fisiologi · Persarafan Enterik & Otonom",
  "q": "Dalam percobaan, plexus submukosa suatu segmen usus dirusak secara selektif, sedangkan plexus mienterikus utuh. Gangguan yang paling diharapkan adalah…",
  "opsi": [
   "Sekresi dan absorpsi lokal mukosa terganggu, peristaltik relatif tetap",
   "Peristaltik hilang total sehingga segmen itu menjadi obstruksi fungsional",
   "Kontraksi segmental hilang, sedangkan sekresi mukosa tetap normal",
   "Tonus sfingter meningkat karena hambatan simpatis ikut hilang",
   "Refleks defekasi hilang karena busur refleks spinalnya terputus"
  ],
  "kunciIndex": 0,
  "kunci": "Sekresi dan absorpsi lokal mukosa terganggu, peristaltik relatif tetap",
  "rationale": "Kuliah: plexus submukosa (Meissner) mengatur sekresi intestinal, absorpsi lokal, dan kontraksi muskularis mukosa; plexus mienterikus mengatur aktivitas motorik, dan peristaltik baru tidak timbul bila plexus mienterikus tidak ada. Jadi merusak Meissner saja mengganggu fungsi mukosa, bukan gerak pendorong. Refleks defekasi melewati medula spinalis, bukan plexus submukosa.  —  **Diskriminator:** Prediksi lesi: tanyakan plexus mana yang rusak; motorik ikut Auerbach, mukosa ikut Meissner.",
  "grup": "Persarafan Enterik & Otonom",
  "bahas": "Kuliah: plexus submukosa (Meissner) mengatur sekresi intestinal, absorpsi lokal, dan kontraksi muskularis mukosa; plexus mienterikus mengatur aktivitas motorik, dan peristaltik baru tidak timbul bila plexus mienterikus tidak ada. Jadi merusak Meissner saja mengganggu fungsi mukosa, bukan gerak pendorong. Refleks defekasi melewati medula spinalis, bukan plexus submukosa.",
  "diskriminator": "Prediksi lesi: tanyakan plexus mana yang rusak; motorik ikut Auerbach, mukosa ikut Meissner.",
  "level": "medium"
 },
 {
  "n": 3,
  "modul": "Fisiologi · Persarafan Enterik & Otonom",
  "q": "Bayi 3 hari belum mengeluarkan mekonium dan perutnya makin kembung. Biopsi rektum: tidak ada sel ganglion di plexus mienterikus maupun submukosa pada segmen distal. Mengapa segmen tanpa ganglion itu berperilaku sebagai penyempitan?",
  "opsi": [
   "Tanpa plexus submukosa, sekresi mukus berhenti sehingga feses melekat erat pada dinding",
   "Persarafan simpatis Th5–L2 hilang sehingga segmen itu lumpuh lalu melebar seperti balon",
   "Sel punca kripte berhenti membelah sehingga dinding segmen itu menebal dan menjadi kaku",
   "Gap junction antar-serat otot tidak terbentuk sehingga segmen itu sama sekali tak pernah berkontraksi",
   "Tanpa plexus mienterikus, relaksasi reseptif dan peristaltik tidak terbentuk di segmen itu"
  ],
  "kunciIndex": 4,
  "kunci": "Tanpa plexus mienterikus, relaksasi reseptif dan peristaltik tidak terbentuk di segmen itu",
  "rationale": "Kuliah: peristaltik = cincin kontraksi di sisi oral segmen yang teregang dan relaksasi reseptif di sisi distal; mekanisme ini tidak timbul bila tidak ada plexus mienterikus. Pada penyakit Hirschsprung (literatur) segmen aganglionik tidak dapat berelaksasi dan tetap menyempit tonik, sehingga isi usus tertahan. Yang melebar (megakolon) justru usus proksimal yang persarafannya normal, bukan segmen sakitnya. Simpatis tidak diperlukan untuk peristaltik; ia menghambat.  —  **Diskriminator:** Segmen tanpa ganglion = menyempit (tak bisa relaksasi), bukan melebar; yang melebar adalah hulunya.",
  "grup": "Persarafan Enterik & Otonom",
  "bahas": "Kuliah: peristaltik = cincin kontraksi di sisi oral segmen yang teregang dan relaksasi reseptif di sisi distal; mekanisme ini tidak timbul bila tidak ada plexus mienterikus. Pada penyakit Hirschsprung (literatur) segmen aganglionik tidak dapat berelaksasi dan tetap menyempit tonik, sehingga isi usus tertahan. Yang melebar (megakolon) justru usus proksimal yang persarafannya normal, bukan segmen sakitnya. Simpatis tidak diperlukan untuk peristaltik; ia menghambat.",
  "diskriminator": "Segmen tanpa ganglion = menyempit (tak bisa relaksasi), bukan melebar; yang melebar adalah hulunya.",
  "level": "hard"
 },
 {
  "n": 4,
  "modul": "Fisiologi · Persarafan Enterik & Otonom",
  "q": "Serabut parasimpatis sakral (nn. splanchnici pelvici) terutama mempersarafi…",
  "opsi": [
   "Lambung dan duodenum bagian proksimal",
   "Kolon distal, rektum, dan kanalis analis",
   "Esofagus dan kardia lambung bagian atas",
   "Jejunum dan ileum hingga katup ileosekal",
   "Hepar, kandung empedu, dan pankreas"
  ],
  "kunciIndex": 1,
  "kunci": "Kolon distal, rektum, dan kanalis analis",
  "rationale": "Kuliah: parasimpatis GIT berasal dari bagian kranial dan sakral. Gambar persarafan otonom memperlihatkan n. vagus (kranial) ke lambung, usus halus, hingga sebagian besar kolon, sedangkan serabut sakral ke usus besar bagian distal dan rektum (literatur: kira-kira mulai sepertiga distal kolon transversum). Karena itu parasimpatis sakral penting untuk refleks defekasi.  —  **Diskriminator:** Kranial (vagus) = GIT atas sampai kolon proksimal; sakral = kolon distal–rektum–anus.",
  "grup": "Persarafan Enterik & Otonom",
  "bahas": "Kuliah: parasimpatis GIT berasal dari bagian kranial dan sakral. Gambar persarafan otonom memperlihatkan n. vagus (kranial) ke lambung, usus halus, hingga sebagian besar kolon, sedangkan serabut sakral ke usus besar bagian distal dan rektum (literatur: kira-kira mulai sepertiga distal kolon transversum). Karena itu parasimpatis sakral penting untuk refleks defekasi.",
  "diskriminator": "Kranial (vagus) = GIT atas sampai kolon proksimal; sakral = kolon distal–rektum–anus.",
  "level": "medium"
 },
 {
  "n": 5,
  "modul": "Fisiologi · Persarafan Enterik & Otonom",
  "q": "Serabut preganglion simpatis untuk usus keluar dari medula spinalis Th5–L2, lalu bersinaps terutama di…",
  "opsi": [
   "Ganglion intramural di dalam plexus mienterikus",
   "Ganglion paravertebra rantai simpatis servikal",
   "Ganglion terminal yang menempel di dinding organ",
   "Ganglion prevertebra: coeliacum dan mesentericum",
   "Ganglion radiks dorsalis medula segmen torakal"
  ],
  "kunciIndex": 3,
  "kunci": "Ganglion prevertebra: coeliacum dan mesentericum",
  "rationale": "Kuliah: simpatis GIT berasal dari medula spinalis Th5–L2; gambar persarafan otonom menunjukkan sinaps di ganglion coeliacum, mesentericum superius, dan mesentericum inferius (prevertebra). Ganglion terminal/intramural di dinding organ adalah ciri parasimpatis. Ganglion radiks dorsalis berisi badan sel neuron sensorik, bukan sinaps otonom. Jalur prevertebra ini juga dilalui refleks gastrokolik, enterogastrik, dan kolonoileal.  —  **Diskriminator:** Simpatis = ganglion jauh dari organ (prevertebra); parasimpatis = ganglion di/dekat dinding organ.",
  "grup": "Persarafan Enterik & Otonom",
  "bahas": "Kuliah: simpatis GIT berasal dari medula spinalis Th5–L2; gambar persarafan otonom menunjukkan sinaps di ganglion coeliacum, mesentericum superius, dan mesentericum inferius (prevertebra). Ganglion terminal/intramural di dinding organ adalah ciri parasimpatis. Ganglion radiks dorsalis berisi badan sel neuron sensorik, bukan sinaps otonom. Jalur prevertebra ini juga dilalui refleks gastrokolik, enterogastrik, dan kolonoileal.",
  "diskriminator": "Simpatis = ganglion jauh dari organ (prevertebra); parasimpatis = ganglion di/dekat dinding organ.",
  "level": "medium"
 },
 {
  "n": 6,
  "modul": "Fisiologi · Persarafan Enterik & Otonom",
  "q": "Menurut tabel efek otonom pada kuliah, perangsangan simpatis (reseptor β2) pada kandung empedu menyebabkan…",
  "opsi": [
   "Kontraksi otot dinding kandung empedu",
   "Relaksasi otot dinding kandung empedu",
   "Peningkatan sekresi empedu oleh hepatosit",
   "Relaksasi sfingter Oddi tanpa efek lain",
   "Tidak ada efek, karena tak bersaraf simpatis"
  ],
  "kunciIndex": 1,
  "kunci": "Relaksasi otot dinding kandung empedu",
  "rationale": "Tabel kuliah (simpatis vs parasimpatis): kandung empedu β2 — simpatis relaksasi, parasimpatis kontraksi. Ini sesuai kaidah umum di slide yang sama: parasimpatis merangsang fungsi GIT, simpatis menghambat. Efek simpatis pada hati yang tercantum adalah glikogenolisis dan glukoneogenesis, bukan sekresi empedu.  —  **Diskriminator:** Kaidah umum: parasimpatis = jalan, simpatis = rem — berlaku juga untuk kandung empedu.",
  "grup": "Persarafan Enterik & Otonom",
  "bahas": "Tabel kuliah (simpatis vs parasimpatis): kandung empedu β2 — simpatis relaksasi, parasimpatis kontraksi. Ini sesuai kaidah umum di slide yang sama: parasimpatis merangsang fungsi GIT, simpatis menghambat. Efek simpatis pada hati yang tercantum adalah glikogenolisis dan glukoneogenesis, bukan sekresi empedu.",
  "diskriminator": "Kaidah umum: parasimpatis = jalan, simpatis = rem — berlaku juga untuk kandung empedu.",
  "level": "medium"
 },
 {
  "n": 7,
  "modul": "Fisiologi · Persarafan Enterik & Otonom",
  "q": "Tabel otonom kuliah mencantumkan dua efek simpatis pada pankreas endokrin. Pernyataan yang sesuai adalah…",
  "opsi": [
   "Lewat α2 merangsang sekresi, lewat β2 menghambat sekresi",
   "Lewat α1 merangsang sekresi enzim oleh sel asinus pankreas",
   "Simpatis tidak berefek; hanya parasimpatis yang mengatur",
   "Lewat β2 menghambat sekresi enzim dan bikarbonat pankreas",
   "Lewat α2 menghambat sekresi, lewat β2 merangsang sekresi"
  ],
  "kunciIndex": 4,
  "kunci": "Lewat α2 menghambat sekresi, lewat β2 merangsang sekresi",
  "rationale": "Tabel kuliah: pankreas eksokrin — simpatis (α) menghambat sekresi, parasimpatis merangsang sekresi; pankreas endokrin — α2 menghambat sekresi, β2 merangsang sekresi. Pengecoh yang membalik α2/β2 adalah jebakan terdekat. Efek pada sel asinus (enzim) adalah eksokrin dan arahnya dihambat simpatis, bukan dirangsang.  —  **Diskriminator:** Pankreas endokrin: α2 = minus, β2 = plus (dua reseptor, dua arah).",
  "grup": "Persarafan Enterik & Otonom",
  "bahas": "Tabel kuliah: pankreas eksokrin — simpatis (α) menghambat sekresi, parasimpatis merangsang sekresi; pankreas endokrin — α2 menghambat sekresi, β2 merangsang sekresi. Pengecoh yang membalik α2/β2 adalah jebakan terdekat. Efek pada sel asinus (enzim) adalah eksokrin dan arahnya dihambat simpatis, bukan dirangsang.",
  "diskriminator": "Pankreas endokrin: α2 = minus, β2 = plus (dua reseptor, dua arah).",
  "level": "medium"
 },
 {
  "n": 8,
  "modul": "Fisiologi · Persarafan Enterik & Otonom",
  "q": "Mahasiswa yang cemas menjelang ujian sering mulas dan bolak-balik buang air besar. Menurut kuliah, jalurnya adalah…",
  "opsi": [
   "Emosi lewat parasimpatis meningkatkan aktivitas GIT",
   "Emosi lewat simpatis meningkatkan aktivitas GIT",
   "Emosi lewat simpatis menimbulkan obstipasi",
   "Emosi lewat gastrin mempercepat transit kolon",
   "Emosi lewat plexus Meissner menekan sekresi usus"
  ],
  "kunciIndex": 0,
  "kunci": "Emosi lewat parasimpatis meningkatkan aktivitas GIT",
  "rationale": "Kuliah (pengaruh SSP): emosi dan psikis memengaruhi GIT lewat sistem saraf otonom. Nyeri, takut, excitement → simpatis → obstipasi; susah, kesal, cemas → parasimpatis → aktivitas GIT meningkat. Simpatis tidak meningkatkan aktivitas GIT.  —  **Diskriminator:** Takut/nyeri = simpatis = macet; cemas/kesal = parasimpatis = mulas.",
  "grup": "Persarafan Enterik & Otonom",
  "bahas": "Kuliah (pengaruh SSP): emosi dan psikis memengaruhi GIT lewat sistem saraf otonom. Nyeri, takut, excitement → simpatis → obstipasi; susah, kesal, cemas → parasimpatis → aktivitas GIT meningkat. Simpatis tidak meningkatkan aktivitas GIT.",
  "diskriminator": "Takut/nyeri = simpatis = macet; cemas/kesal = parasimpatis = mulas.",
  "level": "easy"
 },
 {
  "n": 9,
  "modul": "Fisiologi · Persarafan Enterik & Otonom",
  "q": "Pasca-vagotomi trunkal, peristaltik usus halus pasien tetap ada. Penjelasan terbaik adalah…",
  "opsi": [
   "Persarafan simpatis mengambil alih fungsi pendorong peristaltik",
   "Gastrin dari antrum langsung memicu peristaltik di usus halus",
   "Serabut vagus yang terpotong beregenerasi dalam beberapa hari",
   "Sistem saraf enterik mampu menjalankan refleks gerak secara mandiri",
   "Parasimpatis sakral mengambil alih seluruh persarafan motorik usus halus"
  ],
  "kunciIndex": 3,
  "kunci": "Sistem saraf enterik mampu menjalankan refleks gerak secara mandiri",
  "rationale": "Kuliah: ada refleks yang terjadi seluruhnya di dalam sistem saraf enterik (refleks sekresi dan refleks gerakan GIT), dan peristaltik bergantung pada plexus mienterikus. Saraf ekstrinsik (otonom) hanya memodulasi. Simpatis justru menghambat motilitas, dan parasimpatis sakral hanya menjangkau kolon distal.  —  **Diskriminator:** Enterik = otak kecil usus; ekstrinsik hanya menyetel, bukan menyalakan.",
  "grup": "Persarafan Enterik & Otonom",
  "bahas": "Kuliah: ada refleks yang terjadi seluruhnya di dalam sistem saraf enterik (refleks sekresi dan refleks gerakan GIT), dan peristaltik bergantung pada plexus mienterikus. Saraf ekstrinsik (otonom) hanya memodulasi. Simpatis justru menghambat motilitas, dan parasimpatis sakral hanya menjangkau kolon distal.",
  "diskriminator": "Enterik = otak kecil usus; ekstrinsik hanya menyetel, bukan menyalakan.",
  "level": "medium"
 },
 {
  "n": 10,
  "modul": "Fisiologi · Hormon GI",
  "q": "Pasangan sel endokrin dan hormon GI berikut yang benar adalah…",
  "opsi": [
   "Sel G mukosa duodenum – sekretin",
   "Sel S mukosa antrum – gastrin",
   "Sel S mukosa duodenum – sekretin",
   "Sel D mukosa antrum – histamin",
   "Sel ECL korpus – somatostatin"
  ],
  "kunciIndex": 2,
  "kunci": "Sel S mukosa duodenum – sekretin",
  "rationale": "Kuliah: sekretin dari sel S mukosa duodenum; gastrin dari sel G mukosa antrum; sel D menghasilkan somatostatin; sel ECL menghasilkan histamin dan serotonin. Pengecoh dibuat dengan menukar pasangan sel–hormon tetangga.  —  **Diskriminator:** Hafal pasangan huruf: G-gastrin, S-sekretin, D-somatostatin, ECL-histamin.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: sekretin dari sel S mukosa duodenum; gastrin dari sel G mukosa antrum; sel D menghasilkan somatostatin; sel ECL menghasilkan histamin dan serotonin. Pengecoh dibuat dengan menukar pasangan sel–hormon tetangga.",
  "diskriminator": "Hafal pasangan huruf: G-gastrin, S-sekretin, D-somatostatin, ECL-histamin.",
  "level": "easy"
 },
 {
  "n": 11,
  "modul": "Fisiologi · Hormon GI",
  "q": "Hormon GI berikut yang disekresi oleh sel endokrin lambung, bukan usus halus, adalah…",
  "opsi": [
   "Sekretin",
   "Kolesistokinin",
   "Gastrin",
   "Peptida penghambat lambung",
   "Motilin"
  ],
  "kunciIndex": 2,
  "kunci": "Gastrin",
  "rationale": "Kuliah: gastrin disekresi sel G mukosa lambung bagian antrum. Sekretin (sel S duodenum), CCK (mukosa duodenum–jejunum), dan peptida penghambat lambung/GIP (mukosa usus halus atas) semuanya dari usus halus; motilin (literatur) juga dari mukosa usus halus atas.  —  **Diskriminator:** Dari lambung: gastrin, ghrelin, somatostatin, histamin; sisanya hormon usus halus.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: gastrin disekresi sel G mukosa lambung bagian antrum. Sekretin (sel S duodenum), CCK (mukosa duodenum–jejunum), dan peptida penghambat lambung/GIP (mukosa usus halus atas) semuanya dari usus halus; motilin (literatur) juga dari mukosa usus halus atas.",
  "diskriminator": "Dari lambung: gastrin, ghrelin, somatostatin, histamin; sisanya hormon usus halus.",
  "level": "easy"
 },
 {
  "n": 12,
  "modul": "Fisiologi · Hormon GI",
  "q": "Dalam percobaan, larutan HCl diinfuskan ke lumen duodenum. Hormon yang kadarnya paling naik, beserta efek utamanya, adalah…",
  "opsi": [
   "Sekretin; pankreas mengeluarkan cairan kaya bikarbonat",
   "Gastrin; sel parietal menambah sekresi HCl lambung",
   "Kolesistokinin; kandung empedu berkontraksi kuat",
   "Motilin; kompleks motor bermigrasi segera dimulai",
   "Ghrelin; rasa lapar dan asupan makan meningkat"
  ],
  "kunciIndex": 0,
  "kunci": "Sekretin; pankreas mengeluarkan cairan kaya bikarbonat",
  "rationale": "Kuliah: sekretin dari sel S mukosa duodenum, efeknya menaikkan sekresi bikarbonat (dan enzim) pankreas serta empedu, dan menghambat motilitas GIT. Rangsangnya adalah asam di duodenum (literatur: pH < 4,5) — umpan balik negatif untuk menetralkan kimus. Gastrin justru dihambat oleh H+ (mekanisme chemostat di antrum). CCK terutama dirangsang lemak dan protein, bukan asam.  —  **Diskriminator:** Asam di duodenum → sekretin → bikarbonat; lemak/protein di duodenum → CCK → empedu & enzim.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: sekretin dari sel S mukosa duodenum, efeknya menaikkan sekresi bikarbonat (dan enzim) pankreas serta empedu, dan menghambat motilitas GIT. Rangsangnya adalah asam di duodenum (literatur: pH < 4,5) — umpan balik negatif untuk menetralkan kimus. Gastrin justru dihambat oleh H+ (mekanisme chemostat di antrum). CCK terutama dirangsang lemak dan protein, bukan asam.",
  "diskriminator": "Asam di duodenum → sekretin → bikarbonat; lemak/protein di duodenum → CCK → empedu & enzim.",
  "level": "medium"
 },
 {
  "n": 13,
  "modul": "Fisiologi · Hormon GI",
  "q": "Wanita 40 tahun mengeluh nyeri kanan atas ±30 menit setelah makan gorengan bersantan. Hormon yang dilepaskan oleh makanan itu dan memicu kontraksi kandung empedu adalah…",
  "opsi": [
   "Sekretin dari sel S mukosa duodenum",
   "Gastrin dari sel G antrum lambung",
   "GIP dari mukosa usus halus bagian atas",
   "Somatostatin dari sel D mukosa lambung",
   "Kolesistokinin dari mukosa duodenum–jejunum"
  ],
  "kunciIndex": 4,
  "kunci": "Kolesistokinin dari mukosa duodenum–jejunum",
  "rationale": "Kuliah: CCK disekresi mukosa duodenum dan jejunum; efeknya kontraksi vesica fellea, menghambat motilitas lambung, dan menaikkan sekresi pankreas. Rangsangnya lemak dan protein di duodenum (literatur), sehingga makanan berlemak memicu kontraksi kandung empedu; bila ada batu, kontraksi itu menimbulkan kolik bilier. **Catatan:** slide menulis CCK disekresi \"sel T\"; sel baku penghasil CCK adalah sel I (kuliah histologi dosen pun menulis sel I).  —  **Diskriminator:** Makan berlemak → nyeri bilier = CCK (kole-sisto-kinin: penggerak kantong empedu).",
  "grup": "Hormon GI",
  "bahas": "Kuliah: CCK disekresi mukosa duodenum dan jejunum; efeknya kontraksi vesica fellea, menghambat motilitas lambung, dan menaikkan sekresi pankreas. Rangsangnya lemak dan protein di duodenum (literatur), sehingga makanan berlemak memicu kontraksi kandung empedu; bila ada batu, kontraksi itu menimbulkan kolik bilier. **Catatan:** slide menulis CCK disekresi \"sel T\"; sel baku penghasil CCK adalah sel I (kuliah histologi dosen pun menulis sel I).",
  "diskriminator": "Makan berlemak → nyeri bilier = CCK (kole-sisto-kinin: penggerak kantong empedu).",
  "level": "medium"
 },
 {
  "n": 14,
  "modul": "Fisiologi · Hormon GI",
  "q": "Pria 45 tahun dengan ulkus multipel di duodenum distal dan jejunum yang terus kambuh, diare, serta lipatan mukosa lambung menebal. Gastrin puasa sangat tinggi dan tidak turun walaupun pH lambung sangat asam. Tumor ini paling mungkin menghasilkan…",
  "opsi": [
   "Sekretin, yang merangsang bikarbonat dan menghambat motilitas",
   "Gastrin, yang merangsang HCl dan pertumbuhan mukosa",
   "Somatostatin, yang menghambat gastrin dan sekresi asam",
   "Histamin, yang mengaktifkan reseptor H1 pada sel parietal",
   "VIP, yang merangsang sekresi air dan relaksasi otot polos"
  ],
  "kunciIndex": 1,
  "kunci": "Gastrin, yang merangsang HCl dan pertumbuhan mukosa",
  "rationale": "Kuliah: gastrin merangsang sekresi HCl dan pepsin, pertumbuhan mukosa lambung–usus, dan gerakan lambung. Normalnya H+ di antrum menghambat sekresi gastrin (chemostat); gastrinoma (sindrom Zollinger-Ellison, literatur) lepas dari umpan balik itu, sehingga gastrin tetap tinggi walau lambung sangat asam. Efek trofik menjelaskan lipatan mukosa menebal; asam berlebih di usus menginaktifkan lipase pankreas sehingga timbul diare. Histamin bekerja lewat reseptor H2, bukan H1.  —  **Diskriminator:** Gastrin tinggi + asam tinggi = sumber otonom (tumor); gastrin tinggi + asam rendah = umpan balik normal (mis. gastritis atrofik).",
  "grup": "Hormon GI",
  "bahas": "Kuliah: gastrin merangsang sekresi HCl dan pepsin, pertumbuhan mukosa lambung–usus, dan gerakan lambung. Normalnya H+ di antrum menghambat sekresi gastrin (chemostat); gastrinoma (sindrom Zollinger-Ellison, literatur) lepas dari umpan balik itu, sehingga gastrin tetap tinggi walau lambung sangat asam. Efek trofik menjelaskan lipatan mukosa menebal; asam berlebih di usus menginaktifkan lipase pankreas sehingga timbul diare. Histamin bekerja lewat reseptor H2, bukan H1.",
  "diskriminator": "Gastrin tinggi + asam tinggi = sumber otonom (tumor); gastrin tinggi + asam rendah = umpan balik normal (mis. gastritis atrofik).",
  "level": "hard"
 },
 {
  "n": 15,
  "modul": "Fisiologi · Hormon GI",
  "q": "Glukosa per oral memicu sekresi insulin jauh lebih besar daripada glukosa intravena yang menghasilkan kadar glukosa darah sama. Hormon usus halus atas yang paling berperan adalah…",
  "opsi": [
   "Sekretin dari sel S duodenum",
   "Gastrin dari sel G antrum",
   "Motilin dari usus halus atas",
   "GIP dari mukosa usus halus atas",
   "Ghrelin dari mukosa lambung"
  ],
  "kunciIndex": 3,
  "kunci": "GIP dari mukosa usus halus atas",
  "rationale": "Kuliah: peptida penghambat lambung disekresi mukosa usus halus bagian atas dan, bersama CCK, menghambat pengosongan lambung. Literatur: nama GIP kini dibaca glucose-dependent insulinotropic peptide; glukosa dan lemak di duodenum melepaskannya, lalu GIP merangsang sel B pankreas (efek inkretin). Karena itu jalur oral menghasilkan insulin lebih besar daripada jalur intravena. Ghrelin naik sebelum makan dan mengatur rasa lapar, bukan insulin.  —  **Diskriminator:** Respons insulin oral > intravena = efek inkretin (GIP, juga GLP-1).",
  "grup": "Hormon GI",
  "bahas": "Kuliah: peptida penghambat lambung disekresi mukosa usus halus bagian atas dan, bersama CCK, menghambat pengosongan lambung. Literatur: nama GIP kini dibaca glucose-dependent insulinotropic peptide; glukosa dan lemak di duodenum melepaskannya, lalu GIP merangsang sel B pankreas (efek inkretin). Karena itu jalur oral menghasilkan insulin lebih besar daripada jalur intravena. Ghrelin naik sebelum makan dan mengatur rasa lapar, bukan insulin.",
  "diskriminator": "Respons insulin oral > intravena = efek inkretin (GIP, juga GLP-1).",
  "level": "hard"
 },
 {
  "n": 16,
  "modul": "Fisiologi · Hormon GI",
  "q": "Hormon yang kadarnya naik berkala saat puasa dan memicu kompleks motor bermigrasi (KMB) adalah…",
  "opsi": [
   "Gastrin",
   "Motilin",
   "Kolesistokinin",
   "Sekretin",
   "GIP"
  ],
  "kunciIndex": 1,
  "kunci": "Motilin",
  "rationale": "Kuliah: motilin tercantum di daftar hormon lain, dan KMB adalah gerakan usus di antara jam makan saat usus kosong yang berfungsi membersihkan isi usus. Literatur: motilin dilepas berkala saat puasa dan memicu fase aktif KMB; eritromisin bekerja sebagai agonis reseptor motilin. Gastrin, CCK, sekretin, dan GIP adalah hormon pascamakan.  —  **Diskriminator:** Puasa + gerakan pembersih = motilin; hormon lain dilepas sesudah makan.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: motilin tercantum di daftar hormon lain, dan KMB adalah gerakan usus di antara jam makan saat usus kosong yang berfungsi membersihkan isi usus. Literatur: motilin dilepas berkala saat puasa dan memicu fase aktif KMB; eritromisin bekerja sebagai agonis reseptor motilin. Gastrin, CCK, sekretin, dan GIP adalah hormon pascamakan.",
  "diskriminator": "Puasa + gerakan pembersih = motilin; hormon lain dilepas sesudah makan.",
  "level": "medium"
 },
 {
  "n": 17,
  "modul": "Fisiologi · Hormon GI",
  "q": "Somatostatin yang dihasilkan sel D mukosa lambung pada umumnya bekerja sebagai…",
  "opsi": [
   "Perangsang sekresi gastrin dan HCl secara parakrin",
   "Perangsang kontraksi kandung empedu dan pankreas",
   "Perangsang nafsu makan menjelang jam makan",
   "Perangsang pertumbuhan mukosa lambung, usus halus, dan kolon",
   "Penghambat sekresi gastrin, HCl, dan hormon GI lain"
  ],
  "kunciIndex": 4,
  "kunci": "Penghambat sekresi gastrin, HCl, dan hormon GI lain",
  "rationale": "Kuliah: sel D di kelenjar pilorik menghasilkan somatostatin; gambar sel parietal di kuliah memberi somatostatin tanda minus (menghambat), sedangkan gastrin, histamin, dan asetilkolin bertanda plus. Literatur: somatostatin adalah penghambat umum sekresi hormon GI dan asam. Perangsang nafsu makan adalah ghrelin; efek trofik adalah milik gastrin.  —  **Diskriminator:** Somatostatin = rem universal; jangan tertukar dengan ghrelin (lapar) atau gastrin (trofik).",
  "grup": "Hormon GI",
  "bahas": "Kuliah: sel D di kelenjar pilorik menghasilkan somatostatin; gambar sel parietal di kuliah memberi somatostatin tanda minus (menghambat), sedangkan gastrin, histamin, dan asetilkolin bertanda plus. Literatur: somatostatin adalah penghambat umum sekresi hormon GI dan asam. Perangsang nafsu makan adalah ghrelin; efek trofik adalah milik gastrin.",
  "diskriminator": "Somatostatin = rem universal; jangan tertukar dengan ghrelin (lapar) atau gastrin (trofik).",
  "level": "medium"
 },
 {
  "n": 18,
  "modul": "Fisiologi · Hormon GI",
  "q": "Pasien dengan diare cair beberapa liter per hari yang tetap berlangsung saat puasa, disertai hipokalemia. Ditemukan tumor pankreas yang mengeluarkan salah satu \"hormon lain\" di daftar kuliah. Hormon yang paling cocok adalah…",
  "opsi": [
   "VIP, perangsang sekresi air dan elektrolit usus",
   "Motilin, perangsang kompleks motor bermigrasi",
   "Somatostatin, penghambat sekresi hormon GI",
   "Enkefalin, penghambat sekresi cairan usus",
   "Glukagon, perangsang glikogenolisis dan glukoneogenesis hati"
  ],
  "kunciIndex": 0,
  "kunci": "VIP, perangsang sekresi air dan elektrolit usus",
  "rationale": "Kuliah mendaftar VIP, motilin, neurotensin, somatostatin, GRP, glukagon, guanilin, serotonin, dan enkefalin sebagai hormon lain. Literatur: VIP merelaksasi otot polos dan merangsang sekresi air–elektrolit usus; tumor penghasil VIP (VIPoma) menimbulkan diare sekretorik masif yang tidak berhenti saat puasa, dengan kehilangan K+ besar. Enkefalin (opioid) justru antisekresi dan memperlambat transit; somatostatin menghambat.  —  **Diskriminator:** Diare yang tetap jalan saat puasa = sekretorik → cari perangsang sekresi (VIP, toksin kolera).",
  "grup": "Hormon GI",
  "bahas": "Kuliah mendaftar VIP, motilin, neurotensin, somatostatin, GRP, glukagon, guanilin, serotonin, dan enkefalin sebagai hormon lain. Literatur: VIP merelaksasi otot polos dan merangsang sekresi air–elektrolit usus; tumor penghasil VIP (VIPoma) menimbulkan diare sekretorik masif yang tidak berhenti saat puasa, dengan kehilangan K+ besar. Enkefalin (opioid) justru antisekresi dan memperlambat transit; somatostatin menghambat.",
  "diskriminator": "Diare yang tetap jalan saat puasa = sekretorik → cari perangsang sekresi (VIP, toksin kolera).",
  "level": "hard"
 },
 {
  "n": 19,
  "modul": "Fisiologi · Hormon GI",
  "q": "Pada fase sefalik, serabut vagus merangsang sel G antrum untuk melepas gastrin melalui neurotransmiter…",
  "opsi": [
   "Noradrenalin dari serabut simpatis",
   "Somatostatin yang dilepas sel D",
   "VIP dari neuron enterik inhibitorik",
   "GRP (gastrin-releasing peptide)",
   "Histamin yang dilepas sel ECL"
  ],
  "kunciIndex": 3,
  "kunci": "GRP (gastrin-releasing peptide)",
  "rationale": "Kuliah: GRP tercantum di daftar hormon lain, dan N. X adalah pengatur neural sekresi lambung. Literatur: ujung vagus melepas asetilkolin ke sel parietal dan GRP ke sel G, sehingga atropin tidak menghapus pelepasan gastrin yang dipicu vagus. **Catatan:** kuliah histologi dosen (Suyatmi) menulis GRP \"dari saraf simpatis\"; literatur baku menempatkannya pada jalur vagal. Somatostatin justru menghambat gastrin.  —  **Diskriminator:** Vagus ke sel G = GRP; vagus ke sel parietal = asetilkolin.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: GRP tercantum di daftar hormon lain, dan N. X adalah pengatur neural sekresi lambung. Literatur: ujung vagus melepas asetilkolin ke sel parietal dan GRP ke sel G, sehingga atropin tidak menghapus pelepasan gastrin yang dipicu vagus. **Catatan:** kuliah histologi dosen (Suyatmi) menulis GRP \"dari saraf simpatis\"; literatur baku menempatkannya pada jalur vagal. Somatostatin justru menghambat gastrin.",
  "diskriminator": "Vagus ke sel G = GRP; vagus ke sel parietal = asetilkolin.",
  "level": "medium"
 },
 {
  "n": 20,
  "modul": "Fisiologi · Hormon GI",
  "q": "Serotonin (5-HT) yang dilepas sel enterokromafin mukosa saat dinding usus teregang atau teriritasi berperan untuk…",
  "opsi": [
   "Menghambat peristaltik dengan menutup gap junction otot",
   "Merangsang sekresi faktor intrinsik oleh sel parietal korpus",
   "Memicu refleks peristaltik lewat neuron sensorik enterik",
   "Merangsang kontraksi kandung empedu bersama sekretin",
   "Menghambat sekresi bikarbonat dari kelenjar Brunner"
  ],
  "kunciIndex": 2,
  "kunci": "Memicu refleks peristaltik lewat neuron sensorik enterik",
  "rationale": "Kuliah: peristaltik dirangsang oleh regangan usus dan iritasi epitel; serotonin tercantum sebagai hormon lain dan dihasilkan sel enterokromafin(-like). Literatur: 5-HT dari sel enterokromafin mengaktifkan neuron sensorik enterik yang memulai refleks peristaltik (kontraksi di oral, relaksasi di distal). Faktor intrinsik dan kontraksi kandung empedu diatur oleh jalur lain.  —  **Diskriminator:** Regangan/iritasi mukosa → 5-HT → neuron sensorik enterik → peristaltik.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: peristaltik dirangsang oleh regangan usus dan iritasi epitel; serotonin tercantum sebagai hormon lain dan dihasilkan sel enterokromafin(-like). Literatur: 5-HT dari sel enterokromafin mengaktifkan neuron sensorik enterik yang memulai refleks peristaltik (kontraksi di oral, relaksasi di distal). Faktor intrinsik dan kontraksi kandung empedu diatur oleh jalur lain.",
  "diskriminator": "Regangan/iritasi mukosa → 5-HT → neuron sensorik enterik → peristaltik.",
  "level": "medium"
 },
 {
  "n": 21,
  "modul": "Fisiologi · Hormon GI",
  "q": "Setelah makan siang tinggi lemak dan protein, kimus asam berlemak masuk duodenum. Kombinasi respons hormonal yang benar adalah…",
  "opsi": [
   "Gastrin naik; pengosongan lambung makin dipercepat",
   "CCK turun; kandung empedu relaksasi menampung empedu",
   "CCK dan sekretin naik; pengosongan lambung melambat",
   "Sekretin turun; sekresi bikarbonat pankreas berkurang",
   "Somatostatin turun; sekresi HCl terus meningkat"
  ],
  "kunciIndex": 2,
  "kunci": "CCK dan sekretin naik; pengosongan lambung melambat",
  "rationale": "Kuliah: CCK (dirangsang lemak/protein) mengontraksikan vesica fellea, menaikkan sekresi pankreas, dan menghambat motilitas lambung; sekretin (dirangsang asam) menaikkan bikarbonat dan menghambat motilitas; sinyal dari duodenum (refleks enterogastrik, CCK, GIP) menghambat pengosongan lambung. Jadi kimus asam berlemak menaikkan keduanya dan memperlambat pengosongan agar pencernaan di usus tidak kewalahan.  —  **Diskriminator:** Duodenum selalu mengerem lambung: kimus asam/berlemak → hormon duodenum naik → pengosongan melambat.",
  "grup": "Hormon GI",
  "bahas": "Kuliah: CCK (dirangsang lemak/protein) mengontraksikan vesica fellea, menaikkan sekresi pankreas, dan menghambat motilitas lambung; sekretin (dirangsang asam) menaikkan bikarbonat dan menghambat motilitas; sinyal dari duodenum (refleks enterogastrik, CCK, GIP) menghambat pengosongan lambung. Jadi kimus asam berlemak menaikkan keduanya dan memperlambat pengosongan agar pencernaan di usus tidak kewalahan.",
  "diskriminator": "Duodenum selalu mengerem lambung: kimus asam/berlemak → hormon duodenum naik → pengosongan melambat.",
  "level": "hard"
 },
 {
  "n": 22,
  "modul": "Fisiologi · Refleks GIT",
  "q": "Refleks yang membuat bayi buang air besar tak lama setelah menyusu adalah…",
  "opsi": [
   "Refleks gastrokolik",
   "Refleks enterogastrik",
   "Refleks kolonoileal",
   "Refleks renointestinal",
   "Refleks vesikointestinal"
  ],
  "kunciIndex": 0,
  "kunci": "Refleks gastrokolik",
  "rationale": "Kuliah: refleks gastrokolik termasuk refleks usus → ganglion simpatis prevertebra → GIT; gerakan massa kolon sesudah makan ditimbulkan oleh refleks gastrokolik dan duodenokolik akibat peregangan lambung dan duodenum. Refleks enterogastrik justru menghambat pengosongan lambung; kolonoileal menghambat pengosongan ileum.  —  **Diskriminator:** Gastro-kolik: lambung terisi → kolon bergerak (arah nama = arah sinyal).",
  "grup": "Refleks GIT",
  "bahas": "Kuliah: refleks gastrokolik termasuk refleks usus → ganglion simpatis prevertebra → GIT; gerakan massa kolon sesudah makan ditimbulkan oleh refleks gastrokolik dan duodenokolik akibat peregangan lambung dan duodenum. Refleks enterogastrik justru menghambat pengosongan lambung; kolonoileal menghambat pengosongan ileum.",
  "diskriminator": "Gastro-kolik: lambung terisi → kolon bergerak (arah nama = arah sinyal).",
  "level": "easy"
 },
 {
  "n": 23,
  "modul": "Fisiologi · Refleks GIT",
  "q": "Bila kolon asendens sangat teregang (misalnya pada konstipasi berat), pengosongan isi ileum ke sekum akan…",
  "opsi": [
   "Dipercepat oleh refleks gastrokolik",
   "Dipercepat oleh refleks duodenokolik",
   "Dihambat oleh refleks enterogastrik",
   "Tetap, karena valvula ileosekal pasif",
   "Dihambat oleh refleks kolonoileal"
  ],
  "kunciIndex": 4,
  "kunci": "Dihambat oleh refleks kolonoileal",
  "rationale": "Kuliah: refleks kolonoileal adalah refleks usus → ganglion prevertebra → GIT; valvula ileosekal menghambat pengosongan ileum dan mencegah regurgitasi isi kolon. Regangan kolon menghambat ileum agar isi tidak terus didorong ke kolon yang sudah penuh. Refleks enterogastrik menghambat lambung, bukan ileum.  —  **Diskriminator:** Nama refleks = pemicu → sasaran: kolon (pemicu) → ileum (dihambat).",
  "grup": "Refleks GIT",
  "bahas": "Kuliah: refleks kolonoileal adalah refleks usus → ganglion prevertebra → GIT; valvula ileosekal menghambat pengosongan ileum dan mencegah regurgitasi isi kolon. Regangan kolon menghambat ileum agar isi tidak terus didorong ke kolon yang sudah penuh. Refleks enterogastrik menghambat lambung, bukan ileum.",
  "diskriminator": "Nama refleks = pemicu → sasaran: kolon (pemicu) → ileum (dihambat).",
  "level": "medium"
 },
 {
  "n": 24,
  "modul": "Fisiologi · Refleks GIT",
  "q": "Seseorang dengan batu ureter, selain nyeri kolik pinggang, juga demam, muntah, dan susah BAB. Gangguan motilitas usus ini disebabkan oleh refleks…",
  "opsi": [
   "Refleks enterogastrik",
   "Refleks gastrointestinal",
   "Refleks gastrokolik",
   "Refleks renointestinal",
   "Refleks peritoneointestinal"
  ],
  "kunciIndex": 3,
  "kunci": "Refleks renointestinal",
  "rationale": "**[UB asli · UB 1.3 #63]** Kuliah: refleks ekstraintestinal yang memengaruhi aktivitas usus = refleks peritoneointestinal, renointestinal dan vesikointestinal, serta somatointestinal. Batu ureter adalah iritasi saluran kemih bagian atas (ginjal–ureter) yang secara refleks menghambat motilitas usus sehingga timbul muntah dan susah BAB. Refleks peritoneointestinal dipicu iritasi peritoneum (peritonitis), bukan ureter. Gastrokolik dan enterogastrik berasal dari dalam GIT sendiri. Batang soal dan ejaan opsi \"peritointestinal\" dirapikan.  —  **Diskriminator:** Asal rangsang menentukan nama: ginjal/ureter → renointestinal; peritoneum → peritoneointestinal; kandung kemih → vesikointestinal.",
  "grup": "Refleks GIT",
  "bahas": "**[UB asli · UB 1.3 #63]** Kuliah: refleks ekstraintestinal yang memengaruhi aktivitas usus = refleks peritoneointestinal, renointestinal dan vesikointestinal, serta somatointestinal. Batu ureter adalah iritasi saluran kemih bagian atas (ginjal–ureter) yang secara refleks menghambat motilitas usus sehingga timbul muntah dan susah BAB. Refleks peritoneointestinal dipicu iritasi peritoneum (peritonitis), bukan ureter. Gastrokolik dan enterogastrik berasal dari dalam GIT sendiri. Batang soal dan ejaan opsi \"peritointestinal\" dirapikan.",
  "diskriminator": "Asal rangsang menentukan nama: ginjal/ureter → renointestinal; peritoneum → peritoneointestinal; kandung kemih → vesikointestinal.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #63"
 },
 {
  "n": 25,
  "modul": "Fisiologi · Refleks GIT",
  "q": "Pasien apendisitis perforasi dengan peritonitis difus datang dengan perut kembung dan bising usus hilang. Hambatan motilitas usus ini paling tepat dijelaskan oleh…",
  "opsi": [
   "Refleks gastrokolik yang memicu gerakan massa kolon",
   "Refleks peritoneointestinal yang menghambat aktivitas usus",
   "Refleks kolonoileal yang mempercepat pengosongan ileum",
   "Refleks enterogastrik yang mempercepat pengosongan lambung",
   "Refleks somatointestinal yang merangsang peristaltik usus"
  ],
  "kunciIndex": 1,
  "kunci": "Refleks peritoneointestinal yang menghambat aktivitas usus",
  "rationale": "Kuliah: refleks peritoneointestinal termasuk refleks ekstraintestinal yang memengaruhi aktivitas usus; iritasi peritoneum menghambat motilitas sehingga terjadi ileus paralitik (bising usus hilang, distensi). Gastrokolik memicu, bukan menghambat; kolonoileal dan enterogastrik bersifat menghambat, bukan mempercepat.  —  **Diskriminator:** Peritoneum teriritasi → usus diam (ileus paralitik).",
  "grup": "Refleks GIT",
  "bahas": "Kuliah: refleks peritoneointestinal termasuk refleks ekstraintestinal yang memengaruhi aktivitas usus; iritasi peritoneum menghambat motilitas sehingga terjadi ileus paralitik (bising usus hilang, distensi). Gastrokolik memicu, bukan menghambat; kolonoileal dan enterogastrik bersifat menghambat, bukan mempercepat.",
  "diskriminator": "Peritoneum teriritasi → usus diam (ileus paralitik).",
  "level": "medium"
 },
 {
  "n": 26,
  "modul": "Fisiologi · Refleks GIT",
  "q": "Kandung kemih yang sangat penuh dapat ikut menekan aktivitas usus. Menurut pembagian kuliah, refleks ini termasuk kelompok…",
  "opsi": [
   "Refleks yang berlangsung di dalam sistem saraf enterik saja",
   "Refleks usus → ganglion prevertebra → kembali ke usus",
   "Refleks usus → medula spinalis/batang otak → kembali ke usus",
   "Refleks ekstraintestinal yang memengaruhi aktivitas usus",
   "Refleks lokal yang hanya memengaruhi sekresi mukosa"
  ],
  "kunciIndex": 3,
  "kunci": "Refleks ekstraintestinal yang memengaruhi aktivitas usus",
  "rationale": "Kuliah membagi refleks GIT menjadi empat: (1) di dalam sistem saraf enterik (refleks sekresi dan gerakan), (2) usus → ganglion simpatis prevertebra → GIT (gastrokolik, enterogastrik, kolonoileal), (3) usus → medula spinalis/batang otak → GIT (defekasi, nyeri, motorik dan sekresi lambung), (4) ekstraintestinal (peritoneointestinal, renointestinal dan vesikointestinal, somatointestinal). Kandung kemih adalah organ di luar usus.  —  **Diskriminator:** Pemicu di luar GIT (peritoneum, ginjal, kandung kemih, kulit) = kelompok ekstraintestinal.",
  "grup": "Refleks GIT",
  "bahas": "Kuliah membagi refleks GIT menjadi empat: (1) di dalam sistem saraf enterik (refleks sekresi dan gerakan), (2) usus → ganglion simpatis prevertebra → GIT (gastrokolik, enterogastrik, kolonoileal), (3) usus → medula spinalis/batang otak → GIT (defekasi, nyeri, motorik dan sekresi lambung), (4) ekstraintestinal (peritoneointestinal, renointestinal dan vesikointestinal, somatointestinal). Kandung kemih adalah organ di luar usus.",
  "diskriminator": "Pemicu di luar GIT (peritoneum, ginjal, kandung kemih, kulit) = kelompok ekstraintestinal.",
  "level": "medium"
 },
 {
  "n": 27,
  "modul": "Fisiologi · Refleks GIT",
  "q": "Pascalaparotomi, pasien mengalami ileus sementara walaupun ususnya tidak dioperasi. Menurut pembagian refleks GIT di kuliah, salah satu penyebabnya adalah…",
  "opsi": [
   "Refleks gastrokolik lewat ganglion prevertebra",
   "Refleks nyeri lewat medula spinalis yang menghambat GIT",
   "Refleks sekresi GIT yang berlangsung di dalam sistem saraf enterik",
   "Refleks kolonoileal yang mempercepat transit usus",
   "Refleks defekasi yang memicu gerakan massa kolon"
  ],
  "kunciIndex": 1,
  "kunci": "Refleks nyeri lewat medula spinalis yang menghambat GIT",
  "rationale": "Kuliah: kelompok refleks usus → medula spinalis/batang otak → GIT mencakup refleks nyeri yang menyebabkan hambatan umum pada GIT. Nyeri insisi dan manipulasi rongga perut memicu hambatan ini (ditambah refleks peritoneointestinal). Gastrokolik dan defekasi bersifat memicu gerakan, bukan menghambat.  —  **Diskriminator:** Nyeri → hambatan umum GIT (lewat medula spinalis).",
  "grup": "Refleks GIT",
  "bahas": "Kuliah: kelompok refleks usus → medula spinalis/batang otak → GIT mencakup refleks nyeri yang menyebabkan hambatan umum pada GIT. Nyeri insisi dan manipulasi rongga perut memicu hambatan ini (ditambah refleks peritoneointestinal). Gastrokolik dan defekasi bersifat memicu gerakan, bukan menghambat.",
  "diskriminator": "Nyeri → hambatan umum GIT (lewat medula spinalis).",
  "level": "medium"
 },
 {
  "n": 28,
  "modul": "Fisiologi · Refleks GIT",
  "q": "Setelah makan sate kambing yang berlemak, seseorang merasa begah lama karena lambungnya lambat kosong. Mekanisme saraf yang terutama berperan adalah…",
  "opsi": [
   "Refleks gastrokolik dari lambung",
   "Refleks kolonoileal dari kolon",
   "Refleks renointestinal dari ginjal",
   "Refleks somatointestinal dari kulit",
   "Refleks enterogastrik dari duodenum"
  ],
  "kunciIndex": 4,
  "kunci": "Refleks enterogastrik dari duodenum",
  "rationale": "Kuliah: refleks enterogastrik memperlambat pengosongan lambung agar kimus yang masuk duodenum tidak melebihi kecepatan pencernaannya; refleks ini diaktifkan regangan dan iritasi duodenum, keasaman, osmolalitas, serta lemak dan protein. Jalur hormonnya (CCK, GIP) bekerja searah. Gastrokolik berasal dari lambung dan bekerja pada kolon.  —  **Diskriminator:** Entero-gastrik: usus (duodenum) → lambung, selalu mengerem.",
  "grup": "Refleks GIT",
  "bahas": "Kuliah: refleks enterogastrik memperlambat pengosongan lambung agar kimus yang masuk duodenum tidak melebihi kecepatan pencernaannya; refleks ini diaktifkan regangan dan iritasi duodenum, keasaman, osmolalitas, serta lemak dan protein. Jalur hormonnya (CCK, GIP) bekerja searah. Gastrokolik berasal dari lambung dan bekerja pada kolon.",
  "diskriminator": "Entero-gastrik: usus (duodenum) → lambung, selalu mengerem.",
  "level": "medium"
 },
 {
  "n": 29,
  "modul": "Fisiologi · Refleks GIT",
  "q": "Pasien cedera medula spinalis segmen sakral (konus) kehilangan refleks defekasi yang efektif, sedangkan pasien lesi servikal tinggi masih mengalami pengosongan rektum secara refleks. Perbedaan ini karena…",
  "opsi": [
   "Busur refleks defekasi parasimpatis melewati segmen sakral medula",
   "Busur refleks defekasi melewati ganglion simpatis prevertebra",
   "Refleks defekasi seluruhnya diatur korteks secara volunter",
   "Sfingter ani internus dipersarafi langsung oleh saraf kranial (n. vagus)",
   "Refleks defekasi berlangsung seluruhnya di dalam plexus Meissner"
  ],
  "kunciIndex": 0,
  "kunci": "Busur refleks defekasi parasimpatis melewati segmen sakral medula",
  "rationale": "Kuliah: refleks defekasi termasuk refleks usus → medula spinalis/batang otak → GIT; peregangan rektum menimbulkan sinyal aferen, peristaltik kolon desenden–sigmoid–rektum, dan relaksasi sfingter ani internus. Literatur (Guyton): refleks defekasi parasimpatis yang kuat melewati segmen sakral medula spinalis (nn. pelvici). Lesi servikal memutus kendali volunter tetapi busur sakralnya utuh; lesi konus memutus busur itu sendiri.  —  **Diskriminator:** Lesi di atas busur refleks = refleks tetap (tanpa kendali sadar); lesi pada busur = refleks hilang.",
  "grup": "Refleks GIT",
  "bahas": "Kuliah: refleks defekasi termasuk refleks usus → medula spinalis/batang otak → GIT; peregangan rektum menimbulkan sinyal aferen, peristaltik kolon desenden–sigmoid–rektum, dan relaksasi sfingter ani internus. Literatur (Guyton): refleks defekasi parasimpatis yang kuat melewati segmen sakral medula spinalis (nn. pelvici). Lesi servikal memutus kendali volunter tetapi busur sakralnya utuh; lesi konus memutus busur itu sendiri.",
  "diskriminator": "Lesi di atas busur refleks = refleks tetap (tanpa kendali sadar); lesi pada busur = refleks hilang.",
  "level": "hard"
 },
 {
  "n": 30,
  "modul": "Fisiologi · Prinsip Digesti & Enzim",
  "q": "Gambar kuliah membagi enzim pencernaan usus halus menjadi dua kelas. Yang termasuk enzim \"brush border\" adalah…",
  "opsi": [
   "Tripsin dan kimotripsin yang larut di dalam lumen usus",
   "Amilase dan lipase pankreas yang terbawa aliran kimus",
   "Pepsin dan lipase lambung dari kelenjar oksintik",
   "Disakaridase dan aminopeptidase pada membran mikrovili",
   "Ptialin dan lipase lingual dari kelenjar ludah"
  ],
  "kunciIndex": 3,
  "kunci": "Disakaridase dan aminopeptidase pada membran mikrovili",
  "rationale": "Gambar kuliah: (1) enzim \"soluble\" disekresi pankreas ke lumen dan terbawa aliran; (2) enzim \"brush border\" disintesis sel epitel dan melekat pada membran sel. Kuliah juga mendaftar enzim enterosit: peptidase (aminopeptidase, dipeptidase, dll.), disakaridase (maltase, laktase, sukrase, isomaltase), fosfatase, lipase intestinal.  —  **Diskriminator:** Brush border = buatan enterosit sendiri, menempel; soluble = kiriman pankreas, hanyut.",
  "grup": "Prinsip Digesti & Enzim",
  "bahas": "Gambar kuliah: (1) enzim \"soluble\" disekresi pankreas ke lumen dan terbawa aliran; (2) enzim \"brush border\" disintesis sel epitel dan melekat pada membran sel. Kuliah juga mendaftar enzim enterosit: peptidase (aminopeptidase, dipeptidase, dll.), disakaridase (maltase, laktase, sukrase, isomaltase), fosfatase, lipase intestinal.",
  "diskriminator": "Brush border = buatan enterosit sendiri, menempel; soluble = kiriman pankreas, hanyut.",
  "level": "easy"
 },
 {
  "n": 31,
  "modul": "Fisiologi · Prinsip Digesti & Enzim",
  "q": "Menurut gambar vilus di kuliah, komponen larut air diserap ke ___, sedangkan lemak memerlukan ___.",
  "opsi": [
   "Lakteal; kapiler darah di inti vilus",
   "Venula submukosa; muskularis mukosa",
   "Kapiler darah; pembuluh limfe sentral (lakteal)",
   "Pembuluh limfe; arteriol di dasar vilus",
   "Kapiler darah; duktus pankreatikus"
  ],
  "kunciIndex": 2,
  "kunci": "Kapiler darah; pembuluh limfe sentral (lakteal)",
  "rationale": "Gambar kuliah: \"capillary bed – absorbs water soluble components\" dan \"each villus – central lymphatic, essential for fat absorption\". Zat larut air (monosakarida, asam amino, asam lemak rantai pendek) masuk darah portal; trigliserida yang dikemas kilomikron masuk lakteal.  —  **Diskriminator:** Larut air → darah portal; lemak (kilomikron) → limfe.",
  "grup": "Prinsip Digesti & Enzim",
  "bahas": "Gambar kuliah: \"capillary bed – absorbs water soluble components\" dan \"each villus – central lymphatic, essential for fat absorption\". Zat larut air (monosakarida, asam amino, asam lemak rantai pendek) masuk darah portal; trigliserida yang dikemas kilomikron masuk lakteal.",
  "diskriminator": "Larut air → darah portal; lemak (kilomikron) → limfe.",
  "level": "easy"
 },
 {
  "n": 32,
  "modul": "Fisiologi · Prinsip Digesti & Enzim",
  "q": "Bayi dengan defisiensi enterokinase kongenital mengalami diare, gagal tumbuh, dan edema hipoproteinemia. Mengapa defek satu enzim brush border ini mengganggu pencernaan protein secara luas?",
  "opsi": [
   "Pepsin tidak teraktivasi, sehingga protein lolos tanpa dicerna di lambung",
   "Aminopeptidase tidak terbentuk, sehingga tripeptida gagal diserap enterosit",
   "Tripsin tidak teraktivasi, sehingga zimogen pankreas lain ikut tidak aktif",
   "Kotranspor Na+–asam amino ikut rusak bersama enzim brush border lain",
   "Amilase pankreas tidak aktif, sehingga energi untuk sintesis protein kurang"
  ],
  "kunciIndex": 2,
  "kunci": "Tripsin tidak teraktivasi, sehingga zimogen pankreas lain ikut tidak aktif",
  "rationale": "Kuliah: enterokinase (enzim enterosit) mengaktifkan tripsinogen. Literatur: tripsin kemudian mengaktifkan kimotripsinogen, prokarboksipeptidase, proelastase, serta prokolipase dan profosfolipase, sehingga satu defek di hulu melumpuhkan seluruh kaskade protease pankreas. Pepsinogen diaktifkan oleh HCl, bukan enterokinase.  —  **Diskriminator:** Enterokinase = kunci kontak; tanpa tripsin aktif, semua zimogen pankreas tetap mati.",
  "grup": "Prinsip Digesti & Enzim",
  "bahas": "Kuliah: enterokinase (enzim enterosit) mengaktifkan tripsinogen. Literatur: tripsin kemudian mengaktifkan kimotripsinogen, prokarboksipeptidase, proelastase, serta prokolipase dan profosfolipase, sehingga satu defek di hulu melumpuhkan seluruh kaskade protease pankreas. Pepsinogen diaktifkan oleh HCl, bukan enterokinase.",
  "diskriminator": "Enterokinase = kunci kontak; tanpa tripsin aktif, semua zimogen pankreas tetap mati.",
  "level": "hard"
 },
 {
  "n": 33,
  "modul": "Fisiologi · Prinsip Digesti & Enzim",
  "q": "Anak pascagastroenteritis rotavirus berat mengalami diare tiap minum susu selama beberapa minggu, padahal sebelumnya toleran. Kerusakan vili paling cepat menurunkan…",
  "opsi": [
   "Aktivitas laktase dan disakaridase lain di brush border",
   "Sekresi amilase oleh sel asinus pankreas",
   "Sekresi lipase pankreas ke lumen duodenum",
   "Sekresi pepsinogen oleh chief cell kelenjar oksintik lambung",
   "Produksi garam empedu oleh hepatosit"
  ],
  "kunciIndex": 0,
  "kunci": "Aktivitas laktase dan disakaridase lain di brush border",
  "rationale": "Kuliah: disakaridase (maltase, laktase, sukrase, isomaltase) adalah enzim brush border yang disintesis enterosit dan melekat di membran mikrovili. Bila epitel vili rusak, enzim inilah yang hilang lebih dulu; laktase paling rentan (literatur), sehingga terjadi intoleransi laktosa sekunder sementara. Enzim pankreas, pepsin, dan garam empedu diproduksi organ lain yang tidak rusak.  —  **Diskriminator:** Kerusakan mukosa → enzim brush border hilang; kerusakan pankreas → enzim soluble hilang.",
  "grup": "Prinsip Digesti & Enzim",
  "bahas": "Kuliah: disakaridase (maltase, laktase, sukrase, isomaltase) adalah enzim brush border yang disintesis enterosit dan melekat di membran mikrovili. Bila epitel vili rusak, enzim inilah yang hilang lebih dulu; laktase paling rentan (literatur), sehingga terjadi intoleransi laktosa sekunder sementara. Enzim pankreas, pepsin, dan garam empedu diproduksi organ lain yang tidak rusak.",
  "diskriminator": "Kerusakan mukosa → enzim brush border hilang; kerusakan pankreas → enzim soluble hilang.",
  "level": "hard"
 },
 {
  "n": 34,
  "modul": "Fisiologi · Karbohidrat: Digesti",
  "q": "Mengapa pencernaan amilum oleh ptialin masih berlanjut beberapa saat setelah makanan masuk lambung?",
  "opsi": [
   "Ptialin tahan asam dan justru lebih aktif pada pH lambung yang rendah",
   "Sel parietal juga mensekresi amilase yang serupa ptialin",
   "HCl lambung ikut menghidrolisis amilum menjadi maltosa",
   "Pepsin mengaktifkan kembali ptialin yang terdenaturasi",
   "Bolus di fundus–korpus belum bercampur dengan getah lambung"
  ],
  "kunciIndex": 4,
  "kunci": "Bolus di fundus–korpus belum bercampur dengan getah lambung",
  "rationale": "Kuliah: pencernaan KH dimulai di mulut oleh ptialin dan berlanjut saat di lambung sebelum kontak dengan getah lambung; ptialin menjadi inaktif di lambung (pH asam). Makanan yang baru masuk menumpuk di fundus–korpus dan bagian dalam bolus belum tercampur asam.  —  **Diskriminator:** Ptialin mati oleh asam; ia bekerja hanya selama bolus belum tercampur HCl.",
  "grup": "Karbohidrat: Digesti",
  "bahas": "Kuliah: pencernaan KH dimulai di mulut oleh ptialin dan berlanjut saat di lambung sebelum kontak dengan getah lambung; ptialin menjadi inaktif di lambung (pH asam). Makanan yang baru masuk menumpuk di fundus–korpus dan bagian dalam bolus belum tercampur asam.",
  "diskriminator": "Ptialin mati oleh asam; ia bekerja hanya selama bolus belum tercampur HCl.",
  "level": "medium"
 },
 {
  "n": 35,
  "modul": "Fisiologi · Karbohidrat: Digesti",
  "q": "Amilase hanya memutus ikatan α-1,4. Menurut bagan kuliah, hasil cerna amilopektin yang masih mengandung titik cabang α-1,6 adalah ___, dan dipecah oleh ___.",
  "opsi": [
   "Maltotriosa; laktase pada brush border",
   "α-dekstrin batas; α-dekstrinase (isomaltase)",
   "Maltosa; sukrase pada brush border",
   "Isomaltosa; amilase pankreas di lumen",
   "Galaktosa; maltase pada brush border"
  ],
  "kunciIndex": 1,
  "kunci": "α-dekstrin batas; α-dekstrinase (isomaltase)",
  "rationale": "Bagan kuliah: glikogen/amilopektin oleh α-amilase → α-limit dextrins, maltotriosa, dan maltosa; α-limit dextrinase memecah α-dekstrin batas, maltase memecah maltotriosa dan maltosa menjadi glukosa. Kuliah juga mencantumkan isomaltase di antara disakaridase. Laktase dan sukrase bekerja pada substrat lain.  —  **Diskriminator:** Ikatan cabang (α-1,6) = tugas α-dekstrinase/isomaltase; amilase tidak menyentuhnya.",
  "grup": "Karbohidrat: Digesti",
  "bahas": "Bagan kuliah: glikogen/amilopektin oleh α-amilase → α-limit dextrins, maltotriosa, dan maltosa; α-limit dextrinase memecah α-dekstrin batas, maltase memecah maltotriosa dan maltosa menjadi glukosa. Kuliah juga mencantumkan isomaltase di antara disakaridase. Laktase dan sukrase bekerja pada substrat lain.",
  "diskriminator": "Ikatan cabang (α-1,6) = tugas α-dekstrinase/isomaltase; amilase tidak menyentuhnya.",
  "level": "medium"
 },
 {
  "n": 36,
  "modul": "Fisiologi · Karbohidrat: Digesti",
  "q": "Sukrosa (gula pasir) di brush border dipecah oleh sukrase menjadi…",
  "opsi": [
   "Glukosa dan galaktosa",
   "Dua molekul glukosa",
   "Fruktosa dan galaktosa",
   "Glukosa dan fruktosa",
   "Glukosa dan maltosa"
  ],
  "kunciIndex": 3,
  "kunci": "Glukosa dan fruktosa",
  "rationale": "Kuliah: maltosa → 2 glukosa (maltase); sukrosa → glukosa + fruktosa (sukrase); laktosa → glukosa + galaktosa (laktase). Glukosa selalu ada pada ketiga disakarida; pembedanya pasangan kedua.  —  **Diskriminator:** Malt-2 glukosa, Sukr-fruktosa, Lakt-galaktosa.",
  "grup": "Karbohidrat: Digesti",
  "bahas": "Kuliah: maltosa → 2 glukosa (maltase); sukrosa → glukosa + fruktosa (sukrase); laktosa → glukosa + galaktosa (laktase). Glukosa selalu ada pada ketiga disakarida; pembedanya pasangan kedua.",
  "diskriminator": "Malt-2 glukosa, Sukr-fruktosa, Lakt-galaktosa.",
  "level": "easy"
 },
 {
  "n": 37,
  "modul": "Fisiologi · Karbohidrat: Digesti",
  "q": "Mahasiswi 20 tahun selalu kembung, banyak flatus, dan diare cair setiap kali minum susu, tetapi tidak setelah makan nasi atau buah. Mekanisme diarenya adalah…",
  "opsi": [
   "Laktosa merangsang sekresi Cl− kripte lewat cAMP seperti cara kerja toksin kolera",
   "Laktosa tak tercerna menahan air secara osmotik dan difermentasi bakteri kolon",
   "Galaktosa bersaing dengan glukosa di SGLT-1 sehingga glukosa tertahan di lumen",
   "Laktosa diserap utuh, lalu menarik air dari pembuluh darah ke lumen kolon",
   "Protein susu merusak vili sehingga seluruh disakaridase dan GLUT-5 hilang"
  ],
  "kunciIndex": 1,
  "kunci": "Laktosa tak tercerna menahan air secara osmotik dan difermentasi bakteri kolon",
  "rationale": "Kuliah: laktase memecah laktosa menjadi glukosa dan galaktosa; hanya monosakarida yang dapat diserap. Tanpa laktase, laktosa tetap di lumen, menahan air secara osmotik, lalu di kolon difermentasi bakteri menjadi gas (kuliah: CO2, hidrogen, metana) dan asam organik → kembung, flatus, diare. Diare osmotik berhenti bila laktosa dihindari (literatur: uji napas hidrogen). Laktosa tidak diserap utuh. Toleransi terhadap nasi dan buah menunjukkan maltase, sukrase, dan GLUT-5 normal.  —  **Diskriminator:** Diare yang hanya muncul dengan satu jenis gula = defisiensi enzim pemecah gula itu → diare osmotik.",
  "grup": "Karbohidrat: Digesti",
  "bahas": "Kuliah: laktase memecah laktosa menjadi glukosa dan galaktosa; hanya monosakarida yang dapat diserap. Tanpa laktase, laktosa tetap di lumen, menahan air secara osmotik, lalu di kolon difermentasi bakteri menjadi gas (kuliah: CO2, hidrogen, metana) dan asam organik → kembung, flatus, diare. Diare osmotik berhenti bila laktosa dihindari (literatur: uji napas hidrogen). Laktosa tidak diserap utuh. Toleransi terhadap nasi dan buah menunjukkan maltase, sukrase, dan GLUT-5 normal.",
  "diskriminator": "Diare yang hanya muncul dengan satu jenis gula = defisiensi enzim pemecah gula itu → diare osmotik.",
  "level": "hard"
 },
 {
  "n": 38,
  "modul": "Fisiologi · Karbohidrat: Digesti",
  "q": "Menurut gambar kuliah, bentuk karbohidrat yang dapat diserap usus halus adalah…",
  "opsi": [
   "Disakarida: maltosa, sukrosa, laktosa",
   "Oligosakarida: maltotriosa dan α-dekstrin",
   "Polisakarida: amilum dan glikogen",
   "Serat: selulosa dan hemiselulosa",
   "Monosakarida: glukosa, galaktosa, fruktosa"
  ],
  "kunciIndex": 4,
  "kunci": "Monosakarida: glukosa, galaktosa, fruktosa",
  "rationale": "Gambar kuliah: \"Only the monosaccharide (glucose, fructose or galactose) can be absorbed by small intestine\". **Catatan:** slide teks lain menulis KH diabsorpsi terutama sebagai monosakarida, \"sedikit dalam bentuk disakarida\". Dua slide di berkas yang sama tidak sejalan; kunci memakai gambar, karena disakarida harus dipecah disakaridase brush border sebelum diserap.  —  **Diskriminator:** Yang lolos ke darah hanya monosakarida; semua yang lebih besar harus dipecah dulu.",
  "grup": "Karbohidrat: Digesti",
  "bahas": "Gambar kuliah: \"Only the monosaccharide (glucose, fructose or galactose) can be absorbed by small intestine\". **Catatan:** slide teks lain menulis KH diabsorpsi terutama sebagai monosakarida, \"sedikit dalam bentuk disakarida\". Dua slide di berkas yang sama tidak sejalan; kunci memakai gambar, karena disakarida harus dipecah disakaridase brush border sebelum diserap.",
  "diskriminator": "Yang lolos ke darah hanya monosakarida; semua yang lebih besar harus dipecah dulu.",
  "level": "easy"
 },
 {
  "n": 39,
  "modul": "Fisiologi · Karbohidrat: Digesti",
  "q": "Selulosa tidak dicerna di usus manusia karena…",
  "opsi": [
   "Manusia tidak memiliki enzim pemutus ikatan β-1,4 glikosidik",
   "Amilase pankreas dihambat oleh selulosa yang ada di lumen",
   "Selulosa diserap utuh lewat solvent drag di jejunum",
   "Selulosa dipecah HCl lambung sebelum mencapai usus halus",
   "Ikatan α-1,6 pada selulosa hanya dapat diputus oleh isomaltase brush border"
  ],
  "kunciIndex": 0,
  "kunci": "Manusia tidak memiliki enzim pemutus ikatan β-1,4 glikosidik",
  "rationale": "Kuliah: selulosa, hemiselulosa, dan lignin tidak dicerna dan tidak diabsorpsi, berfungsi sebagai bahan pembentuk feses. Literatur: glukosa pada selulosa terikat β-1,4, sedangkan enzim manusia (amilase, maltase, isomaltase) hanya memutus ikatan α. Selulosa tidak diserap utuh dan tidak dihidrolisis HCl.  —  **Diskriminator:** Enzim manusia = α-glikosidase; ikatan β (selulosa) lolos sebagai serat.",
  "grup": "Karbohidrat: Digesti",
  "bahas": "Kuliah: selulosa, hemiselulosa, dan lignin tidak dicerna dan tidak diabsorpsi, berfungsi sebagai bahan pembentuk feses. Literatur: glukosa pada selulosa terikat β-1,4, sedangkan enzim manusia (amilase, maltase, isomaltase) hanya memutus ikatan α. Selulosa tidak diserap utuh dan tidak dihidrolisis HCl.",
  "diskriminator": "Enzim manusia = α-glikosidase; ikatan β (selulosa) lolos sebagai serat.",
  "level": "medium"
 },
 {
  "n": 40,
  "modul": "Fisiologi · Karbohidrat: Transporter & Absorpsi",
  "q": "Symporter yang dipakai glukosa dan Na+ untuk masuk bersama-sama dari lumen usus ke dalam enterosit adalah…",
  "opsi": [
   "SGLT-1",
   "GLUT-1",
   "GLUT-2",
   "GLUT-4",
   "GLUT-5"
  ],
  "kunciIndex": 0,
  "kunci": "SGLT-1",
  "rationale": "**[UB asli · UB 1.3 #42]** Kuliah: glukosa dan Na+ memakai ko-transporter (symport) yang sama, SGLT-1, dari lumen ke enterosit; lalu Na+ dipompa keluar sel secara aktif dan glukosa keluar ke interstitium dengan difusi fasilitasi lewat GLUT-2. GLUT-2 tidak membawa Na+. GLUT-5 untuk fruktosa, GLUT-1 ambilan basal, GLUT-4 dirangsang insulin. Pembahasan kating juga menyebut jalur paraselular (solvent drag) saat glukosa lumen sangat tinggi.  —  **Diskriminator:** Masuk apikal bersama Na+ = SGLT-1; keluar basolateral tanpa Na+ = GLUT-2.",
  "grup": "Karbohidrat: Transporter & Absorpsi",
  "bahas": "**[UB asli · UB 1.3 #42]** Kuliah: glukosa dan Na+ memakai ko-transporter (symport) yang sama, SGLT-1, dari lumen ke enterosit; lalu Na+ dipompa keluar sel secara aktif dan glukosa keluar ke interstitium dengan difusi fasilitasi lewat GLUT-2. GLUT-2 tidak membawa Na+. GLUT-5 untuk fruktosa, GLUT-1 ambilan basal, GLUT-4 dirangsang insulin. Pembahasan kating juga menyebut jalur paraselular (solvent drag) saat glukosa lumen sangat tinggi.",
  "diskriminator": "Masuk apikal bersama Na+ = SGLT-1; keluar basolateral tanpa Na+ = GLUT-2.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #42"
 },
 {
  "n": 41,
  "modul": "Fisiologi · Karbohidrat: Transporter & Absorpsi",
  "q": "Fruktosa masuk dari lumen usus ke dalam enterosit dengan cara…",
  "opsi": [
   "Difusi terfasilitasi",
   "Difusi sederhana",
   "Osmosis",
   "Transpor aktif primer",
   "Transpor aktif sekunder"
  ],
  "kunciIndex": 0,
  "kunci": "Difusi terfasilitasi",
  "rationale": "**[UB asli · UB 1.3 #43]** Kuliah: penyerapan fruktosa tidak bergantung Na+; fruktosa masuk dengan difusi fasilitasi lewat GLUT-5, lalu keluar ke interstitium lewat GLUT-2; sebagian diubah menjadi glukosa di enterosit. Transpor aktif sekunder adalah cara glukosa dan galaktosa (SGLT-1). Batang soal kating (\"masuk ke dalam usus\") dirapikan.  —  **Diskriminator:** Fruktosa = satu-satunya monosakarida yang tidak ikut Na+ (GLUT-5).",
  "grup": "Karbohidrat: Transporter & Absorpsi",
  "bahas": "**[UB asli · UB 1.3 #43]** Kuliah: penyerapan fruktosa tidak bergantung Na+; fruktosa masuk dengan difusi fasilitasi lewat GLUT-5, lalu keluar ke interstitium lewat GLUT-2; sebagian diubah menjadi glukosa di enterosit. Transpor aktif sekunder adalah cara glukosa dan galaktosa (SGLT-1). Batang soal kating (\"masuk ke dalam usus\") dirapikan.",
  "diskriminator": "Fruktosa = satu-satunya monosakarida yang tidak ikut Na+ (GLUT-5).",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #43"
 },
 {
  "n": 42,
  "modul": "Fisiologi · Karbohidrat: Transporter & Absorpsi",
  "q": "Pada bagan kuliah, glukosa lumen 2 mM, intrasel enterosit 8 mM, dan darah 6 mM. Langkah yang melawan gradien konsentrasi glukosa, beserta sumber energinya, adalah…",
  "opsi": [
   "Keluar sel lewat GLUT-2; energi langsung dari hidrolisis ATP",
   "Masuk sel lewat GLUT-5; energi dari gradien H+ di lumen",
   "Keluar sel lewat SGLT-1; energi dari gradien K+ basolateral",
   "Masuk sel lewat SGLT-1; energi dari gradien Na+ hasil Na+/K+-ATPase",
   "Masuk sel lewat GLUT-2 apikal; energi dari potensial membran sel −74 mV"
  ],
  "kunciIndex": 3,
  "kunci": "Masuk sel lewat SGLT-1; energi dari gradien Na+ hasil Na+/K+-ATPase",
  "rationale": "Bagan kuliah (Na+ glucose symport): glukosa naik dari 2 mM ke 8 mM saat masuk sel — melawan gradien — dengan menumpang Na+ yang turun dari 140 mM ke 10 mM (transpor aktif sekunder). Gradien Na+ dipertahankan Na+/K+-ATPase basolateral. Keluarnya glukosa (8 → 6 mM) menuruni gradien lewat transpor pasif berperantara pembawa (GLUT-2).  —  **Diskriminator:** Aktif sekunder = ATP dipakai di tempat lain (pompa Na+), transporter glukosa sendiri tidak memecah ATP.",
  "grup": "Karbohidrat: Transporter & Absorpsi",
  "bahas": "Bagan kuliah (Na+ glucose symport): glukosa naik dari 2 mM ke 8 mM saat masuk sel — melawan gradien — dengan menumpang Na+ yang turun dari 140 mM ke 10 mM (transpor aktif sekunder). Gradien Na+ dipertahankan Na+/K+-ATPase basolateral. Keluarnya glukosa (8 → 6 mM) menuruni gradien lewat transpor pasif berperantara pembawa (GLUT-2).",
  "diskriminator": "Aktif sekunder = ATP dipakai di tempat lain (pompa Na+), transporter glukosa sendiri tidak memecah ATP.",
  "level": "medium"
 },
 {
  "n": 43,
  "modul": "Fisiologi · Karbohidrat: Transporter & Absorpsi",
  "q": "Bila pompa Na+/K+-ATPase basolateral enterosit dihambat (misalnya oleh ouabain dalam percobaan), absorpsi glukosa dari lumen akan…",
  "opsi": [
   "Tetap, karena SGLT-1 menghidrolisis ATP sendiri di membran apikal",
   "Naik, karena Na+ intrasel menumpuk lalu menarik glukosa masuk",
   "Turun, karena gradien Na+ yang menggerakkan SGLT-1 menghilang",
   "Tetap, karena glukosa masuk lewat GLUT-2 yang tak bergantung Na+",
   "Turun, hanya karena GLUT-5 apikal ikut berhenti tanpa pasokan ATP"
  ],
  "kunciIndex": 2,
  "kunci": "Turun, karena gradien Na+ yang menggerakkan SGLT-1 menghilang",
  "rationale": "Kuliah: konsentrasi Na+ tinggi di permukaan epitel mempermudah absorpsi glukosa, konsentrasi rendah menghambatnya, karena keduanya memakai symport SGLT-1; Na+ lalu dipompa aktif keluar sel. Bila pompa dihambat, Na+ intrasel naik, gradien Na+ hilang, SGLT-1 berhenti mendorong glukosa. SGLT-1 tidak memecah ATP; GLUT-2 tidak berada di sisi apikal pada skema kuliah; GLUT-5 mengangkut fruktosa secara pasif.  —  **Diskriminator:** Matikan pompa Na+ → semua transpor aktif sekunder (glukosa, galaktosa, asam amino) ikut lumpuh.",
  "grup": "Karbohidrat: Transporter & Absorpsi",
  "bahas": "Kuliah: konsentrasi Na+ tinggi di permukaan epitel mempermudah absorpsi glukosa, konsentrasi rendah menghambatnya, karena keduanya memakai symport SGLT-1; Na+ lalu dipompa aktif keluar sel. Bila pompa dihambat, Na+ intrasel naik, gradien Na+ hilang, SGLT-1 berhenti mendorong glukosa. SGLT-1 tidak memecah ATP; GLUT-2 tidak berada di sisi apikal pada skema kuliah; GLUT-5 mengangkut fruktosa secara pasif.",
  "diskriminator": "Matikan pompa Na+ → semua transpor aktif sekunder (glukosa, galaktosa, asam amino) ikut lumpuh.",
  "level": "hard"
 },
 {
  "n": 44,
  "modul": "Fisiologi · Karbohidrat: Transporter & Absorpsi",
  "q": "Anak dengan diare kolera diberi oralit berisi glukosa dan NaCl. Mengapa glukosa membuat Na+ dan air lebih banyak terserap padahal toksin kolera masih aktif?",
  "opsi": [
   "Glukosa langsung menutup kanal Cl− kripte yang dibuka oleh toksin kolera",
   "Glukosa merangsang aldosteron sehingga pompa Na+ di kolon segera naik",
   "SGLT-1 di vili tetap utuh; glukosa menyeret Na+, lalu air mengikuti osmotik",
   "Glukosa meningkatkan cAMP enterosit sehingga absorpsi NaCl di vili ikut naik",
   "Glukosa diserap lewat GLUT-5 yang membawa Na+ dan air bersama-sama"
  ],
  "kunciIndex": 2,
  "kunci": "SGLT-1 di vili tetap utuh; glukosa menyeret Na+, lalu air mengikuti osmotik",
  "rationale": "Kuliah: glukosa dan Na+ diserap bersama lewat SGLT-1; air diserap secara difusi mengikuti hukum osmosis. Literatur: toksin kolera menaikkan cAMP sel kripte sehingga Cl− (dan air) disekresi, tetapi jalur kotranspor Na+–glukosa di vili tidak terganggu. Oralit memanfaatkan jalur yang masih utuh itu. cAMP justru penyebab sekresi, bukan absorpsi.  —  **Diskriminator:** Oralit bekerja karena kolera menambah sekresi, tidak merusak kotranspor Na+–glukosa.",
  "grup": "Karbohidrat: Transporter & Absorpsi",
  "bahas": "Kuliah: glukosa dan Na+ diserap bersama lewat SGLT-1; air diserap secara difusi mengikuti hukum osmosis. Literatur: toksin kolera menaikkan cAMP sel kripte sehingga Cl− (dan air) disekresi, tetapi jalur kotranspor Na+–glukosa di vili tidak terganggu. Oralit memanfaatkan jalur yang masih utuh itu. cAMP justru penyebab sekresi, bukan absorpsi.",
  "diskriminator": "Oralit bekerja karena kolera menambah sekresi, tidak merusak kotranspor Na+–glukosa.",
  "level": "hard"
 },
 {
  "n": 45,
  "modul": "Fisiologi · Karbohidrat: Transporter & Absorpsi",
  "q": "Neonatus mengalami diare cair berat sejak minum ASI. Diare tetap terjadi dengan formula bebas laktosa berbasis glukosa, tetapi hilang bila karbohidrat formula hanya fruktosa. Transporter yang paling mungkin cacat adalah…",
  "opsi": [
   "SGLT-1 apikal, pengangkut glukosa dan galaktosa",
   "GLUT-5 apikal, pengangkut fruktosa ke enterosit",
   "GLUT-2 basolateral, pengeluar fruktosa ke darah",
   "GLUT-4 otot rangka yang dirangsang insulin",
   "Laktase brush border, pemecah laktosa dalam ASI"
  ],
  "kunciIndex": 0,
  "kunci": "SGLT-1 apikal, pengangkut glukosa dan galaktosa",
  "rationale": "Kuliah: glukosa memakai SGLT-1, absorpsi galaktosa mirip glukosa, sedangkan fruktosa masuk lewat GLUT-5 dan keluar lewat GLUT-2. Gula yang gagal = glukosa dan galaktosa (ASI dan formula glukosa), gula yang lolos = fruktosa; satu-satunya transporter yang dipakai bersama glukosa–galaktosa tetapi tidak oleh fruktosa adalah SGLT-1 (literatur: malabsorpsi glukosa-galaktosa kongenital). Defisiensi laktase tidak akan menimbulkan diare dengan formula glukosa; cacat GLUT-2 akan mengganggu fruktosa juga.  —  **Diskriminator:** Cari transporter yang dipakai semua gula yang gagal dan tidak dipakai gula yang lolos.",
  "grup": "Karbohidrat: Transporter & Absorpsi",
  "bahas": "Kuliah: glukosa memakai SGLT-1, absorpsi galaktosa mirip glukosa, sedangkan fruktosa masuk lewat GLUT-5 dan keluar lewat GLUT-2. Gula yang gagal = glukosa dan galaktosa (ASI dan formula glukosa), gula yang lolos = fruktosa; satu-satunya transporter yang dipakai bersama glukosa–galaktosa tetapi tidak oleh fruktosa adalah SGLT-1 (literatur: malabsorpsi glukosa-galaktosa kongenital). Defisiensi laktase tidak akan menimbulkan diare dengan formula glukosa; cacat GLUT-2 akan mengganggu fruktosa juga.",
  "diskriminator": "Cari transporter yang dipakai semua gula yang gagal dan tidak dipakai gula yang lolos.",
  "level": "hard"
 },
 {
  "n": 46,
  "modul": "Fisiologi · Karbohidrat: Transporter & Absorpsi",
  "q": "Saat konsentrasi glukosa lumen sangat tinggi sesudah makan, sebagian glukosa juga diserap tanpa transporter melalui…",
  "opsi": [
   "Endositosis molekul glukosa oleh mikrovili",
   "Difusi sederhana menembus lipid membran apikal",
   "Kotranspor H+–glukosa lewat transporter peptida",
   "Pertukaran glukosa dengan fruktosa lewat GLUT-5",
   "Solvent drag paraselular bersama aliran air"
  ],
  "kunciIndex": 4,
  "kunci": "Solvent drag paraselular bersama aliran air",
  "rationale": "Kuliah: absorpsi glukosa dengan cara kotranspor aktif dengan Na+ dan solvent drag. Pembahasan kating: pada glukosa lumen sangat tinggi, glukosa ikut terbawa air melalui celah antarsel (paraselular). Glukosa polar sehingga tidak berdifusi menembus lapis lipid; transporter H+ di kuliah adalah untuk di/tripeptida.  —  **Diskriminator:** Dua jalan glukosa: transelular (SGLT-1) dan paraselular (solvent drag).",
  "grup": "Karbohidrat: Transporter & Absorpsi",
  "bahas": "Kuliah: absorpsi glukosa dengan cara kotranspor aktif dengan Na+ dan solvent drag. Pembahasan kating: pada glukosa lumen sangat tinggi, glukosa ikut terbawa air melalui celah antarsel (paraselular). Glukosa polar sehingga tidak berdifusi menembus lapis lipid; transporter H+ di kuliah adalah untuk di/tripeptida.",
  "diskriminator": "Dua jalan glukosa: transelular (SGLT-1) dan paraselular (solvent drag).",
  "level": "medium"
 },
 {
  "n": 47,
  "modul": "Fisiologi · Karbohidrat: Transporter & Absorpsi",
  "q": "Menurut tabel transporter di kuliah, ambilan glukosa basal di eritrosit, plasenta, dan otak (tidak bergantung insulin) terutama diperantarai…",
  "opsi": [
   "GLUT-2",
   "GLUT-1",
   "GLUT-4",
   "GLUT-5",
   "SGLT-1"
  ],
  "kunciIndex": 1,
  "kunci": "GLUT-1",
  "rationale": "Tabel kuliah: GLUT-1 — ambilan glukosa basal di plasenta, otak, eritrosit, ginjal, kolon; GLUT-2 — sensor glukosa sel B, pengeluar glukosa dari epitel usus dan ginjal (sel B, hati); GLUT-3 — ambilan basal di otak, plasenta, ginjal; GLUT-4 — dirangsang insulin (otot rangka, jantung, adiposa); GLUT-5 — penyerapan (jejunum); SGLT-1 — transpor aktif sekunder di usus dan tubulus ginjal.  —  **Diskriminator:** GLUT-1/3 = basal (otak, eritrosit); GLUT-2 = sensor & pintu keluar; GLUT-4 = insulin; GLUT-5 = fruktosa.",
  "grup": "Karbohidrat: Transporter & Absorpsi",
  "bahas": "Tabel kuliah: GLUT-1 — ambilan glukosa basal di plasenta, otak, eritrosit, ginjal, kolon; GLUT-2 — sensor glukosa sel B, pengeluar glukosa dari epitel usus dan ginjal (sel B, hati); GLUT-3 — ambilan basal di otak, plasenta, ginjal; GLUT-4 — dirangsang insulin (otot rangka, jantung, adiposa); GLUT-5 — penyerapan (jejunum); SGLT-1 — transpor aktif sekunder di usus dan tubulus ginjal.",
  "diskriminator": "GLUT-1/3 = basal (otak, eritrosit); GLUT-2 = sensor & pintu keluar; GLUT-4 = insulin; GLUT-5 = fruktosa.",
  "level": "easy"
 },
 {
  "n": 48,
  "modul": "Fisiologi · Karbohidrat: Transporter & Absorpsi",
  "q": "Pada pasien diabetes melitus tipe 1 yang belum mendapat insulin, absorpsi glukosa dari usus halusnya…",
  "opsi": [
   "Terhenti, karena GLUT-4 di enterosit memerlukan insulin",
   "Turun, karena SGLT-1 hanya aktif bila insulin terikat",
   "Naik, karena glukagon membuka GLUT-5 apikal enterosit",
   "Tetap berjalan, karena SGLT-1 dan GLUT-2 usus tak bergantung insulin",
   "Terhenti, karena GLUT-2 hanya bekerja di sel B pankreas dan di hepatosit"
  ],
  "kunciIndex": 3,
  "kunci": "Tetap berjalan, karena SGLT-1 dan GLUT-2 usus tak bergantung insulin",
  "rationale": "Tabel kuliah: satu-satunya transporter yang dirangsang insulin adalah GLUT-4 (otot rangka, jantung, adiposa). Enterosit memakai SGLT-1 (apikal) dan GLUT-2 (basolateral; tabel menyebut GLUT-2 di sel B, hati, epitel usus, dan ginjal). Jadi absorpsi glukosa di usus tetap berlangsung; yang terganggu adalah ambilan glukosa oleh otot dan lemak, sehingga hiperglikemia makin berat setelah makan.  —  **Diskriminator:** Insulin hanya membuka pintu GLUT-4; pintu masuk glukosa di usus tidak menunggu insulin.",
  "grup": "Karbohidrat: Transporter & Absorpsi",
  "bahas": "Tabel kuliah: satu-satunya transporter yang dirangsang insulin adalah GLUT-4 (otot rangka, jantung, adiposa). Enterosit memakai SGLT-1 (apikal) dan GLUT-2 (basolateral; tabel menyebut GLUT-2 di sel B, hati, epitel usus, dan ginjal). Jadi absorpsi glukosa di usus tetap berlangsung; yang terganggu adalah ambilan glukosa oleh otot dan lemak, sehingga hiperglikemia makin berat setelah makan.",
  "diskriminator": "Insulin hanya membuka pintu GLUT-4; pintu masuk glukosa di usus tidak menunggu insulin.",
  "level": "medium"
 },
 {
  "n": 49,
  "modul": "Fisiologi · Karbohidrat: Transporter & Absorpsi",
  "q": "Kuliah menyebut absorpsi galaktosa mirip dengan glukosa. Konsekuensinya adalah…",
  "opsi": [
   "Galaktosa tidak bergantung Na+ karena memakai GLUT-5",
   "Galaktosa juga bergantung Na+ karena memakai SGLT-1",
   "Galaktosa harus diubah dulu menjadi laktosa di lumen",
   "Galaktosa diserap lewat lakteal bersama kilomikron",
   "Galaktosa hanya diserap di kolon dengan bantuan bakteri"
  ],
  "kunciIndex": 1,
  "kunci": "Galaktosa juga bergantung Na+ karena memakai SGLT-1",
  "rationale": "Kuliah: absorpsi galaktosa mirip glukosa, yaitu kotranspor aktif dengan Na+ lewat SGLT-1, lalu keluar lewat GLUT-2. Yang tidak bergantung Na+ adalah fruktosa (GLUT-5). Monosakarida larut air masuk kapiler darah, bukan lakteal.  —  **Diskriminator:** Glukosa & galaktosa = kembar transpor (SGLT-1); fruktosa jalan sendiri (GLUT-5).",
  "grup": "Karbohidrat: Transporter & Absorpsi",
  "bahas": "Kuliah: absorpsi galaktosa mirip glukosa, yaitu kotranspor aktif dengan Na+ lewat SGLT-1, lalu keluar lewat GLUT-2. Yang tidak bergantung Na+ adalah fruktosa (GLUT-5). Monosakarida larut air masuk kapiler darah, bukan lakteal.",
  "diskriminator": "Glukosa & galaktosa = kembar transpor (SGLT-1); fruktosa jalan sendiri (GLUT-5).",
  "level": "medium"
 },
 {
  "n": 50,
  "modul": "Fisiologi · Protein: Digesti & Absorpsi",
  "q": "Menurut bagan kuliah, hasil kerja pepsin di lambung adalah…",
  "opsi": [
   "Asam amino bebas dan dipeptida",
   "Tripeptida dan asam amino tunggal",
   "Oligopeptida dan asam amino basa",
   "Kolagen utuh dan polipeptida kecil",
   "Proteosa, pepton, dan polipeptida besar"
  ],
  "kunciIndex": 4,
  "kunci": "Proteosa, pepton, dan polipeptida besar",
  "rationale": "Bagan kuliah: protein —pepsin→ proteosa, pepton, polipeptida besar —tripsin, kimotripsin, karboksipeptidase, proelastase(elastase)→ polipeptida kecil dan tripeptida —aminopeptidase (brush border)→ asam amino tunggal. Pepsin hanya memulai (menghidrolisis ikatan peptida menjadi polipeptida rantai pendek) dan terutama mencerna kolagen.  —  **Diskriminator:** Lambung = potong kasar; pankreas = potong sedang; brush border = potong halus.",
  "grup": "Protein: Digesti & Absorpsi",
  "bahas": "Bagan kuliah: protein —pepsin→ proteosa, pepton, polipeptida besar —tripsin, kimotripsin, karboksipeptidase, proelastase(elastase)→ polipeptida kecil dan tripeptida —aminopeptidase (brush border)→ asam amino tunggal. Pepsin hanya memulai (menghidrolisis ikatan peptida menjadi polipeptida rantai pendek) dan terutama mencerna kolagen.",
  "diskriminator": "Lambung = potong kasar; pankreas = potong sedang; brush border = potong halus.",
  "level": "easy"
 },
 {
  "n": 51,
  "modul": "Fisiologi · Protein: Digesti & Absorpsi",
  "q": "Urutan pencernaan protein yang benar menurut bagan kuliah adalah…",
  "opsi": [
   "Pepsin → enzim pankreas → aminopeptidase brush border",
   "Enzim pankreas → pepsin → aminopeptidase brush border",
   "Aminopeptidase brush border → pepsin → enzim pankreas",
   "Pepsin → aminopeptidase brush border → enzim pankreas",
   "Enzim pankreas → aminopeptidase brush border → pepsin"
  ],
  "kunciIndex": 0,
  "kunci": "Pepsin → enzim pankreas → aminopeptidase brush border",
  "rationale": "Bagan kuliah: pepsin (lambung) → tripsin, kimotripsin, karboksipeptidase, elastase (pankreas, di lumen duodenum) → aminopeptidase pada brush border → asam amino tunggal. Urutannya mengikuti urutan anatomi lambung → lumen usus → membran enterosit.  —  **Diskriminator:** Urutan enzim mengikuti jalan makanan: lambung → lumen duodenum → membran enterosit.",
  "grup": "Protein: Digesti & Absorpsi",
  "bahas": "Bagan kuliah: pepsin (lambung) → tripsin, kimotripsin, karboksipeptidase, elastase (pankreas, di lumen duodenum) → aminopeptidase pada brush border → asam amino tunggal. Urutannya mengikuti urutan anatomi lambung → lumen usus → membran enterosit.",
  "diskriminator": "Urutan enzim mengikuti jalan makanan: lambung → lumen duodenum → membran enterosit.",
  "level": "easy"
 },
 {
  "n": 52,
  "modul": "Fisiologi · Protein: Digesti & Absorpsi",
  "q": "Pasangan enzim dan cara kerjanya yang benar adalah…",
  "opsi": [
   "Tripsin, memotong dari ujung karboksil",
   "Aminopeptidase, memotong dari ujung karboksil",
   "Kimotripsin, memotong dari ujung amino",
   "Karboksipeptidase, memotong dari ujung karboksil",
   "Elastase, memotong dari ujung amino"
  ],
  "kunciIndex": 3,
  "kunci": "Karboksipeptidase, memotong dari ujung karboksil",
  "rationale": "Kuliah mencantumkan karboksipeptidase (pankreas) dan aminopeptidase (brush border); namanya sudah berisi jawabannya: karboksi- = ujung karboksil, amino- = ujung amino (eksopeptidase). Literatur: tripsin, kimotripsin, elastase, dan pepsin adalah endopeptidase yang memotong di tengah rantai.  —  **Diskriminator:** Bongkar nama: karboksi-peptidase dan amino-peptidase = pemotong ujung; -sin/-tase lain = pemotong tengah.",
  "grup": "Protein: Digesti & Absorpsi",
  "bahas": "Kuliah mencantumkan karboksipeptidase (pankreas) dan aminopeptidase (brush border); namanya sudah berisi jawabannya: karboksi- = ujung karboksil, amino- = ujung amino (eksopeptidase). Literatur: tripsin, kimotripsin, elastase, dan pepsin adalah endopeptidase yang memotong di tengah rantai.",
  "diskriminator": "Bongkar nama: karboksi-peptidase dan amino-peptidase = pemotong ujung; -sin/-tase lain = pemotong tengah.",
  "level": "medium"
 },
 {
  "n": 53,
  "modul": "Fisiologi · Protein: Digesti & Absorpsi",
  "q": "Proelastase dari pankreas diaktifkan menjadi elastase di lumen duodenum oleh…",
  "opsi": [
   "Enterokinase secara langsung",
   "Pepsin yang terbawa kimus",
   "Tripsin yang sudah aktif",
   "HCl yang terbawa kimus",
   "Aminopeptidase brush border"
  ],
  "kunciIndex": 2,
  "kunci": "Tripsin yang sudah aktif",
  "rationale": "Kuliah: enterokinase mengaktifkan tripsinogen; bagan kuliah menulis proelastase(elastase) di antara enzim pankreas. Literatur: tripsin yang sudah aktif lalu mengaktifkan proelastase, kimotripsinogen, dan prokarboksipeptidase. Enterokinase hanya untuk tripsinogen; pepsin dan HCl sudah tidak aktif di lingkungan duodenum yang dinetralkan bikarbonat.  —  **Diskriminator:** Enterokinase → tripsin; tripsin → semua zimogen pankreas lain.",
  "grup": "Protein: Digesti & Absorpsi",
  "bahas": "Kuliah: enterokinase mengaktifkan tripsinogen; bagan kuliah menulis proelastase(elastase) di antara enzim pankreas. Literatur: tripsin yang sudah aktif lalu mengaktifkan proelastase, kimotripsinogen, dan prokarboksipeptidase. Enterokinase hanya untuk tripsinogen; pepsin dan HCl sudah tidak aktif di lingkungan duodenum yang dinetralkan bikarbonat.",
  "diskriminator": "Enterokinase → tripsin; tripsin → semua zimogen pankreas lain.",
  "level": "medium"
 },
 {
  "n": 54,
  "modul": "Fisiologi · Protein: Digesti & Absorpsi",
  "q": "Menurut gambar sistem transport peptida di kuliah, dipeptida dan tripeptida masuk enterosit melalui…",
  "opsi": [
   "Simport Na+–peptida (transpor aktif primer)",
   "Endositosis peptida utuh ke dalam lisosom",
   "Simport H+–peptida (transpor aktif sekunder)",
   "Difusi sederhana menembus membran apikal",
   "Difusi terfasilitasi lewat transporter GLUT-5"
  ],
  "kunciIndex": 2,
  "kunci": "Simport H+–peptida (transpor aktif sekunder)",
  "rationale": "Gambar kuliah: dua jalur — (1) asam amino individu lewat 4 protein transpor berbeda (netral, basa, asam), Na+ symport, transpor aktif sekunder; (2) di- dan tripeptida langsung diserap lewat \"peptide transport protein\", H+ peptide symport (H+ coupled secondary active transport).  —  **Diskriminator:** Asam amino ikut Na+; di/tripeptida ikut H+.",
  "grup": "Protein: Digesti & Absorpsi",
  "bahas": "Gambar kuliah: dua jalur — (1) asam amino individu lewat 4 protein transpor berbeda (netral, basa, asam), Na+ symport, transpor aktif sekunder; (2) di- dan tripeptida langsung diserap lewat \"peptide transport protein\", H+ peptide symport (H+ coupled secondary active transport).",
  "diskriminator": "Asam amino ikut Na+; di/tripeptida ikut H+.",
  "level": "medium"
 },
 {
  "n": 55,
  "modul": "Fisiologi · Protein: Digesti & Absorpsi",
  "q": "Peptida yang sudah masuk enterosit akhirnya mencapai darah portal dalam bentuk…",
  "opsi": [
   "Asam amino tunggal, setelah dihidrolisis peptidase sitoplasma",
   "Dipeptida utuh yang keluar lewat simport H+ di membran basolateral",
   "Tripeptida utuh yang dikemas bersama kilomikron",
   "Oligopeptida yang dibawa lakteal ke duktus torasikus",
   "Polipeptida yang diikat albumin di lamina propria"
  ],
  "kunciIndex": 0,
  "kunci": "Asam amino tunggal, setelah dihidrolisis peptidase sitoplasma",
  "rationale": "Gambar kuliah: \"Most intracellular peptide is hydrolyzed to amino acids and transported out of cell to blood. Portal blood – only find individual amino acids, not peptides.\" Bagan ringkasan juga menunjukkan peptidase sitoplasma (prolidase, dipeptidase, tripeptidase). Kilomikron membawa lipid, bukan peptida.  —  **Diskriminator:** Boleh masuk sebagai peptida, tetapi keluar ke darah portal sebagai asam amino.",
  "grup": "Protein: Digesti & Absorpsi",
  "bahas": "Gambar kuliah: \"Most intracellular peptide is hydrolyzed to amino acids and transported out of cell to blood. Portal blood – only find individual amino acids, not peptides.\" Bagan ringkasan juga menunjukkan peptidase sitoplasma (prolidase, dipeptidase, tripeptidase). Kilomikron membawa lipid, bukan peptida.",
  "diskriminator": "Boleh masuk sebagai peptida, tetapi keluar ke darah portal sebagai asam amino.",
  "level": "medium"
 },
 {
  "n": 56,
  "modul": "Fisiologi · Protein: Digesti & Absorpsi",
  "q": "Anak dengan penyakit Hartnup (cacat transporter asam amino netral di usus dan ginjal) mengalami ruam mirip pelagra, tetapi status gizi proteinnya relatif baik. Mengapa pasokan asam amino netral tidak hilang total?",
  "opsi": [
   "Asam amino netral tetap masuk lewat GLUT-2 bersama glukosa",
   "Pepsin membebaskan asam amino yang langsung diserap di lambung",
   "Bakteri kolon menyintesis semua asam amino esensial yang lalu diserap di kolon",
   "Asam amino netral masuk lewat transporter untuk asam amino basa",
   "Asam amino netral tetap masuk sebagai di/tripeptida lewat simport H+"
  ],
  "kunciIndex": 4,
  "kunci": "Asam amino netral tetap masuk sebagai di/tripeptida lewat simport H+",
  "rationale": "Gambar kuliah: asam amino individu diserap lewat 4 protein transpor yang spesifik untuk kelompok netral, basa, dan asam; di- dan tripeptida punya jalur sendiri (simport H+–peptida). Bila transporter netral cacat, asam amino netral yang masih terikat dalam dipeptida/tripeptida tetap masuk lewat jalur peptida. Literatur: kehilangan triptofan (prekursor niasin) lewat urin dan usus menimbulkan gejala mirip pelagra. Transporter bersifat spesifik kelompok, jadi transporter basa tidak menggantikannya.  —  **Diskriminator:** Dua pintu protein (asam amino vs peptida) = cacat satu pintu tidak menutup suplai.",
  "grup": "Protein: Digesti & Absorpsi",
  "bahas": "Gambar kuliah: asam amino individu diserap lewat 4 protein transpor yang spesifik untuk kelompok netral, basa, dan asam; di- dan tripeptida punya jalur sendiri (simport H+–peptida). Bila transporter netral cacat, asam amino netral yang masih terikat dalam dipeptida/tripeptida tetap masuk lewat jalur peptida. Literatur: kehilangan triptofan (prekursor niasin) lewat urin dan usus menimbulkan gejala mirip pelagra. Transporter bersifat spesifik kelompok, jadi transporter basa tidak menggantikannya.",
  "diskriminator": "Dua pintu protein (asam amino vs peptida) = cacat satu pintu tidak menutup suplai.",
  "level": "hard"
 },
 {
  "n": 57,
  "modul": "Fisiologi · Protein: Digesti & Absorpsi",
  "q": "Pria 50 tahun dengan pankreatitis kronik alkoholik: feses berminyak dan berbau busuk, berat badan turun, dan ditemukan serat daging tak tercerna di feses. Penjelasan terbaik untuk maldigesti proteinnya adalah…",
  "opsi": [
   "Pepsin lambung tidak aktif karena pH lambung menjadi basa",
   "Tripsin, kimotripsin, dan karboksipeptidase pankreas tidak cukup",
   "Aminopeptidase brush border tidak lagi dibentuk enterosit",
   "Simport H+–peptida enterosit rusak oleh paparan alkohol",
   "Enterokinase tidak lagi dihasilkan oleh sel asinus pankreas yang rusak"
  ],
  "kunciIndex": 1,
  "kunci": "Tripsin, kimotripsin, dan karboksipeptidase pankreas tidak cukup",
  "rationale": "Bagan kuliah: tahap pemecahan proteosa–pepton menjadi polipeptida kecil dikerjakan enzim pankreas (tripsin, kimotripsin, karboksipeptidase, elastase); pepsin hanya memulai dan terutama mencerna kolagen. Insufisiensi pankreas eksokrin menurunkan protease dan lipase sekaligus, sehingga timbul kreatorea (serat daging) dan steatorea. Enterokinase berasal dari enterosit, bukan sel asinus.  —  **Diskriminator:** Steatorea + serat daging di feses = enzim pankreas kurang (bukan masalah mukosa).",
  "grup": "Protein: Digesti & Absorpsi",
  "bahas": "Bagan kuliah: tahap pemecahan proteosa–pepton menjadi polipeptida kecil dikerjakan enzim pankreas (tripsin, kimotripsin, karboksipeptidase, elastase); pepsin hanya memulai dan terutama mencerna kolagen. Insufisiensi pankreas eksokrin menurunkan protease dan lipase sekaligus, sehingga timbul kreatorea (serat daging) dan steatorea. Enterokinase berasal dari enterosit, bukan sel asinus.",
  "diskriminator": "Steatorea + serat daging di feses = enzim pankreas kurang (bukan masalah mukosa).",
  "level": "hard"
 },
 {
  "n": 58,
  "modul": "Fisiologi · Protein: Digesti & Absorpsi",
  "q": "Pasien pascagastrektomi total umumnya tetap mampu mencerna protein cukup baik karena…",
  "opsi": [
   "Pepsinogen disekresi dalam jumlah besar oleh kelenjar Brunner",
   "Protein dapat diserap utuh di jejunum tanpa perlu dicerna dulu",
   "HCl yang hilang digantikan sekresi asam oleh sel goblet usus",
   "Sebagian besar protein dicerna enzim pankreas dan brush border",
   "Pepsin juga dibentuk enterosit kripte bila lambung tidak ada"
  ],
  "kunciIndex": 3,
  "kunci": "Sebagian besar protein dicerna enzim pankreas dan brush border",
  "rationale": "Bagan kuliah: pepsin hanya langkah awal (protein → proteosa, pepton, polipeptida besar); pemecahan utama dilanjutkan tripsin, kimotripsin, karboksipeptidase, elastase, lalu aminopeptidase brush border. Jadi kehilangan pepsin dapat dikompensasi. Kelenjar Brunner mensekresi mukus alkalis, bukan pepsinogen; protein tidak diserap utuh.  —  **Diskriminator:** Pepsin = pembuka, bukan pekerja utama; pankreas yang memikul pencernaan protein.",
  "grup": "Protein: Digesti & Absorpsi",
  "bahas": "Bagan kuliah: pepsin hanya langkah awal (protein → proteosa, pepton, polipeptida besar); pemecahan utama dilanjutkan tripsin, kimotripsin, karboksipeptidase, elastase, lalu aminopeptidase brush border. Jadi kehilangan pepsin dapat dikompensasi. Kelenjar Brunner mensekresi mukus alkalis, bukan pepsinogen; protein tidak diserap utuh.",
  "diskriminator": "Pepsin = pembuka, bukan pekerja utama; pankreas yang memikul pencernaan protein.",
  "level": "medium"
 },
 {
  "n": 59,
  "modul": "Fisiologi · Lemak: Digesti & Absorpsi",
  "q": "Pencernaan lemak sebelum duodenum lebih berarti pada neonatus daripada dewasa karena…",
  "opsi": [
   "Garam empedu neonatus disekresikan langsung ke lambung",
   "Kelenjar ludah dan lambung neonatus mengandung lipase",
   "Lipase pankreas neonatus sudah aktif di dalam mulut",
   "Lemak ASI langsung diserap utuh di mukosa lambung",
   "Enterokinase neonatus bekerja di dalam kelenjar ludah"
  ],
  "kunciIndex": 1,
  "kunci": "Kelenjar ludah dan lambung neonatus mengandung lipase",
  "rationale": "Kuliah: kelenjar saliva dan lambung neonatus mengandung lipase, tetapi pada dewasa hanya sedikit sekali lemak yang dicerna sebelum sampai di duodenum. Garam empedu dan lipase pankreas bekerja di duodenum; lemak tidak diserap utuh.  —  **Diskriminator:** Neonatus = lipase lingual/lambung berarti; dewasa = hampir semua lemak menunggu duodenum.",
  "grup": "Lemak: Digesti & Absorpsi",
  "bahas": "Kuliah: kelenjar saliva dan lambung neonatus mengandung lipase, tetapi pada dewasa hanya sedikit sekali lemak yang dicerna sebelum sampai di duodenum. Garam empedu dan lipase pankreas bekerja di duodenum; lemak tidak diserap utuh.",
  "diskriminator": "Neonatus = lipase lingual/lambung berarti; dewasa = hampir semua lemak menunggu duodenum.",
  "level": "easy"
 },
 {
  "n": 60,
  "modul": "Fisiologi · Lemak: Digesti & Absorpsi",
  "q": "Emulsifikasi tidak mengubah lemak secara kimia. Manfaat utamanya bagi pencernaan adalah…",
  "opsi": [
   "Memutus ikatan ester trigliserida menjadi asam lemak",
   "Mengaktifkan prolipase menjadi lipase pankreas aktif",
   "Mengubah asam lemak rantai panjang jadi rantai pendek",
   "Mengemas trigliserida menjadi kilomikron di lumen usus",
   "Memperluas permukaan butir lemak yang dijangkau lipase"
  ],
  "kunciIndex": 4,
  "kunci": "Memperluas permukaan butir lemak yang dijangkau lipase",
  "rationale": "Kuliah: emulsifikasi akan memperluas permukaan butir lemak yang kontak dengan enzim lipase. Lipase bekerja hanya di permukaan butir (antarmuka air–lemak), jadi butir kecil dan banyak = lebih cepat dicerna. Pemutusan ester adalah kerja lipase; kilomikron dibentuk di dalam enterosit.  —  **Diskriminator:** Emulsifikasi = fisik (luas permukaan); lipolisis = kimia (hidrolisis ester).",
  "grup": "Lemak: Digesti & Absorpsi",
  "bahas": "Kuliah: emulsifikasi akan memperluas permukaan butir lemak yang kontak dengan enzim lipase. Lipase bekerja hanya di permukaan butir (antarmuka air–lemak), jadi butir kecil dan banyak = lebih cepat dicerna. Pemutusan ester adalah kerja lipase; kilomikron dibentuk di dalam enterosit.",
  "diskriminator": "Emulsifikasi = fisik (luas permukaan); lipolisis = kimia (hidrolisis ester).",
  "level": "medium"
 },
 {
  "n": 61,
  "modul": "Fisiologi · Lemak: Digesti & Absorpsi",
  "q": "Slide kuliah menyebut misel (garam empedu, lesitin, kolesterol) \"memecah lemak menjadi butir-butir halus: emulsifikasi\". Menurut literatur baku, fungsi khas misel yang membedakannya dari emulsi adalah…",
  "opsi": [
   "Mengangkut monogliserida dan asam lemak hasil cerna ke brush border",
   "Memecah gumpalan lemak besar secara mekanis di antrum lambung",
   "Menghidrolisis trigliserida menjadi gliserol dan asam lemak bebas",
   "Mengemas trigliserida baru di dalam enterosit bersama apoprotein B-48",
   "Membawa asam lemak rantai pendek langsung masuk ke vena porta"
  ],
  "kunciIndex": 0,
  "kunci": "Mengangkut monogliserida dan asam lemak hasil cerna ke brush border",
  "rationale": "**Catatan:** slide menggabungkan dua tahap yang di literatur (Guyton, Ganong) dibedakan. Emulsifikasi = butir lemak besar dipecah menjadi butir emulsi oleh gerakan lambung–usus dibantu garam empedu dan lesitin. Misel = agregat garam empedu yang jauh lebih kecil, terbentuk setelah lipase bekerja, dan berfungsi mengangkut monogliserida, asam lemak, kolesterol, serta vitamin larut lemak menembus lapisan air ke brush border. Hidrolisis dikerjakan lipase; kilomikron dibentuk di enterosit.  —  **Diskriminator:** Emulsi = lemak sebelum dicerna (diperkecil); misel = hasil cerna (diangkut).",
  "grup": "Lemak: Digesti & Absorpsi",
  "bahas": "**Catatan:** slide menggabungkan dua tahap yang di literatur (Guyton, Ganong) dibedakan. Emulsifikasi = butir lemak besar dipecah menjadi butir emulsi oleh gerakan lambung–usus dibantu garam empedu dan lesitin. Misel = agregat garam empedu yang jauh lebih kecil, terbentuk setelah lipase bekerja, dan berfungsi mengangkut monogliserida, asam lemak, kolesterol, serta vitamin larut lemak menembus lapisan air ke brush border. Hidrolisis dikerjakan lipase; kilomikron dibentuk di enterosit.",
  "diskriminator": "Emulsi = lemak sebelum dicerna (diperkecil); misel = hasil cerna (diangkut).",
  "level": "hard"
 },
 {
  "n": 62,
  "modul": "Fisiologi · Lemak: Digesti & Absorpsi",
  "q": "Menurut bagan kuliah, lipase pankreas dan lipase intestinal memecah trigliserida menjadi…",
  "opsi": [
   "Gliserol dan kolesterol bebas",
   "Lisolesitin dan asam lemak",
   "Digliserida dan gliserol bebas",
   "Monogliserida dan asam lemak",
   "Asam lemak dan kolesterol ester"
  ],
  "kunciIndex": 3,
  "kunci": "Monogliserida dan asam lemak",
  "rationale": "Bagan kuliah: trigliserida —lipase pankreas, lipase intestinal→ monogliserida + asam lemak; fosfolipid —fosfolipase→ asam lemak + lisolesitin; keduanya diabsorpsi secara difusi pasif. Lisolesitin adalah produk fosfolipase, pengecoh tetangga terdekat.  —  **Diskriminator:** Trigliserida → monogliserida; fosfolipid (lesitin) → lisolesitin.",
  "grup": "Lemak: Digesti & Absorpsi",
  "bahas": "Bagan kuliah: trigliserida —lipase pankreas, lipase intestinal→ monogliserida + asam lemak; fosfolipid —fosfolipase→ asam lemak + lisolesitin; keduanya diabsorpsi secara difusi pasif. Lisolesitin adalah produk fosfolipase, pengecoh tetangga terdekat.",
  "diskriminator": "Trigliserida → monogliserida; fosfolipid (lesitin) → lisolesitin.",
  "level": "easy"
 },
 {
  "n": 63,
  "modul": "Fisiologi · Lemak: Digesti & Absorpsi",
  "q": "Bagaimana cara lemak masuk ke dalam tubuh? Pernyataan yang benar adalah…",
  "opsi": [
   "Asam lemak rantai panjang direesterifikasi menjadi trigliserida di dalam enterosit",
   "Asam lemak rantai pendek masuk ke central lacteal bersama kilomikron",
   "Asam lemak rantai panjang langsung masuk darah lewat vena porta tanpa diresintesis",
   "Trigliserida diserap utuh lewat kotranspor Na+ di membran apikal",
   "Monogliserida masuk enterosit dengan transpor aktif primer pemakai ATP"
  ],
  "kunciIndex": 0,
  "kunci": "Asam lemak rantai panjang direesterifikasi menjadi trigliserida di dalam enterosit",
  "rationale": "**[UB asli · UB 1.3 #83]** Kuliah: di dalam enterosit asam lemak rantai panjang (C > 12) diesterifikasi kembali menjadi trigliserida, bergabung dengan protein menjadi kilomikron, masuk lakteal lalu duktus torasikus. Asam lemak rantai pendek dan sedang tidak diresintesis dan langsung masuk sirkulasi porta — jadi dua opsi kating lainnya menukar jalur. Monogliserida dan asam lemak diserap secara difusi pasif. Opsi kating hanya tiga; dua pengecoh ditambahkan.  —  **Diskriminator:** Panjang (>12 C) → trigliserida → kilomikron → limfe; pendek/sedang → porta.",
  "grup": "Lemak: Digesti & Absorpsi",
  "bahas": "**[UB asli · UB 1.3 #83]** Kuliah: di dalam enterosit asam lemak rantai panjang (C > 12) diesterifikasi kembali menjadi trigliserida, bergabung dengan protein menjadi kilomikron, masuk lakteal lalu duktus torasikus. Asam lemak rantai pendek dan sedang tidak diresintesis dan langsung masuk sirkulasi porta — jadi dua opsi kating lainnya menukar jalur. Monogliserida dan asam lemak diserap secara difusi pasif. Opsi kating hanya tiga; dua pengecoh ditambahkan.",
  "diskriminator": "Panjang (>12 C) → trigliserida → kilomikron → limfe; pendek/sedang → porta.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #83"
 },
 {
  "n": 64,
  "modul": "Fisiologi · Lemak: Digesti & Absorpsi",
  "q": "Wanita 55 tahun dengan batu di duktus koledokus datang dengan ikterus, feses pucat berminyak, dan waktu protrombin memanjang. Rangkaian mekanisme yang benar adalah…",
  "opsi": [
   "Lipase pankreas tidak disekresi → trigliserida utuh → vitamin K terbuang lewat urin",
   "Garam empedu menumpuk di usus → misel berlebih → vitamin K dipecah bakteri kolon",
   "Garam empedu tidak sampai ke usus → misel gagal → lemak dan vitamin K tak terserap",
   "Kilomikron menumpuk di hati → lakteal tersumbat → protrombin dipecah lebih cepat",
   "Bilirubin menghambat SGLT-1 → absorpsi lemak dan vitamin K ikut menurun tajam"
  ],
  "kunciIndex": 2,
  "kunci": "Garam empedu tidak sampai ke usus → misel gagal → lemak dan vitamin K tak terserap",
  "rationale": "Kuliah: misel terdiri atas garam empedu, lesitin, dan kolesterol; emulsifikasi memperluas permukaan lemak bagi lipase; asam lemak panjang dikemas kilomikron. Sumbatan koledokus menghentikan garam empedu ke duodenum, sehingga lemak dan vitamin larut lemak (A, D, E, K — literatur) tidak terserap: feses pucat (tanpa sterkobilin) berminyak, dan defisiensi vitamin K memanjangkan PT. SGLT-1 tidak berperan pada lemak.  —  **Diskriminator:** Tanpa empedu → tanpa misel → steatorea + defisiensi vitamin ADEK (PT memanjang).",
  "grup": "Lemak: Digesti & Absorpsi",
  "bahas": "Kuliah: misel terdiri atas garam empedu, lesitin, dan kolesterol; emulsifikasi memperluas permukaan lemak bagi lipase; asam lemak panjang dikemas kilomikron. Sumbatan koledokus menghentikan garam empedu ke duodenum, sehingga lemak dan vitamin larut lemak (A, D, E, K — literatur) tidak terserap: feses pucat (tanpa sterkobilin) berminyak, dan defisiensi vitamin K memanjangkan PT. SGLT-1 tidak berperan pada lemak.",
  "diskriminator": "Tanpa empedu → tanpa misel → steatorea + defisiensi vitamin ADEK (PT memanjang).",
  "level": "hard"
 },
 {
  "n": 65,
  "modul": "Fisiologi · Lemak: Digesti & Absorpsi",
  "q": "Pasien dengan gangguan aliran limfe usus (limfangiektasia) dianjurkan mengganti sebagian lemak dietnya dengan trigliserida rantai sedang (MCT). Alasan fisiologisnya adalah…",
  "opsi": [
   "Asam lemak rantai sedang dikemas menjadi kilomikron yang lebih kecil",
   "Trigliserida rantai sedang diserap utuh tanpa perlu dicerna lipase",
   "Asam lemak rantai sedang langsung masuk darah porta tanpa kilomikron",
   "Asam lemak rantai sedang diserap di lambung bersama alkohol",
   "Asam lemak rantai sedang dibawa ke duktus torasikus tanpa lakteal"
  ],
  "kunciIndex": 2,
  "kunci": "Asam lemak rantai sedang langsung masuk darah porta tanpa kilomikron",
  "rationale": "Kuliah: asam lemak rantai pendek dan sedang tidak diresintesis menjadi trigliserida dan langsung diabsorpsi ke sirkulasi porta; hanya asam lemak rantai panjang (> 12 C) yang dikemas kilomikron dan masuk lakteal. Karena itu lemak rantai sedang tidak membebani pembuluh limfe yang terganggu. Duktus torasikus adalah kelanjutan jalur limfe, jadi tidak mungkin dicapai tanpa lakteal.  —  **Diskriminator:** Masalah di jalur limfe → pilih lemak yang lewat porta (rantai pendek/sedang).",
  "grup": "Lemak: Digesti & Absorpsi",
  "bahas": "Kuliah: asam lemak rantai pendek dan sedang tidak diresintesis menjadi trigliserida dan langsung diabsorpsi ke sirkulasi porta; hanya asam lemak rantai panjang (> 12 C) yang dikemas kilomikron dan masuk lakteal. Karena itu lemak rantai sedang tidak membebani pembuluh limfe yang terganggu. Duktus torasikus adalah kelanjutan jalur limfe, jadi tidak mungkin dicapai tanpa lakteal.",
  "diskriminator": "Masalah di jalur limfe → pilih lemak yang lewat porta (rantai pendek/sedang).",
  "level": "hard"
 },
 {
  "n": 66,
  "modul": "Fisiologi · Lemak: Digesti & Absorpsi",
  "q": "Kilomikron dari lakteal masuk sirkulasi sistemik melalui…",
  "opsi": [
   "Duktus torasikus ke vena sistemik, tanpa lewat hati dulu",
   "Vena porta ke hati, lalu keluar lewat vena hepatika",
   "Vena mesenterika superior, lalu masuk ke vena porta",
   "Kapiler vilus, lalu masuk ke venula submukosa",
   "Duktus koledokus, lalu disimpan di kandung empedu"
  ],
  "kunciIndex": 0,
  "kunci": "Duktus torasikus ke vena sistemik, tanpa lewat hati dulu",
  "rationale": "Kuliah: kilomikron masuk sistem limfatik (central lacteal), lalu masuk sistem sirkulasi melalui duktus torasikus. Literatur: duktus torasikus bermuara di angulus venosus kiri, sehingga lemak makanan beredar di jaringan perifer sebelum sisanya (remnan) sampai di hati — berbeda dari zat larut air yang langsung ke hati lewat vena porta.  —  **Diskriminator:** Jalur larut air: vilus → porta → hati; jalur kilomikron: lakteal → duktus torasikus → vena sistemik.",
  "grup": "Lemak: Digesti & Absorpsi",
  "bahas": "Kuliah: kilomikron masuk sistem limfatik (central lacteal), lalu masuk sistem sirkulasi melalui duktus torasikus. Literatur: duktus torasikus bermuara di angulus venosus kiri, sehingga lemak makanan beredar di jaringan perifer sebelum sisanya (remnan) sampai di hati — berbeda dari zat larut air yang langsung ke hati lewat vena porta.",
  "diskriminator": "Jalur larut air: vilus → porta → hati; jalur kilomikron: lakteal → duktus torasikus → vena sistemik.",
  "level": "medium"
 },
 {
  "n": 67,
  "modul": "Fisiologi · Lemak: Digesti & Absorpsi",
  "q": "Pasien obesitas yang minum orlistat (penghambat lipase) mengeluh feses berminyak setelah makan gorengan. Prediksi lain yang sesuai dengan mekanisme itu adalah…",
  "opsi": [
   "Absorpsi glukosa lewat SGLT-1 ikut menurun tajam",
   "Absorpsi asam amino lewat simport Na+ terhenti",
   "Absorpsi vitamin B12 di ileum terminal justru langsung meningkat",
   "Absorpsi air di jejunum meningkat dua kali lipat",
   "Absorpsi vitamin larut lemak (A, D, E, K) dapat menurun"
  ],
  "kunciIndex": 4,
  "kunci": "Absorpsi vitamin larut lemak (A, D, E, K) dapat menurun",
  "rationale": "Kuliah: trigliserida harus dihidrolisis lipase menjadi monogliserida dan asam lemak sebelum diserap; produk itu bersama kolesterol diangkut misel. Literatur: bila lipase dihambat, trigliserida tertahan di lumen (steatorea) dan vitamin larut lemak yang larut dalam lemak itu ikut terbuang. Transporter glukosa, asam amino, dan B12 tidak bergantung lipase.  —  **Diskriminator:** Hambat pencernaan lemak → yang ikut hilang adalah zat yang larut dalam lemak.",
  "grup": "Lemak: Digesti & Absorpsi",
  "bahas": "Kuliah: trigliserida harus dihidrolisis lipase menjadi monogliserida dan asam lemak sebelum diserap; produk itu bersama kolesterol diangkut misel. Literatur: bila lipase dihambat, trigliserida tertahan di lumen (steatorea) dan vitamin larut lemak yang larut dalam lemak itu ikut terbuang. Transporter glukosa, asam amino, dan B12 tidak bergantung lipase.",
  "diskriminator": "Hambat pencernaan lemak → yang ikut hilang adalah zat yang larut dalam lemak.",
  "level": "medium"
 },
 {
  "n": 68,
  "modul": "Fisiologi · Lemak: Digesti & Absorpsi",
  "q": "Pasien pascareseksi ileum terminal 100 cm (penyakit Crohn) mengalami steatorea, lalu beberapa tahun kemudian anemia megaloblastik. Mekanisme yang menyatukan keduanya adalah…",
  "opsi": [
   "Ileum terminal adalah tempat sekresi lipase dan faktor intrinsik",
   "Ileum terminal adalah tempat reabsorpsi garam empedu dan vitamin B12",
   "Ileum terminal adalah tempat utama absorpsi air dan besi",
   "Ileum terminal adalah tempat sintesis kilomikron dan GLUT-5",
   "Ileum terminal adalah tempat aktivasi tripsinogen oleh enterokinase brush border"
  ],
  "kunciIndex": 1,
  "kunci": "Ileum terminal adalah tempat reabsorpsi garam empedu dan vitamin B12",
  "rationale": "Kuliah: misel membutuhkan garam empedu; vitamin larut air dan elektrolit diserap di usus halus. Literatur: garam empedu didaur ulang lewat sirkulasi enterohepatik dengan reabsorpsi aktif di ileum terminal, dan kompleks vitamin B12–faktor intrinsik juga diserap di ileum terminal. Reseksi menguras cadangan garam empedu (steatorea) dan menghentikan absorpsi B12 (anemia muncul bertahun-tahun karena cadangan B12 hati besar). Faktor intrinsik disekresi sel parietal lambung; absorpsi air terbanyak di jejunum.  —  **Diskriminator:** Ileum terminal = dua tugas khusus: garam empedu dan B12.",
  "grup": "Lemak: Digesti & Absorpsi",
  "bahas": "Kuliah: misel membutuhkan garam empedu; vitamin larut air dan elektrolit diserap di usus halus. Literatur: garam empedu didaur ulang lewat sirkulasi enterohepatik dengan reabsorpsi aktif di ileum terminal, dan kompleks vitamin B12–faktor intrinsik juga diserap di ileum terminal. Reseksi menguras cadangan garam empedu (steatorea) dan menghentikan absorpsi B12 (anemia muncul bertahun-tahun karena cadangan B12 hati besar). Faktor intrinsik disekresi sel parietal lambung; absorpsi air terbanyak di jejunum.",
  "diskriminator": "Ileum terminal = dua tugas khusus: garam empedu dan B12.",
  "level": "hard"
 },
 {
  "n": 69,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Air, elektrolit, dan vitamin berbeda dari karbohidrat, protein, dan lemak karena…",
  "opsi": [
   "Harus dihidrolisis enzim brush border dulu",
   "Hanya dapat diserap di kolon oleh mikrobiota",
   "Selalu diserap lewat lakteal bersama kilomikron",
   "Diserap langsung tanpa proses pencernaan",
   "Diserap hanya dengan transpor aktif primer"
  ],
  "kunciIndex": 3,
  "kunci": "Diserap langsung tanpa proses pencernaan",
  "rationale": "Kuliah: air, elektrolit, dan vitamin diabsorpsi langsung tanpa proses pencernaan; karbohidrat, protein, dan lemak harus dihidrolisis dulu oleh enzim spesifik. Air diserap secara difusi mengikuti osmosis, bukan transpor aktif primer.  —  **Diskriminator:** Molekul kecil siap pakai = langsung serap; makromolekul = cerna dulu.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: air, elektrolit, dan vitamin diabsorpsi langsung tanpa proses pencernaan; karbohidrat, protein, dan lemak harus dihidrolisis dulu oleh enzim spesifik. Air diserap secara difusi mengikuti osmosis, bukan transpor aktif primer.",
  "diskriminator": "Molekul kecil siap pakai = langsung serap; makromolekul = cerna dulu.",
  "level": "easy"
 },
 {
  "n": 70,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Penyerapan (absorpsi) air paling banyak terjadi di…",
  "opsi": [
   "Jejunum",
   "Ileum",
   "Kolon",
   "Duodenum",
   "Apendiks"
  ],
  "kunciIndex": 0,
  "kunci": "Jejunum",
  "rationale": "**[UB asli · UB 1.3 #12]** Kuliah: absorpsi air terutama terjadi di jejunum; tabel kuliah (daily water turnover) mencantumkan reabsorpsi jejunum 5500 mL, ileum 2000 mL, kolon 1300 mL. Pembahasan kating menambahkan bahwa plika sirkularis paling banyak di jejunum. Kolon hanya memekatkan sisa air; kesan \"kolon penyerap air utama\" adalah jebakan klasik.  —  **Diskriminator:** Volume terbesar = jejunum; kolon = pemekat sisa, bukan penyerap terbesar.",
  "grup": "Air & Elektrolit",
  "bahas": "**[UB asli · UB 1.3 #12]** Kuliah: absorpsi air terutama terjadi di jejunum; tabel kuliah (daily water turnover) mencantumkan reabsorpsi jejunum 5500 mL, ileum 2000 mL, kolon 1300 mL. Pembahasan kating menambahkan bahwa plika sirkularis paling banyak di jejunum. Kolon hanya memekatkan sisa air; kesan \"kolon penyerap air utama\" adalah jebakan klasik.",
  "diskriminator": "Volume terbesar = jejunum; kolon = pemekat sisa, bukan penyerap terbesar.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #12"
 },
 {
  "n": 71,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Menurut kuliah, ion manakah yang paling mudah diabsorpsi usus?",
  "opsi": [
   "Ion divalen, seperti Ca2+ dan Mg2+",
   "Ion monovalen, seperti Na+ dan Cl−",
   "Ion trivalen, seperti Fe3+ dan Al3+",
   "Anion besar, seperti sulfat dan fosfat",
   "Ion yang terikat protein, seperti Fe-feritin"
  ],
  "kunciIndex": 1,
  "kunci": "Ion monovalen, seperti Na+ dan Cl−",
  "rationale": "Kuliah: absorpsi ion monovalen lebih mudah. Ion divalen (Ca2+, Fe2+, Mg2+) diserap di usus halus sesuai kebutuhan, dengan mekanisme khusus dan teratur. Itu sebabnya pencahar osmotik umumnya memakai garam magnesium atau sulfat yang sulit diserap (literatur).  —  **Diskriminator:** Monovalen = mudah dan banyak; divalen = sedikit dan diatur kebutuhan.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: absorpsi ion monovalen lebih mudah. Ion divalen (Ca2+, Fe2+, Mg2+) diserap di usus halus sesuai kebutuhan, dengan mekanisme khusus dan teratur. Itu sebabnya pencahar osmotik umumnya memakai garam magnesium atau sulfat yang sulit diserap (literatur).",
  "diskriminator": "Monovalen = mudah dan banyak; divalen = sedikit dan diatur kebutuhan.",
  "level": "easy"
 },
 {
  "n": 72,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Menurut kuliah, Na+ diserap secara transpor aktif bersama Cl−. Ion yang ditukar ke arah berlawanan dengan Na+ adalah…",
  "opsi": [
   "Ion Cl− atau HCO3−",
   "Ion Ca2+ atau Mg2+",
   "Ion Fe2+ atau Zn2+",
   "Glukosa atau galaktosa",
   "Ion K+ atau ion H+"
  ],
  "kunciIndex": 4,
  "kunci": "Ion K+ atau ion H+",
  "rationale": "Kuliah: Na+ diabsorpsi secara transpor aktif bergabung dengan Cl−; K+ atau H+ ditranspor ke sisi berlawanan untuk ditukar dengan Na+. Glukosa dan galaktosa bergerak searah dengan Na+ (simport), bukan berlawanan. Cl− bergerak searah dengan Na+.  —  **Diskriminator:** Searah (simport) = glukosa, asam amino, Cl−; berlawanan (antiport) = H+, K+.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: Na+ diabsorpsi secara transpor aktif bergabung dengan Cl−; K+ atau H+ ditranspor ke sisi berlawanan untuk ditukar dengan Na+. Glukosa dan galaktosa bergerak searah dengan Na+ (simport), bukan berlawanan. Cl− bergerak searah dengan Na+.",
  "diskriminator": "Searah (simport) = glukosa, asam amino, Cl−; berlawanan (antiport) = H+, K+.",
  "level": "easy"
 },
 {
  "n": 73,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Menurut bagan absorpsi air di kuliah (asupan 1200 mL + sekresi pencernaan ±7000 mL), volume yang memasuki kolon ±1500 mL per hari dan yang keluar di feses ±100 mL. Artinya kolon menyerap sekitar…",
  "opsi": [
   "1400 mL",
   "6700 mL",
   "5500 mL",
   "2000 mL",
   "200 mL"
  ],
  "kunciIndex": 0,
  "kunci": "1400 mL",
  "rationale": "Bagan kuliah: usus halus menyerap 6700 mL, 1500 mL masuk kolon, 1400 mL diserap kolon, feses 100 mL air. **Catatan:** tabel lain di berkas yang sama (Table 25-3) memakai angka berbeda — asupan 2000, sekresi 7000, jejunum 5500, ileum 2000, kolon 1300, feses 200 mL. Keduanya rujukan buku berbeda; jangan dicampur dalam satu hitungan.  —  **Diskriminator:** Kerjakan soal angka dengan satu sumber saja: masuk − keluar = diserap.",
  "grup": "Air & Elektrolit",
  "bahas": "Bagan kuliah: usus halus menyerap 6700 mL, 1500 mL masuk kolon, 1400 mL diserap kolon, feses 100 mL air. **Catatan:** tabel lain di berkas yang sama (Table 25-3) memakai angka berbeda — asupan 2000, sekresi 7000, jejunum 5500, ileum 2000, kolon 1300, feses 200 mL. Keduanya rujukan buku berbeda; jangan dicampur dalam satu hitungan.",
  "diskriminator": "Kerjakan soal angka dengan satu sumber saja: masuk − keluar = diserap.",
  "level": "medium"
 },
 {
  "n": 74,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Mengapa diare dapat terjadi walaupun kolon sehat, misalnya pada infeksi usus halus?",
  "opsi": [
   "Kolon berhenti menyerap air bila usus halus meradang",
   "Refleks gastrokolik menghentikan absorpsi air di kolon",
   "Kolon hanya menyerap air bila ada vitamin K yang cukup",
   "Volume yang masuk kolon melebihi kapasitas serap kolon",
   "Valvula ileosekal terbuka sehingga kolon mensekresi air"
  ],
  "kunciIndex": 3,
  "kunci": "Volume yang masuk kolon melebihi kapasitas serap kolon",
  "rationale": "Kuliah: sebagian besar air diserap usus halus (bagan: 6700 dari ±8200 mL), kolon hanya menerima ±1500 mL dan menyerap ±1400 mL. Bila usus halus gagal menyerap atau justru mensekresi, beban cairan ke kolon melonjak melebihi kemampuan serapnya (literatur: kapasitas maksimum beberapa liter per hari), sehingga sisanya keluar sebagai diare walau kolon normal.  —  **Diskriminator:** Diare = beban cairan > kapasitas serap, bukan selalu kolon yang sakit.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: sebagian besar air diserap usus halus (bagan: 6700 dari ±8200 mL), kolon hanya menerima ±1500 mL dan menyerap ±1400 mL. Bila usus halus gagal menyerap atau justru mensekresi, beban cairan ke kolon melonjak melebihi kemampuan serapnya (literatur: kapasitas maksimum beberapa liter per hari), sehingga sisanya keluar sebagai diare walau kolon normal.",
  "diskriminator": "Diare = beban cairan > kapasitas serap, bukan selalu kolon yang sakit.",
  "level": "medium"
 },
 {
  "n": 75,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Toksin kolera menaikkan cAMP di sel kripte usus halus. Diare cair masif terjadi karena…",
  "opsi": [
   "Sel vili kehilangan SGLT-1 sehingga glukosa tak terserap",
   "Sel goblet mensekresi mukus kental yang menahan air tetap di lumen",
   "Sel kripte mensekresi Cl−, lalu Na+ dan air mengikuti ke lumen",
   "Pompa Na+/K+-ATPase basolateral dihancurkan oleh toksin",
   "Lakteal tersumbat sehingga cairan limfe bocor ke dalam lumen"
  ],
  "kunciIndex": 2,
  "kunci": "Sel kripte mensekresi Cl−, lalu Na+ dan air mengikuti ke lumen",
  "rationale": "Kuliah: enterosit di permukaan vili untuk absorpsi, enterosit di dalam kripte mensekresi air dan elektrolit; air bergerak mengikuti osmosis. Literatur: cAMP membuka kanal Cl− (CFTR) di kripte; Cl− keluar, Na+ menyusul lewat jalur paraselular, air mengikuti. SGLT-1 di vili tetap utuh — dasar terapi oralit.  —  **Diskriminator:** Kolera = sekresi kripte naik (cAMP), absorpsi vili tetap jalan.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: enterosit di permukaan vili untuk absorpsi, enterosit di dalam kripte mensekresi air dan elektrolit; air bergerak mengikuti osmosis. Literatur: cAMP membuka kanal Cl− (CFTR) di kripte; Cl− keluar, Na+ menyusul lewat jalur paraselular, air mengikuti. SGLT-1 di vili tetap utuh — dasar terapi oralit.",
  "diskriminator": "Kolera = sekresi kripte naik (cAMP), absorpsi vili tetap jalan.",
  "level": "hard"
 },
 {
  "n": 76,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Dua pasien diare cair dipuasakan 48 jam. Diare pasien A berhenti, diare pasien B tetap deras. Interpretasi yang paling tepat adalah…",
  "opsi": [
   "A diare sekretorik (toksin kolera); B diare osmotik (intoleransi laktosa)",
   "A diare karena refleks gastrokolik; B diare karena aldosteron berlebihan",
   "A diare osmotik (zat tak terserap); B diare sekretorik (sekresi Cl− kripte)",
   "A diare karena laktosa dalam ASI; B diare karena GLUT-5 apikal hilang",
   "A dan B sama-sama osmotik; B hanya karena asupan cairannya jauh lebih banyak"
  ],
  "kunciIndex": 2,
  "kunci": "A diare osmotik (zat tak terserap); B diare sekretorik (sekresi Cl− kripte)",
  "rationale": "Kuliah: air diserap mengikuti osmosis; enterosit kripte mensekresi air dan elektrolit. Diare osmotik (mis. laktosa tak tercerna) bergantung zat yang dimakan, jadi berhenti saat puasa. Diare sekretorik (mis. toksin kolera, VIP) digerakkan sekresi mukosa, jadi tetap berlangsung walau tidak makan (literatur). Pasien puasa tidak mendapat laktosa atau fruktosa, dan aldosteron justru menambah absorpsi Na+.  —  **Diskriminator:** Uji puasa: berhenti = osmotik; berlanjut = sekretorik.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: air diserap mengikuti osmosis; enterosit kripte mensekresi air dan elektrolit. Diare osmotik (mis. laktosa tak tercerna) bergantung zat yang dimakan, jadi berhenti saat puasa. Diare sekretorik (mis. toksin kolera, VIP) digerakkan sekresi mukosa, jadi tetap berlangsung walau tidak makan (literatur). Pasien puasa tidak mendapat laktosa atau fruktosa, dan aldosteron justru menambah absorpsi Na+.",
  "diskriminator": "Uji puasa: berhenti = osmotik; berlanjut = sekretorik.",
  "level": "hard"
 },
 {
  "n": 77,
  "modul": "Fisiologi · Air & Elektrolit",
  "q": "Anak dengan diare cair berat selama 3 hari datang dengan napas cepat dan dalam (Kussmaul); analisis gas darah menunjukkan asidosis metabolik. Penyebab utama asidosisnya adalah…",
  "opsi": [
   "Hilangnya bikarbonat dari usus bersama tinja cair",
   "Hilangnya HCl lambung bersama muntahan berulang",
   "Retensi CO2 akibat hipoventilasi saat dehidrasi",
   "Penumpukan bikarbonat pankreas di dalam darah",
   "Penyerapan H+ berlebih oleh mukosa kolon"
  ],
  "kunciIndex": 0,
  "kunci": "Hilangnya bikarbonat dari usus bersama tinja cair",
  "rationale": "Kuliah: bikarbonat diabsorpsi di duodenum dan jejunum, enterosit ileum mengandung banyak bikarbonat untuk menetralkan asam bakteri, sekresi kolon kaya bikarbonat, dan K+/H+ ditukar dengan Na+. Pada diare masif, cairan usus kaya bikarbonat keluar sebelum sempat diserap kembali, sehingga darah kehilangan basa → asidosis metabolik (napas Kussmaul = kompensasi). Kehilangan HCl lewat muntah justru menimbulkan alkalosis; retensi CO2 adalah asidosis respiratorik.  —  **Diskriminator:** Muntah = buang asam → alkalosis; diare = buang basa → asidosis.",
  "grup": "Air & Elektrolit",
  "bahas": "Kuliah: bikarbonat diabsorpsi di duodenum dan jejunum, enterosit ileum mengandung banyak bikarbonat untuk menetralkan asam bakteri, sekresi kolon kaya bikarbonat, dan K+/H+ ditukar dengan Na+. Pada diare masif, cairan usus kaya bikarbonat keluar sebelum sempat diserap kembali, sehingga darah kehilangan basa → asidosis metabolik (napas Kussmaul = kompensasi). Kehilangan HCl lewat muntah justru menimbulkan alkalosis; retensi CO2 adalah asidosis respiratorik.",
  "diskriminator": "Muntah = buang asam → alkalosis; diare = buang basa → asidosis.",
  "level": "hard"
 },
 {
  "n": 78,
  "modul": "Fisiologi · Vitamin, Mineral & Mikrobiota",
  "q": "Menurut kuliah, absorpsi Ca2+, Fe2+, K+, dan Mg2+ di usus halus berlangsung…",
  "opsi": [
   "Selalu maksimal tanpa regulasi",
   "Hanya di kolon oleh bakteri",
   "Hanya setelah dicerna enzim",
   "Hanya bersama glukosa (SGLT-1)",
   "Sesuai kebutuhan tubuh"
  ],
  "kunciIndex": 4,
  "kunci": "Sesuai kebutuhan tubuh",
  "rationale": "Kuliah: Ca2+, Fe2+, K+, dan Mg2+ diabsorpsi di usus halus sesuai kebutuhan. Literatur: absorpsi Ca2+ diatur vitamin D (kalsitriol), absorpsi besi diatur cadangan besi tubuh (hepsidin), sehingga pada defisiensi besi absorpsinya meningkat. Elektrolit diserap tanpa dicerna.  —  **Diskriminator:** Ion divalen diserap \"sesuai kebutuhan\" = diatur hormon/cadangan, bukan otomatis.",
  "grup": "Vitamin, Mineral & Mikrobiota",
  "bahas": "Kuliah: Ca2+, Fe2+, K+, dan Mg2+ diabsorpsi di usus halus sesuai kebutuhan. Literatur: absorpsi Ca2+ diatur vitamin D (kalsitriol), absorpsi besi diatur cadangan besi tubuh (hepsidin), sehingga pada defisiensi besi absorpsinya meningkat. Elektrolit diserap tanpa dicerna.",
  "diskriminator": "Ion divalen diserap \"sesuai kebutuhan\" = diatur hormon/cadangan, bukan otomatis.",
  "level": "easy"
 },
 {
  "n": 79,
  "modul": "Fisiologi · Vitamin, Mineral & Mikrobiota",
  "q": "Gas yang terutama dihasilkan bakteri kolon menurut kuliah adalah…",
  "opsi": [
   "O2, nitrogen, dan amonia",
   "CO2, hidrogen, dan metana",
   "Klorin, oksigen, dan CO2",
   "Nitrogen, ozon, dan metana",
   "Oksigen, hidrogen, dan klorin"
  ],
  "kunciIndex": 1,
  "kunci": "CO2, hidrogen, dan metana",
  "rationale": "Kuliah: bakteri di kolon mensintesis vitamin K, B12, tiamin, riboflavin, dan gas terutama CO2, hidrogen, dan metana. Gas ini berasal dari fermentasi karbohidrat yang tidak terserap (mis. laktosa pada defisiensi laktase). Literatur: nitrogen pada flatus terutama dari udara tertelan, bukan hasil bakteri.  —  **Diskriminator:** Fermentasi bakteri = CO2, H2, CH4.",
  "grup": "Vitamin, Mineral & Mikrobiota",
  "bahas": "Kuliah: bakteri di kolon mensintesis vitamin K, B12, tiamin, riboflavin, dan gas terutama CO2, hidrogen, dan metana. Gas ini berasal dari fermentasi karbohidrat yang tidak terserap (mis. laktosa pada defisiensi laktase). Literatur: nitrogen pada flatus terutama dari udara tertelan, bukan hasil bakteri.",
  "diskriminator": "Fermentasi bakteri = CO2, H2, CH4.",
  "level": "easy"
 },
 {
  "n": 80,
  "modul": "Fisiologi · Vitamin, Mineral & Mikrobiota",
  "q": "Pasien rawat inap lama yang mendapat antibiotik spektrum luas dan asupan oral minim mengalami perdarahan gusi dan PT memanjang. Penjelasan yang paling sesuai kuliah adalah…",
  "opsi": [
   "Bakteri kolon penghasil vitamin C tertekan oleh antibiotik",
   "Antibiotik menghambat faktor intrinsik sehingga vitamin K hilang",
   "Antibiotik merusak lakteal sehingga trombosit tidak terbentuk",
   "Bakteri kolon penghasil vitamin K tertekan oleh antibiotik",
   "Bakteri kolon berlebih memecah protrombin di dalam lumen usus"
  ],
  "kunciIndex": 3,
  "kunci": "Bakteri kolon penghasil vitamin K tertekan oleh antibiotik",
  "rationale": "Kuliah: kolon berfungsi memproduksi dan mengabsorpsi vitamin (B kompleks dan K) oleh mikrobiota; bakteri kolon mensintesis vitamin K. Bila asupan vitamin K dari makanan minim dan flora ditekan antibiotik, sintesis faktor pembekuan bergantung vitamin K (II, VII, IX, X — literatur) turun dan PT memanjang. Faktor intrinsik untuk B12; vitamin C tidak disebut sebagai produk bakteri.  —  **Diskriminator:** PT memanjang = cari penyebab defisiensi vitamin K (asupan, flora, empedu).",
  "grup": "Vitamin, Mineral & Mikrobiota",
  "bahas": "Kuliah: kolon berfungsi memproduksi dan mengabsorpsi vitamin (B kompleks dan K) oleh mikrobiota; bakteri kolon mensintesis vitamin K. Bila asupan vitamin K dari makanan minim dan flora ditekan antibiotik, sintesis faktor pembekuan bergantung vitamin K (II, VII, IX, X — literatur) turun dan PT memanjang. Faktor intrinsik untuk B12; vitamin C tidak disebut sebagai produk bakteri.",
  "diskriminator": "PT memanjang = cari penyebab defisiensi vitamin K (asupan, flora, empedu).",
  "level": "medium"
 },
 {
  "n": 81,
  "modul": "Fisiologi · Vitamin, Mineral & Mikrobiota",
  "q": "Bayi baru lahir rutin diberi injeksi vitamin K. Dasar fisiologisnya yang berkaitan dengan kuliah adalah…",
  "opsi": [
   "Lambung neonatus belum mensekresi faktor intrinsik",
   "Usus neonatus belum dihuni bakteri penghasil vitamin K",
   "Kolon neonatus dipenuhi bakteri pemecah vitamin K",
   "Lipase lingual neonatus menghancurkan vitamin K ASI",
   "Ginjal neonatus membuang vitamin K lewat urin"
  ],
  "kunciIndex": 1,
  "kunci": "Usus neonatus belum dihuni bakteri penghasil vitamin K",
  "rationale": "Kuliah: bakteri kolon mensintesis vitamin K. Literatur: usus bayi baru lahir relatif steril dan ASI rendah vitamin K, sehingga tanpa profilaksis bayi berisiko perdarahan akibat defisiensi vitamin K. Faktor intrinsik berkaitan dengan B12, bukan vitamin K.  —  **Diskriminator:** Tidak ada flora = tidak ada pabrik vitamin K usus.",
  "grup": "Vitamin, Mineral & Mikrobiota",
  "bahas": "Kuliah: bakteri kolon mensintesis vitamin K. Literatur: usus bayi baru lahir relatif steril dan ASI rendah vitamin K, sehingga tanpa profilaksis bayi berisiko perdarahan akibat defisiensi vitamin K. Faktor intrinsik berkaitan dengan B12, bukan vitamin K.",
  "diskriminator": "Tidak ada flora = tidak ada pabrik vitamin K usus.",
  "level": "medium"
 },
 {
  "n": 82,
  "modul": "Fisiologi · Vitamin, Mineral & Mikrobiota",
  "q": "Pasien pascagastrektomi total yang tidak mendapat suplemen akan mengalami anemia megaloblastik beberapa tahun kemudian karena…",
  "opsi": [
   "Hilangnya pepsin yang membebaskan zat besi",
   "Hilangnya gastrin yang merangsang eritropoiesis",
   "Hilangnya HCl yang mengaktifkan vitamin B12",
   "Hilangnya sekretin yang memungkinkan serap folat",
   "Hilangnya faktor intrinsik dari sel parietal"
  ],
  "kunciIndex": 4,
  "kunci": "Hilangnya faktor intrinsik dari sel parietal",
  "rationale": "Kuliah: sel parietal mensekresi HCl dan faktor intrinsik. Literatur: vitamin B12 hanya dapat diserap di ileum terminal setelah berikatan dengan faktor intrinsik; tanpa lambung, B12 tidak terserap, dan anemia megaloblastik muncul setelah cadangan hati habis (bertahun-tahun). Sekretin berasal dari duodenum dan tidak hilang pada gastrektomi.  —  **Diskriminator:** Lambung hilang → faktor intrinsik hilang → B12 (megaloblastik); besi → mikrositik.",
  "grup": "Vitamin, Mineral & Mikrobiota",
  "bahas": "Kuliah: sel parietal mensekresi HCl dan faktor intrinsik. Literatur: vitamin B12 hanya dapat diserap di ileum terminal setelah berikatan dengan faktor intrinsik; tanpa lambung, B12 tidak terserap, dan anemia megaloblastik muncul setelah cadangan hati habis (bertahun-tahun). Sekretin berasal dari duodenum dan tidak hilang pada gastrektomi.",
  "diskriminator": "Lambung hilang → faktor intrinsik hilang → B12 (megaloblastik); besi → mikrositik.",
  "level": "medium"
 },
 {
  "n": 83,
  "modul": "Fisiologi · Vitamin, Mineral & Mikrobiota",
  "q": "Slide kuliah menyebut bakteri kolon mensintesis vitamin B12. Mengapa seorang vegan ketat tetap berisiko defisiensi B12 walaupun flora kolonnya normal?",
  "opsi": [
   "B12 diserap di ileum terminal, di hulu tempat bakteri kolon membuatnya",
   "B12 buatan bakteri kolon langsung dipecah oleh asam lambung",
   "B12 hanya dapat diserap bila diikat kilomikron di dalam lakteal kolon",
   "B12 buatan bakteri kolon diserap, lalu dibuang lewat empedu",
   "Bakteri kolon pada vegan tidak pernah mampu menyintesis B12"
  ],
  "kunciIndex": 0,
  "kunci": "B12 diserap di ileum terminal, di hulu tempat bakteri kolon membuatnya",
  "rationale": "**Catatan:** slide terakhir kuliah mendaftar B12 sebagai vitamin hasil bakteri kolon, dan slide fungsi kolon menulis \"produksi dan absorpsi vitamin (B komplek dan K)\". Literatur: B12 memerlukan faktor intrinsik dan diserap di ileum terminal, yang terletak sebelum kolon; B12 buatan bakteri kolon sebagian besar terbuang di feses, sehingga tidak mencukupi kebutuhan. Asam lambung ada di hulu, tidak bertemu produk bakteri kolon.  —  **Diskriminator:** Lokasi absorpsi harus di hilir tempat produksi; B12 kolon lewat setelah \"pintunya\" (ileum) terlewati.",
  "grup": "Vitamin, Mineral & Mikrobiota",
  "bahas": "**Catatan:** slide terakhir kuliah mendaftar B12 sebagai vitamin hasil bakteri kolon, dan slide fungsi kolon menulis \"produksi dan absorpsi vitamin (B komplek dan K)\". Literatur: B12 memerlukan faktor intrinsik dan diserap di ileum terminal, yang terletak sebelum kolon; B12 buatan bakteri kolon sebagian besar terbuang di feses, sehingga tidak mencukupi kebutuhan. Asam lambung ada di hulu, tidak bertemu produk bakteri kolon.",
  "diskriminator": "Lokasi absorpsi harus di hilir tempat produksi; B12 kolon lewat setelah \"pintunya\" (ileum) terlewati.",
  "level": "hard"
 }
];
