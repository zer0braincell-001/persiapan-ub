/* Bank soal Blok 1.3 — MATERI DOSEN: Metabolisme Lipid (Prof. Ida, Laboratorium Biokimia FK UNS), PPT 58 slide.
   Disusun dari teks slide + render slide (bagan karnitin, oksidasi-β, ketogenesis, kolesterol, garam empedu, komposisi
   lipoprotein, kriteria dislipidemia hanya ada di gambar). Bukan naskah asli; kunci dari analisis berkas.
   Butir UB asli ditandai [UB asli · UB 1.3 #n]: #23, #24, #26, #58, #64, #78, #100.
   Ditandai **Catatan:** notasi linoleat/linolenat tertukar di slide; prekursor eikosatrienoat (slide: palmitat, literatur: oleat);
   "VLDL dilepas dari sel usus" (salin-tempel slide kilomikron); FFA > C12 "diangkut kilomikron"; label "25-dihydroxyvitamin D3";
   slide tanpa angka ATP (soal ATP memakai nilai 2,5/1,5, angka lama 129 dibahas); batang UB #58 dan #78 dirapikan.
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-lipid"] = [
 {
  "n": 1,
  "modul": "Biokimia · Definisi & fungsi lipid",
  "q": "Menurut definisi pada kuliah, lipid dapat diekstraksi dari materi hidup dengan pelarut…",
  "opsi": [
   "Air, larutan salin, dan bufer fosfat",
   "Etanol encer, metanol encer, dan air",
   "Kloroform, benzena, dan etil eter",
   "Asam klorida pekat dan asam sulfat",
   "Natrium hidroksida encer dan amonia"
  ],
  "kunciIndex": 2,
  "kunci": "Kloroform, benzena, dan etil eter",
  "rationale": "Slide definisi: lipid bersifat hidrofobik dan diekstraksi dengan pelarut **nonpolar** (kloroform, benzena, etil eter). Air, salin, bufer, dan alkohol encer bersifat polar sehingga tidak melarutkan lipid; asam/basa kuat justru menghidrolisis, bukan mengekstraksi.  —  **Diskriminator:** hidrofobik → larut dalam pelarut **nonpolar** (like dissolves like).",
  "grup": "Definisi & fungsi lipid",
  "bahas": "Slide definisi: lipid bersifat hidrofobik dan diekstraksi dengan pelarut **nonpolar** (kloroform, benzena, etil eter). Air, salin, bufer, dan alkohol encer bersifat polar sehingga tidak melarutkan lipid; asam/basa kuat justru menghidrolisis, bukan mengekstraksi.",
  "diskriminator": "hidrofobik → larut dalam pelarut **nonpolar** (like dissolves like).",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Biokimia · Definisi & fungsi lipid",
  "q": "Salah satu fungsi lipid pada slide adalah sebagai pelarut vitamin. Vitamin yang dimaksud adalah…",
  "opsi": [
   "Vitamin A, D, E, dan K",
   "Vitamin B1, B2, B6, dan B12",
   "Vitamin C, niasin, dan biotin",
   "Vitamin A, C, D, dan folat",
   "Vitamin B12, C, E, dan K"
  ],
  "kunciIndex": 0,
  "kunci": "Vitamin A, D, E, dan K",
  "rationale": "Slide fungsi lipid: pelarut vitamin A, D, E, K — kelompok vitamin larut lemak. Vitamin B kompleks dan C larut air; pengecoh yang mencampur satu-dua vitamin larut lemak dengan vitamin larut air tetap salah karena kelompoknya tidak murni.  —  **Diskriminator:** larut lemak = **ADEK**; semua B dan C larut air.",
  "grup": "Definisi & fungsi lipid",
  "bahas": "Slide fungsi lipid: pelarut vitamin A, D, E, K — kelompok vitamin larut lemak. Vitamin B kompleks dan C larut air; pengecoh yang mencampur satu-dua vitamin larut lemak dengan vitamin larut air tetap salah karena kelompoknya tidak murni.",
  "diskriminator": "larut lemak = **ADEK**; semua B dan C larut air.",
  "level": "easy"
 },
 {
  "n": 3,
  "modul": "Biokimia · Definisi & fungsi lipid",
  "q": "Bentuk lipid yang menurut slide berfungsi sebagai cadangan energi tubuh adalah…",
  "opsi": [
   "Fosfatidilkolin",
   "Ester kolesteril",
   "Sfingomielin",
   "Prostaglandin",
   "Triasilgliserol"
  ],
  "kunciIndex": 4,
  "kunci": "Triasilgliserol",
  "rationale": "Slide: sumber energi = asam lemak, **cadangan** energi = triasilgliserol (TG), yang disimpan di jaringan adiposa. Fosfatidilkolin dan sfingomielin adalah lipid membran, ester kolesteril bentuk simpan/angkut kolesterol yang tidak dioksidasi untuk energi, prostaglandin senyawa sinyal.  —  **Diskriminator:** sumber energi = asam lemak; **cadangan** energi = TG.",
  "grup": "Definisi & fungsi lipid",
  "bahas": "Slide: sumber energi = asam lemak, **cadangan** energi = triasilgliserol (TG), yang disimpan di jaringan adiposa. Fosfatidilkolin dan sfingomielin adalah lipid membran, ester kolesteril bentuk simpan/angkut kolesterol yang tidak dioksidasi untuk energi, prostaglandin senyawa sinyal.",
  "diskriminator": "sumber energi = asam lemak; **cadangan** energi = TG.",
  "level": "easy"
 },
 {
  "n": 4,
  "modul": "Biokimia · Definisi & fungsi lipid",
  "q": "Menurut kuliah, asam lemak yang ada di sitosol sel (sebelum dioksidasi) berasal dari dua sumber, yaitu…",
  "opsi": [
   "Sintesis dari badan keton dan dari asetil-KoA mitokondria",
   "Asam lemak bebas dari darah dan hidrolisis TG sel oleh lipase",
   "Pemecahan kolesterol dan fosfolipid membran oleh enzim fosfolipase",
   "Asam lemak dari empedu dan deaminasi asam amino glukogenik",
   "Pemecahan glikogen hati dan laktat yang dilepas otot rangka"
  ],
  "kunciIndex": 1,
  "kunci": "Asam lemak bebas dari darah dan hidrolisis TG sel oleh lipase",
  "rationale": "Slide: asam lemak sitosol berasal dari (1) asam lemak bebas dari darah dan (2) pemecahan triasilgliserol sel oleh lipase. Untuk menghasilkan energi, asam lemak itu lalu harus dikirim ke mitokondria. Kolesterol tidak dipecah menjadi asam lemak; badan keton dan glikogen bukan sumber asam lemak sitosol.  —  **Diskriminator:** asam lemak sitosol = **dari darah** atau **dari TG sel sendiri**; tempat oksidasinya mitokondria.",
  "grup": "Definisi & fungsi lipid",
  "bahas": "Slide: asam lemak sitosol berasal dari (1) asam lemak bebas dari darah dan (2) pemecahan triasilgliserol sel oleh lipase. Untuk menghasilkan energi, asam lemak itu lalu harus dikirim ke mitokondria. Kolesterol tidak dipecah menjadi asam lemak; badan keton dan glikogen bukan sumber asam lemak sitosol.",
  "diskriminator": "asam lemak sitosol = **dari darah** atau **dari TG sel sendiri**; tempat oksidasinya mitokondria.",
  "level": "medium"
 },
 {
  "n": 5,
  "modul": "Biokimia · Transpor karnitin & oksidasi-β",
  "q": "Pada gambar mitokondria di kuliah, enzim oksidasi-β asam lemak terletak di…",
  "opsi": [
   "Membran luar mitokondria",
   "Ruang antarmembran",
   "Membran dalam (kompleks I–IV)",
   "Matriks mitokondria",
   "Sitosol di sekitar mitokondria"
  ],
  "kunciIndex": 3,
  "kunci": "Matriks mitokondria",
  "rationale": "Gambar slide: matriks berisi kompleks piruvat dehidrogenase, enzim siklus asam sitrat, enzim **oksidasi-β asam lemak**, dan enzim oksidasi asam amino. Membran dalam memuat rantai respirasi dan ATP sintase; membran luar bebas dilewati molekul kecil.  —  **Diskriminator:** oksidasi-β, Krebs, PDH = **matriks**; rantai respirasi = membran dalam.",
  "grup": "Transpor karnitin & oksidasi-β",
  "bahas": "Gambar slide: matriks berisi kompleks piruvat dehidrogenase, enzim siklus asam sitrat, enzim **oksidasi-β asam lemak**, dan enzim oksidasi asam amino. Membran dalam memuat rantai respirasi dan ATP sintase; membran luar bebas dilewati molekul kecil.",
  "diskriminator": "oksidasi-β, Krebs, PDH = **matriks**; rantai respirasi = membran dalam.",
  "level": "easy"
 },
 {
  "n": 6,
  "modul": "Biokimia · Transpor karnitin & oksidasi-β",
  "q": "Pada bagan masuknya asam lemak ke mitokondria, asam lemak bebas (FFA) diaktifkan menjadi asil-KoA oleh enzim…",
  "opsi": [
   "CPT I (karnitin palmitoil transferase I) di membran luar",
   "Asil-KoA sintetase di membran luar mitokondria",
   "CPT II (karnitin palmitoil transferase II) di membran dalam",
   "Translokase karnitin-asilkarnitin di membran dalam",
   "Asil-KoA dehidrogenase di matriks mitokondria"
  ],
  "kunciIndex": 1,
  "kunci": "Asil-KoA sintetase di membran luar mitokondria",
  "rationale": "Bagan slide: FFA + ATP + KoA-SH → asil-KoA + AMP + PPi oleh **asil-KoA sintetase** yang terletak di membran luar. Baru sesudah itu CPT I memindahkan gugus asil ke karnitin, translokase membawa asilkarnitin menyeberangi membran dalam, dan CPT II mengembalikannya menjadi asil-KoA di matriks.  —  **Diskriminator:** urutan: **aktivasi** (sintetase) → CPT I → translokase → CPT II → oksidasi-β.",
  "grup": "Transpor karnitin & oksidasi-β",
  "bahas": "Bagan slide: FFA + ATP + KoA-SH → asil-KoA + AMP + PPi oleh **asil-KoA sintetase** yang terletak di membran luar. Baru sesudah itu CPT I memindahkan gugus asil ke karnitin, translokase membawa asilkarnitin menyeberangi membran dalam, dan CPT II mengembalikannya menjadi asil-KoA di matriks.",
  "diskriminator": "urutan: **aktivasi** (sintetase) → CPT I → translokase → CPT II → oksidasi-β.",
  "level": "medium"
 },
 {
  "n": 7,
  "modul": "Biokimia · Transpor karnitin & oksidasi-β",
  "q": "Aktivasi satu asam lemak menjadi asil-KoA pada bagan kuliah menghabiskan ATP dengan hasil samping…",
  "opsi": [
   "ADP + Pi, setara satu ikatan fosfat berenergi tinggi",
   "GDP + Pi yang berasal dari GTP siklus Krebs",
   "AMP + Pi, setara satu ikatan fosfat berenergi tinggi",
   "AMP + PPi, setara dua ikatan fosfat berenergi tinggi",
   "ATP justru terbentuk dari ADP pada tahap aktivasi ini"
  ],
  "kunciIndex": 3,
  "kunci": "AMP + PPi, setara dua ikatan fosfat berenergi tinggi",
  "rationale": "Bagan slide: ATP + KoA-SH → AMP + PPi. PPi lalu dihidrolisis menjadi 2 Pi, sehingga aktivasi bernilai **dua** ikatan fosfat berenergi tinggi; karena itu hitungan ATP bersih oksidasi asam lemak dikurangi 2 (literatur).  —  **Diskriminator:** hasil **AMP + PPi** = biaya 2 ATP, bukan 1.",
  "grup": "Transpor karnitin & oksidasi-β",
  "bahas": "Bagan slide: ATP + KoA-SH → AMP + PPi. PPi lalu dihidrolisis menjadi 2 Pi, sehingga aktivasi bernilai **dua** ikatan fosfat berenergi tinggi; karena itu hitungan ATP bersih oksidasi asam lemak dikurangi 2 (literatur).",
  "diskriminator": "hasil **AMP + PPi** = biaya 2 ATP, bukan 1.",
  "level": "medium"
 },
 {
  "n": 8,
  "modul": "Biokimia · Transpor karnitin & oksidasi-β",
  "q": "Enzim yang memindahkan gugus asil dari asil-KoA ke karnitin di membran luar mitokondria adalah…",
  "opsi": [
   "CPT I (karnitin palmitoil transferase I)",
   "CPT II (karnitin palmitoil transferase II)",
   "Translokase karnitin-asilkarnitin",
   "Asil-KoA sintetase (tiokinase)",
   "Enoil-KoA hidratase"
  ],
  "kunciIndex": 0,
  "kunci": "CPT I (karnitin palmitoil transferase I)",
  "rationale": "Bagan slide: asil-KoA + karnitin → asilkarnitin oleh **CPT I** di membran luar. Translokase hanya menukar asilkarnitin dengan karnitin menyeberangi membran dalam; CPT II di membran dalam melakukan reaksi kebalikan (asilkarnitin → asil-KoA).  —  **Diskriminator:** CPT **I** = luar, membentuk asilkarnitin; CPT **II** = dalam, mengembalikan asil-KoA.",
  "grup": "Transpor karnitin & oksidasi-β",
  "bahas": "Bagan slide: asil-KoA + karnitin → asilkarnitin oleh **CPT I** di membran luar. Translokase hanya menukar asilkarnitin dengan karnitin menyeberangi membran dalam; CPT II di membran dalam melakukan reaksi kebalikan (asilkarnitin → asil-KoA).",
  "diskriminator": "CPT **I** = luar, membentuk asilkarnitin; CPT **II** = dalam, mengembalikan asil-KoA.",
  "level": "medium"
 },
 {
  "n": 9,
  "modul": "Biokimia · Transpor karnitin & oksidasi-β",
  "q": "Seorang anak 4 tahun mengalami hipoglikemia berat setelah puasa semalam, kelemahan otot, dan keton urine negatif. Kadar karnitin plasma sangat rendah (literatur: defisiensi karnitin primer). Proses yang terutama terganggu adalah…",
  "opsi": [
   "Aktivasi asam lemak bebas menjadi asil-KoA di membran luar",
   "Pembentukan malonil-KoA dari asetil-KoA di dalam sitosol",
   "Hidrolisis TG kilomikron oleh lipoprotein lipase kapiler",
   "Pemakaian badan keton oleh otot rangka dan jaringan otak",
   "Masuknya asil lemak rantai panjang ke matriks mitokondria"
  ],
  "kunciIndex": 4,
  "kunci": "Masuknya asil lemak rantai panjang ke matriks mitokondria",
  "rationale": "Karnitin adalah pengangkut gugus asil pada bagan slide (CPT I → translokase → CPT II). Tanpa karnitin, asam lemak rantai panjang tidak masuk matriks sehingga oksidasi-β dan ketogenesis di hepar berhenti → hipoketotik; tubuh bergantung penuh pada glukosa → hipoglikemia. Aktivasi menjadi asil-KoA tetap berjalan karena tidak memerlukan karnitin.  —  **Diskriminator:** hipoglikemia **hipoketotik** saat puasa → curigai gangguan masuk/oksidasi asam lemak, bukan pemakaian keton.",
  "grup": "Transpor karnitin & oksidasi-β",
  "bahas": "Karnitin adalah pengangkut gugus asil pada bagan slide (CPT I → translokase → CPT II). Tanpa karnitin, asam lemak rantai panjang tidak masuk matriks sehingga oksidasi-β dan ketogenesis di hepar berhenti → hipoketotik; tubuh bergantung penuh pada glukosa → hipoglikemia. Aktivasi menjadi asil-KoA tetap berjalan karena tidak memerlukan karnitin.",
  "diskriminator": "hipoglikemia **hipoketotik** saat puasa → curigai gangguan masuk/oksidasi asam lemak, bukan pemakaian keton.",
  "level": "hard"
 },
 {
  "n": 10,
  "modul": "Biokimia · Transpor karnitin & oksidasi-β",
  "q": "Urutan empat reaksi berulang pada satu putaran oksidasi-β menurut kuliah adalah…",
  "opsi": [
   "Hidrasi – dehidrogenasi – tiolisis – dehidrogenasi",
   "Dehidrogenasi – dehidrogenasi – hidrasi – tiolisis",
   "Dehidrogenasi – hidrasi – dehidrogenasi – tiolisis",
   "Tiolisis – hidrasi – dehidrogenasi – dehidrogenasi",
   "Kondensasi – reduksi – dehidrasi – reduksi"
  ],
  "kunciIndex": 2,
  "kunci": "Dehidrogenasi – hidrasi – dehidrogenasi – tiolisis",
  "rationale": "Slide oksidasi-β: dehidrogenasi (asil-KoA dehidrogenase) → hidrasi (enoil-KoA hidratase) → dehidrogenasi (β-hidroksiasil-KoA dehidrogenase) → tiolisis (β-ketotiolase). Urutan kondensasi–reduksi–dehidrasi–reduksi adalah kebalikannya, yaitu siklus sintesis asam lemak (literatur).  —  **Diskriminator:** oksidasi-β = **oksidasi–hidrasi–oksidasi–potong**; sintesis = kondensasi–reduksi–dehidrasi–reduksi.",
  "grup": "Transpor karnitin & oksidasi-β",
  "bahas": "Slide oksidasi-β: dehidrogenasi (asil-KoA dehidrogenase) → hidrasi (enoil-KoA hidratase) → dehidrogenasi (β-hidroksiasil-KoA dehidrogenase) → tiolisis (β-ketotiolase). Urutan kondensasi–reduksi–dehidrasi–reduksi adalah kebalikannya, yaitu siklus sintesis asam lemak (literatur).",
  "diskriminator": "oksidasi-β = **oksidasi–hidrasi–oksidasi–potong**; sintesis = kondensasi–reduksi–dehidrasi–reduksi.",
  "level": "easy"
 },
 {
  "n": 11,
  "modul": "Biokimia · Transpor karnitin & oksidasi-β",
  "q": "Pada reaksi pertama oksidasi-β (asil-KoA dehidrogenase), koenzim yang direduksi adalah…",
  "opsi": [
   "NAD+ menjadi NADH",
   "NADP+ menjadi NADPH",
   "FAD menjadi FADH2",
   "Koenzim A menjadi asetil-KoA",
   "Biotin menjadi karboksibiotin"
  ],
  "kunciIndex": 2,
  "kunci": "FAD menjadi FADH2",
  "rationale": "Gambar slide: asil-KoA dehidrogenase memakai **FAD → FADH2** dan membentuk ikatan rangkap trans-Δ2 (enoil-KoA). NAD+ baru dipakai pada dehidrogenasi kedua (β-hidroksiasil-KoA dehidrogenase). NADPH adalah reduktor sintesis, bukan produk oksidasi-β.  —  **Diskriminator:** dehidrogenasi **C–C** (membentuk ikatan rangkap) = FAD; dehidrogenasi **C–OH** = NAD+.",
  "grup": "Transpor karnitin & oksidasi-β",
  "bahas": "Gambar slide: asil-KoA dehidrogenase memakai **FAD → FADH2** dan membentuk ikatan rangkap trans-Δ2 (enoil-KoA). NAD+ baru dipakai pada dehidrogenasi kedua (β-hidroksiasil-KoA dehidrogenase). NADPH adalah reduktor sintesis, bukan produk oksidasi-β.",
  "diskriminator": "dehidrogenasi **C–C** (membentuk ikatan rangkap) = FAD; dehidrogenasi **C–OH** = NAD+.",
  "level": "medium"
 },
 {
  "n": 12,
  "modul": "Biokimia · Transpor karnitin & oksidasi-β",
  "q": "Palmitoil-KoA (C16) dioksidasi sempurna melalui oksidasi-β. Jumlah putaran dan asetil-KoA yang dihasilkan adalah…",
  "opsi": [
   "7 putaran, 8 asetil-KoA",
   "8 putaran, 8 asetil-KoA",
   "7 putaran, 7 asetil-KoA",
   "16 putaran, 8 asetil-KoA",
   "8 putaran, 16 asetil-KoA"
  ],
  "kunciIndex": 0,
  "kunci": "7 putaran, 8 asetil-KoA",
  "rationale": "Gambar slide (b): C16 → C14 → … → C4 → 2 asetil-KoA. Tiap putaran melepas satu asetil-KoA (2C), tetapi putaran terakhir memotong C4 menjadi **dua** asetil-KoA. Jadi C16 = 16/2 = 8 asetil-KoA dengan 8 − 1 = 7 putaran.  —  **Diskriminator:** asam lemak genap Cn: **n/2** asetil-KoA, **(n/2) − 1** putaran.",
  "grup": "Transpor karnitin & oksidasi-β",
  "bahas": "Gambar slide (b): C16 → C14 → … → C4 → 2 asetil-KoA. Tiap putaran melepas satu asetil-KoA (2C), tetapi putaran terakhir memotong C4 menjadi **dua** asetil-KoA. Jadi C16 = 16/2 = 8 asetil-KoA dengan 8 − 1 = 7 putaran.",
  "diskriminator": "asam lemak genap Cn: **n/2** asetil-KoA, **(n/2) − 1** putaran.",
  "level": "medium"
 },
 {
  "n": 13,
  "modul": "Biokimia · Transpor karnitin & oksidasi-β",
  "q": "Slide kuliah tidak memuat angka ATP. Dengan nilai yang kini dipakai (NADH = 2,5 ATP; FADH2 = 1,5 ATP; satu asetil-KoA lewat siklus Krebs = 10 ATP), hasil ATP **bersih** oksidasi sempurna satu molekul palmitat adalah…",
  "opsi": [
   "129 ATP",
   "108 ATP",
   "131 ATP",
   "96 ATP",
   "106 ATP"
  ],
  "kunciIndex": 4,
  "kunci": "106 ATP",
  "rationale": "7 putaran → 7 FADH2 (10,5) + 7 NADH (17,5) = 28 ATP; 8 asetil-KoA × 10 = 80 ATP; total 108, dikurangi 2 untuk aktivasi (ATP → AMP + PPi) = **106**. Angka 129 adalah hasil dengan nilai lama (NADH 3, FADH2 2, asetil-KoA 12: 21 + 14 + 96 − 2), sedangkan 108 lupa mengurangi biaya aktivasi. **Catatan:** slide tidak memberi angka ATP; banyak catatan kating dan buku lama masih memakai 129 — perhatikan nilai P/O yang diminta soal.  —  **Diskriminator:** hitung tiga pos: **(n/2 − 1)** × (NADH + FADH2) + **n/2** × asetil-KoA − **2** aktivasi.",
  "grup": "Transpor karnitin & oksidasi-β",
  "bahas": "7 putaran → 7 FADH2 (10,5) + 7 NADH (17,5) = 28 ATP; 8 asetil-KoA × 10 = 80 ATP; total 108, dikurangi 2 untuk aktivasi (ATP → AMP + PPi) = **106**. Angka 129 adalah hasil dengan nilai lama (NADH 3, FADH2 2, asetil-KoA 12: 21 + 14 + 96 − 2), sedangkan 108 lupa mengurangi biaya aktivasi. **Catatan:** slide tidak memberi angka ATP; banyak catatan kating dan buku lama masih memakai 129 — perhatikan nilai P/O yang diminta soal.",
  "diskriminator": "hitung tiga pos: **(n/2 − 1)** × (NADH + FADH2) + **n/2** × asetil-KoA − **2** aktivasi.",
  "level": "hard"
 },
 {
  "n": 14,
  "modul": "Biokimia · Transpor karnitin & oksidasi-β",
  "q": "Hasil langsung **satu** putaran oksidasi-β (sebelum asetil-KoA masuk siklus Krebs) adalah…",
  "opsi": [
   "1 FADH2, 2 NADH, 1 asetil-KoA, dan asil-KoA lebih pendek 2C",
   "1 FADH2, 1 NADH, 1 asetil-KoA, dan asil-KoA lebih pendek 2C",
   "2 NADH, 1 asetil-KoA, 1 GTP, dan asil-KoA lebih pendek 1C",
   "1 NADPH, 1 FADH2, 1 malonil-KoA, dan rantai lebih panjang 2C",
   "1 ATP, 1 NADH, 2 asetil-KoA, dan asil-KoA lebih pendek 4C"
  ],
  "kunciIndex": 1,
  "kunci": "1 FADH2, 1 NADH, 1 asetil-KoA, dan asil-KoA lebih pendek 2C",
  "rationale": "Slide: oksidasi-β bertujuan menghasilkan asetil-KoA, NADH, dan FADH2. Satu putaran = satu FADH2 (dehidrogenasi pertama), satu NADH (dehidrogenasi kedua), satu asetil-KoA (tiolisis), dan asil-KoA sisa yang 2 karbon lebih pendek. Tidak ada ATP/GTP yang dibentuk langsung; NADPH dan malonil-KoA milik sintesis asam lemak.  —  **Diskriminator:** satu putaran = **1 + 1 + 1**, rantai berkurang **2C**.",
  "grup": "Transpor karnitin & oksidasi-β",
  "bahas": "Slide: oksidasi-β bertujuan menghasilkan asetil-KoA, NADH, dan FADH2. Satu putaran = satu FADH2 (dehidrogenasi pertama), satu NADH (dehidrogenasi kedua), satu asetil-KoA (tiolisis), dan asil-KoA sisa yang 2 karbon lebih pendek. Tidak ada ATP/GTP yang dibentuk langsung; NADPH dan malonil-KoA milik sintesis asam lemak.",
  "diskriminator": "satu putaran = **1 + 1 + 1**, rantai berkurang **2C**.",
  "level": "medium"
 },
 {
  "n": 15,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Menurut kuliah, faktor yang **terutama** menentukan apakah asetil-KoA hasil oksidasi asam lemak masuk siklus asam sitrat atau diubah menjadi badan keton adalah…",
  "opsi": [
   "Tersedianya karnitin untuk membawa asetil-KoA ke luar matriks",
   "Kadar ATP sitosol yang secara langsung menghambat tiolase",
   "Jumlah asetil-KoA karboksilase aktif di dalam matriks hepar",
   "Tersedianya oksaloasetat untuk berikatan dengan asetil-KoA",
   "Kadar kolesterol hepar yang menekan HMG-KoA reduktase"
  ],
  "kunciIndex": 3,
  "kunci": "Tersedianya oksaloasetat untuk berikatan dengan asetil-KoA",
  "rationale": "Slide (digarisbawahi): yang terutama menentukan jalur asetil-KoA adalah **tersedianya oksaloasetat** yang berikatan dengan asetil-KoA → sitrat (siklus asam sitrat). Bila oksaloasetat rendah, asetil-KoA dialihkan ke pembentukan badan keton.  —  **Diskriminator:** asetil-KoA butuh **pasangan** oksaloasetat; tanpa pasangan → keton.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "Slide (digarisbawahi): yang terutama menentukan jalur asetil-KoA adalah **tersedianya oksaloasetat** yang berikatan dengan asetil-KoA → sitrat (siklus asam sitrat). Bila oksaloasetat rendah, asetil-KoA dialihkan ke pembentukan badan keton.",
  "diskriminator": "asetil-KoA butuh **pasangan** oksaloasetat; tanpa pasangan → keton.",
  "level": "medium"
 },
 {
  "n": 16,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Faktor yang menyebabkan kadar oksaloasetat rendah?",
  "opsi": [
   "Diet tinggi karbohidrat",
   "Diet rendah karbohidrat",
   "Diet rendah protein",
   "Diet tinggi protein",
   "Diet tinggi lemak"
  ],
  "kunciIndex": 1,
  "kunci": "Diet rendah karbohidrat",
  "rationale": "**[UB asli · UB 1.3 #64]** Slide: konsentrasi oksaloasetat rendah pada keadaan puasa, **diet rendah karbohidrat**, dan diabetes melitus yang tidak terkontrol. Tanpa asupan karbohidrat, oksaloasetat terpakai untuk glukoneogenesis (literatur), sehingga asetil-KoA tidak dapat masuk siklus Krebs dan dialihkan ke ketogenesis. Diet tinggi lemak sendiri tidak disebut slide sebagai penyebab.  —  **Diskriminator:** tiga keadaan oksaloasetat rendah di slide: **puasa, diet rendah KH, DM tak terkontrol**.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "**[UB asli · UB 1.3 #64]** Slide: konsentrasi oksaloasetat rendah pada keadaan puasa, **diet rendah karbohidrat**, dan diabetes melitus yang tidak terkontrol. Tanpa asupan karbohidrat, oksaloasetat terpakai untuk glukoneogenesis (literatur), sehingga asetil-KoA tidak dapat masuk siklus Krebs dan dialihkan ke ketogenesis. Diet tinggi lemak sendiri tidak disebut slide sebagai penyebab.",
  "diskriminator": "tiga keadaan oksaloasetat rendah di slide: **puasa, diet rendah KH, DM tak terkontrol**.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #64"
 },
 {
  "n": 17,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Seorang perempuan 19 tahun dengan DM tipe 1 berhenti menyuntik insulin selama 3 hari. Ia datang dengan napas berbau buah, napas cepat-dalam, dan keton urine +3. Mekanisme yang paling tepat menjelaskan peningkatan badan keton adalah…",
  "opsi": [
   "Asetil-KoA karboksilase hepar aktif sehingga malonil-KoA menumpuk dan diubah jadi keton",
   "Insulin berlebih memacu lipolisis sehingga hepar kebanjiran gliserol yang diubah jadi keton",
   "Enzim 3-ketoasil-KoA transferase hepar meningkat sehingga hepar ikut membakar badan keton",
   "Oksaloasetat hepar terpakai glukoneogenesis sehingga asetil-KoA dialihkan ke ketogenesis",
   "Kekurangan karnitin menghambat asam lemak masuk mitokondria hepar sehingga keton menumpuk"
  ],
  "kunciIndex": 3,
  "kunci": "Oksaloasetat hepar terpakai glukoneogenesis sehingga asetil-KoA dialihkan ke ketogenesis",
  "rationale": "Slide: DM tidak terkontrol termasuk keadaan oksaloasetat rendah → asetil-KoA tidak masuk siklus asam sitrat → pembentukan badan keton. Tanpa insulin, glukoneogenesis berjalan terus dan memakai oksaloasetat (literatur), sementara lipolisis membanjiri hepar dengan asam lemak. Malonil-KoA justru menghambat CPT I (menekan ketogenesis); hepar tidak punya 3-ketoasil-KoA transferase; gangguan karnitin menghasilkan keadaan **hipo**ketotik.  —  **Diskriminator:** ketoasidosis = **asam lemak banyak + oksaloasetat sedikit**.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "Slide: DM tidak terkontrol termasuk keadaan oksaloasetat rendah → asetil-KoA tidak masuk siklus asam sitrat → pembentukan badan keton. Tanpa insulin, glukoneogenesis berjalan terus dan memakai oksaloasetat (literatur), sementara lipolisis membanjiri hepar dengan asam lemak. Malonil-KoA justru menghambat CPT I (menekan ketogenesis); hepar tidak punya 3-ketoasil-KoA transferase; gangguan karnitin menghasilkan keadaan **hipo**ketotik.",
  "diskriminator": "ketoasidosis = **asam lemak banyak + oksaloasetat sedikit**.",
  "level": "hard"
 },
 {
  "n": 18,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Seseorang tidak makan selama 3 hari. Zat dalam darah yang kadarnya meningkat nyata adalah…",
  "opsi": [
   "Badan keton",
   "Asetil-KoA",
   "Glikogen",
   "Trigliserida",
   "Insulin"
  ],
  "kunciIndex": 0,
  "kunci": "Badan keton",
  "rationale": "**[UB asli · UB 1.3 #78]** Puasa → oksaloasetat rendah (slide) → asetil-KoA hasil oksidasi asam lemak di hepar dialihkan menjadi **badan keton** yang dikirim ke jaringan perifer. Asetil-KoA adalah zat antara di dalam mitokondria, tidak beredar di darah; glikogen hati habis dalam ±1 hari puasa dan bukan zat darah; insulin turun saat puasa; cadangan trigliserida adiposa justru dipecah (literatur). **Catatan:** batang soal kating hanya \"zat yang meningkat\" dengan empat opsi; dirapikan menjadi \"zat dalam darah\" dan ditambah satu pengecoh (insulin).  —  **Diskriminator:** puasa beberapa hari → sumber energi bergeser ke **asam lemak dan badan keton**.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "**[UB asli · UB 1.3 #78]** Puasa → oksaloasetat rendah (slide) → asetil-KoA hasil oksidasi asam lemak di hepar dialihkan menjadi **badan keton** yang dikirim ke jaringan perifer. Asetil-KoA adalah zat antara di dalam mitokondria, tidak beredar di darah; glikogen hati habis dalam ±1 hari puasa dan bukan zat darah; insulin turun saat puasa; cadangan trigliserida adiposa justru dipecah (literatur). **Catatan:** batang soal kating hanya \"zat yang meningkat\" dengan empat opsi; dirapikan menjadi \"zat dalam darah\" dan ditambah satu pengecoh (insulin).",
  "diskriminator": "puasa beberapa hari → sumber energi bergeser ke **asam lemak dan badan keton**.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #78"
 },
 {
  "n": 19,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Menurut slide, proses pembentukan badan keton (ketogenesis) terjadi di…",
  "opsi": [
   "Otot rangka (mitokondria miosit)",
   "Korteks ginjal (tubulus proksimal)",
   "Otak (mitokondria neuron dan glia)",
   "Jaringan adiposa (sitosol adiposit)",
   "Hepar (mitokondria hepatosit)"
  ],
  "kunciIndex": 4,
  "kunci": "Hepar (mitokondria hepatosit)",
  "rationale": "Slide: pembentukan badan keton terjadi **di hepar**, lalu badan keton dikirim ke jaringan ekstrahepatik untuk dioksidasi. Otot, ginjal, dan otak adalah pemakai; adiposa menyediakan asam lemak bakunya.  —  **Diskriminator:** hepar **membuat** keton, jaringan ekstrahepatik **memakai** keton.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "Slide: pembentukan badan keton terjadi **di hepar**, lalu badan keton dikirim ke jaringan ekstrahepatik untuk dioksidasi. Otot, ginjal, dan otak adalah pemakai; adiposa menyediakan asam lemak bakunya.",
  "diskriminator": "hepar **membuat** keton, jaringan ekstrahepatik **memakai** keton.",
  "level": "easy"
 },
 {
  "n": 20,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Tiga senyawa yang disebut \"badan keton\" pada slide adalah…",
  "opsi": [
   "Asetoasetat, aseton, dan HMG-KoA",
   "Asetoasetil-KoA, aseton, dan piruvat",
   "Asetoasetat, aseton, dan D-β-hidroksibutirat",
   "Asetoasetat, laktat, dan D-β-hidroksibutirat",
   "Aseton, asetil-KoA, dan malonil-KoA"
  ],
  "kunciIndex": 2,
  "kunci": "Asetoasetat, aseton, dan D-β-hidroksibutirat",
  "rationale": "Slide: badan keton = asetoasetat, aseton, D-β-hidroksibutirat. HMG-KoA dan asetoasetil-KoA hanyalah zat antara ketogenesis (masih terikat KoA, tidak keluar sel); laktat dan piruvat produk glikolisis.  —  **Diskriminator:** badan keton = bentuk **bebas KoA** yang bisa beredar di darah.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "Slide: badan keton = asetoasetat, aseton, D-β-hidroksibutirat. HMG-KoA dan asetoasetil-KoA hanyalah zat antara ketogenesis (masih terikat KoA, tidak keluar sel); laktat dan piruvat produk glikolisis.",
  "diskriminator": "badan keton = bentuk **bebas KoA** yang bisa beredar di darah.",
  "level": "easy"
 },
 {
  "n": 21,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Pada bagan ketogenesis, enzim yang menggabungkan asetoasetil-KoA dengan satu asetil-KoA lagi adalah…",
  "opsi": [
   "HMG-KoA liase",
   "HMG-KoA reduktase",
   "HMG-KoA sintase",
   "Tiolase",
   "Asetoasetat dekarboksilase"
  ],
  "kunciIndex": 2,
  "kunci": "HMG-KoA sintase",
  "rationale": "Bagan slide: 2 asetil-KoA → asetoasetil-KoA (tiolase) → + asetil-KoA → **HMG-KoA (HMG-KoA sintase)** → asetoasetat + asetil-KoA (HMG-KoA liase). HMG-KoA reduktase milik jalur kolesterol.  —  **Diskriminator:** **sintase** membuat HMG-KoA; **liase** memecahnya; **reduktase** = jalur kolesterol.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "Bagan slide: 2 asetil-KoA → asetoasetil-KoA (tiolase) → + asetil-KoA → **HMG-KoA (HMG-KoA sintase)** → asetoasetat + asetil-KoA (HMG-KoA liase). HMG-KoA reduktase milik jalur kolesterol.",
  "diskriminator": "**sintase** membuat HMG-KoA; **liase** memecahnya; **reduktase** = jalur kolesterol.",
  "level": "medium"
 },
 {
  "n": 22,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "HMG-KoA dibahas di dua jalur dalam kuliah ini. Pada jalur **sintesis kolesterol**, HMG-KoA diubah oleh…",
  "opsi": [
   "HMG-KoA reduktase menjadi mevalonat dengan memakai NADPH",
   "HMG-KoA liase menjadi asetoasetat dan satu asetil-KoA",
   "HMG-KoA sintase menjadi asetoasetil-KoA dan satu KoA-SH",
   "Tiolase menjadi dua asetil-KoA yang masuk siklus Krebs",
   "Mevalonat kinase menjadi isopentenil difosfat dengan ATP"
  ],
  "kunciIndex": 0,
  "kunci": "HMG-KoA reduktase menjadi mevalonat dengan memakai NADPH",
  "rationale": "Bagan biosintesis kolesterol: HMG-KoA → mevalonat oleh **HMG-KoA reduktase** dengan 2 NADPH. HMG-KoA liase adalah cabang ketogenesis di mitokondria hepar. Isopentenil difosfat baru dibentuk dari mevalonat (bukan langsung dari HMG-KoA) dengan ATP.  —  **Diskriminator:** HMG-KoA = persimpangan: **liase → keton**, **reduktase → kolesterol**.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "Bagan biosintesis kolesterol: HMG-KoA → mevalonat oleh **HMG-KoA reduktase** dengan 2 NADPH. HMG-KoA liase adalah cabang ketogenesis di mitokondria hepar. Isopentenil difosfat baru dibentuk dari mevalonat (bukan langsung dari HMG-KoA) dengan ATP.",
  "diskriminator": "HMG-KoA = persimpangan: **liase → keton**, **reduktase → kolesterol**.",
  "level": "hard"
 },
 {
  "n": 23,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Aseton pada bagan ketogenesis terbentuk dari asetoasetat melalui…",
  "opsi": [
   "Reduksi oleh enzim D-β-hidroksibutirat dehidrogenase dengan NADH + H+",
   "Tiolisis oleh tiolase dengan penambahan satu KoA-SH bebas",
   "Aktivasi oleh 3-ketoasil-KoA transferase dari suksinil-KoA",
   "Kondensasi dengan asetil-KoA oleh enzim HMG-KoA sintase",
   "Dekarboksilasi oleh asetoasetat dekarboksilase dengan melepas CO2"
  ],
  "kunciIndex": 4,
  "kunci": "Dekarboksilasi oleh asetoasetat dekarboksilase dengan melepas CO2",
  "rationale": "Bagan slide: asetoasetat → **aseton + CO2** (asetoasetat dekarboksilase), sedangkan asetoasetat + NADH ⇌ D-β-hidroksibutirat + NAD+ (dehidrogenase). Aseton mudah menguap dan memberi bau napas khas pada ketosis (literatur).  —  **Diskriminator:** kehilangan satu C sebagai **CO2** → aseton (C3) dari asetoasetat (C4).",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "Bagan slide: asetoasetat → **aseton + CO2** (asetoasetat dekarboksilase), sedangkan asetoasetat + NADH ⇌ D-β-hidroksibutirat + NAD+ (dehidrogenase). Aseton mudah menguap dan memberi bau napas khas pada ketosis (literatur).",
  "diskriminator": "kehilangan satu C sebagai **CO2** → aseton (C3) dari asetoasetat (C4).",
  "level": "medium"
 },
 {
  "n": 24,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "D-β-hidroksibutirat + NAD+ mengalami oksidasi oleh enzim D-β-hidroksibutirat dehidrogenase. Hasilnya adalah…",
  "opsi": [
   "Asetoasetat + suksinat",
   "Asetoasetat + NADH + H+",
   "Asetoasetil-KoA + NADH + H+",
   "Suksinat + asetoasetil-KoA",
   "2 asetil-KoA"
  ],
  "kunciIndex": 1,
  "kunci": "Asetoasetat + NADH + H+",
  "rationale": "**[UB asli · UB 1.3 #26]** Slide pemakaian badan keton di jaringan ekstrahepatik: D-β-hidroksibutirat + NAD+ ⇌ **asetoasetat + NADH + H+**. Suksinat dan asetoasetil-KoA baru terbentuk pada langkah berikutnya (3-ketoasil-KoA transferase), dan 2 asetil-KoA pada langkah tiolase. **Catatan:** opsi kating \"Asetoasetil coa\" dirapikan menjadi \"Asetoasetil-KoA + NADH + H+\" agar setara rinci.  —  **Diskriminator:** dehidrogenase hanya memindahkan H ke NAD+ — **belum** ada KoA yang terlibat.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "**[UB asli · UB 1.3 #26]** Slide pemakaian badan keton di jaringan ekstrahepatik: D-β-hidroksibutirat + NAD+ ⇌ **asetoasetat + NADH + H+**. Suksinat dan asetoasetil-KoA baru terbentuk pada langkah berikutnya (3-ketoasil-KoA transferase), dan 2 asetil-KoA pada langkah tiolase. **Catatan:** opsi kating \"Asetoasetil coa\" dirapikan menjadi \"Asetoasetil-KoA + NADH + H+\" agar setara rinci.",
  "diskriminator": "dehidrogenase hanya memindahkan H ke NAD+ — **belum** ada KoA yang terlibat.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #26"
 },
 {
  "n": 25,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Di jaringan ekstrahepatik, asetoasetat diaktifkan menjadi asetoasetil-KoA oleh enzim dan donor KoA berikut…",
  "opsi": [
   "Tiolase, KoA berasal dari KoA-SH bebas di dalam matriks",
   "Asil-KoA sintetase, KoA berasal dari KoA-SH dengan ATP",
   "HMG-KoA sintase, KoA berasal dari molekul asetil-KoA",
   "3-ketoasil-KoA transferase, KoA berasal dari suksinil-KoA",
   "Asetoasetat dekarboksilase, KoA berasal dari malonil-KoA"
  ],
  "kunciIndex": 3,
  "kunci": "3-ketoasil-KoA transferase, KoA berasal dari suksinil-KoA",
  "rationale": "Slide: suksinil-S-KoA + asetoasetat → suksinat + asetoasetil-S-KoA oleh **3-ketoasil-KoA transferase**. Tiolase dipakai sesudahnya untuk memecah asetoasetil-KoA menjadi 2 asetil-KoA dengan KoA-SH bebas.  —  **Diskriminator:** aktivasi keton memakai **suksinil-KoA** (dicuri dari siklus Krebs), bukan ATP.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "Slide: suksinil-S-KoA + asetoasetat → suksinat + asetoasetil-S-KoA oleh **3-ketoasil-KoA transferase**. Tiolase dipakai sesudahnya untuk memecah asetoasetil-KoA menjadi 2 asetil-KoA dengan KoA-SH bebas.",
  "diskriminator": "aktivasi keton memakai **suksinil-KoA** (dicuri dari siklus Krebs), bukan ATP.",
  "level": "medium"
 },
 {
  "n": 26,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Hepar memproduksi badan keton dalam jumlah besar saat puasa, tetapi hampir tidak memakainya sendiri. Penjelasan yang paling tepat adalah…",
  "opsi": [
   "Hepar tidak memiliki enzim D-β-hidroksibutirat dehidrogenase sama sekali",
   "Hepar hampir tidak memiliki 3-ketoasil-KoA transferase (tioforase)",
   "Hepar tidak memiliki tiolase untuk memecah asetoasetil-KoA",
   "Siklus Krebs hepar berhenti total selama keadaan puasa",
   "Hepar tidak memiliki HMG-KoA liase di dalam mitokondrianya"
  ],
  "kunciIndex": 1,
  "kunci": "Hepar hampir tidak memiliki 3-ketoasil-KoA transferase (tioforase)",
  "rationale": "Langkah aktivasi asetoasetat (slide) memerlukan 3-ketoasil-KoA transferase; enzim ini tidak ada di hepar (literatur; disebut juga di pembahasan UB kating), sehingga hepar menjadi pengekspor murni badan keton. Hepar justru punya D-β-hidroksibutirat dehidrogenase (membentuk β-hidroksibutirat), tiolase, dan HMG-KoA liase (untuk ketogenesis). Siklus Krebs hepar melambat karena oksaloasetat rendah, tetapi tidak berhenti total.  —  **Diskriminator:** organ pembuat = organ tanpa **enzim pemakai** (tioforase).",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "Langkah aktivasi asetoasetat (slide) memerlukan 3-ketoasil-KoA transferase; enzim ini tidak ada di hepar (literatur; disebut juga di pembahasan UB kating), sehingga hepar menjadi pengekspor murni badan keton. Hepar justru punya D-β-hidroksibutirat dehidrogenase (membentuk β-hidroksibutirat), tiolase, dan HMG-KoA liase (untuk ketogenesis). Siklus Krebs hepar melambat karena oksaloasetat rendah, tetapi tidak berhenti total.",
  "diskriminator": "organ pembuat = organ tanpa **enzim pemakai** (tioforase).",
  "level": "hard"
 },
 {
  "n": 27,
  "modul": "Biokimia · Nasib asetil-KoA & badan keton",
  "q": "Urutan pemakaian D-β-hidroksibutirat di otot jantung saat puasa, sesuai slide, adalah…",
  "opsi": [
   "D-β-hidroksibutirat → asetoasetil-KoA → asetoasetat → 2 asetil-KoA → siklus Krebs",
   "D-β-hidroksibutirat → aseton → asetoasetat → 2 asetil-KoA → siklus Krebs",
   "D-β-hidroksibutirat → HMG-KoA → asetoasetat → 2 asetil-KoA → siklus Krebs",
   "D-β-hidroksibutirat → asetoasetat → asetoasetil-KoA → 2 asetil-KoA → siklus Krebs",
   "D-β-hidroksibutirat → asetoasetat → malonil-KoA → 2 asetil-KoA → siklus Krebs"
  ],
  "kunciIndex": 3,
  "kunci": "D-β-hidroksibutirat → asetoasetat → asetoasetil-KoA → 2 asetil-KoA → siklus Krebs",
  "rationale": "Slide: (1) oksidasi D-β-hidroksibutirat → asetoasetat (dehidrogenase, NADH); (2) aktivasi asetoasetat → asetoasetil-KoA (transferase, suksinil-KoA); (3) tiolase memecahnya menjadi 2 asetil-KoA; (4) masuk siklus asam sitrat. Aseton tidak dipakai kembali; HMG-KoA dan malonil-KoA milik jalur lain.  —  **Diskriminator:** pemakaian keton = **oksidasi → aktivasi → potong → Krebs**.",
  "grup": "Nasib asetil-KoA & badan keton",
  "bahas": "Slide: (1) oksidasi D-β-hidroksibutirat → asetoasetat (dehidrogenase, NADH); (2) aktivasi asetoasetat → asetoasetil-KoA (transferase, suksinil-KoA); (3) tiolase memecahnya menjadi 2 asetil-KoA; (4) masuk siklus asam sitrat. Aseton tidak dipakai kembali; HMG-KoA dan malonil-KoA milik jalur lain.",
  "diskriminator": "pemakaian keton = **oksidasi → aktivasi → potong → Krebs**.",
  "level": "medium"
 },
 {
  "n": 28,
  "modul": "Biokimia · Lipogenesis: asam lemak & triasilgliserol",
  "q": "Urutan tahap biosintesis asam lemak menurut slide adalah…",
  "opsi": [
   "Transpor asetil-KoA ke sitosol → pembentukan malonil-KoA → pemanjangan oleh asam lemak sintase",
   "Pembentukan malonil-KoA di matriks → transpor ke sitosol → pemanjangan oleh asam lemak sintase",
   "Transpor asetil-KoA ke sitosol → pemanjangan oleh asam lemak sintase → pembentukan malonil-KoA",
   "Transpor asil-KoA ke matriks dengan karnitin → oksidasi-β → tiolisis menjadi asetil-KoA",
   "Pembentukan HMG-KoA → pembentukan mevalonat → pembentukan isopentenil difosfat"
  ],
  "kunciIndex": 0,
  "kunci": "Transpor asetil-KoA ke sitosol → pembentukan malonil-KoA → pemanjangan oleh asam lemak sintase",
  "rationale": "Slide: (1) transpor asetil-KoA dari mitokondria ke sitosol, (2) asetil-KoA → malonil-KoA, (3) pembentukan rantai oleh sistem **asam lemak sintase**. Malonil-KoA dibentuk di sitosol, bukan di matriks; transpor karnitin dan tiolisis milik oksidasi-β; HMG-KoA → mevalonat milik kolesterol.  —  **Diskriminator:** sintesis asam lemak: **keluar** mitokondria dulu, baru **malonil**, baru **sintase**.",
  "grup": "Lipogenesis: asam lemak & triasilgliserol",
  "bahas": "Slide: (1) transpor asetil-KoA dari mitokondria ke sitosol, (2) asetil-KoA → malonil-KoA, (3) pembentukan rantai oleh sistem **asam lemak sintase**. Malonil-KoA dibentuk di sitosol, bukan di matriks; transpor karnitin dan tiolisis milik oksidasi-β; HMG-KoA → mevalonat milik kolesterol.",
  "diskriminator": "sintesis asam lemak: **keluar** mitokondria dulu, baru **malonil**, baru **sintase**.",
  "level": "easy"
 },
 {
  "n": 29,
  "modul": "Biokimia · Lipogenesis: asam lemak & triasilgliserol",
  "q": "Pernyataan yang benar tentang lokasi sintesis dan oksidasi asam lemak adalah…",
  "opsi": [
   "Sintesis di matriks mitokondria, oksidasi-β di sitosol",
   "Keduanya berlangsung di matriks mitokondria hepatosit",
   "Sintesis di RE halus, oksidasi-β di ruang antarmembran",
   "Sintesis di lisosom, oksidasi-β di membran dalam",
   "Sintesis di sitosol, oksidasi-β di matriks mitokondria"
  ],
  "kunciIndex": 4,
  "kunci": "Sintesis di sitosol, oksidasi-β di matriks mitokondria",
  "rationale": "Slide sintesis dimulai dengan mengangkut asetil-KoA **dari mitokondria ke sitosol**, artinya rantai disusun di sitosol; slide oksidasi-β menyebut prosesnya di mitokondria (enzimnya di matriks pada gambar). Pemisahan ruang ini mencegah kedua jalur berjalan sekaligus (siklus sia-sia).  —  **Diskriminator:** membangun = **sitosol**, membakar = **matriks**.",
  "grup": "Lipogenesis: asam lemak & triasilgliserol",
  "bahas": "Slide sintesis dimulai dengan mengangkut asetil-KoA **dari mitokondria ke sitosol**, artinya rantai disusun di sitosol; slide oksidasi-β menyebut prosesnya di mitokondria (enzimnya di matriks pada gambar). Pemisahan ruang ini mencegah kedua jalur berjalan sekaligus (siklus sia-sia).",
  "diskriminator": "membangun = **sitosol**, membakar = **matriks**.",
  "level": "medium"
 },
 {
  "n": 30,
  "modul": "Biokimia · Lipogenesis: asam lemak & triasilgliserol",
  "q": "Membran dalam mitokondria tidak dapat dilewati asetil-KoA. Untuk lipogenesis setelah makan tinggi karbohidrat, gugus asetil keluar ke sitosol dalam bentuk… (literatur; slide hanya menyebut \"transport asetil-KoA ke sitosol\")",
  "opsi": [
   "Malonil-KoA, yang melewati translokase khusus di membran dalam",
   "Asetoasetat, yang di sitosol diaktifkan kembali oleh tioforase",
   "Sitrat, yang di sitosol dipecah sitrat liase menjadi asetil-KoA",
   "Piruvat, yang di sitosol didekarboksilasi menjadi asetil-KoA",
   "Asetil-KoA bebas yang berdifusi karena ukurannya sangat kecil"
  ],
  "kunciIndex": 2,
  "kunci": "Sitrat, yang di sitosol dipecah sitrat liase menjadi asetil-KoA",
  "rationale": "Literatur (Harper): asetil-KoA berkondensasi dengan oksaloasetat → **sitrat**, sitrat keluar lewat transporter trikarboksilat, lalu ATP-sitrat liase di sitosol membentuk kembali asetil-KoA + oksaloasetat. Malonil-KoA dibentuk di sitosol, piruvat dehidrogenase hanya ada di mitokondria, dan asetoasetat adalah badan keton.  —  **Diskriminator:** asetil keluar mitokondria **menumpang sitrat**.",
  "grup": "Lipogenesis: asam lemak & triasilgliserol",
  "bahas": "Literatur (Harper): asetil-KoA berkondensasi dengan oksaloasetat → **sitrat**, sitrat keluar lewat transporter trikarboksilat, lalu ATP-sitrat liase di sitosol membentuk kembali asetil-KoA + oksaloasetat. Malonil-KoA dibentuk di sitosol, piruvat dehidrogenase hanya ada di mitokondria, dan asetoasetat adalah badan keton.",
  "diskriminator": "asetil keluar mitokondria **menumpang sitrat**.",
  "level": "hard"
 },
 {
  "n": 31,
  "modul": "Biokimia · Lipogenesis: asam lemak & triasilgliserol",
  "q": "Tahap kedua biosintesis asam lemak (asetil-KoA → malonil-KoA) dikatalisis oleh… (nama enzim dari literatur)",
  "opsi": [
   "Piruvat karboksilase berkofaktor biotin",
   "Piruvat dehidrogenase berkofaktor tiamin pirofosfat",
   "Asetil-KoA karboksilase berkofaktor biotin",
   "Asetil-KoA sintetase berkofaktor ATP dan Mg2+",
   "Propionil-KoA karboksilase berkofaktor vitamin B12"
  ],
  "kunciIndex": 2,
  "kunci": "Asetil-KoA karboksilase berkofaktor biotin",
  "rationale": "Malonil-KoA = asetil-KoA + CO2 (karboksilasi), dikatalisis **asetil-KoA karboksilase** dengan biotin dan ATP; enzim ini titik kendali lipogenesis (literatur). Piruvat karboksilase juga memakai biotin, tetapi substratnya piruvat (→ oksaloasetat). Propionil-KoA karboksilase memakai biotin, sedangkan B12 milik metilmalonil-KoA mutase.  —  **Diskriminator:** \"malonil\" = asetil **+ CO2** → karboksilase + biotin; nama enzim mengikuti substratnya.",
  "grup": "Lipogenesis: asam lemak & triasilgliserol",
  "bahas": "Malonil-KoA = asetil-KoA + CO2 (karboksilasi), dikatalisis **asetil-KoA karboksilase** dengan biotin dan ATP; enzim ini titik kendali lipogenesis (literatur). Piruvat karboksilase juga memakai biotin, tetapi substratnya piruvat (→ oksaloasetat). Propionil-KoA karboksilase memakai biotin, sedangkan B12 milik metilmalonil-KoA mutase.",
  "diskriminator": "\"malonil\" = asetil **+ CO2** → karboksilase + biotin; nama enzim mengikuti substratnya.",
  "level": "medium"
 },
 {
  "n": 32,
  "modul": "Biokimia · Lipogenesis: asam lemak & triasilgliserol",
  "q": "Setelah makan tinggi karbohidrat, kadar malonil-KoA di hepatosit naik. Akibatnya asam lemak yang baru disintesis tidak langsung dioksidasi kembali karena malonil-KoA… (literatur)",
  "opsi": [
   "Menghambat CPT I sehingga asil-KoA tidak masuk ke mitokondria",
   "Mengaktifkan CPT I sehingga oksidasi-β di mitokondria justru dipercepat",
   "Menghambat HMG-KoA reduktase sehingga kolesterol menurun",
   "Mengaktifkan lipase sensitif hormon pada sel adiposit",
   "Menghambat lipoprotein lipase pada endotel kapiler otot"
  ],
  "kunciIndex": 0,
  "kunci": "Menghambat CPT I sehingga asil-KoA tidak masuk ke mitokondria",
  "rationale": "Literatur: malonil-KoA, produk pertama lipogenesis, menghambat **CPT I** — pintu masuk asam lemak pada bagan karnitin di slide. Akibatnya sintesis (sitosol) dan oksidasi (matriks) tidak berjalan bersamaan. Saat puasa malonil-KoA turun, CPT I terbuka, oksidasi-β dan ketogenesis naik.  —  **Diskriminator:** produk jalur pembangun **mengunci pintu** jalur pembakar (CPT I).",
  "grup": "Lipogenesis: asam lemak & triasilgliserol",
  "bahas": "Literatur: malonil-KoA, produk pertama lipogenesis, menghambat **CPT I** — pintu masuk asam lemak pada bagan karnitin di slide. Akibatnya sintesis (sitosol) dan oksidasi (matriks) tidak berjalan bersamaan. Saat puasa malonil-KoA turun, CPT I terbuka, oksidasi-β dan ketogenesis naik.",
  "diskriminator": "produk jalur pembangun **mengunci pintu** jalur pembakar (CPT I).",
  "level": "hard"
 },
 {
  "n": 33,
  "modul": "Biokimia · Lipogenesis: asam lemak & triasilgliserol",
  "q": "Menurut slide sintesis triasilgliserol, jaringan dengan sintesis TG yang **relatif sedikit** adalah…",
  "opsi": [
   "Jaringan adiposa",
   "Epitel mukosa usus",
   "Hepatosit hati",
   "Kelenjar mamae laktasi",
   "Otot dan ginjal"
  ],
  "kunciIndex": 4,
  "kunci": "Otot dan ginjal",
  "rationale": "Slide: TG disintesis untuk disimpan (jaringan lemak), untuk ditransport dalam lipoprotein (epitel mukosa usus dan sel hati), dan untuk air susu (kelenjar mamae saat laktasi); di **otot dan ginjal relatif sedikit**.  —  **Diskriminator:** tiga tujuan sintesis TG = **simpan, angkut, susu**; otot dan ginjal tidak termasuk.",
  "grup": "Lipogenesis: asam lemak & triasilgliserol",
  "bahas": "Slide: TG disintesis untuk disimpan (jaringan lemak), untuk ditransport dalam lipoprotein (epitel mukosa usus dan sel hati), dan untuk air susu (kelenjar mamae saat laktasi); di **otot dan ginjal relatif sedikit**.",
  "diskriminator": "tiga tujuan sintesis TG = **simpan, angkut, susu**; otot dan ginjal tidak termasuk.",
  "level": "easy"
 },
 {
  "n": 34,
  "modul": "Biokimia · Lipogenesis: asam lemak & triasilgliserol",
  "q": "Gliserol-3-fosfat dapat dibentuk langsung dari gliserol bebas oleh gliserol kinase. Menurut slide, jaringan yang kaya enzim ini adalah…",
  "opsi": [
   "Jaringan adiposa, otot, dan jantung",
   "Hati, usus, dan ginjal",
   "Otak, eritrosit, dan retina",
   "Adiposa, kelenjar mamae, dan otot",
   "Otot rangka, kulit, dan tulang"
  ],
  "kunciIndex": 1,
  "kunci": "Hati, usus, dan ginjal",
  "rationale": "Slide: gliserol-3-P berasal dari glikolisis (DHAP) atau dari fosforilasi gliserol oleh ATP pada jaringan yang banyak mengandung gliserol kinase, contohnya **hati, usus, ginjal**.  —  **Diskriminator:** gliserol kinase = **hati–usus–ginjal**; adiposa memakai jalur DHAP.",
  "grup": "Lipogenesis: asam lemak & triasilgliserol",
  "bahas": "Slide: gliserol-3-P berasal dari glikolisis (DHAP) atau dari fosforilasi gliserol oleh ATP pada jaringan yang banyak mengandung gliserol kinase, contohnya **hati, usus, ginjal**.",
  "diskriminator": "gliserol kinase = **hati–usus–ginjal**; adiposa memakai jalur DHAP.",
  "level": "medium"
 },
 {
  "n": 35,
  "modul": "Biokimia · Lipogenesis: asam lemak & triasilgliserol",
  "q": "Saat puasa, gliserol yang dilepas lipolisis di jaringan adiposa tidak dipakai ulang oleh adiposit, tetapi dikirim ke hati. Penjelasan yang paling tepat adalah…",
  "opsi": [
   "Adiposit kekurangan asil-KoA sehingga gliserol tidak dapat diesterifikasi kembali",
   "Gliserol bebas bersifat toksik sehingga harus segera dikeluarkan dari adiposit",
   "Adiposit tidak memiliki lipase sehingga gliserol hanya berasal dari lipoprotein",
   "Adiposit miskin gliserol kinase sehingga gliserol-3-P-nya harus dari DHAP glikolisis",
   "Hati tidak mampu membentuk gliserol-3-P dari DHAP sehingga butuh gliserol bebas"
  ],
  "kunciIndex": 3,
  "kunci": "Adiposit miskin gliserol kinase sehingga gliserol-3-P-nya harus dari DHAP glikolisis",
  "rationale": "Slide menyebut gliserol kinase banyak di hati, usus, ginjal; adiposit miskin enzim ini (literatur), sehingga gliserol-3-P adiposit bergantung pada DHAP dari glikolisis (yang turun saat puasa karena ambilan glukosa rendah). Gliserol bebas dibawa ke hati untuk glukoneogenesis atau sintesis TG. Hati justru bisa memakai kedua jalur.  —  **Diskriminator:** jaringan **tanpa** gliserol kinase tidak dapat mendaur ulang gliserol bebas.",
  "grup": "Lipogenesis: asam lemak & triasilgliserol",
  "bahas": "Slide menyebut gliserol kinase banyak di hati, usus, ginjal; adiposit miskin enzim ini (literatur), sehingga gliserol-3-P adiposit bergantung pada DHAP dari glikolisis (yang turun saat puasa karena ambilan glukosa rendah). Gliserol bebas dibawa ke hati untuk glukoneogenesis atau sintesis TG. Hati justru bisa memakai kedua jalur.",
  "diskriminator": "jaringan **tanpa** gliserol kinase tidak dapat mendaur ulang gliserol bebas.",
  "level": "hard"
 },
 {
  "n": 36,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Menurut slide, bagian inti (core) hidrofobik partikel lipoprotein ditempati oleh…",
  "opsi": [
   "Fosfolipid dan kolesterol bebas",
   "Triasilgliserol dan ester kolesteril",
   "Apolipoprotein dan fosfolipid",
   "Kolesterol bebas dan apolipoprotein permukaan",
   "Asam lemak bebas dan albumin"
  ],
  "kunciIndex": 1,
  "kunci": "Triasilgliserol dan ester kolesteril",
  "rationale": "Slide: lipoprotein tersusun atas lipid **nonpolar** (TG dan ester kolesteril) di inti, lipid **amfipatik** (fosfolipid dan kolesterol) serta protein (apolipoprotein) di permukaan — sesuai gambar LDL. Kompleks asam lemak–albumin bukan lipoprotein.  —  **Diskriminator:** nonpolar = **inti**; amfipatik + apoprotein = **kulit**.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide: lipoprotein tersusun atas lipid **nonpolar** (TG dan ester kolesteril) di inti, lipid **amfipatik** (fosfolipid dan kolesterol) serta protein (apolipoprotein) di permukaan — sesuai gambar LDL. Kompleks asam lemak–albumin bukan lipoprotein.",
  "diskriminator": "nonpolar = **inti**; amfipatik + apoprotein = **kulit**.",
  "level": "easy"
 },
 {
  "n": 37,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Pasangan lipoprotein dan fungsi yang **benar** menurut slide adalah…",
  "opsi": [
   "Kilomikron – pengangkut lipid endogen dari hati",
   "LDL – pengangkut balik kolesterol dari jaringan ke hati",
   "VLDL – pengangkut lipid eksogen dari usus halus",
   "HDL – pengangkut balik kolesterol dari jaringan ke hati",
   "IDL – pengangkut TG diet dari usus ke jaringan lemak"
  ],
  "kunciIndex": 3,
  "kunci": "HDL – pengangkut balik kolesterol dari jaringan ke hati",
  "rationale": "Slide fungsi lipoprotein: pengangkut lipid **eksogen** = kilomikron; pengangkut lipid **endogen** = VLDL, IDL, LDL; pengangkut **balik** kolesterol jaringan ke hati = HDL.  —  **Diskriminator:** eksogen = dari **usus** (kilomikron); endogen = dari **hati** (VLDL→IDL→LDL); balik = HDL.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide fungsi lipoprotein: pengangkut lipid **eksogen** = kilomikron; pengangkut lipid **endogen** = VLDL, IDL, LDL; pengangkut **balik** kolesterol jaringan ke hati = HDL.",
  "diskriminator": "eksogen = dari **usus** (kilomikron); endogen = dari **hati** (VLDL→IDL→LDL); balik = HDL.",
  "level": "medium"
 },
 {
  "n": 38,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Lipoprotein yang mengandung banyak trigliserida",
  "opsi": [
   "Kilomikron",
   "HDL",
   "VLDL",
   "LDL",
   "IDL"
  ],
  "kunciIndex": 0,
  "kunci": "Kilomikron",
  "rationale": "**[UB asli · UB 1.3 #23]** Slide: kilomikron paling banyak mengandung lipid (terutama TG) dan paling besar diameternya; grafik komposisi menunjukkan TG kilomikron ±80–90 %. VLDL juga kaya TG (±separuh), tetapi kadarnya di bawah kilomikron.  —  **Diskriminator:** urutan kandungan TG: **kilomikron > VLDL > IDL > LDL > HDL**.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "**[UB asli · UB 1.3 #23]** Slide: kilomikron paling banyak mengandung lipid (terutama TG) dan paling besar diameternya; grafik komposisi menunjukkan TG kilomikron ±80–90 %. VLDL juga kaya TG (±separuh), tetapi kadarnya di bawah kilomikron.",
  "diskriminator": "urutan kandungan TG: **kilomikron > VLDL > IDL > LDL > HDL**.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #23"
 },
 {
  "n": 39,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Grafik komposisi lipoprotein pada slide menunjukkan bahwa…",
  "opsi": [
   "Kilomikron memiliki proporsi protein terbesar sehingga densitasnya paling tinggi",
   "LDL memiliki proporsi trigliserida terbesar sehingga densitasnya paling rendah",
   "VLDL memiliki proporsi kolesterol terbesar sehingga paling aterogenik",
   "HDL memiliki proporsi trigliserida terbesar sehingga ukurannya paling besar",
   "HDL memiliki proporsi protein terbesar (±50 %) sehingga densitasnya paling tinggi"
  ],
  "kunciIndex": 4,
  "kunci": "HDL memiliki proporsi protein terbesar (±50 %) sehingga densitasnya paling tinggi",
  "rationale": "Slide (grafik dan teks HDL): HDL separuhnya protein, sehingga densitasnya tertinggi; kilomikron hampir seluruhnya TG dengan protein sangat sedikit, sehingga densitasnya terendah; LDL separuhnya kolesterol; VLDL separuhnya TG.  —  **Diskriminator:** protein berat, lemak ringan → **makin banyak protein, makin tinggi densitas**.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide (grafik dan teks HDL): HDL separuhnya protein, sehingga densitasnya tertinggi; kilomikron hampir seluruhnya TG dengan protein sangat sedikit, sehingga densitasnya terendah; LDL separuhnya kolesterol; VLDL separuhnya TG.",
  "diskriminator": "protein berat, lemak ringan → **makin banyak protein, makin tinggi densitas**.",
  "level": "medium"
 },
 {
  "n": 40,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Serum seorang pria yang diambil 1 jam setelah makan gulai bersantan tampak keruh seperti susu. Menurut slide, penyebabnya adalah tingginya…",
  "opsi": [
   "HDL, karena kandungan proteinnya paling tinggi sehingga mengendap",
   "LDL, karena kandungan kolesterolnya paling tinggi sehingga mengkristal",
   "Kilomikron, karena diameternya paling besar sehingga membiaskan sinar",
   "Kompleks albumin–asam lemak, karena membentuk misel berukuran besar",
   "IDL, karena sisa VLDL yang belum terhidrolisis penuh oleh LPL"
  ],
  "kunciIndex": 2,
  "kunci": "Kilomikron, karena diameternya paling besar sehingga membiaskan sinar",
  "rationale": "Slide kilomikron: paling besar diameter partikel, sehingga membiaskan sinar; bila kadarnya tinggi, serum/plasma keruh. Pasca makan berlemak, kilomikron membawa TG diet dari usus. HDL dan LDL berukuran kecil dan tidak membuat serum keruh.  —  **Diskriminator:** serum **keruh pasca makan** = kilomikron (partikel terbesar).",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide kilomikron: paling besar diameter partikel, sehingga membiaskan sinar; bila kadarnya tinggi, serum/plasma keruh. Pasca makan berlemak, kilomikron membawa TG diet dari usus. HDL dan LDL berukuran kecil dan tidak membuat serum keruh.",
  "diskriminator": "serum **keruh pasca makan** = kilomikron (partikel terbesar).",
  "level": "medium"
 },
 {
  "n": 41,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Menurut tabel lipoprotein pada slide, pasangan lipoprotein – apoprotein – mekanisme pemindahan lipid yang **benar** adalah…",
  "opsi": [
   "LDL – B-48 – hidrolisis oleh lipoprotein lipase di kapiler",
   "VLDL – A – pemindahan ester kolesterol ke IDL dan LDL",
   "LDL – B-100 – endositosis via reseptor di hati dan jaringan lain",
   "HDL – B-100 – endositosis via reseptor di hati dan jaringan lain",
   "Sisa kilomikron – B-100 – hidrolisis oleh lipoprotein lipase"
  ],
  "kunciIndex": 2,
  "kunci": "LDL – B-100 – endositosis via reseptor di hati dan jaringan lain",
  "rationale": "Tabel slide: LDL (ester kolesterol endogen, apo B-100) dipindahkan lewat endositosis yang diperantarai reseptor di hati dan jaringan lain. Hidrolisis LPL berlaku untuk kilomikron dan VLDL; pemindahan ester kolesterol ke IDL/LDL adalah mekanisme HDL (apo A); sisa kilomikron membawa B-48 dan diambil reseptor di hati.  —  **Diskriminator:** yang kaya **TG** dipecah LPL; yang kaya **kolesterol** diambil lewat reseptor.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Tabel slide: LDL (ester kolesterol endogen, apo B-100) dipindahkan lewat endositosis yang diperantarai reseptor di hati dan jaringan lain. Hidrolisis LPL berlaku untuk kilomikron dan VLDL; pemindahan ester kolesterol ke IDL/LDL adalah mekanisme HDL (apo A); sisa kilomikron membawa B-48 dan diambil reseptor di hati.",
  "diskriminator": "yang kaya **TG** dipecah LPL; yang kaya **kolesterol** diambil lewat reseptor.",
  "level": "medium"
 },
 {
  "n": 42,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Apo C-II mengaktifkan lipoprotein lipase (literatur). Peran ini merupakan contoh fungsi apoprotein sebagai…",
  "opsi": [
   "Kofaktor enzim",
   "Ligan bagi reseptor lipoprotein",
   "Protein pemindah lipid",
   "Komponen inti hidrofobik",
   "Enzim penghidrolisis trigliserida"
  ],
  "kunciIndex": 0,
  "kunci": "Kofaktor enzim",
  "rationale": "Slide fungsi apoprotein: (1) kofaktor enzim, (2) protein pemindah lipid, (3) ligan untuk interaksi dengan reseptor lipoprotein. Apo C-II tidak memecah TG sendiri; ia mengaktifkan LPL → fungsi **kofaktor enzim**. Apo B-100/E sebagai pengikat reseptor LDL adalah contoh fungsi ligan.  —  **Diskriminator:** apoprotein yang **mengaktifkan** enzim = kofaktor; yang **dikenali** reseptor = ligan.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide fungsi apoprotein: (1) kofaktor enzim, (2) protein pemindah lipid, (3) ligan untuk interaksi dengan reseptor lipoprotein. Apo C-II tidak memecah TG sendiri; ia mengaktifkan LPL → fungsi **kofaktor enzim**. Apo B-100/E sebagai pengikat reseptor LDL adalah contoh fungsi ligan.",
  "diskriminator": "apoprotein yang **mengaktifkan** enzim = kofaktor; yang **dikenali** reseptor = ligan.",
  "level": "medium"
 },
 {
  "n": 43,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Urutan sintesis dan pelepasan kilomikron oleh sel usus menurut slide adalah…",
  "opsi": [
   "Apo B di RE kasar → digabung lipid di RE halus → Golgi → eksositosis → vena porta",
   "Apo B di RE halus → digabung lipid di RE kasar → Golgi → eksositosis → limfe",
   "Apo B di Golgi → digabung lipid di RE kasar → lisosom → eksositosis → limfe",
   "TG di RE kasar → digabung apo B di lisosom → Golgi → eksositosis → vena porta",
   "Apo B di RE kasar → digabung lipid di RE halus → Golgi → eksositosis → limfe"
  ],
  "kunciIndex": 4,
  "kunci": "Apo B di RE kasar → digabung lipid di RE halus → Golgi → eksositosis → limfe",
  "rationale": "Slide: apoprotein B disintesis ribosom di **RE kasar**, disatukan dengan lipid di **RE halus** (tempat sintesis TG), mengalir melalui **Golgi**, dilepas lewat penyatuan vakuola dengan membran sel (pinositosis balik), melalui ruang antarsel lalu ke **sistem limfatik**. Kilomikron terlalu besar untuk kapiler darah vilus (literatur).  —  **Diskriminator:** protein di RE **kasar** (ribosom), lipid di RE **halus**; kilomikron ke **limfe**, bukan porta.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide: apoprotein B disintesis ribosom di **RE kasar**, disatukan dengan lipid di **RE halus** (tempat sintesis TG), mengalir melalui **Golgi**, dilepas lewat penyatuan vakuola dengan membran sel (pinositosis balik), melalui ruang antarsel lalu ke **sistem limfatik**. Kilomikron terlalu besar untuk kapiler darah vilus (literatur).",
  "diskriminator": "protein di RE **kasar** (ribosom), lipid di RE **halus**; kilomikron ke **limfe**, bukan porta.",
  "level": "medium"
 },
 {
  "n": 44,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Seorang bayi 6 bulan mengalami steatore dan gagal tumbuh. Biopsi usus menunjukkan enterosit penuh tetes lemak, sementara kilomikron, VLDL, dan LDL plasma hampir tidak terdeteksi (literatur: abetalipoproteinemia). Tahap yang terganggu adalah…",
  "opsi": [
   "Aktivitas lipoprotein lipase pada endotel kapiler jaringan",
   "Penggabungan apo B dengan lipid di RE sebelum menuju Golgi",
   "Reseptor LDL pada membran hepatosit dan sel perifer",
   "Sintesis apo A di hati dan usus untuk membentuk HDL",
   "Hidrolisis TG diet oleh lipase pankreas di lumen usus"
  ],
  "kunciIndex": 1,
  "kunci": "Penggabungan apo B dengan lipid di RE sebelum menuju Golgi",
  "rationale": "Lemak sudah **masuk** enterosit (jadi lipase pankreas berfungsi) tetapi tidak dapat **keluar**, dan semua lipoprotein ber-apo B (kilomikron dari usus, VLDL/LDL dari hati) hilang → tahap perakitan apo B dengan lipid di RE (slide sintesis kilomikron dan VLDL) yang gagal. Defisiensi LPL justru membuat kilomikron menumpuk; defek reseptor LDL membuat LDL tinggi.  —  **Diskriminator:** lemak **tertahan di dalam enterosit** + semua lipoprotein apo B hilang → gagal perakitan.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Lemak sudah **masuk** enterosit (jadi lipase pankreas berfungsi) tetapi tidak dapat **keluar**, dan semua lipoprotein ber-apo B (kilomikron dari usus, VLDL/LDL dari hati) hilang → tahap perakitan apo B dengan lipid di RE (slide sintesis kilomikron dan VLDL) yang gagal. Defisiensi LPL justru membuat kilomikron menumpuk; defek reseptor LDL membuat LDL tinggi.",
  "diskriminator": "lemak **tertahan di dalam enterosit** + semua lipoprotein apo B hilang → gagal perakitan.",
  "level": "hard"
 },
 {
  "n": 45,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Setelah dirakit di hepatosit, VLDL disekresikan ke…",
  "opsi": [
   "Kanalikuli biliaris, lalu keluar bersama cairan empedu",
   "Pembuluh limfe intestinal melalui lakteal sentral pada vilus usus",
   "Vena porta hepatika melalui sitoplasma sel Kupffer",
   "Ruang Disse, lalu masuk sinusoid melalui fenestra endotel",
   "Ruang antarsel usus, lalu ke duktus torasikus"
  ],
  "kunciIndex": 3,
  "kunci": "Ruang Disse, lalu masuk sinusoid melalui fenestra endotel",
  "rationale": "Slide VLDL: dibentuk dalam sel hati; disekresikan oleh sel parenkim hepar ke **ruang Disse** lalu ke sinusoid hepatika lewat fenestra endotel. **Catatan:** slide sintesis VLDL juga memuat kalimat \"VLDL dilepas dari sel usus\" — salin-tempel dari slide kilomikron; VLDL dilepas oleh hepatosit, bukan sel usus (slide VLDL sendiri: \"dibentuk dalam sel hati\").  —  **Diskriminator:** kilomikron: usus → **limfe**; VLDL: hepatosit → **ruang Disse → sinusoid**.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide VLDL: dibentuk dalam sel hati; disekresikan oleh sel parenkim hepar ke **ruang Disse** lalu ke sinusoid hepatika lewat fenestra endotel. **Catatan:** slide sintesis VLDL juga memuat kalimat \"VLDL dilepas dari sel usus\" — salin-tempel dari slide kilomikron; VLDL dilepas oleh hepatosit, bukan sel usus (slide VLDL sendiri: \"dibentuk dalam sel hati\").",
  "diskriminator": "kilomikron: usus → **limfe**; VLDL: hepatosit → **ruang Disse → sinusoid**.",
  "level": "medium"
 },
 {
  "n": 46,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Menurut slide, IDL adalah sisa VLDL setelah TG-nya dicerna. Nasib IDL selanjutnya adalah…",
  "opsi": [
   "Diubah menjadi HDL oleh lipase hepar di sinusoid",
   "Diambil hepar lewat endositosis atau diubah menjadi LDL",
   "Disimpan utuh di jaringan adiposa sebagai cadangan",
   "Dikembalikan ke usus untuk dirakit ulang jadi kilomikron",
   "Diekskresikan utuh ke dalam empedu lewat kanalikuli"
  ],
  "kunciIndex": 1,
  "kunci": "Diambil hepar lewat endositosis atau diubah menjadi LDL",
  "rationale": "Slide IDL: TG relatif rendah; diserap hepar melalui endositosis lalu diuraikan lisosom, atau diubah menjadi LDL. Tabel slide: IDL (B-100, E) — endositosis via reseptor di hati dan konversi menjadi LDL.  —  **Diskriminator:** kaskade endogen: **VLDL → IDL → LDL** (TG makin sedikit, kolesterol makin dominan).",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide IDL: TG relatif rendah; diserap hepar melalui endositosis lalu diuraikan lisosom, atau diubah menjadi LDL. Tabel slide: IDL (B-100, E) — endositosis via reseptor di hati dan konversi menjadi LDL.",
  "diskriminator": "kaskade endogen: **VLDL → IDL → LDL** (TG makin sedikit, kolesterol makin dominan).",
  "level": "medium"
 },
 {
  "n": 47,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Pernyataan tentang LDL yang sesuai dengan slide adalah…",
  "opsi": [
   "Dibentuk langsung oleh sel usus dan mengangkut TG diet ke jaringan adiposa",
   "Disintesis di hepar dan usus serta mengangkut kolesterol dari perifer ke hati",
   "Mengandung apo A dan apo C sebagai apoprotein utama pada permukaannya",
   "Sebagian besar dibentuk dari VLDL dan mengangkut kolesterol ke jaringan perifer",
   "Merupakan lipoprotein dengan kandungan TG tertinggi di dalam plasma"
  ],
  "kunciIndex": 3,
  "kunci": "Sebagian besar dibentuk dari VLDL dan mengangkut kolesterol ke jaringan perifer",
  "rationale": "Slide LDL: sebagian besar dibentuk dari VLDL; mengandung apo B; berfungsi mengangkut kolesterol dan fosfolipid ke jaringan perifer dan mengatur sintesis kolesterol — pengangkut kolesterol utama. Sintesis di hepar dan usus dengan arah perifer → hati adalah ciri HDL.  —  **Diskriminator:** LDL = kolesterol **ke** perifer; HDL = kolesterol **dari** perifer.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide LDL: sebagian besar dibentuk dari VLDL; mengandung apo B; berfungsi mengangkut kolesterol dan fosfolipid ke jaringan perifer dan mengatur sintesis kolesterol — pengangkut kolesterol utama. Sintesis di hepar dan usus dengan arah perifer → hati adalah ciri HDL.",
  "diskriminator": "LDL = kolesterol **ke** perifer; HDL = kolesterol **dari** perifer.",
  "level": "easy"
 },
 {
  "n": 48,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "HDL sering disebut \"kolesterol baik\". Menurut slide, alasannya adalah HDL…",
  "opsi": [
   "Mengangkut kelebihan kolesterol dari jaringan perifer ke hati untuk diekskresi",
   "Mengangkut kolesterol dari hati ke jaringan perifer untuk membangun membran",
   "Mengangkut TG diet dari usus ke jaringan lemak untuk disimpan sebagai cadangan",
   "Mengandung apo B-100 sehingga cepat diambil kembali oleh reseptor LDL hepar",
   "Mengikat asam lemak rantai pendek dalam plasma sebagai pengganti albumin"
  ],
  "kunciIndex": 0,
  "kunci": "Mengangkut kelebihan kolesterol dari jaringan perifer ke hati untuk diekskresi",
  "rationale": "Slide HDL: disintesis di hepar dan usus, paling banyak mengandung protein (apo A dan apo C), mengangkut kelebihan kolesterol dari jaringan perifer → hati → ekskresi (transport balik kolesterol).  —  **Diskriminator:** HDL = **transport balik** kolesterol.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide HDL: disintesis di hepar dan usus, paling banyak mengandung protein (apo A dan apo C), mengangkut kelebihan kolesterol dari jaringan perifer → hati → ekskresi (transport balik kolesterol).",
  "diskriminator": "HDL = **transport balik** kolesterol.",
  "level": "easy"
 },
 {
  "n": 49,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Protein pembawa lemak rantai C4–C12",
  "opsi": [
   "Kilomikron",
   "HDL",
   "LDL",
   "VLDL",
   "Albumin"
  ],
  "kunciIndex": 4,
  "kunci": "Albumin",
  "rationale": "**[UB asli · UB 1.3 #24]** Slide FFA–albumin: dalam pengangkutannya di plasma, FFA rantai C4–C12 berikatan dengan **albumin** (tidak dalam bentuk lipoprotein). Kilomikron, HDL, LDL, VLDL adalah lipoprotein, bukan protein pembawa tunggal. **Catatan:** slide yang sama menulis FFA di atas C12 \"diangkut dalam bentuk kilomikron\". Itu hanya berlaku untuk asam lemak rantai panjang **dari diet**, yang di enterosit diesterifikasi ulang menjadi TG lalu dikemas dalam kilomikron; asam lemak bebas rantai panjang hasil lipolisis adiposa tetap diangkut albumin (literatur).  —  **Diskriminator:** asam lemak **bebas** di plasma → albumin; asam lemak **teresterifikasi** (TG) → lipoprotein.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "**[UB asli · UB 1.3 #24]** Slide FFA–albumin: dalam pengangkutannya di plasma, FFA rantai C4–C12 berikatan dengan **albumin** (tidak dalam bentuk lipoprotein). Kilomikron, HDL, LDL, VLDL adalah lipoprotein, bukan protein pembawa tunggal. **Catatan:** slide yang sama menulis FFA di atas C12 \"diangkut dalam bentuk kilomikron\". Itu hanya berlaku untuk asam lemak rantai panjang **dari diet**, yang di enterosit diesterifikasi ulang menjadi TG lalu dikemas dalam kilomikron; asam lemak bebas rantai panjang hasil lipolisis adiposa tetap diangkut albumin (literatur).",
  "diskriminator": "asam lemak **bebas** di plasma → albumin; asam lemak **teresterifikasi** (TG) → lipoprotein.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #24"
 },
 {
  "n": 50,
  "modul": "Biokimia · Lipoprotein & apoprotein",
  "q": "Saat puasa 18 jam, adiposit melepaskan asam palmitat (C16) ke plasma. Asam lemak bebas rantai panjang ini diangkut terutama oleh…",
  "opsi": [
   "Kilomikron, setelah asam lemaknya diesterifikasi ulang di dalam adiposit",
   "VLDL, yang disekresi langsung oleh adiposit ke kapiler",
   "Albumin, sebagai asam lemak bebas yang tidak teresterifikasi",
   "HDL, yang menampung asam lemak dari jaringan perifer",
   "LDL, bersama ester kolesteril di bagian inti partikel"
  ],
  "kunciIndex": 2,
  "kunci": "Albumin, sebagai asam lemak bebas yang tidak teresterifikasi",
  "rationale": "Slide FFA: FFA plasma berasal dari lipolisis TG adiposa. Kilomikron hanya dirakit oleh sel usus dan VLDL oleh hepatosit (slide), jadi adiposit tidak dapat mengemas asam lemak ke dalam lipoprotein; FFA hasil lipolisis beredar terikat **albumin** (literatur). **Catatan:** slide menulis FFA di atas C12 diangkut dalam kilomikron; untuk FFA hasil lipolisis pernyataan itu tidak berlaku, jadi kunci mengikuti literatur.  —  **Diskriminator:** tanya dulu **siapa yang membuat** partikelnya: kilomikron = usus, VLDL = hati.",
  "grup": "Lipoprotein & apoprotein",
  "bahas": "Slide FFA: FFA plasma berasal dari lipolisis TG adiposa. Kilomikron hanya dirakit oleh sel usus dan VLDL oleh hepatosit (slide), jadi adiposit tidak dapat mengemas asam lemak ke dalam lipoprotein; FFA hasil lipolisis beredar terikat **albumin** (literatur). **Catatan:** slide menulis FFA di atas C12 diangkut dalam kilomikron; untuk FFA hasil lipolisis pernyataan itu tidak berlaku, jadi kunci mengikuti literatur.",
  "diskriminator": "tanya dulu **siapa yang membuat** partikelnya: kilomikron = usus, VLDL = hati.",
  "level": "hard"
 },
 {
  "n": 51,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Menurut slide, senyawa yang dibentuk dari kolesterol adalah…",
  "opsi": [
   "Prostaglandin, tromboksan, dan leukotrien",
   "Asetoasetat, aseton, dan β-hidroksibutirat",
   "Hormon steroid, vitamin D, dan garam empedu",
   "Fosfatidilkolin, sfingomielin, dan seramida",
   "Bilirubin, biliverdin, dan urobilinogen"
  ],
  "kunciIndex": 2,
  "kunci": "Hormon steroid, vitamin D, dan garam empedu",
  "rationale": "Slide fungsi kolesterol: komponen membran sel (amfipatik), prekursor 5 kelas hormon steroid, vitamin D (dengan bantuan cahaya), dan garam empedu. Eikosanoid berasal dari asam lemak esensial, badan keton dari asetil-KoA, bilirubin dari heme.  —  **Diskriminator:** kolesterol (inti steroid) → **steroid, vitamin D, garam empedu**.",
  "grup": "Kolesterol & garam empedu",
  "bahas": "Slide fungsi kolesterol: komponen membran sel (amfipatik), prekursor 5 kelas hormon steroid, vitamin D (dengan bantuan cahaya), dan garam empedu. Eikosanoid berasal dari asam lemak esensial, badan keton dari asetil-KoA, bilirubin dari heme.",
  "diskriminator": "kolesterol (inti steroid) → **steroid, vitamin D, garam empedu**.",
  "level": "easy"
 },
 {
  "n": 52,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Menurut bagan hormon steroid pada slide, estrogen (C18) dibentuk langsung dari…",
  "opsi": [
   "Androgen (C19), lewat aromatisasi",
   "Glukokortikoid (C21), lewat hidroksilasi",
   "Progestagen (C21), lewat pemotongan rantai",
   "Mineralokortikoid (C21), lewat oksidasi",
   "Kolesterol (C27), lewat pemotongan rantai"
  ],
  "kunciIndex": 0,
  "kunci": "Androgen (C19), lewat aromatisasi",
  "rationale": "Bagan slide: kolesterol (C27) → pregnenolon (C21) → progestagen (C21) → glukokortikoid, mineralokortikoid (C21) dan androgen (C19) → **estrogen (C18)**. Hilangnya satu karbon dari androgen terjadi pada aromatisasi cincin A (literatur).  —  **Diskriminator:** jumlah karbon turun bertahap: **27 → 21 → 19 → 18**.",
  "grup": "Kolesterol & garam empedu",
  "bahas": "Bagan slide: kolesterol (C27) → pregnenolon (C21) → progestagen (C21) → glukokortikoid, mineralokortikoid (C21) dan androgen (C19) → **estrogen (C18)**. Hilangnya satu karbon dari androgen terjadi pada aromatisasi cincin A (literatur).",
  "diskriminator": "jumlah karbon turun bertahap: **27 → 21 → 19 → 18**.",
  "level": "medium"
 },
 {
  "n": 53,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Urutan aktivasi vitamin D3 sesuai bagan di slide adalah…",
  "opsi": [
   "Kulit (sinar UV) → ginjal → hati",
   "Hati → kulit (sinar UV) → ginjal",
   "Usus → hati → kulit (sinar UV)",
   "Ginjal → hati → kulit (sinar UV)",
   "Kulit (sinar UV) → hati → ginjal"
  ],
  "kunciIndex": 4,
  "kunci": "Kulit (sinar UV) → hati → ginjal",
  "rationale": "Bagan slide: 7-dehidrokolesterol di kulit + sinar matahari → kolekalsiferol (D3) → hati (25-hidroksi) → ginjal (1,25-dihidroksi D3, bentuk aktif). **Catatan:** label bagan menulis \"25-dihydroxyvitamin D3\" untuk produk hati; seharusnya 25-hidroksivitamin D3 (satu gugus OH), karena gugus OH kedua baru ditambahkan di ginjal.  —  **Diskriminator:** nomor posisi OH mengikuti urutan organ: **25 di hati, 1 di ginjal**.",
  "grup": "Kolesterol & garam empedu",
  "bahas": "Bagan slide: 7-dehidrokolesterol di kulit + sinar matahari → kolekalsiferol (D3) → hati (25-hidroksi) → ginjal (1,25-dihidroksi D3, bentuk aktif). **Catatan:** label bagan menulis \"25-dihydroxyvitamin D3\" untuk produk hati; seharusnya 25-hidroksivitamin D3 (satu gugus OH), karena gugus OH kedua baru ditambahkan di ginjal.",
  "diskriminator": "nomor posisi OH mengikuti urutan organ: **25 di hati, 1 di ginjal**.",
  "level": "medium"
 },
 {
  "n": 54,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Menurut slide, organ utama pembentuk kolesterol dan bagian sel yang bertanggung jawab adalah…",
  "opsi": [
   "Korteks adrenal dan gonad; matriks mitokondria",
   "Hepar dan usus halus; retikulum endoplasma dan sitosol",
   "Otak dan medula spinalis; lisosom dan Golgi",
   "Jaringan adiposa dan otot; peroksisom",
   "Eritrosit dan trombosit; sitosol saja"
  ],
  "kunciIndex": 1,
  "kunci": "Hepar dan usus halus; retikulum endoplasma dan sitosol",
  "rationale": "Slide: organ utama hepar, cukup banyak pula usus halus (walau semua sel berinti mampu); fraksi mikrosomal (RE) dan sitosol bertanggung jawab atas sintesis. Eritrosit matang tidak berinti sehingga tidak termasuk.  —  **Diskriminator:** kolesterol dibuat di **hepar + usus**, organel **RE + sitosol**.",
  "grup": "Kolesterol & garam empedu",
  "bahas": "Slide: organ utama hepar, cukup banyak pula usus halus (walau semua sel berinti mampu); fraksi mikrosomal (RE) dan sitosol bertanggung jawab atas sintesis. Eritrosit matang tidak berinti sehingga tidak termasuk.",
  "diskriminator": "kolesterol dibuat di **hepar + usus**, organel **RE + sitosol**.",
  "level": "easy"
 },
 {
  "n": 55,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Urutan tahap biosintesis kolesterol menurut slide adalah…",
  "opsi": [
   "Isopentenil difosfat → mevalonat → skualen → kolesterol",
   "Mevalonat → skualen → isopentenil difosfat → kolesterol",
   "Skualen → mevalonat → isopentenil difosfat → kolesterol",
   "Mevalonat → isopentenil difosfat → skualen → kolesterol",
   "Lanosterol → skualen → mevalonat → kolesterol"
  ],
  "kunciIndex": 3,
  "kunci": "Mevalonat → isopentenil difosfat → skualen → kolesterol",
  "rationale": "Slide: (1) pembentukan mevalonat, (2) isopentenil difosfat, (3) skualen, (4) kolesterol. Bagan merinci: asetil-KoA + asetoasetil-KoA → HMG-KoA → mevalonat → isopentenil pirofosfat → geranil → farnesil pirofosfat → skualen → lanosterol → kolesterol.  —  **Diskriminator:** unit kecil (C6 mevalonat → C5 isoprena) dirakit jadi rantai (skualen C30) lalu ditutup jadi cincin (lanosterol).",
  "grup": "Kolesterol & garam empedu",
  "bahas": "Slide: (1) pembentukan mevalonat, (2) isopentenil difosfat, (3) skualen, (4) kolesterol. Bagan merinci: asetil-KoA + asetoasetil-KoA → HMG-KoA → mevalonat → isopentenil pirofosfat → geranil → farnesil pirofosfat → skualen → lanosterol → kolesterol.",
  "diskriminator": "unit kecil (C6 mevalonat → C5 isoprena) dirakit jadi rantai (skualen C30) lalu ditutup jadi cincin (lanosterol).",
  "level": "easy"
 },
 {
  "n": 56,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Seorang pria 52 tahun dengan LDL 190 mg/dL diberi statin, penghambat kompetitif HMG-KoA reduktase (literatur). Setelah 6 minggu LDL plasma turun. Mekanisme yang paling tepat adalah…",
  "opsi": [
   "Ketogenesis terhambat sehingga asetil-KoA hepar dialihkan ke siklus Krebs",
   "Kolesterol intrasel hepar turun sehingga jumlah reseptor LDL hepar meningkat",
   "Lipoprotein lipase teraktivasi sehingga LDL dihidrolisis di kapiler otot",
   "Sintesis apo A meningkat sehingga partikel LDL diubah menjadi HDL",
   "Garam empedu tidak terbentuk sehingga absorpsi kolesterol diet menurun"
  ],
  "kunciIndex": 1,
  "kunci": "Kolesterol intrasel hepar turun sehingga jumlah reseptor LDL hepar meningkat",
  "rationale": "HMG-KoA reduktase adalah enzim tahap mevalonat (slide). Bila sintesis kolesterol hepar ditekan, sel menambah **reseptor LDL** untuk mengambil kolesterol dari plasma (literatur); slide sendiri menghubungkan jumlah reseptor LDL dengan kadar LDL (hiperkolesterolemia herediter, hipotesis asam lemak jenuh). Ketogenesis tidak memakai reduktase; LPL tidak menghidrolisis LDL.  —  **Diskriminator:** kadar LDL plasma ditentukan terutama oleh **jumlah reseptor LDL** hepar.",
  "grup": "Kolesterol & garam empedu",
  "bahas": "HMG-KoA reduktase adalah enzim tahap mevalonat (slide). Bila sintesis kolesterol hepar ditekan, sel menambah **reseptor LDL** untuk mengambil kolesterol dari plasma (literatur); slide sendiri menghubungkan jumlah reseptor LDL dengan kadar LDL (hiperkolesterolemia herediter, hipotesis asam lemak jenuh). Ketogenesis tidak memakai reduktase; LPL tidak menghidrolisis LDL.",
  "diskriminator": "kadar LDL plasma ditentukan terutama oleh **jumlah reseptor LDL** hepar.",
  "level": "hard"
 },
 {
  "n": 57,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Pada bagan biosintesis kolesterol, ubikuinon, dolikol, heme a, dan protein terprenilasi bercabang dari zat antara…",
  "opsi": [
   "Geranil pirofosfat",
   "Isopentenil pirofosfat",
   "Lanosterol",
   "Farnesil pirofosfat",
   "Skualen"
  ],
  "kunciIndex": 3,
  "kunci": "Farnesil pirofosfat",
  "rationale": "Bagan slide: panah ke heme a, dolikol, ubikuinon, dan protein terprenilasi keluar dari **farnesil pirofosfat** (sebagian prenilasi juga dari geranil). Setelah skualen dan lanosterol, jalurnya sudah khusus ke sterol.  —  **Diskriminator:** cabang non-sterol keluar **sebelum skualen** (farnesil-PP).",
  "grup": "Kolesterol & garam empedu",
  "bahas": "Bagan slide: panah ke heme a, dolikol, ubikuinon, dan protein terprenilasi keluar dari **farnesil pirofosfat** (sebagian prenilasi juga dari geranil). Setelah skualen dan lanosterol, jalurnya sudah khusus ke sterol.",
  "diskriminator": "cabang non-sterol keluar **sebelum skualen** (farnesil-PP).",
  "level": "medium"
 },
 {
  "n": 58,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Menurut slide, kolesterol yang akan dibuang dari tubuh harus…",
  "opsi": [
   "Masuk hati lalu diekskresi ke empedu sebagai kolesterol atau garam empedu",
   "Dioksidasi sempurna menjadi CO2 dan H2O di dalam mitokondria hepar",
   "Diekskresi ginjal ke urine dalam bentuk ester kolesteril terkonjugasi glukuronat",
   "Dipecah menjadi asetil-KoA lalu dibakar di siklus asam sitrat",
   "Dikeluarkan melalui paru-paru dalam bentuk aseton yang mudah menguap"
  ],
  "kunciIndex": 0,
  "kunci": "Masuk hati lalu diekskresi ke empedu sebagai kolesterol atau garam empedu",
  "rationale": "Slide sekresi kolesterol: semua kolesterol yang akan dibuang harus memasuki hati dan diekskresi dalam empedu sebagai kolesterol atau garam empedu, lalu keduanya keluar dalam feses. Inti steroid tidak dapat dipecah menjadi CO2 oleh tubuh (literatur).  —  **Diskriminator:** inti steroid **tidak dibakar** — satu-satunya jalan keluar adalah **empedu → feses**.",
  "grup": "Kolesterol & garam empedu",
  "bahas": "Slide sekresi kolesterol: semua kolesterol yang akan dibuang harus memasuki hati dan diekskresi dalam empedu sebagai kolesterol atau garam empedu, lalu keduanya keluar dalam feses. Inti steroid tidak dapat dipecah menjadi CO2 oleh tubuh (literatur).",
  "diskriminator": "inti steroid **tidak dibakar** — satu-satunya jalan keluar adalah **empedu → feses**.",
  "level": "easy"
 },
 {
  "n": 59,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Pada bagan sintesis garam empedu, kolil-KoA dikonjugasi dengan… membentuk asam taurokolat dan glikokolat.",
  "opsi": [
   "Glutamat dan sistein",
   "Glukuronat dan sulfat",
   "Alanin dan serin",
   "Karnitin dan kolin",
   "Taurin dan glisin"
  ],
  "kunciIndex": 4,
  "kunci": "Taurin dan glisin",
  "rationale": "Bagan slide: kenodeoksikolat → (hidroksilasi C12) → kolat → (ATP + KoA-SH → AMP + PPi) kolil-KoA → + **taurin** = taurokolat, + **glisin** = glikokolat. Konjugasi glukuronat milik bilirubin/xenobiotik.  —  **Diskriminator:** nama produk sudah memuat jawabannya: **tauro**-kolat, **gliko**-kolat.",
  "grup": "Kolesterol & garam empedu",
  "bahas": "Bagan slide: kenodeoksikolat → (hidroksilasi C12) → kolat → (ATP + KoA-SH → AMP + PPi) kolil-KoA → + **taurin** = taurokolat, + **glisin** = glikokolat. Konjugasi glukuronat milik bilirubin/xenobiotik.",
  "diskriminator": "nama produk sudah memuat jawabannya: **tauro**-kolat, **gliko**-kolat.",
  "level": "medium"
 },
 {
  "n": 60,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Menurut slide, garam empedu dapat bekerja sebagai detergen di duodenum karena strukturnya…",
  "opsi": [
   "Sangat hidrofobik sehingga larut dalam inti lemak",
   "Bermuatan positif sehingga menarik asam lemak",
   "Amfipatik, memiliki sisi polar dan sisi nonpolar",
   "Mengandung lipase yang terikat pada cincin steroid",
   "Berupa protein yang mendenaturasi trigliserida"
  ],
  "kunciIndex": 2,
  "kunci": "Amfipatik, memiliki sisi polar dan sisi nonpolar",
  "rationale": "Slide: garam empedu adalah derivat polar kolesterol dan bekerja sebagai detergen karena strukturnya **amfipatik** — sisi hidrofobik menempel pada lemak, sisi hidrofilik menghadap air, sehingga lemak teremulsi. Garam empedu bermuatan negatif, bukan enzim, dan bukan protein.  —  **Diskriminator:** detergen = **amfipatik** (satu molekul, dua sisi).",
  "grup": "Kolesterol & garam empedu",
  "bahas": "Slide: garam empedu adalah derivat polar kolesterol dan bekerja sebagai detergen karena strukturnya **amfipatik** — sisi hidrofobik menempel pada lemak, sisi hidrofilik menghadap air, sehingga lemak teremulsi. Garam empedu bermuatan negatif, bukan enzim, dan bukan protein.",
  "diskriminator": "detergen = **amfipatik** (satu molekul, dua sisi).",
  "level": "medium"
 },
 {
  "n": 61,
  "modul": "Biokimia · Kolesterol & garam empedu",
  "q": "Menurut slide, garam empedu…",
  "opsi": [
   "Disintesis di kandung empedu, dipekatkan di hati, lalu disalurkan ke lambung",
   "Disintesis di pankreas, dipekatkan di duodenum, lalu disalurkan ke kolon",
   "Disintesis di hati, dipekatkan di kandung empedu, lalu disalurkan ke usus halus",
   "Disintesis di usus halus, dipekatkan di hati, lalu disalurkan ke duodenum",
   "Disintesis di hati, dipekatkan di pankreas, lalu disalurkan ke jejunum"
  ],
  "kunciIndex": 2,
  "kunci": "Disintesis di hati, dipekatkan di kandung empedu, lalu disalurkan ke usus halus",
  "rationale": "Slide: garam empedu disintesis di **hati**, disimpan dan dipekatkan di **kandung empedu**, lalu disalurkan ke **usus halus**. Kandung empedu hanya menyimpan, tidak mensintesis.  —  **Diskriminator:** hati **membuat**, kandung empedu **memekatkan**, usus **memakai**.",
  "grup": "Kolesterol & garam empedu",
  "bahas": "Slide: garam empedu disintesis di **hati**, disimpan dan dipekatkan di **kandung empedu**, lalu disalurkan ke **usus halus**. Kandung empedu hanya menyimpan, tidak mensintesis.",
  "diskriminator": "hati **membuat**, kandung empedu **memekatkan**, usus **memakai**.",
  "level": "easy"
 },
 {
  "n": 62,
  "modul": "Biokimia · Aterosklerosis & dislipidemia",
  "q": "Menurut slide, aterosklerosis ditandai penumpukan kolesterol dan ester kolesteril yang berasal dari…",
  "opsi": [
   "Lipoprotein yang mengandung apo B-100",
   "Lipoprotein yang mengandung apo A (HDL)",
   "Kilomikron yang mengandung apo B-48",
   "Kompleks asam lemak bebas dengan albumin",
   "Lipoprotein yang hanya mengandung apo C-II"
  ],
  "kunciIndex": 0,
  "kunci": "Lipoprotein yang mengandung apo B-100",
  "rationale": "Slide: aterosklerosis = penumpukan kolesterol dan ester kolesteril dari lipoprotein yang mengandung **apo B-100** (LDL dan kerabatnya) di jaringan ikat dinding arteri. HDL (apo A) justru menarik kolesterol keluar dari jaringan.  —  **Diskriminator:** aterogenik = **apo B-100** (LDL); antiaterogenik = apo A (HDL).",
  "grup": "Aterosklerosis & dislipidemia",
  "bahas": "Slide: aterosklerosis = penumpukan kolesterol dan ester kolesteril dari lipoprotein yang mengandung **apo B-100** (LDL dan kerabatnya) di jaringan ikat dinding arteri. HDL (apo A) justru menarik kolesterol keluar dari jaringan.",
  "diskriminator": "aterogenik = **apo B-100** (LDL); antiaterogenik = apo A (HDL).",
  "level": "easy"
 },
 {
  "n": 63,
  "modul": "Biokimia · Aterosklerosis & dislipidemia",
  "q": "Seorang laki-laki 22 tahun memiliki xantoma tendon Achilles dan LDL 380 mg/dL sejak remaja; ayahnya meninggal karena infark miokard pada usia 41 tahun. Menurut slide, defek molekuler yang paling mungkin adalah…",
  "opsi": [
   "Lipoprotein lipase defisien sehingga kilomikron menumpuk di dalam plasma",
   "Apo A tidak terbentuk sehingga HDL plasma hampir tidak terdeteksi",
   "HMG-KoA reduktase defisien sehingga kolesterol tidak dapat disintesis",
   "Garam empedu berlebihan sehingga absorpsi kolesterol diet meningkat",
   "Reseptor LDL tidak berfungsi sehingga LDL tidak masuk ke hati dan sel lain"
  ],
  "kunciIndex": 4,
  "kunci": "Reseptor LDL tidak berfungsi sehingga LDL tidak masuk ke hati dan sel lain",
  "rationale": "Slide faktor herediter hiperkolesterolemia: defisiensi reseptor LDL yang berfungsi baik → masuknya LDL ke hati dan sel lain terhambat → LDL-kolesterol plasma meningkat. Riwayat keluarga, onset muda, dan xantoma tendon khas hiperkolesterolemia familial (literatur). Defisiensi LPL meningkatkan TG/kilomikron, bukan LDL murni.  —  **Diskriminator:** LDL **sangat** tinggi sejak muda + riwayat keluarga → **reseptor LDL**.",
  "grup": "Aterosklerosis & dislipidemia",
  "bahas": "Slide faktor herediter hiperkolesterolemia: defisiensi reseptor LDL yang berfungsi baik → masuknya LDL ke hati dan sel lain terhambat → LDL-kolesterol plasma meningkat. Riwayat keluarga, onset muda, dan xantoma tendon khas hiperkolesterolemia familial (literatur). Defisiensi LPL meningkatkan TG/kilomikron, bukan LDL murni.",
  "diskriminator": "LDL **sangat** tinggi sejak muda + riwayat keluarga → **reseptor LDL**.",
  "level": "hard"
 },
 {
  "n": 64,
  "modul": "Biokimia · Aterosklerosis & dislipidemia",
  "q": "Mengapa asam lemak jenuh meningkatkan kolesterol?",
  "opsi": [
   "Asam lemak jenuh meningkatkan jumlah reseptor LDL",
   "Asam lemak jenuh menurunkan jumlah reseptor LDL",
   "Asam lemak jenuh menurunkan jumlah LDL",
   "Asam lemak jenuh menurunkan jumlah reseptor HDL",
   "Asam lemak tak jenuh menurunkan jumlah reseptor LDL"
  ],
  "kunciIndex": 1,
  "kunci": "Asam lemak jenuh menurunkan jumlah reseptor LDL",
  "rationale": "**[UB asli · UB 1.3 #100]** Slide hipotesis: asam lemak jenuh menyebabkan **penurunan jumlah reseptor LDL**, sehingga LDL lebih lama di plasma; asam lemak tak jenuh justru meningkatkan jumlah reseptor LDL. Slide menegaskan mekanismenya belum jelas dan hanya berupa hipotesis.  —  **Diskriminator:** jenuh ↓ reseptor LDL ↑ kolesterol; **tak jenuh** ↑ reseptor LDL ↓ kolesterol.",
  "grup": "Aterosklerosis & dislipidemia",
  "bahas": "**[UB asli · UB 1.3 #100]** Slide hipotesis: asam lemak jenuh menyebabkan **penurunan jumlah reseptor LDL**, sehingga LDL lebih lama di plasma; asam lemak tak jenuh justru meningkatkan jumlah reseptor LDL. Slide menegaskan mekanismenya belum jelas dan hanya berupa hipotesis.",
  "diskriminator": "jenuh ↓ reseptor LDL ↑ kolesterol; **tak jenuh** ↑ reseptor LDL ↓ kolesterol.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #100"
 },
 {
  "n": 65,
  "modul": "Biokimia · Aterosklerosis & dislipidemia",
  "q": "Selain melalui reseptor LDL, menurut slide diet tinggi palmitat diduga menaikkan kolesterol dengan cara…",
  "opsi": [
   "Menghambat konversi kolesterol menjadi hormon steroid",
   "Merangsang konversi asetil-KoA menjadi badan keton",
   "Menghambat konversi VLDL menjadi IDL oleh LPL",
   "Menghambat konversi kolesterol menjadi asam empedu",
   "Merangsang sintesis apo A di hati dan usus halus"
  ],
  "kunciIndex": 3,
  "kunci": "Menghambat konversi kolesterol menjadi asam empedu",
  "rationale": "Slide hipotesis pertama: diet tinggi palmitat (asam lemak jenuh) menghambat konversi kolesterol menjadi **asam empedu**. Karena empedu satu-satunya jalan pembuangan kolesterol (slide sekresi), hambatan ini membuat kolesterol tertahan.  —  **Diskriminator:** kolesterol keluar lewat **asam empedu**; hambat jalan keluarnya → kolesterol naik.",
  "grup": "Aterosklerosis & dislipidemia",
  "bahas": "Slide hipotesis pertama: diet tinggi palmitat (asam lemak jenuh) menghambat konversi kolesterol menjadi **asam empedu**. Karena empedu satu-satunya jalan pembuangan kolesterol (slide sekresi), hambatan ini membuat kolesterol tertahan.",
  "diskriminator": "kolesterol keluar lewat **asam empedu**; hambat jalan keluarnya → kolesterol naik.",
  "level": "medium"
 },
 {
  "n": 66,
  "modul": "Biokimia · Aterosklerosis & dislipidemia",
  "q": "Menurut slide, faktor berikut meningkatkan kolesterol darah melalui kenaikan asam lemak bebas dalam darah…",
  "opsi": [
   "Olahraga teratur, diet serat tinggi, dan tidur yang cukup",
   "Stres emosional, kopi, nikotin rokok, dan diabetes melitus",
   "Diet kaya asam lemak tak jenuh ganda dan serat larut air",
   "Insulin tinggi, diet tinggi karbohidrat, dan istirahat",
   "Puasa singkat, diet rendah garam, dan konsumsi air putih"
  ],
  "kunciIndex": 1,
  "kunci": "Stres emosional, kopi, nikotin rokok, dan diabetes melitus",
  "rationale": "Slide: peningkatan faktor-faktor yang menaikkan asam lemak bebas darah — stres emosional, minum kopi, nikotin dalam rokok, diabetes melitus. Asam lemak tak jenuh justru diduga menaikkan reseptor LDL; insulin menghambat lipolisis.  —  **Diskriminator:** pemicu **lipolisis** (katekolamin, kopi, nikotin, defisiensi insulin) → FFA naik.",
  "grup": "Aterosklerosis & dislipidemia",
  "bahas": "Slide: peningkatan faktor-faktor yang menaikkan asam lemak bebas darah — stres emosional, minum kopi, nikotin dalam rokok, diabetes melitus. Asam lemak tak jenuh justru diduga menaikkan reseptor LDL; insulin menghambat lipolisis.",
  "diskriminator": "pemicu **lipolisis** (katekolamin, kopi, nikotin, defisiensi insulin) → FFA naik.",
  "level": "easy"
 },
 {
  "n": 67,
  "modul": "Biokimia · Aterosklerosis & dislipidemia",
  "q": "Seorang pria 45 tahun puasa 12 jam: kolesterol total 230 mg/dL, LDL-C 160 mg/dL, HDL-C 35 mg/dL, TG 140 mg/dL. Menurut tabel kriteria dislipidemia pada slide, ia tergolong…",
  "opsi": [
   "Borderline hiper-LDL kolesterolemia dan hipertrigliseridemia",
   "Hipertrigliseridemia dan hipo-HDL kolesterolemia",
   "Hiper-LDL kolesterolemia saja, HDL masih normal",
   "Hiper-LDL kolesterolemia dan hipo-HDL kolesterolemia",
   "Borderline hiper-LDL kolesterolemia saja"
  ],
  "kunciIndex": 3,
  "kunci": "Hiper-LDL kolesterolemia dan hipo-HDL kolesterolemia",
  "rationale": "Tabel slide: LDL-C ≥140 = hiper-LDL (120–139 borderline); HDL-C <40 = hipo-HDL; TG ≥150 = hipertrigliseridemia. LDL 160 → hiper-LDL; HDL 35 → hipo-HDL; TG 140 masih di bawah 150.  —  **Diskriminator:** hafalkan ambang tabel: **LDL 140 (borderline 120), HDL <40, TG 150**.",
  "grup": "Aterosklerosis & dislipidemia",
  "bahas": "Tabel slide: LDL-C ≥140 = hiper-LDL (120–139 borderline); HDL-C <40 = hipo-HDL; TG ≥150 = hipertrigliseridemia. LDL 160 → hiper-LDL; HDL 35 → hipo-HDL; TG 140 masih di bawah 150.",
  "diskriminator": "hafalkan ambang tabel: **LDL 140 (borderline 120), HDL <40, TG 150**.",
  "level": "hard"
 },
 {
  "n": 68,
  "modul": "Biokimia · Aterosklerosis & dislipidemia",
  "q": "Hasil lipid puasa seorang wanita: kolesterol total 240 mg/dL, HDL-C 40 mg/dL, TG 200 mg/dL. Dengan rumus Friedewald pada slide, LDL-C dan klasifikasinya adalah…",
  "opsi": [
   "160 mg/dL, tergolong hiper-LDL kolesterolemia",
   "200 mg/dL, tergolong hiper-LDL kolesterolemia",
   "120 mg/dL, tergolong borderline hiper-LDL kolesterolemia",
   "130 mg/dL, tergolong borderline hiper-LDL kolesterolemia",
   "160 mg/dL, tergolong borderline hiper-LDL kolesterolemia"
  ],
  "kunciIndex": 0,
  "kunci": "160 mg/dL, tergolong hiper-LDL kolesterolemia",
  "rationale": "Slide: LDL-C = TC − HDL-C − TG/5 (berlaku bila TG <400). 240 − 40 − 200/5 = 240 − 40 − 40 = **160** → ≥140 = hiper-LDL. Angka 200 diperoleh bila TG dilupakan; borderline hanya 120–139.  —  **Diskriminator:** Friedewald: TG **dibagi 5**; sah hanya bila TG <400 (di atasnya pakai non-HDL).",
  "grup": "Aterosklerosis & dislipidemia",
  "bahas": "Slide: LDL-C = TC − HDL-C − TG/5 (berlaku bila TG <400). 240 − 40 − 200/5 = 240 − 40 − 40 = **160** → ≥140 = hiper-LDL. Angka 200 diperoleh bila TG dilupakan; borderline hanya 120–139.",
  "diskriminator": "Friedewald: TG **dibagi 5**; sah hanya bila TG <400 (di atasnya pakai non-HDL).",
  "level": "hard"
 },
 {
  "n": 69,
  "modul": "Biokimia · Peran hepar, perlemakan hati & fosfolipid",
  "q": "Menurut slide, peran hepar dalam metabolisme lipid mencakup hal berikut, yaitu…",
  "opsi": [
   "Pemakaian benda keton untuk energinya sendiri",
   "Penyimpanan utama TG sebagai cadangan energi",
   "Pembentukan kilomikron dari lemak diet",
   "Sintesis asam lemak esensial linoleat",
   "Sintesis benda keton dari asam lemak"
  ],
  "kunciIndex": 4,
  "kunci": "Sintesis benda keton dari asam lemak",
  "rationale": "Slide peran hepar: memproduksi empedu, serta enzim untuk sintesis dan katabolisme asam lemak; sintesis TG, fosfolipid, kolesterol, lipoprotein plasma; dan **sintesis benda keton**. Pemakaian keton terjadi di jaringan ekstrahepatik, penyimpanan TG utama di adiposa, kilomikron dibentuk usus, dan asam lemak esensial tidak dapat disintesis tubuh.  —  **Diskriminator:** hepar = **pabrik dan pengirim**, bukan gudang (adiposa) atau pemakai keton.",
  "grup": "Peran hepar, perlemakan hati & fosfolipid",
  "bahas": "Slide peran hepar: memproduksi empedu, serta enzim untuk sintesis dan katabolisme asam lemak; sintesis TG, fosfolipid, kolesterol, lipoprotein plasma; dan **sintesis benda keton**. Pemakaian keton terjadi di jaringan ekstrahepatik, penyimpanan TG utama di adiposa, kilomikron dibentuk usus, dan asam lemak esensial tidak dapat disintesis tubuh.",
  "diskriminator": "hepar = **pabrik dan pengirim**, bukan gudang (adiposa) atau pemakai keton.",
  "level": "easy"
 },
 {
  "n": 70,
  "modul": "Biokimia · Peran hepar, perlemakan hati & fosfolipid",
  "q": "Menurut slide, bila penimbunan lipid di hepar berlangsung menahun, maka akan terjadi…",
  "opsi": [
   "Regenerasi sempurna hepatosit tanpa bekas jaringan parut",
   "Perubahan menjadi jaringan adiposa yang berfungsi normal",
   "Perubahan fibrotik, lalu sirosis dan gangguan faal hepar",
   "Kalsifikasi hepatosit sehingga hepar mengeras seperti tulang",
   "Atrofi kandung empedu karena empedu berhenti diproduksi"
  ],
  "kunciIndex": 2,
  "kunci": "Perubahan fibrotik, lalu sirosis dan gangguan faal hepar",
  "rationale": "Slide: penimbunan luas dianggap patologis; bila menahun terjadi perubahan fibrotik dalam hepar yang berlanjut menjadi sirosis dan gangguan faal hepar.  —  **Diskriminator:** steatosis → **fibrosis → sirosis**.",
  "grup": "Peran hepar, perlemakan hati & fosfolipid",
  "bahas": "Slide: penimbunan luas dianggap patologis; bila menahun terjadi perubahan fibrotik dalam hepar yang berlanjut menjadi sirosis dan gangguan faal hepar.",
  "diskriminator": "steatosis → **fibrosis → sirosis**.",
  "level": "medium"
 },
 {
  "n": 71,
  "modul": "Biokimia · Peran hepar, perlemakan hati & fosfolipid",
  "q": "Seorang pasien dengan DM tidak terkontrol mengalami lipolisis berlebihan dan hepatomegali; USG menunjukkan perlemakan hati. Menurut pembagian di slide, perlemakan ini termasuk…",
  "opsi": [
   "Tipe 2, akibat penghambat metabolik produksi lipoprotein plasma",
   "Tipe 1, akibat penghambat metabolik produksi lipoprotein plasma",
   "Tipe 1, berhubungan dengan kenaikan kadar asam lemak bebas plasma",
   "Tipe 2, berhubungan dengan kenaikan kadar asam lemak bebas plasma",
   "Tipe 3, akibat peningkatan oksidasi-β di dalam mitokondria hepar"
  ],
  "kunciIndex": 2,
  "kunci": "Tipe 1, berhubungan dengan kenaikan kadar asam lemak bebas plasma",
  "rationale": "Slide: tipe 1 = berhubungan dengan **kenaikan asam lemak bebas plasma** (misal lipolisis berlebih pada DM tak terkontrol, puasa); tipe 2 = penghambat metabolik produksi lipoprotein plasma (hepar tidak mampu mengirim VLDL). Slide hanya membagi dua tipe.  —  **Diskriminator:** tipe 1 = **pasokan** asam lemak berlebih; tipe 2 = **pengiriman** (VLDL) terhambat.",
  "grup": "Peran hepar, perlemakan hati & fosfolipid",
  "bahas": "Slide: tipe 1 = berhubungan dengan **kenaikan asam lemak bebas plasma** (misal lipolisis berlebih pada DM tak terkontrol, puasa); tipe 2 = penghambat metabolik produksi lipoprotein plasma (hepar tidak mampu mengirim VLDL). Slide hanya membagi dua tipe.",
  "diskriminator": "tipe 1 = **pasokan** asam lemak berlebih; tipe 2 = **pengiriman** (VLDL) terhambat.",
  "level": "hard"
 },
 {
  "n": 72,
  "modul": "Biokimia · Peran hepar, perlemakan hati & fosfolipid",
  "q": "Seorang pasien dengan nutrisi parenteral tanpa kolin jangka panjang mengalami perlemakan hati; asupan lemaknya normal dan FFA plasma tidak meningkat. Sintesis fosfatidilkolin hepar yang dibutuhkan untuk merakit VLDL menurun (literatur). Menurut pembagian slide, perlemakan ini termasuk…",
  "opsi": [
   "Tipe 2, penghambat metabolik produksi lipoprotein plasma",
   "Tipe 1, kenaikan kadar asam lemak bebas dalam plasma",
   "Tipe 1, peningkatan lipolisis TG di jaringan adiposa",
   "Tipe 2, kenaikan kadar asam lemak bebas dalam plasma",
   "Tipe 3, kerusakan langsung hepatosit oleh toksin"
  ],
  "kunciIndex": 0,
  "kunci": "Tipe 2, penghambat metabolik produksi lipoprotein plasma",
  "rationale": "FFA tidak naik, jadi bukan tipe 1. Fosfolipid disintesis di hati untuk pembentukan lipoprotein (slide sintesis fosfolipid); tanpa kolin, fosfatidilkolin kurang sehingga VLDL tidak dapat dirakit dan TG tertahan → **tipe 2**, penghambat metabolik produksi lipoprotein plasma.  —  **Diskriminator:** FFA normal + VLDL gagal dirakit → **tipe 2**.",
  "grup": "Peran hepar, perlemakan hati & fosfolipid",
  "bahas": "FFA tidak naik, jadi bukan tipe 1. Fosfolipid disintesis di hati untuk pembentukan lipoprotein (slide sintesis fosfolipid); tanpa kolin, fosfatidilkolin kurang sehingga VLDL tidak dapat dirakit dan TG tertahan → **tipe 2**, penghambat metabolik produksi lipoprotein plasma.",
  "diskriminator": "FFA normal + VLDL gagal dirakit → **tipe 2**.",
  "level": "hard"
 },
 {
  "n": 73,
  "modul": "Biokimia · Peran hepar, perlemakan hati & fosfolipid",
  "q": "Menurut slide, fosfolipid disintesis terutama di hati dan usus. Tujuannya adalah…",
  "opsi": [
   "Menjadi cadangan energi utama di jaringan adiposa",
   "Menjadi prekursor langsung hormon steroid adrenal",
   "Membentuk badan keton untuk jaringan ekstrahepatik",
   "Menjadi sumber utama asam lemak esensial tubuh",
   "Membentuk lipoprotein dan menyusun membran sel"
  ],
  "kunciIndex": 4,
  "kunci": "Membentuk lipoprotein dan menyusun membran sel",
  "rationale": "Slide sintesis fosfolipid: di hati dan usus untuk kepentingan pembentukan lipoprotein dan pembentukan membran sel. Cadangan energi adalah TG; hormon steroid dari kolesterol.  —  **Diskriminator:** fosfolipid = **bahan bangunan** (membran, kulit lipoprotein), bukan bahan bakar.",
  "grup": "Peran hepar, perlemakan hati & fosfolipid",
  "bahas": "Slide sintesis fosfolipid: di hati dan usus untuk kepentingan pembentukan lipoprotein dan pembentukan membran sel. Cadangan energi adalah TG; hormon steroid dari kolesterol.",
  "diskriminator": "fosfolipid = **bahan bangunan** (membran, kulit lipoprotein), bukan bahan bakar.",
  "level": "medium"
 },
 {
  "n": 74,
  "modul": "Biokimia · Peran hepar, perlemakan hati & fosfolipid",
  "q": "Pada sintesis fosfatidilkolin dan fosfatidiletanolamin menurut slide, molekul yang harus diaktifkan lebih dulu oleh ATP dan CTP adalah…",
  "opsi": [
   "Kerangka diasilgliserol fosfat (menjadi CDP-diasilgliserol)",
   "Kolin atau etanolamin (menjadi bentuk CDP)",
   "Inositol (menjadi CDP-inositol)",
   "Serin (menjadi CDP-serin)",
   "Gliserol bebas (menjadi gliserol-3-fosfat)"
  ],
  "kunciIndex": 1,
  "kunci": "Kolin atau etanolamin (menjadi bentuk CDP)",
  "rationale": "Slide: golongan I (fosfatidilkolin/fosfatidiletanolamin) — **kolin/etanolamin** harus diaktifkan dulu oleh ATP dan CTP, baru berikatan dengan gliserol. Golongan II (fosfatidilserin/fosfatidilinositol) — yang diaktifkan adalah kerangka gliserolnya (fosfatidat → CDP-diasilgliserol).  —  **Diskriminator:** PC/PE: **kepala** yang diaktifkan; PS/PI: **kerangka gliserol** yang diaktifkan.",
  "grup": "Peran hepar, perlemakan hati & fosfolipid",
  "bahas": "Slide: golongan I (fosfatidilkolin/fosfatidiletanolamin) — **kolin/etanolamin** harus diaktifkan dulu oleh ATP dan CTP, baru berikatan dengan gliserol. Golongan II (fosfatidilserin/fosfatidilinositol) — yang diaktifkan adalah kerangka gliserolnya (fosfatidat → CDP-diasilgliserol).",
  "diskriminator": "PC/PE: **kepala** yang diaktifkan; PS/PI: **kerangka gliserol** yang diaktifkan.",
  "level": "medium"
 },
 {
  "n": 75,
  "modul": "Biokimia · Peran hepar, perlemakan hati & fosfolipid",
  "q": "Pada bagan integrasi metabolisme lipid di slide, senyawa yang menjadi titik temu glikolisis, oksidasi asam lemak, lipogenesis, ketogenesis, dan sintesis kolesterol adalah…",
  "opsi": [
   "Gliserol-3-fosfat",
   "Piruvat",
   "Asil-KoA",
   "Asetil-KoA",
   "Oksaloasetat"
  ],
  "kunciIndex": 3,
  "kunci": "Asetil-KoA",
  "rationale": "Bagan integrasi: glukosa → piruvat → **asetil-KoA**; asil-KoA → (oksidasi) asetil-KoA; dari asetil-KoA bercabang ke siklus asam sitrat (2 CO2), lipogenesis (asam lemak), steroid/kolesterol, dan ketogenesis. Gliserol-3-P hanya menghubungkan glukosa dengan esterifikasi.  —  **Diskriminator:** semua panah besar di bagan bertemu di **asetil-KoA**.",
  "grup": "Peran hepar, perlemakan hati & fosfolipid",
  "bahas": "Bagan integrasi: glukosa → piruvat → **asetil-KoA**; asil-KoA → (oksidasi) asetil-KoA; dari asetil-KoA bercabang ke siklus asam sitrat (2 CO2), lipogenesis (asam lemak), steroid/kolesterol, dan ketogenesis. Gliserol-3-P hanya menghubungkan glukosa dengan esterifikasi.",
  "diskriminator": "semua panah besar di bagan bertemu di **asetil-KoA**.",
  "level": "medium"
 },
 {
  "n": 76,
  "modul": "Biokimia · Peran hepar, perlemakan hati & fosfolipid",
  "q": "Berdasarkan bagan integrasi metabolisme lipid, mengapa manusia dapat mengubah kelebihan glukosa menjadi asam lemak tetapi tidak dapat mengubah asam lemak (rantai genap) menjadi glukosa secara netto?",
  "opsi": [
   "Gliserol-3-fosfat tidak dapat dibentuk dari glukosa",
   "Asetil-KoA tidak dapat diubah kembali menjadi piruvat",
   "Asil-KoA tidak dapat dibentuk dari asam lemak bebas",
   "Oksidasi-β hanya menghasilkan badan keton, bukan asetil-KoA",
   "Siklus asam sitrat tidak menerima asetil-KoA dari asam lemak"
  ],
  "kunciIndex": 1,
  "kunci": "Asetil-KoA tidak dapat diubah kembali menjadi piruvat",
  "rationale": "Bagan: glukosa → piruvat → asetil-KoA → asam lemak, tetapi panah piruvat → asetil-KoA hanya satu arah (piruvat dehidrogenase ireversibel, literatur). Asetil-KoA yang masuk siklus asam sitrat keluar sebagai 2 CO2, sehingga tidak ada karbon netto untuk glukosa. Gliserol (bukan asam lemak) yang dapat menjadi glukosa.  —  **Diskriminator:** panah **piruvat → asetil-KoA** satu arah = gerbang tak bisa balik.",
  "grup": "Peran hepar, perlemakan hati & fosfolipid",
  "bahas": "Bagan: glukosa → piruvat → asetil-KoA → asam lemak, tetapi panah piruvat → asetil-KoA hanya satu arah (piruvat dehidrogenase ireversibel, literatur). Asetil-KoA yang masuk siklus asam sitrat keluar sebagai 2 CO2, sehingga tidak ada karbon netto untuk glukosa. Gliserol (bukan asam lemak) yang dapat menjadi glukosa.",
  "diskriminator": "panah **piruvat → asetil-KoA** satu arah = gerbang tak bisa balik.",
  "level": "hard"
 },
 {
  "n": 77,
  "modul": "Biokimia · Asam lemak esensial & eikosanoid",
  "q": "Pasangan asam lemak esensial dan notasinya yang **benar** adalah…",
  "opsi": [
   "Linoleat 18:3 dan linolenat 18:2",
   "Palmitat 16:0 dan oleat 18:1",
   "Oleat 18:1 dan arakidonat 20:4",
   "Linoleat 18:2 dan linolenat 18:3",
   "Stearat 18:0 dan linoleat 18:2"
  ],
  "kunciIndex": 3,
  "kunci": "Linoleat 18:2 dan linolenat 18:3",
  "rationale": "Asam lemak esensial (tidak dapat disintesis tubuh): **linoleat (18:2)** dan **linolenat (18:3)**. **Catatan:** slide menukar notasinya (\"linoleat 18:3, linolenat 18:2\"); literatur baku (Harper, Lehninger): linoleat 18:2 ω6, α-linolenat 18:3 ω3. Mnemonik: lino-**len**-at punya suku kata lebih panjang → satu ikatan rangkap lebih banyak.  —  **Diskriminator:** lino**le**at = 2 ikatan rangkap; lino**len**at = 3.",
  "grup": "Asam lemak esensial & eikosanoid",
  "bahas": "Asam lemak esensial (tidak dapat disintesis tubuh): **linoleat (18:2)** dan **linolenat (18:3)**. **Catatan:** slide menukar notasinya (\"linoleat 18:3, linolenat 18:2\"); literatur baku (Harper, Lehninger): linoleat 18:2 ω6, α-linolenat 18:3 ω3. Mnemonik: lino-**len**-at punya suku kata lebih panjang → satu ikatan rangkap lebih banyak.",
  "diskriminator": "lino**le**at = 2 ikatan rangkap; lino**len**at = 3.",
  "level": "medium"
 },
 {
  "n": 78,
  "modul": "Biokimia · Asam lemak esensial & eikosanoid",
  "q": "Menurut slide, fungsi asam lemak esensial adalah…",
  "opsi": [
   "Fungsi reproduksi serta menyusun membran sel dan lipoprotein",
   "Cadangan energi utama dan isolator panas di jaringan subkutan",
   "Prekursor hormon steroid dan prekursor garam empedu di hati",
   "Sumber badan keton untuk otak selama puasa berkepanjangan",
   "Pembawa asam lemak rantai pendek dalam plasma darah"
  ],
  "kunciIndex": 0,
  "kunci": "Fungsi reproduksi serta menyusun membran sel dan lipoprotein",
  "rationale": "Slide: fungsi asam lemak esensial — fungsi reproduksi; menyusun membran sel dan lipoprotein; serta membentuk asam lemak C20 (eikosanoat) sebagai bahan eikosanoid. Hormon steroid dan garam empedu berasal dari kolesterol.  —  **Diskriminator:** EFA = **struktur membran + bahan eikosanoid**, bukan bahan bakar.",
  "grup": "Asam lemak esensial & eikosanoid",
  "bahas": "Slide: fungsi asam lemak esensial — fungsi reproduksi; menyusun membran sel dan lipoprotein; serta membentuk asam lemak C20 (eikosanoat) sebagai bahan eikosanoid. Hormon steroid dan garam empedu berasal dari kolesterol.",
  "diskriminator": "EFA = **struktur membran + bahan eikosanoid**, bukan bahan bakar.",
  "level": "easy"
 },
 {
  "n": 79,
  "modul": "Biokimia · Asam lemak esensial & eikosanoid",
  "q": "Seorang pasien mendapat nutrisi parenteral bebas lemak selama berbulan-bulan, lalu muncul dermatitis bersisik dan luka sulit sembuh (literatur: defisiensi asam lemak esensial). Menurut slide, tubuh berkompensasi dengan membentuk…",
  "opsi": [
   "Asam arakidonat (20:4) dari asam linoleat diet",
   "Asam eikosapentaenoat (20:5) dari linolenat",
   "Asam dokosaheksaenoat (22:6) dari asam oleat",
   "Asam stearat (18:0) melalui elongasi palmitat",
   "Asam lemak polienoat eikosatrienoat (20:3)"
  ],
  "kunciIndex": 4,
  "kunci": "Asam lemak polienoat eikosatrienoat (20:3)",
  "rationale": "Slide: pada defisiensi, tubuh membentuk asam lemak polienoat, misalnya **eikosatrienoat (20:3)** melalui pemanjangan rantai dan desaturasi. Arakidonat dan EPA tidak dapat dibentuk karena prekursornya (linoleat, linolenat) justru tidak ada. **Catatan:** slide menulis prekursornya asam palmitat dan produknya \"delta-9 eikosatrienoat\"; literatur (Harper): eikosatrienoat Δ5,8,11 (asam Mead, ω9) dibentuk dari **asam oleat**. Rasio trienoat/tetraenoat plasma dipakai sebagai penanda defisiensi.  —  **Diskriminator:** prekursor esensial tidak ada → tubuh memakai **asam lemak nonesensial** sebagai pengganti (20:3).",
  "grup": "Asam lemak esensial & eikosanoid",
  "bahas": "Slide: pada defisiensi, tubuh membentuk asam lemak polienoat, misalnya **eikosatrienoat (20:3)** melalui pemanjangan rantai dan desaturasi. Arakidonat dan EPA tidak dapat dibentuk karena prekursornya (linoleat, linolenat) justru tidak ada. **Catatan:** slide menulis prekursornya asam palmitat dan produknya \"delta-9 eikosatrienoat\"; literatur (Harper): eikosatrienoat Δ5,8,11 (asam Mead, ω9) dibentuk dari **asam oleat**. Rasio trienoat/tetraenoat plasma dipakai sebagai penanda defisiensi.",
  "diskriminator": "prekursor esensial tidak ada → tubuh memakai **asam lemak nonesensial** sebagai pengganti (20:3).",
  "level": "hard"
 },
 {
  "n": 80,
  "modul": "Biokimia · Asam lemak esensial & eikosanoid",
  "q": "Menurut slide, kelompok eikosanoid yang dibentuk dari asam lemak C20 (eikosanoat) terdiri atas…",
  "opsi": [
   "Kortisol, aldosteron, testosteron, dan estradiol",
   "Asetoasetat, aseton, dan D-β-hidroksibutirat",
   "Prostaglandin, tromboksan, leukotrien, dan lipoksin",
   "Kolat, kenodeoksikolat, glikokolat, dan taurokolat",
   "Sfingomielin, seramida, serebrosida, dan gangliosida"
  ],
  "kunciIndex": 2,
  "kunci": "Prostaglandin, tromboksan, leukotrien, dan lipoksin",
  "rationale": "Slide: asam lemak esensial → asam lemak C20 (eikosanoat) → eikosanoid: prostaglandin, tromboksan, leukotrien, lipoksin. Kortisol dan kawan-kawan adalah steroid dari kolesterol; kolat dan kawan-kawan adalah asam empedu.  —  **Diskriminator:** eikos = **dua puluh** → turunan asam lemak C20.",
  "grup": "Asam lemak esensial & eikosanoid",
  "bahas": "Slide: asam lemak esensial → asam lemak C20 (eikosanoat) → eikosanoid: prostaglandin, tromboksan, leukotrien, lipoksin. Kortisol dan kawan-kawan adalah steroid dari kolesterol; kolat dan kawan-kawan adalah asam empedu.",
  "diskriminator": "eikos = **dua puluh** → turunan asam lemak C20.",
  "level": "easy"
 },
 {
  "n": 81,
  "modul": "Biokimia · Asam lemak esensial & eikosanoid",
  "q": "Menurut slide, prostaglandin seri-3 (PGE3, PGF3) berasal dari…",
  "opsi": [
   "Asam arakidonat",
   "Asam linoleat",
   "Asam linolenat",
   "Asam palmitat",
   "Asam oleat"
  ],
  "kunciIndex": 2,
  "kunci": "Asam linolenat",
  "rationale": "Slide: PG1 dari asam linoleat, PG2 dari asam arakidonat, PG3 dari asam linolenat. Nomor seri = jumlah ikatan rangkap pada prostaglandin; linolenat (18:3, ω3) → eikosapentaenoat → PG3 (literatur).  —  **Diskriminator:** seri PG naik mengikuti ketidakjenuhan prekursor: **linoleat 1, arakidonat 2, linolenat 3**.",
  "grup": "Asam lemak esensial & eikosanoid",
  "bahas": "Slide: PG1 dari asam linoleat, PG2 dari asam arakidonat, PG3 dari asam linolenat. Nomor seri = jumlah ikatan rangkap pada prostaglandin; linolenat (18:3, ω3) → eikosapentaenoat → PG3 (literatur).",
  "diskriminator": "seri PG naik mengikuti ketidakjenuhan prekursor: **linoleat 1, arakidonat 2, linolenat 3**.",
  "level": "medium"
 },
 {
  "n": 82,
  "modul": "Biokimia · Lipoprotein lipase & lipolisis",
  "q": "Menurut slide, lipoprotein lipase (LPL) melekat pada…",
  "opsi": [
   "Endotel kapiler jaringan adiposa, otot (terutama jantung), dan mamae laktasi",
   "Lumen duodenum bersama lipase pankreas dan kolipase dari pankreas",
   "Sitosol adiposit, aktif setelah difosforilasi oleh protein kinase A yang bergantung cAMP",
   "Permukaan sinusoid hepar untuk mengubah VLDL langsung menjadi HDL",
   "Membran lisosom hepatosit untuk mencerna IDL hasil endositosis"
  ],
  "kunciIndex": 0,
  "kunci": "Endotel kapiler jaringan adiposa, otot (terutama jantung), dan mamae laktasi",
  "rationale": "Slide LPL: enzim yang melekat pada sel **endotel kapiler** jaringan adiposa, otot (terutama jantung), dan kelenjar mamae laktasi; memecah TG lipoprotein menjadi asam lemak dan gliserol. Enzim sitosol adiposit yang diaktifkan fosforilasi adalah HSL.  —  **Diskriminator:** LPL = **luar sel** (endotel), memecah TG lipoprotein; HSL = **dalam** adiposit, memecah TG simpanan.",
  "grup": "Lipoprotein lipase & lipolisis",
  "bahas": "Slide LPL: enzim yang melekat pada sel **endotel kapiler** jaringan adiposa, otot (terutama jantung), dan kelenjar mamae laktasi; memecah TG lipoprotein menjadi asam lemak dan gliserol. Enzim sitosol adiposit yang diaktifkan fosforilasi adalah HSL.",
  "diskriminator": "LPL = **luar sel** (endotel), memecah TG lipoprotein; HSL = **dalam** adiposit, memecah TG simpanan.",
  "level": "easy"
 },
 {
  "n": 83,
  "modul": "Biokimia · Lipoprotein lipase & lipolisis",
  "q": "Memecah triasilgliserol menjadi asam lemak dan gliserol? (Enzim yang melekat pada endotel kapiler dan bekerja pada TG lipoprotein)",
  "opsi": [
   "Hormone-sensitive lipase",
   "Lipase pankreas",
   "Lesitin-kolesterol asiltransferase",
   "Lipase lingual",
   "Lipoprotein lipase"
  ],
  "kunciIndex": 4,
  "kunci": "Lipoprotein lipase",
  "rationale": "**[UB asli · UB 1.3 #58]** Slide: LPL memecah triasilgliserol menjadi asam lemak dan gliserol. **Catatan:** batang soal kating hanya \"memecah triasilgliserol menjadi asam lemak dan gliserol\", padahal lipase pankreas dan HSL juga melakukannya, sedangkan opsi \"aminase\" dan \"oksidase\" tidak bermakna. Batang dirapikan dengan menambahkan letak LPL (slide) dan pengecoh diganti enzim tetangga yang sungguhan. Kunci kating (lipoprotein lipase) tetap.  —  **Diskriminator:** \"lipase\" + letak: **endotel** = LPL, **adiposit** = HSL, **lumen usus** = lipase pankreas.",
  "grup": "Lipoprotein lipase & lipolisis",
  "bahas": "**[UB asli · UB 1.3 #58]** Slide: LPL memecah triasilgliserol menjadi asam lemak dan gliserol. **Catatan:** batang soal kating hanya \"memecah triasilgliserol menjadi asam lemak dan gliserol\", padahal lipase pankreas dan HSL juga melakukannya, sedangkan opsi \"aminase\" dan \"oksidase\" tidak bermakna. Batang dirapikan dengan menambahkan letak LPL (slide) dan pengecoh diganti enzim tetangga yang sungguhan. Kunci kating (lipoprotein lipase) tetap.",
  "diskriminator": "\"lipase\" + letak: **endotel** = LPL, **adiposit** = HSL, **lumen usus** = lipase pankreas.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #58"
 },
 {
  "n": 84,
  "modul": "Biokimia · Lipoprotein lipase & lipolisis",
  "q": "Seorang anak 10 tahun mengalami nyeri perut berulang akibat pankreatitis dan xantoma erupsi. Serum puasa 12 jam keruh seperti susu dengan TG 2.500 mg/dL; setelah disimpan semalam di lemari es terbentuk lapisan krem di permukaan (literatur: hiperkilomikronemia familial). Defek yang paling mungkin adalah…",
  "opsi": [
   "Reseptor LDL, sehingga LDL tidak dapat masuk ke hepatosit dan sel perifer",
   "Lipoprotein lipase atau apo C-II, sehingga TG kilomikron tidak terhidrolisis",
   "Hormone-sensitive lipase, sehingga TG simpanan adiposa tidak dapat dipecah",
   "Perakitan apo B di RE enterosit, sehingga kilomikron sama sekali tidak terbentuk",
   "Karnitin, sehingga asam lemak rantai panjang tidak dapat masuk mitokondria"
  ],
  "kunciIndex": 1,
  "kunci": "Lipoprotein lipase atau apo C-II, sehingga TG kilomikron tidak terhidrolisis",
  "rationale": "Kilomikron (partikel terbesar, membuat serum keruh — slide) normalnya dibersihkan dalam beberapa jam oleh **LPL** di endotel kapiler (slide), dengan apo C-II sebagai kofaktornya (literatur). Bila LPL atau apo C-II defisien, kilomikron tetap beredar walau sudah puasa 12 jam. Defek reseptor LDL menaikkan LDL (serum jernih); gangguan perakitan apo B justru menghilangkan kilomikron; HSL dan karnitin tidak mengatur pembersihan kilomikron plasma.  —  **Diskriminator:** serum **puasa** masih keruh = kilomikron tidak dibersihkan → LPL/apo C-II.",
  "grup": "Lipoprotein lipase & lipolisis",
  "bahas": "Kilomikron (partikel terbesar, membuat serum keruh — slide) normalnya dibersihkan dalam beberapa jam oleh **LPL** di endotel kapiler (slide), dengan apo C-II sebagai kofaktornya (literatur). Bila LPL atau apo C-II defisien, kilomikron tetap beredar walau sudah puasa 12 jam. Defek reseptor LDL menaikkan LDL (serum jernih); gangguan perakitan apo B justru menghilangkan kilomikron; HSL dan karnitin tidak mengatur pembersihan kilomikron plasma.",
  "diskriminator": "serum **puasa** masih keruh = kilomikron tidak dibersihkan → LPL/apo C-II.",
  "level": "hard"
 },
 {
  "n": 85,
  "modul": "Biokimia · Lipoprotein lipase & lipolisis",
  "q": "Setelah makan, asam lemak yang dibebaskan LPL dari kilomikron di kapiler jaringan adiposa, menurut slide, terutama…",
  "opsi": [
   "Dioksidasi sempurna di adiposit menjadi CO2 dan H2O",
   "Diubah menjadi badan keton di mitokondria adiposit",
   "Dikirim ke hepar untuk diubah menjadi garam empedu",
   "Diesterifikasi kembali menjadi triasilgliserol untuk disimpan",
   "Diubah menjadi glukosa melalui jalur glukoneogenesis di dalam adiposit"
  ],
  "kunciIndex": 3,
  "kunci": "Diesterifikasi kembali menjadi triasilgliserol untuk disimpan",
  "rationale": "Slide LPL: asam lemak hasil LPL terutama disintesis kembali menjadi TG di jaringan adiposa; sebagian membentuk kompleks dengan albumin; sebagian menjadi sumber energi otot dan jaringan lain. Ketogenesis hanya di hepar; asam lemak tidak dapat menjadi glukosa netto.  —  **Diskriminator:** di **adiposa** asam lemak disimpan; di **otot** dibakar.",
  "grup": "Lipoprotein lipase & lipolisis",
  "bahas": "Slide LPL: asam lemak hasil LPL terutama disintesis kembali menjadi TG di jaringan adiposa; sebagian membentuk kompleks dengan albumin; sebagian menjadi sumber energi otot dan jaringan lain. Ketogenesis hanya di hepar; asam lemak tidak dapat menjadi glukosa netto.",
  "diskriminator": "di **adiposa** asam lemak disimpan; di **otot** dibakar.",
  "level": "medium"
 },
 {
  "n": 86,
  "modul": "Biokimia · Lipoprotein lipase & lipolisis",
  "q": "Menurut slide, mekanisme epinefrin, glukagon, dan ACTH meningkatkan lipolisis di adiposit adalah…",
  "opsi": [
   "Menurunkan cAMP sehingga hormone-sensitive lipase terdefosforilasi dan aktif",
   "Menaikkan cAMP sehingga protein kinase memfosforilasi hormone-sensitive lipase",
   "Mengaktifkan lipoprotein lipase pada endotel kapiler jaringan adiposa",
   "Menaikkan malonil-KoA sehingga CPT I adiposit terhambat dan TG menumpuk di dalam sel",
   "Mengikat reseptor inti sehingga transkripsi gen lipase meningkat cepat"
  ],
  "kunciIndex": 1,
  "kunci": "Menaikkan cAMP sehingga protein kinase memfosforilasi hormone-sensitive lipase",
  "rationale": "Slide lipolisis: epinefrin, norepinefrin, ACTH, glukagon → **cAMP naik** → mengaktifkan protein kinase → memfosforilasi **HSL** (bentuk aktif). Insulin bekerja sebaliknya: menurunkan cAMP sehingga HSL terhambat.  —  **Diskriminator:** hormon katabolik → **cAMP ↑ → HSL terfosforilasi (aktif)**.",
  "grup": "Lipoprotein lipase & lipolisis",
  "bahas": "Slide lipolisis: epinefrin, norepinefrin, ACTH, glukagon → **cAMP naik** → mengaktifkan protein kinase → memfosforilasi **HSL** (bentuk aktif). Insulin bekerja sebaliknya: menurunkan cAMP sehingga HSL terhambat.",
  "diskriminator": "hormon katabolik → **cAMP ↑ → HSL terfosforilasi (aktif)**.",
  "level": "medium"
 },
 {
  "n": 87,
  "modul": "Biokimia · Lipoprotein lipase & lipolisis",
  "q": "Menurut slide, hormon yang menghambat lipolisis dan meningkatkan lipogenesis adalah…",
  "opsi": [
   "Glukagon",
   "Epinefrin",
   "ACTH",
   "Insulin",
   "Norepinefrin"
  ],
  "kunciIndex": 3,
  "kunci": "Insulin",
  "rationale": "Slide pengaruh insulin: menghambat lipolisis, meningkatkan lipogenesis, menurunkan kadar cAMP sehingga aktivitas HSL terhambat. Glukagon, epinefrin, norepinefrin, dan ACTH semuanya menaikkan cAMP dan memacu lipolisis.  —  **Diskriminator:** insulin = **satu-satunya** hormon anabolik di daftar; sisanya menaikkan cAMP.",
  "grup": "Lipoprotein lipase & lipolisis",
  "bahas": "Slide pengaruh insulin: menghambat lipolisis, meningkatkan lipogenesis, menurunkan kadar cAMP sehingga aktivitas HSL terhambat. Glukagon, epinefrin, norepinefrin, dan ACTH semuanya menaikkan cAMP dan memacu lipolisis.",
  "diskriminator": "insulin = **satu-satunya** hormon anabolik di daftar; sisanya menaikkan cAMP.",
  "level": "easy"
 },
 {
  "n": 88,
  "modul": "Biokimia · Lipoprotein lipase & lipolisis",
  "q": "Pada DM tipe 1 yang tidak diobati, kadar asam lemak bebas plasma meningkat tajam. Berdasarkan slide lipolisis, penjelasan yang paling tepat adalah…",
  "opsi": [
   "Tanpa insulin, cAMP adiposit tetap tinggi sehingga HSL terus terfosforilasi",
   "Insulin berlebih memacu lipogenesis sehingga asam lemak tumpah ke plasma",
   "Glukagon rendah sehingga HSL tidak terfosforilasi dan TG tidak tersimpan",
   "LPL adiposa sangat aktif sehingga VLDL dipecah berlebihan di kapiler",
   "Karnitin berlebih sehingga asam lemak keluar dari mitokondria ke plasma"
  ],
  "kunciIndex": 0,
  "kunci": "Tanpa insulin, cAMP adiposit tetap tinggi sehingga HSL terus terfosforilasi",
  "rationale": "Slide: insulin menurunkan cAMP sehingga menghambat HSL; hormon kontra-insulin menaikkan cAMP → protein kinase → HSL aktif. Pada DM tipe 1 insulin tidak ada (dan glukagon relatif tinggi), jadi rem lipolisis lepas → FFA membanjiri plasma, menjadi bahan perlemakan hati tipe 1 dan ketogenesis.  —  **Diskriminator:** **hilangnya insulin** = hilangnya rem HSL.",
  "grup": "Lipoprotein lipase & lipolisis",
  "bahas": "Slide: insulin menurunkan cAMP sehingga menghambat HSL; hormon kontra-insulin menaikkan cAMP → protein kinase → HSL aktif. Pada DM tipe 1 insulin tidak ada (dan glukagon relatif tinggi), jadi rem lipolisis lepas → FFA membanjiri plasma, menjadi bahan perlemakan hati tipe 1 dan ketogenesis.",
  "diskriminator": "**hilangnya insulin** = hilangnya rem HSL.",
  "level": "hard"
 }
];
