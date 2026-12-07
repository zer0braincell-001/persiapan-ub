/* Bank soal Blok 1.3 — MATERI DOSEN: Metabolisme Vitamin dan Mineral (Danus Hermawan, Departemen Biokimia FK UNS),
   tiga berkas PDF: Vitamin Larut Lemak (50 hlm), Metabolisme Molekular Vitamin Larut Air dan Gangguannya 1-2 (63 hlm),
   Metabolisme Mineral (77 hlm; tidak mencantumkan nama dosen, naskah UB menyebutnya kuliah dr. Danus).
   Bukan naskah asli; kunci dari analisis berkas. Butir UB asli ditandai [UB asli · UB 1.3 #n] (#17, 18, 21, 22, 25, 82, 88).
   Ditandai **Catatan:** penglihatan = retinol (literatur: retinal); Zn 'komponen' RBP; toksisitas A 'tekanan CSS turun';
   kalsitriol 'ekskresi Ca di ginjal'; FAD untuk 'glutation peroksidase' (seharusnya reduktase); 'burning food syndrome';
   PLP 'difosforilasi oleh oksidase'; sianokobalamin 'disintesis flora usus'; GSSG 'dibentuk glutation reduktase';
   absorpsi besi 'di lambung'; 'hipofosfaturia' pada rakhitis hipofosfatemik; opsi kembar UB #21, opsi 'fumarat' UB #82.
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-vitmin"] = [
 {
  "n": 1,
  "modul": "Biokimia · Vit larut lemak: Sifat umum & vitamin A",
  "q": "Vitamin larut lemak (A, D, E, K) dari usus masuk ke sirkulasi terutama melalui jalur…",
  "opsi": [
   "Sistem limfe, terbawa di dalam kilomikron",
   "Vena porta, terikat albumin menuju hati",
   "Kapiler vili lalu vena porta tanpa pembawa",
   "Kotransporter natrium di ileum lalu vena porta",
   "Sekresi empedu lalu siklus enterohepatik"
  ],
  "kunciIndex": 0,
  "kunci": "Sistem limfe, terbawa di dalam kilomikron",
  "rationale": "Slide Sifat Umum: vitamin larut lemak **diabsorpsi melalui sistem limfe** (ikut misel → kilomikron). Jalur vena porta adalah jalur vitamin larut air; satu-satunya pengecualian di kuliah adalah menadion (K3) yang larut air dan dapat langsung ke vena porta.  —  **Diskriminator:** larut lemak → misel → kilomikron → **limfe**; larut air → **vena porta**.",
  "grup": "Vit larut lemak: Sifat umum & vitamin A",
  "bahas": "Slide Sifat Umum: vitamin larut lemak **diabsorpsi melalui sistem limfe** (ikut misel → kilomikron). Jalur vena porta adalah jalur vitamin larut air; satu-satunya pengecualian di kuliah adalah menadion (K3) yang larut air dan dapat langsung ke vena porta.",
  "diskriminator": "larut lemak → misel → kilomikron → **limfe**; larut air → **vena porta**.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Biokimia · Vit larut lemak: Sifat umum & vitamin A",
  "q": "Menurut kuliah, ciri berikut membedakan vitamin larut lemak dari vitamin larut air…",
  "opsi": [
   "Kelebihannya cepat dibuang melalui urin sehingga jarang toksik",
   "Gejala defisiensinya berkembang lambat karena ada simpanan",
   "Fungsi utamanya sebagai koenzim reaksi metabolisme energi",
   "Harus tersedia dalam makanan setiap hari karena tak disimpan",
   "Molekulnya mengandung nitrogen dan sulfur selain C, H, O"
  ],
  "kunciIndex": 1,
  "kunci": "Gejala defisiensinya berkembang lambat karena ada simpanan",
  "rationale": "Slide Sifat Umum: vitamin larut lemak disimpan, dikeluarkan sedikit lewat empedu, **gejala defisiensi berkembang lambat**, tidak selalu perlu ada di diet harian, dan **hanya mengandung C, H, O**. Ekskresi urin, fungsi koenzim, dan keharusan asupan harian adalah ciri vitamin larut air (slide Kepentingan Biomedis). Unsur N dan S justru dimiliki vitamin B (mis. cincin tiazol tiamin).  —  **Diskriminator:** ada simpanan → defisiensi lambat, kelebihan bisa toksik = **larut lemak**; tanpa simpanan → keluar urin, perlu tiap hari = **larut air**.",
  "grup": "Vit larut lemak: Sifat umum & vitamin A",
  "bahas": "Slide Sifat Umum: vitamin larut lemak disimpan, dikeluarkan sedikit lewat empedu, **gejala defisiensi berkembang lambat**, tidak selalu perlu ada di diet harian, dan **hanya mengandung C, H, O**. Ekskresi urin, fungsi koenzim, dan keharusan asupan harian adalah ciri vitamin larut air (slide Kepentingan Biomedis). Unsur N dan S justru dimiliki vitamin B (mis. cincin tiazol tiamin).",
  "diskriminator": "ada simpanan → defisiensi lambat, kelebihan bisa toksik = **larut lemak**; tanpa simpanan → keluar urin, perlu tiap hari = **larut air**.",
  "level": "medium"
 },
 {
  "n": 3,
  "modul": "Biokimia · Vit larut lemak: Sifat umum & vitamin A",
  "q": "Menurut tahapan defisiensi vitamin (Pietrzik, 1985), tanda paling awal ketika simpanan vitamin tubuh mulai berkurang adalah…",
  "opsi": [
   "Aktivitas enzim yang bergantung pada vitamin itu menurun nyata",
   "Muncul gejala klinis klasik penyakit defisiensi vitamin tersebut",
   "Ekskresi vitamin di urin turun, kadar darah masih normal",
   "Terjadi kelainan morfologi sel yang masih dapat pulih kembali",
   "Kadar vitamin di darah dan jaringan turun bersama metabolitnya"
  ],
  "kunciIndex": 2,
  "kunci": "Ekskresi vitamin di urin turun, kadar darah masih normal",
  "rationale": "Slide Tahapan Defisiensi: **tahap 1** = simpanan terkuras, **penurunan ekskresi urin sering tanda pertama**, kadar darah masih dipertahankan homeostasis. Kadar darah/jaringan turun = tahap 2; aktivitas enzim turun + gejala subklinis = tahap 3; kelainan morfologi reversibel = tahap 4; gejala klinis klasik = tahap 5; ireversibel = tahap 6.  —  **Diskriminator:** urutan Pietrzik: urin turun → darah turun → enzim turun → morfologi (reversibel) → klinis → ireversibel.",
  "grup": "Vit larut lemak: Sifat umum & vitamin A",
  "bahas": "Slide Tahapan Defisiensi: **tahap 1** = simpanan terkuras, **penurunan ekskresi urin sering tanda pertama**, kadar darah masih dipertahankan homeostasis. Kadar darah/jaringan turun = tahap 2; aktivitas enzim turun + gejala subklinis = tahap 3; kelainan morfologi reversibel = tahap 4; gejala klinis klasik = tahap 5; ireversibel = tahap 6.",
  "diskriminator": "urutan Pietrzik: urin turun → darah turun → enzim turun → morfologi (reversibel) → klinis → ireversibel.",
  "level": "medium"
 },
 {
  "n": 4,
  "modul": "Biokimia · Vit larut lemak: Sifat umum & vitamin A",
  "q": "Provitamin A yang paling banyak dijumpai dan secara teoretis menghasilkan dua molekul retinol adalah…",
  "opsi": [
   "α-karoten",
   "γ-karoten",
   "Kriptosantin",
   "β-karoten",
   "Asam retinoat"
  ],
  "kunciIndex": 3,
  "kunci": "β-karoten",
  "rationale": "Slide Sifat Vitamin A (1): **β-karoten = dua molekul retinol saling berikatan**, paling banyak dijumpai; α- dan γ-karoten hanya setara satu molekul retinol. Asam retinoat bukan provitamin, melainkan bentuk aktif vitamin A. **Catatan:** slide menulis vitamin A disintesis dari provitamin di dinding usus (binatang) dan hepar (manusia); literatur baku (Harper) menyebut pemecahan β-karoten pada manusia terutama di mukosa usus.  —  **Diskriminator:** β = simetris, dipotong di tengah → **2 retinol**; α/γ → 1 retinol.",
  "grup": "Vit larut lemak: Sifat umum & vitamin A",
  "bahas": "Slide Sifat Vitamin A (1): **β-karoten = dua molekul retinol saling berikatan**, paling banyak dijumpai; α- dan γ-karoten hanya setara satu molekul retinol. Asam retinoat bukan provitamin, melainkan bentuk aktif vitamin A. **Catatan:** slide menulis vitamin A disintesis dari provitamin di dinding usus (binatang) dan hepar (manusia); literatur baku (Harper) menyebut pemecahan β-karoten pada manusia terutama di mukosa usus.",
  "diskriminator": "β = simetris, dipotong di tengah → **2 retinol**; α/γ → 1 retinol.",
  "level": "easy"
 },
 {
  "n": 5,
  "modul": "Biokimia · Vit larut lemak: Sifat umum & vitamin A",
  "q": "Vitamin A disimpan di hepar dalam bentuk…",
  "opsi": [
   "Asam retinoat bebas di sel Kupffer sinusoid hepar",
   "Retinal terikat opsin di hepatosit zona periportal",
   "Retinol terikat RBP di sel endotel sinusoid hepar",
   "β-karoten utuh di vakuola lemak sel hepatosit",
   "Retinil palmitat di hepatosit dan sel stelata"
  ],
  "kunciIndex": 4,
  "kunci": "Retinil palmitat di hepatosit dan sel stelata",
  "rationale": "Slide Sifat Vitamin A (2): vitamin A disimpan di hepar sebagai **ester retinil palmitat** di hepatosit dan **sel stelata**. RBP adalah protein pengangkut retinol ke plasma, bukan bentuk simpanan; asam retinoat tidak disimpan.  —  **Diskriminator:** simpanan = **ester** (retinil palmitat); angkut ke plasma = **RBP**.",
  "grup": "Vit larut lemak: Sifat umum & vitamin A",
  "bahas": "Slide Sifat Vitamin A (2): vitamin A disimpan di hepar sebagai **ester retinil palmitat** di hepatosit dan **sel stelata**. RBP adalah protein pengangkut retinol ke plasma, bukan bentuk simpanan; asam retinoat tidak disimpan.",
  "diskriminator": "simpanan = **ester** (retinil palmitat); angkut ke plasma = **RBP**.",
  "level": "easy"
 },
 {
  "n": 6,
  "modul": "Biokimia · Vit larut lemak: Sifat umum & vitamin A",
  "q": "Di sel target, bentuk vitamin A mana yang terbentuk secara ireversibel sehingga tidak dapat direduksi kembali menjadi retinal maupun retinol?",
  "opsi": [
   "Retinal",
   "Retinil palmitat",
   "11-cis-retinal",
   "Asam retinoat",
   "β-karoten"
  ],
  "kunciIndex": 3,
  "kunci": "Asam retinoat",
  "rationale": "Slide Sifat Vitamin A (3): retinol ⇄ retinal (retinal dapat direduksi kembali), tetapi retinal → **asam retinoat tidak dapat direduksi kembali**. Karena itu asam retinoat tidak bisa menggantikan fungsi retinol/retinal (penglihatan, reproduksi).  —  **Diskriminator:** alkohol ⇄ aldehid dua arah; aldehid → **asam** satu arah.",
  "grup": "Vit larut lemak: Sifat umum & vitamin A",
  "bahas": "Slide Sifat Vitamin A (3): retinol ⇄ retinal (retinal dapat direduksi kembali), tetapi retinal → **asam retinoat tidak dapat direduksi kembali**. Karena itu asam retinoat tidak bisa menggantikan fungsi retinol/retinal (penglihatan, reproduksi).",
  "diskriminator": "alkohol ⇄ aldehid dua arah; aldehid → **asam** satu arah.",
  "level": "medium"
 },
 {
  "n": 7,
  "modul": "Biokimia · Vit larut lemak: Sifat umum & vitamin A",
  "q": "Kuliah memasangkan tiap fungsi vitamin A dengan bentuk kimianya. Fungsi yang dijalankan oleh asam retinoat adalah…",
  "opsi": [
   "Penglihatan dalam cahaya redup",
   "Reproduksi (spermatogenesis dan kehamilan)",
   "Imunitas tubuh terhadap infeksi",
   "Antioksidan pencegah kanker",
   "Pertumbuhan dan diferensiasi sel"
  ],
  "kunciIndex": 4,
  "kunci": "Pertumbuhan dan diferensiasi sel",
  "rationale": "Slide Fungsi Vitamin A: penglihatan (retinol), imunitas (retinol), **pertumbuhan sel (asam retinoat)**, reproduksi (retinol dan retinal), pencegahan kanker/jantung (retinoid, karoten sebagai antioksidan). **Catatan:** slide menulis penglihatan = retinol; literatur baku (Harper) menyebut kromofor rodopsin adalah **11-cis-retinal**, jadi untuk penglihatan bentuk aldehidlah yang bekerja.  —  **Diskriminator:** asam retinoat = hormon-like, bekerja pada **gen** → pertumbuhan/diferensiasi.",
  "grup": "Vit larut lemak: Sifat umum & vitamin A",
  "bahas": "Slide Fungsi Vitamin A: penglihatan (retinol), imunitas (retinol), **pertumbuhan sel (asam retinoat)**, reproduksi (retinol dan retinal), pencegahan kanker/jantung (retinoid, karoten sebagai antioksidan). **Catatan:** slide menulis penglihatan = retinol; literatur baku (Harper) menyebut kromofor rodopsin adalah **11-cis-retinal**, jadi untuk penglihatan bentuk aldehidlah yang bekerja.",
  "diskriminator": "asam retinoat = hormon-like, bekerja pada **gen** → pertumbuhan/diferensiasi.",
  "level": "medium"
 },
 {
  "n": 8,
  "modul": "Biokimia · Vit larut lemak: Sifat umum & vitamin A",
  "q": "Anak 7 tahun dengan kadar zink serum rendah mengeluh sulit melihat saat senja. Asupan hati dan sayur berwarna cukup, cadangan vitamin A hepar normal, tetapi retinol plasma rendah. Penjelasan paling tepat adalah…",
  "opsi": [
   "Pembentukan RBP pengangkut retinol dari hepar ke plasma terganggu",
   "Pemecahan β-karoten menjadi retinal di mukosa usus terhambat total",
   "Asam retinoat yang terbentuk tidak dapat direduksi menjadi retinol",
   "Penyimpanan ester retinil di sel stelata hepar gagal berlangsung",
   "Absorpsi vitamin A ke pembuluh limfe usus tertutup oleh zink"
  ],
  "kunciIndex": 0,
  "kunci": "Pembentukan RBP pengangkut retinol dari hepar ke plasma terganggu",
  "rationale": "Slide Defisiensi Vitamin A: salah satu penyebab defisiensi adalah **defisiensi zink, terkait RBP (retinol binding protein) yang mengangkut retinol dari hepar ke plasma**; slide Zink: Zn diperlukan untuk mobilisasi vitamin A dari hepar. Cadangan hepar yang normal menyingkirkan gangguan absorpsi, konversi provitamin, maupun penyimpanan. **Catatan:** slide menulis zink 'merupakan komponen RBP'; literatur menyebut zink diperlukan untuk sintesis/mobilisasi RBP, bukan komponen strukturalnya.  —  **Diskriminator:** simpanan cukup + plasma rendah = masalah **pengangkutan keluar hepar** (RBP, butuh Zn).",
  "grup": "Vit larut lemak: Sifat umum & vitamin A",
  "bahas": "Slide Defisiensi Vitamin A: salah satu penyebab defisiensi adalah **defisiensi zink, terkait RBP (retinol binding protein) yang mengangkut retinol dari hepar ke plasma**; slide Zink: Zn diperlukan untuk mobilisasi vitamin A dari hepar. Cadangan hepar yang normal menyingkirkan gangguan absorpsi, konversi provitamin, maupun penyimpanan. **Catatan:** slide menulis zink 'merupakan komponen RBP'; literatur menyebut zink diperlukan untuk sintesis/mobilisasi RBP, bukan komponen strukturalnya.",
  "diskriminator": "simpanan cukup + plasma rendah = masalah **pengangkutan keluar hepar** (RBP, butuh Zn).",
  "level": "hard"
 },
 {
  "n": 9,
  "modul": "Biokimia · Vit larut lemak: Sifat umum & vitamin A",
  "q": "Mengapa konsumsi karoten dalam jumlah besar tidak menimbulkan toksisitas seperti vitamin A dosis tinggi?",
  "opsi": [
   "Karoten dibuang utuh melalui urin sebelum sempat diubah di hepar",
   "Absorpsinya turun dan sebagian tak diubah, disimpan di lemak",
   "Seluruh karoten diubah menjadi asam retinoat yang tidak disimpan",
   "Hepar menolak menyimpan karoten sehingga semuanya keluar ke empedu",
   "Karoten terikat erat pada RBP sehingga tidak dapat memasuki sel"
  ],
  "kunciIndex": 1,
  "kunci": "Absorpsinya turun dan sebagian tak diubah, disimpan di lemak",
  "rationale": "Slide Kelebihan Vitamin A: karoten **tidak toksik** karena absorpsinya menurun bila konsumsi tinggi, dan sebagian tidak diubah menjadi vitamin A sehingga **disimpan di jaringan lemak** (kulit dapat menguning). Vitamin A preformasi dosis tinggi terus-menerus justru toksik, per oral maupun parenteral.  —  **Diskriminator:** provitamin dibatasi di tahap **konversi/absorpsi**; vitamin A preformasi tidak punya rem itu.",
  "grup": "Vit larut lemak: Sifat umum & vitamin A",
  "bahas": "Slide Kelebihan Vitamin A: karoten **tidak toksik** karena absorpsinya menurun bila konsumsi tinggi, dan sebagian tidak diubah menjadi vitamin A sehingga **disimpan di jaringan lemak** (kulit dapat menguning). Vitamin A preformasi dosis tinggi terus-menerus justru toksik, per oral maupun parenteral.",
  "diskriminator": "provitamin dibatasi di tahap **konversi/absorpsi**; vitamin A preformasi tidak punya rem itu.",
  "level": "medium"
 },
 {
  "n": 10,
  "modul": "Biokimia · Vit larut lemak: Sifat umum & vitamin A",
  "q": "Wanita 30 tahun minum suplemen vitamin dosis tinggi bertahun-tahun. Keluhan: sakit kepala, mual, hepatomegali, kulit kering bersisik, rambut rontok, nyeri tulang dan sendi, serta menstruasi berhenti. Kelainan yang paling sesuai adalah…",
  "opsi": [
   "Hipervitaminosis D",
   "Kelebihan vitamin E",
   "Hipervitaminosis A",
   "Kelebihan menadion (K3)",
   "Hipervitaminosis C"
  ],
  "kunciIndex": 2,
  "kunci": "Hipervitaminosis A",
  "rationale": "Slide Gejala Kelebihan Vitamin A: SSP (sakit kepala, mual, ataksia, anoreksia), hati (hepatomegali, kolagen ↑, hiperlipidemia), tulang (nyeri, hiperkalsemia), kulit (kering, deskuamasi, **alopesia**), wanita (**menstruasi berhenti**). Hipervitaminosis D juga memberi hiperkalsemia tetapi ciri khasnya kalsifikasi ginjal/paru dan poliuria, tanpa alopesia/amenore. Kelebihan E hanya gangguan saluran cerna; menadion → hemolisis dan ikterus. **Catatan:** slide mengaitkan gejala SSP dengan 'penurunan tekanan cairan serebrospinal'; literatur baku menyebut hipervitaminosis A justru **meningkatkan** tekanan intrakranial (pseudotumor serebri).  —  **Diskriminator:** hiperkalsemia + **alopesia/amenore/hepatomegali** = A; hiperkalsemia + **kalsifikasi ginjal/paru** = D.",
  "grup": "Vit larut lemak: Sifat umum & vitamin A",
  "bahas": "Slide Gejala Kelebihan Vitamin A: SSP (sakit kepala, mual, ataksia, anoreksia), hati (hepatomegali, kolagen ↑, hiperlipidemia), tulang (nyeri, hiperkalsemia), kulit (kering, deskuamasi, **alopesia**), wanita (**menstruasi berhenti**). Hipervitaminosis D juga memberi hiperkalsemia tetapi ciri khasnya kalsifikasi ginjal/paru dan poliuria, tanpa alopesia/amenore. Kelebihan E hanya gangguan saluran cerna; menadion → hemolisis dan ikterus. **Catatan:** slide mengaitkan gejala SSP dengan 'penurunan tekanan cairan serebrospinal'; literatur baku menyebut hipervitaminosis A justru **meningkatkan** tekanan intrakranial (pseudotumor serebri).",
  "diskriminator": "hiperkalsemia + **alopesia/amenore/hepatomegali** = A; hiperkalsemia + **kalsifikasi ginjal/paru** = D.",
  "level": "hard"
 },
 {
  "n": 11,
  "modul": "Biokimia · Vit larut lemak: Vitamin D",
  "q": "Provitamin vitamin D3 yang diubah di kulit oleh sinar ultraviolet adalah…",
  "opsi": [
   "Ergosterol dari tanaman",
   "7-dehidrokolesterol",
   "Kolekalsiferol",
   "Lanosterol",
   "Kalsidiol"
  ],
  "kunciIndex": 1,
  "kunci": "7-dehidrokolesterol",
  "rationale": "Slide Metabolisme Vitamin D: **7-dehidrokolesterol → kolekalsiferol (D3) di kulit oleh sinar UV**; ergosterol (tanaman) → ergokalsiferol (D2). Kolekalsiferol adalah produknya, bukan provitaminnya.  —  **Diskriminator:** D**3** dari kolesterol (hewani, kulit); D**2** dari ergosterol (tanaman).",
  "grup": "Vit larut lemak: Vitamin D",
  "bahas": "Slide Metabolisme Vitamin D: **7-dehidrokolesterol → kolekalsiferol (D3) di kulit oleh sinar UV**; ergosterol (tanaman) → ergokalsiferol (D2). Kolekalsiferol adalah produknya, bukan provitaminnya.",
  "diskriminator": "D**3** dari kolesterol (hewani, kulit); D**2** dari ergosterol (tanaman).",
  "level": "easy"
 },
 {
  "n": 12,
  "modul": "Biokimia · Vit larut lemak: Vitamin D",
  "q": "Bentuk vitamin D yang paling banyak beredar di darah, dibentuk di hati, adalah…",
  "opsi": [
   "1,25-dihidroksikolekalsiferol, 1,25(OH)2D3",
   "Kolekalsiferol bebas yang terikat kilomikron",
   "25-hidroksikolekalsiferol, 25(OH)D3",
   "Ergokalsiferol (D2) hasil penyinaran tanaman",
   "7-dehidrokolesterol yang dilepas dari kulit"
  ],
  "kunciIndex": 2,
  "kunci": "25-hidroksikolekalsiferol, 25(OH)D3",
  "rationale": "Slide: vitamin D3 di **hati → 25(OH)D3**, ±5× lebih aktif, **paling banyak di darah**; di ginjal → 1,25(OH)2D3 (kalsitriol), ±10× lebih aktif, **paling poten**. Yang terbanyak beredar bukan yang paling poten.  —  **Diskriminator:** hati = 25 (**terbanyak** di darah); ginjal = 1,25 (**terpoten**).",
  "grup": "Vit larut lemak: Vitamin D",
  "bahas": "Slide: vitamin D3 di **hati → 25(OH)D3**, ±5× lebih aktif, **paling banyak di darah**; di ginjal → 1,25(OH)2D3 (kalsitriol), ±10× lebih aktif, **paling poten**. Yang terbanyak beredar bukan yang paling poten.",
  "diskriminator": "hati = 25 (**terbanyak** di darah); ginjal = 1,25 (**terpoten**).",
  "level": "medium"
 },
 {
  "n": 13,
  "modul": "Biokimia · Vit larut lemak: Vitamin D",
  "q": "Hidroksilasi akhir yang menghasilkan kalsitriol berlangsung di… dan sintesisnya diatur terutama oleh…",
  "opsi": [
   "Hati; kadar kalsium dan fosfat serum melalui PTH",
   "Kulit; intensitas sinar UV yang mengenai epidermis",
   "Ginjal; kadar laktosa dan protein di lumen usus",
   "Ginjal; kadar kalsium dan fosfat serum melalui PTH",
   "Usus halus; kalsitonin yang dilepas saat Ca tinggi"
  ],
  "kunciIndex": 3,
  "kunci": "Ginjal; kadar kalsium dan fosfat serum melalui PTH",
  "rationale": "Slide Metabolisme Vitamin D: kalsitriol (1,25(OH)2D3) dibentuk di **ginjal**; sintesisnya **diatur kadar kalsium dan fosfat serum**, dengan kalsium dipengaruhi **PTH**. Hati hanya melakukan hidroksilasi C25; UV bekerja di tahap kulit.  —  **Diskriminator:** C25 = hati (tidak ketat diatur); C1 = **ginjal** (diatur Ca/P lewat PTH).",
  "grup": "Vit larut lemak: Vitamin D",
  "bahas": "Slide Metabolisme Vitamin D: kalsitriol (1,25(OH)2D3) dibentuk di **ginjal**; sintesisnya **diatur kadar kalsium dan fosfat serum**, dengan kalsium dipengaruhi **PTH**. Hati hanya melakukan hidroksilasi C25; UV bekerja di tahap kulit.",
  "diskriminator": "C25 = hati (tidak ketat diatur); C1 = **ginjal** (diatur Ca/P lewat PTH).",
  "level": "medium"
 },
 {
  "n": 14,
  "modul": "Biokimia · Vit larut lemak: Vitamin D",
  "q": "Efek kalsitriol yang paling langsung menaikkan kadar kalsium darah adalah…",
  "opsi": [
   "Menghambat pelepasan kalsium dari permukaan tulang",
   "Menurunkan absorpsi fosfat di usus halus bagian atas",
   "Merangsang sekresi kalsitonin dari sel C tiroid",
   "Mengikat kalsium plasma pada albumin agar tak hilang",
   "Meningkatkan absorpsi aktif kalsium di usus halus"
  ],
  "kunciIndex": 4,
  "kunci": "Meningkatkan absorpsi aktif kalsium di usus halus",
  "rationale": "Slide Metabolisme Vitamin D: kalsitriol **di usus halus meningkatkan absorpsi kalsium dan fosfor**, di tulang meningkatkan mobilisasinya (bersama PTH melepas Ca dari tulang). Jadi menghambat pelepasan tulang dan menurunkan absorpsi fosfat terbalik arahnya. **Catatan:** slide Fungsi Vitamin D menulis 'meningkatkan absorpsi aktif **vit D** di usus' (maksudnya kalsium) dan 'merangsang **ekskresi** kalsium dan fosfat di ginjal'; literatur baku menyebut kalsitriol justru meningkatkan **reabsorpsi** kalsium di tubulus. Bagian itu tidak dijadikan kunci.  —  **Diskriminator:** kalsitriol = hormon **penaik** Ca dan P: usus ↑ serap, tulang ↑ mobilisasi.",
  "grup": "Vit larut lemak: Vitamin D",
  "bahas": "Slide Metabolisme Vitamin D: kalsitriol **di usus halus meningkatkan absorpsi kalsium dan fosfor**, di tulang meningkatkan mobilisasinya (bersama PTH melepas Ca dari tulang). Jadi menghambat pelepasan tulang dan menurunkan absorpsi fosfat terbalik arahnya. **Catatan:** slide Fungsi Vitamin D menulis 'meningkatkan absorpsi aktif **vit D** di usus' (maksudnya kalsium) dan 'merangsang **ekskresi** kalsium dan fosfat di ginjal'; literatur baku menyebut kalsitriol justru meningkatkan **reabsorpsi** kalsium di tubulus. Bagian itu tidak dijadikan kunci.",
  "diskriminator": "kalsitriol = hormon **penaik** Ca dan P: usus ↑ serap, tulang ↑ mobilisasi.",
  "level": "medium"
 },
 {
  "n": 15,
  "modul": "Biokimia · Vit larut lemak: Vitamin D",
  "q": "Defisiensi vitamin D pada anak menyebabkan… sedangkan pada dewasa menyebabkan…",
  "opsi": [
   "Rakhitis; osteomalasia",
   "Osteomalasia; rakhitis",
   "Skorbut; osteoporosis",
   "Rakhitis; kalsifikasi ginjal",
   "Tetani; hiperkalsemia"
  ],
  "kunciIndex": 0,
  "kunci": "Rakhitis; osteomalasia",
  "rationale": "Slide Defisiensi Vitamin D: anak → **rakhitis**; dewasa → **osteomalasia** (dan osteoporosis), akibat pelunakan tulang karena kekurangan kalsium dan fosfat. Kalsifikasi ginjal dan hiperkalsemia adalah tanda kelebihan; skorbut adalah defisiensi vitamin C.  —  **Diskriminator:** lempeng epifisis masih terbuka (anak) = **rakhitis**; sudah menutup (dewasa) = **osteomalasia**.",
  "grup": "Vit larut lemak: Vitamin D",
  "bahas": "Slide Defisiensi Vitamin D: anak → **rakhitis**; dewasa → **osteomalasia** (dan osteoporosis), akibat pelunakan tulang karena kekurangan kalsium dan fosfat. Kalsifikasi ginjal dan hiperkalsemia adalah tanda kelebihan; skorbut adalah defisiensi vitamin C.",
  "diskriminator": "lempeng epifisis masih terbuka (anak) = **rakhitis**; sudah menutup (dewasa) = **osteomalasia**.",
  "level": "easy"
 },
 {
  "n": 16,
  "modul": "Biokimia · Vit larut lemak: Vitamin D",
  "q": "Bayi diberi suplemen vitamin D dosis sangat tinggi selama berminggu-minggu. Ia muntah, banyak berkemih, gagal tumbuh, dan USG menunjukkan kalsifikasi ginjal. Mekanisme yang mendasari adalah…",
  "opsi": [
   "Kalsitriol berlebih menekan absorpsi kalsium sehingga tulang menjadi lunak",
   "Vitamin D utuh diekskresi ginjal dan langsung mengendap di tubulus",
   "Kelebihan vitamin D menurunkan fosfat serum sehingga terjadi rakhitis",
   "Kelebihan vitamin D menghambat PTH sehingga kalsium tulang tertahan",
   "Kalsitriol berlebih menaikkan kalsium darah sehingga mengendap di jaringan"
  ],
  "kunciIndex": 4,
  "kunci": "Kalsitriol berlebih menaikkan kalsium darah sehingga mengendap di jaringan",
  "rationale": "Slide Kelebihan Vitamin D: **kalsifikasi berlebihan pada tulang dan jaringan (ginjal, paru)**; pada bayi gangguan saluran cerna, kerapuhan tulang, gangguan pertumbuhan, keterlambatan mental; juga mual, muntah, pengeluaran urin berlebih. Dasarnya efek kalsitriol menaikkan Ca (dan P) darah sampai produk Ca × P mengendap di jaringan lunak.  —  **Diskriminator:** keracunan D = **hiperkalsemia → kalsifikasi metastatik** (ginjal, paru).",
  "grup": "Vit larut lemak: Vitamin D",
  "bahas": "Slide Kelebihan Vitamin D: **kalsifikasi berlebihan pada tulang dan jaringan (ginjal, paru)**; pada bayi gangguan saluran cerna, kerapuhan tulang, gangguan pertumbuhan, keterlambatan mental; juga mual, muntah, pengeluaran urin berlebih. Dasarnya efek kalsitriol menaikkan Ca (dan P) darah sampai produk Ca × P mengendap di jaringan lunak.",
  "diskriminator": "keracunan D = **hiperkalsemia → kalsifikasi metastatik** (ginjal, paru).",
  "level": "hard"
 },
 {
  "n": 17,
  "modul": "Biokimia · Vit larut lemak: Vitamin E & K",
  "q": "Tokoferol dengan aktivitas biologik tertinggi adalah…",
  "opsi": [
   "α-tokoferol, gugus metil di posisi 5,7,8",
   "γ-tokoferol, gugus metil di posisi 7,8",
   "δ-tokoferol, gugus metil hanya di posisi 8",
   "β-tokoferol, gugus metil di posisi 5,8",
   "ζ-tokoferol, gugus metil di posisi 5,7"
  ],
  "kunciIndex": 0,
  "kunci": "α-tokoferol, gugus metil di posisi 5,7,8",
  "rationale": "Slide Sifat Vitamin E: aktivitas biologik tertinggi = **α-tokoferol** karena strukturnya **paling banyak gugus metil** (5,7,8-trimetil). β = 5,8; γ = 7,8; δ = 8; η = 7; ζ = 5,7.  —  **Diskriminator:** makin banyak metil di cincin kromanol → makin aktif; α punya **tiga**.",
  "grup": "Vit larut lemak: Vitamin E & K",
  "bahas": "Slide Sifat Vitamin E: aktivitas biologik tertinggi = **α-tokoferol** karena strukturnya **paling banyak gugus metil** (5,7,8-trimetil). β = 5,8; γ = 7,8; δ = 8; η = 7; ζ = 5,7.",
  "diskriminator": "makin banyak metil di cincin kromanol → makin aktif; α punya **tiga**.",
  "level": "easy"
 },
 {
  "n": 18,
  "modul": "Biokimia · Vit larut lemak: Vitamin E & K",
  "q": "Setelah tokoferol diangkut kilomikron ke hati, bentuk yang dikemas ke VLDL untuk dilepas ke plasma adalah…, sedangkan sebagian besar … diekskresi ke empedu.",
  "opsi": [
   "γ-tokoferol; α-tokoferol ke empedu",
   "α-tokoferol; γ-tokoferol ke empedu",
   "δ-tokoferol; α-tokoferol ke empedu",
   "α-tokoferol; δ-tokoferol ke urin",
   "β-tokoferol; γ-tokoferol ke urin"
  ],
  "kunciIndex": 1,
  "kunci": "α-tokoferol; γ-tokoferol ke empedu",
  "rationale": "Slide Sifat Vitamin E: diabsorpsi di usus halus → limfe (kilomikron) → hati → **α-tokoferol dibawa VLDL ke plasma**, **sebagian besar γ-tokoferol diekskresi ke empedu**. Hati memilih bentuk alfa, itulah sebabnya α-tokoferol dominan di plasma.  —  **Diskriminator:** hati **menyaring**: α dipertahankan (VLDL), γ dibuang (empedu).",
  "grup": "Vit larut lemak: Vitamin E & K",
  "bahas": "Slide Sifat Vitamin E: diabsorpsi di usus halus → limfe (kilomikron) → hati → **α-tokoferol dibawa VLDL ke plasma**, **sebagian besar γ-tokoferol diekskresi ke empedu**. Hati memilih bentuk alfa, itulah sebabnya α-tokoferol dominan di plasma.",
  "diskriminator": "hati **menyaring**: α dipertahankan (VLDL), γ dibuang (empedu).",
  "level": "medium"
 },
 {
  "n": 19,
  "modul": "Biokimia · Vit larut lemak: Vitamin E & K",
  "q": "Selenium dapat menurunkan kebutuhan vitamin E. Penjelasan biokimia yang tepat adalah…",
  "opsi": [
   "Se mereduksi tokoferol teroksidasi kembali menjadi tokoferol aktif di membran",
   "Se mempercepat absorpsi vitamin E dengan menambah pembentukan kilomikron",
   "Se menyusun glutation peroksidase yang merusak peroksida yang sudah terbentuk",
   "Se menggantikan posisi tokoferol di dalam lapisan fosfolipid membran sel",
   "Se menyusun glutation reduktase yang mencegah terbentuknya peroksida lipid"
  ],
  "kunciIndex": 2,
  "kunci": "Se menyusun glutation peroksidase yang merusak peroksida yang sudah terbentuk",
  "rationale": "Slide Fungsi Vitamin E: vitamin E penghalang utama peroksidasi lipid, tetapi peroksida tetap ada yang terbentuk; **selenium konstituen glutation peroksidase, enzim perusak peroksida** sebelum merusak membran. Slide mineral (Hubungan dengan Vitamin E): vitamin E **mencegah pembentukan** hidroperoksida, Se terlibat dalam **pemecahan** peroksida. Tokoferol teroksidasi tidak direduksi kembali, melainkan dikonjugasi asam glukuronat → empedu. Glutation reduktase adalah enzim FAD, bukan selenoenzim.  —  **Diskriminator:** vitamin E = **mencegah** peroksida; Se (GSH-Px) = **membersihkan** peroksida yang lolos.",
  "grup": "Vit larut lemak: Vitamin E & K",
  "bahas": "Slide Fungsi Vitamin E: vitamin E penghalang utama peroksidasi lipid, tetapi peroksida tetap ada yang terbentuk; **selenium konstituen glutation peroksidase, enzim perusak peroksida** sebelum merusak membran. Slide mineral (Hubungan dengan Vitamin E): vitamin E **mencegah pembentukan** hidroperoksida, Se terlibat dalam **pemecahan** peroksida. Tokoferol teroksidasi tidak direduksi kembali, melainkan dikonjugasi asam glukuronat → empedu. Glutation reduktase adalah enzim FAD, bukan selenoenzim.",
  "diskriminator": "vitamin E = **mencegah** peroksida; Se (GSH-Px) = **membersihkan** peroksida yang lolos.",
  "level": "hard"
 },
 {
  "n": 20,
  "modul": "Biokimia · Vit larut lemak: Vitamin E & K",
  "q": "Bayi prematur usia 6 minggu dengan riwayat malabsorpsi lemak mengalami anemia; apusan darah menunjukkan hemolisis dengan skistosit. Vitamin yang paling mungkin kurang adalah…",
  "opsi": [
   "Vitamin K",
   "Vitamin B12",
   "Asam folat",
   "Vitamin E",
   "Vitamin C"
  ],
  "kunciIndex": 3,
  "kunci": "Vitamin E",
  "rationale": "Slide Defisiensi Vitamin E: disebabkan gangguan absorpsi lemak; **bayi baru lahir → anemia**; **hemolisis eritrosit**; sindrom neurologik. Slide gambar: anemia hemolitik/skistosit. Tanpa antioksidan, membran eritrosit mudah teroksidasi dan pecah. Defisiensi B12/folat memberi anemia megaloblastik, bukan hemolitik; defisiensi K memberi perdarahan.  —  **Diskriminator:** anemia **hemolitik** + malabsorpsi lemak = vitamin E (antioksidan membran).",
  "grup": "Vit larut lemak: Vitamin E & K",
  "bahas": "Slide Defisiensi Vitamin E: disebabkan gangguan absorpsi lemak; **bayi baru lahir → anemia**; **hemolisis eritrosit**; sindrom neurologik. Slide gambar: anemia hemolitik/skistosit. Tanpa antioksidan, membran eritrosit mudah teroksidasi dan pecah. Defisiensi B12/folat memberi anemia megaloblastik, bukan hemolitik; defisiensi K memberi perdarahan.",
  "diskriminator": "anemia **hemolitik** + malabsorpsi lemak = vitamin E (antioksidan membran).",
  "level": "hard"
 },
 {
  "n": 21,
  "modul": "Biokimia · Vit larut lemak: Vitamin E & K",
  "q": "Bentuk vitamin K yang disintesis oleh bakteri di saluran cerna adalah…",
  "opsi": [
   "K1 (filokinon)",
   "K3 (menadion)",
   "K2 (menakuinon)",
   "Menadiol diasetat",
   "Tokotrienol"
  ],
  "kunciIndex": 2,
  "kunci": "K2 (menakuinon)",
  "rationale": "Slide Sifat Vitamin K: **K1 (filokinon) → tumbuhan hijau**; **K2 (menakuinon; slide menulis 'menakion') → disintesis bakteri saluran cerna**; K3 (menadion) → sintetik. Menadiol diasetat juga bentuk sintetik pada gambar struktur.  —  **Diskriminator:** K1 = **f**ilokinon = **f**lora hijau (tumbuhan); K2 = bakteri; K3 = sintetik (pabrik).",
  "grup": "Vit larut lemak: Vitamin E & K",
  "bahas": "Slide Sifat Vitamin K: **K1 (filokinon) → tumbuhan hijau**; **K2 (menakuinon; slide menulis 'menakion') → disintesis bakteri saluran cerna**; K3 (menadion) → sintetik. Menadiol diasetat juga bentuk sintetik pada gambar struktur.",
  "diskriminator": "K1 = **f**ilokinon = **f**lora hijau (tumbuhan); K2 = bakteri; K3 = sintetik (pabrik).",
  "level": "easy"
 },
 {
  "n": 22,
  "modul": "Biokimia · Vit larut lemak: Vitamin E & K",
  "q": "Vitamin K bekerja sebagai kofaktor enzim… yang mengubah…",
  "opsi": [
   "Dekarboksilase; γ-karboksiglutamat kembali menjadi glutamat",
   "Hidroksilase; residu prolin protein menjadi hidroksiprolin",
   "Transaminase; glutamat menjadi α-ketoglutarat di hepar",
   "Karboksilase; residu glutamat menjadi γ-karboksiglutamat",
   "Karboksilase; piruvat menjadi oksaloasetat di mitokondria"
  ],
  "kunciIndex": 3,
  "kunci": "Karboksilase; residu glutamat menjadi γ-karboksiglutamat",
  "rationale": "Slide Fungsi Vitamin K: kofaktor **enzim karboksilase → mengubah glu menjadi gla** (γ-karboksiglutamat); protein yang terbentuk disebut protein tergantung vitamin K/gla-protein (faktor II, VII, IX, X). Hidroksilasi prolin = vitamin C; transaminasi = B6; karboksilasi piruvat = biotin.  —  **Diskriminator:** tiga karboksilase/hidroksilase tetangga: glu → gla = **K**; prolin → hidroksiprolin = **C**; piruvat → OAA = **biotin**.",
  "grup": "Vit larut lemak: Vitamin E & K",
  "bahas": "Slide Fungsi Vitamin K: kofaktor **enzim karboksilase → mengubah glu menjadi gla** (γ-karboksiglutamat); protein yang terbentuk disebut protein tergantung vitamin K/gla-protein (faktor II, VII, IX, X). Hidroksilasi prolin = vitamin C; transaminasi = B6; karboksilasi piruvat = biotin.",
  "diskriminator": "tiga karboksilase/hidroksilase tetangga: glu → gla = **K**; prolin → hidroksiprolin = **C**; piruvat → OAA = **biotin**.",
  "level": "medium"
 },
 {
  "n": 23,
  "modul": "Biokimia · Vit larut lemak: Vitamin E & K",
  "q": "Pria 55 tahun dengan sirosis hepatis berat mengalami waktu protrombin memanjang. Setelah vitamin K diberikan parenteral beberapa hari, waktu protrombin tetap memanjang. Penjelasan yang paling tepat adalah…",
  "opsi": [
   "Vitamin K parenteral tetap memerlukan garam empedu agar dapat diserap",
   "Sirosis mempercepat ekskresi vitamin K melalui empedu ke dalam feses",
   "Faktor II, VII, IX, dan X pada dewasa dibentuk di limpa, bukan hepar",
   "Pemberian parenteral memicu hemolisis sehingga waktu protrombin memanjang",
   "Hepar yang rusak tidak mampu menyintesis protrombin walau kofaktor cukup"
  ],
  "kunciIndex": 4,
  "kunci": "Hepar yang rusak tidak mampu menyintesis protrombin walau kofaktor cukup",
  "rationale": "Slide Defisiensi Vitamin K: **pada kerusakan hepar berat (karsinoma, sirosis) defisiensi protrombin tidak dapat diperbaiki dengan pemberian vitamin K**, karena vitamin K hanya kofaktor; pabrik proteinnya (hepatosit) rusak. Jalur parenteral memintas kebutuhan garam empedu. Hemolisis adalah efek kelebihan menadion, tidak memperpanjang PT.  —  **Diskriminator:** PT membaik dengan vitamin K → masalah **kofaktor**; tidak membaik → masalah **pabrik** (hepar).",
  "grup": "Vit larut lemak: Vitamin E & K",
  "bahas": "Slide Defisiensi Vitamin K: **pada kerusakan hepar berat (karsinoma, sirosis) defisiensi protrombin tidak dapat diperbaiki dengan pemberian vitamin K**, karena vitamin K hanya kofaktor; pabrik proteinnya (hepatosit) rusak. Jalur parenteral memintas kebutuhan garam empedu. Hemolisis adalah efek kelebihan menadion, tidak memperpanjang PT.",
  "diskriminator": "PT membaik dengan vitamin K → masalah **kofaktor**; tidak membaik → masalah **pabrik** (hepar).",
  "level": "hard"
 },
 {
  "n": 24,
  "modul": "Biokimia · Vit larut lemak: Vitamin E & K",
  "q": "Bayi baru lahir rutin diberi injeksi vitamin K karena rentan penyakit hemoragik. Alasan yang disebut kuliah adalah…",
  "opsi": [
   "Plasenta tidak meneruskan vitamin K ke janin secara efisien",
   "ASI sama sekali tidak mengandung lemak pembawa vitamin K",
   "Hepar bayi belum mampu menyintesis protein tergantung vitamin K",
   "Bayi kekurangan garam empedu sehingga menadion tak terserap",
   "Albumin bayi rendah sehingga vitamin K cepat keluar lewat urin"
  ],
  "kunciIndex": 0,
  "kunci": "Plasenta tidak meneruskan vitamin K ke janin secara efisien",
  "rationale": "Slide Defisiensi Vitamin K: **bayi baru lahir → penyakit hemoragik karena plasenta tidak meneruskan vitamin K secara efisien**. Ditambah (literatur) usus neonatus masih steril sehingga K2 dari bakteri belum tersedia. Menadion justru larut air dan tidak butuh garam empedu.  —  **Diskriminator:** neonatus: simpanan dari plasenta minim + flora usus belum ada → **profilaksis vitamin K**.",
  "grup": "Vit larut lemak: Vitamin E & K",
  "bahas": "Slide Defisiensi Vitamin K: **bayi baru lahir → penyakit hemoragik karena plasenta tidak meneruskan vitamin K secara efisien**. Ditambah (literatur) usus neonatus masih steril sehingga K2 dari bakteri belum tersedia. Menadion justru larut air dan tidak butuh garam empedu.",
  "diskriminator": "neonatus: simpanan dari plasenta minim + flora usus belum ada → **profilaksis vitamin K**.",
  "level": "medium"
 },
 {
  "n": 25,
  "modul": "Biokimia · Vit larut lemak: Vitamin E & K",
  "q": "Pemberian menadion (vitamin K3) dosis berlebihan pada neonatus dapat menimbulkan…",
  "opsi": [
   "Kalsifikasi ginjal dan paru disertai hiperkalsemia",
   "Hemolisis, hiperbilirubinemia, dan kerusakan otak",
   "Pembesaran kepala, hidrosefalus, dan mudah rewel",
   "Perdarahan spontan dengan waktu protrombin memanjang",
   "Gangguan saluran cerna ringan tanpa efek sistemik"
  ],
  "kunciIndex": 1,
  "kunci": "Hemolisis, hiperbilirubinemia, dan kerusakan otak",
  "rationale": "Slide Kelebihan Vitamin K: terjadi bila diberikan berlebihan **berupa menadion**; gejala **hemolisis, jaundice/hiperbilirubinemia, kerusakan otak**. Kalsifikasi = kelebihan D; hidrosefalus bayi = kelebihan A; gangguan cerna saja = kelebihan E; perdarahan = defisiensi K.  —  **Diskriminator:** kelebihan pada bayi: A → **kepala membesar**; D → **kalsifikasi**; K3 → **hemolisis + ikterus**.",
  "grup": "Vit larut lemak: Vitamin E & K",
  "bahas": "Slide Kelebihan Vitamin K: terjadi bila diberikan berlebihan **berupa menadion**; gejala **hemolisis, jaundice/hiperbilirubinemia, kerusakan otak**. Kalsifikasi = kelebihan D; hidrosefalus bayi = kelebihan A; gangguan cerna saja = kelebihan E; perdarahan = defisiensi K.",
  "diskriminator": "kelebihan pada bayi: A → **kepala membesar**; D → **kalsifikasi**; K3 → **hemolisis + ikterus**.",
  "level": "medium"
 },
 {
  "n": 26,
  "modul": "Biokimia · Vit larut lemak: Vitamin E & K",
  "q": "Penyebab tersering defisiensi vitamin K menurut kuliah adalah…",
  "opsi": [
   "Malabsorpsi lemak",
   "Diet rendah sayur hijau",
   "Kurang paparan sinar UV",
   "Asupan menadion oral",
   "Gastritis atrofik kronik"
  ],
  "kunciIndex": 0,
  "kunci": "Malabsorpsi lemak",
  "rationale": "Slide Sifat Vitamin K: **malabsorpsi lemak → penyebab tersering defisiensi vitamin K**. Slide penyebab lain: antibiotik jangka lama (flora usus mati), sumbatan saluran empedu, operasi usus besar, antikoagulan. Sinar UV terkait vitamin D; gastritis atrofik terkait B12.  —  **Diskriminator:** K alami butuh **garam empedu + lipid** untuk diserap → gangguan lemak = defisiensi K.",
  "grup": "Vit larut lemak: Vitamin E & K",
  "bahas": "Slide Sifat Vitamin K: **malabsorpsi lemak → penyebab tersering defisiensi vitamin K**. Slide penyebab lain: antibiotik jangka lama (flora usus mati), sumbatan saluran empedu, operasi usus besar, antikoagulan. Sinar UV terkait vitamin D; gastritis atrofik terkait B12.",
  "diskriminator": "K alami butuh **garam empedu + lipid** untuk diserap → gangguan lemak = defisiensi K.",
  "level": "easy"
 },
 {
  "n": 27,
  "modul": "Biokimia · Vit larut air: Pengantar & tiamin",
  "q": "Menurut kuliah, vitamin yang sebagian dipasok oleh mikroflora usus adalah…",
  "opsi": [
   "Vitamin D, niasin, dan tiamin",
   "Vitamin K, biotin, dan kobalamin",
   "Riboflavin, folat, dan vitamin C",
   "Vitamin A, vitamin E, dan piridoksin",
   "Asam pantotenat, tiamin, dan vitamin D"
  ],
  "kunciIndex": 1,
  "kunci": "Vitamin K, biotin, dan kobalamin",
  "rationale": "Slide Sumber Vitamin: sebagian endogen = **vitamin D** (kulit) dan **niasin** (dari triptofan); dari **mikroflora usus = vitamin K, biotin, kobalamin**; sisanya (A, tiamin, riboflavin, folat, pantotenat, C, E) dari diet.  —  **Diskriminator:** endogen ada dua macam: **disintesis tubuh** (D, niasin) vs **dibuat bakteri** (K, biotin, B12).",
  "grup": "Vit larut air: Pengantar & tiamin",
  "bahas": "Slide Sumber Vitamin: sebagian endogen = **vitamin D** (kulit) dan **niasin** (dari triptofan); dari **mikroflora usus = vitamin K, biotin, kobalamin**; sisanya (A, tiamin, riboflavin, folat, pantotenat, C, E) dari diet.",
  "diskriminator": "endogen ada dua macam: **disintesis tubuh** (D, niasin) vs **dibuat bakteri** (K, biotin, B12).",
  "level": "easy"
 },
 {
  "n": 28,
  "modul": "Biokimia · Vit larut air: Pengantar & tiamin",
  "q": "Ion yang diperlukan koenzim TPP (tiamin pirofosfat) untuk bekerja adalah…",
  "opsi": [
   "Fe2+",
   "Ca2+",
   "Mg2+",
   "Cl-",
   "Na+"
  ],
  "kunciIndex": 2,
  "kunci": "Mg2+",
  "rationale": "**[UB asli · UB 1.3 #22]** Slide tiamin: **untuk kerja koenzim, TPP membutuhkan ion Mg2+**. Kunci kating Mg2+ sesuai. Ion Cl- muncul di slide hanya sebagai saluran klorida yang diaktifkan TPP pada konduksi saraf, bukan kofaktornya.  —  **Diskriminator:** gugus **pirofosfat** (TPP, ATP) hampir selalu berpasangan dengan **Mg2+**.",
  "grup": "Vit larut air: Pengantar & tiamin",
  "bahas": "**[UB asli · UB 1.3 #22]** Slide tiamin: **untuk kerja koenzim, TPP membutuhkan ion Mg2+**. Kunci kating Mg2+ sesuai. Ion Cl- muncul di slide hanya sebagai saluran klorida yang diaktifkan TPP pada konduksi saraf, bukan kofaktornya.",
  "diskriminator": "gugus **pirofosfat** (TPP, ATP) hampir selalu berpasangan dengan **Mg2+**.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #22"
 },
 {
  "n": 29,
  "modul": "Biokimia · Vit larut air: Pengantar & tiamin",
  "q": "Vitamin larut air yang berfungsi sebagai koenzim enzim α-ketoglutarat dehidrogenase, bila kurang, menyebabkan penyakit…",
  "opsi": [
   "Anemia pernisiosa",
   "Skorbut",
   "Pellagra",
   "Beri-beri",
   "Kheilosis"
  ],
  "kunciIndex": 3,
  "kunci": "Beri-beri",
  "rationale": "**[UB asli · UB 1.3 #25]** Koenzim α-ketoglutarat dehidrogenase (siklus asam sitrat) adalah **TPP dari tiamin (B1)**; defisiensinya → **beri-beri**. Kunci kating sesuai. Pellagra = niasin (NAD juga dipakai enzim ini, tetapi sebagai akseptor elektron, bukan koenzim dekarboksilasi yang dimaksud slide); kheilosis = riboflavin; anemia pernisiosa = B12; skorbut = C.  —  **Diskriminator:** dekarboksilasi oksidatif asam α-keto (piruvat, α-KG, rantai cabang) = **TPP**.",
  "grup": "Vit larut air: Pengantar & tiamin",
  "bahas": "**[UB asli · UB 1.3 #25]** Koenzim α-ketoglutarat dehidrogenase (siklus asam sitrat) adalah **TPP dari tiamin (B1)**; defisiensinya → **beri-beri**. Kunci kating sesuai. Pellagra = niasin (NAD juga dipakai enzim ini, tetapi sebagai akseptor elektron, bukan koenzim dekarboksilasi yang dimaksud slide); kheilosis = riboflavin; anemia pernisiosa = B12; skorbut = C.",
  "diskriminator": "dekarboksilasi oksidatif asam α-keto (piruvat, α-KG, rantai cabang) = **TPP**.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #25"
 },
 {
  "n": 30,
  "modul": "Biokimia · Vit larut air: Pengantar & tiamin",
  "q": "Selain piruvat dehidrogenase dan α-ketoglutarat dehidrogenase, kompleks multi-enzim ketiga yang memakai TPP untuk dekarboksilasi oksidatif adalah…",
  "opsi": [
   "Suksinat dehidrogenase siklus asam sitrat",
   "Piruvat karboksilase pada glukoneogenesis",
   "Glukosa-6-fosfat dehidrogenase jalur pentosa",
   "Isositrat dehidrogenase siklus asam sitrat",
   "Dehidrogenase asam α-keto rantai cabang"
  ],
  "kunciIndex": 4,
  "kunci": "Dehidrogenase asam α-keto rantai cabang",
  "rationale": "Slide Vitamin B1: TPP koenzim untuk **3 multi-enzim kompleks**: piruvat DH, α-ketoglutarat DH, dan **dehidrogenase asam keto rantai cabang** (metabolisme leusin, isoleusin, valin). Isositrat DH memang melepas CO2 tetapi memakai NAD+, bukan TPP; suksinat DH memakai FAD; piruvat karboksilase memakai biotin.  —  **Diskriminator:** TPP = substrat **asam α-keto** yang dipotong CO2-nya; isositrat bukan asam α-keto.",
  "grup": "Vit larut air: Pengantar & tiamin",
  "bahas": "Slide Vitamin B1: TPP koenzim untuk **3 multi-enzim kompleks**: piruvat DH, α-ketoglutarat DH, dan **dehidrogenase asam keto rantai cabang** (metabolisme leusin, isoleusin, valin). Isositrat DH memang melepas CO2 tetapi memakai NAD+, bukan TPP; suksinat DH memakai FAD; piruvat karboksilase memakai biotin.",
  "diskriminator": "TPP = substrat **asam α-keto** yang dipotong CO2-nya; isositrat bukan asam α-keto.",
  "level": "medium"
 },
 {
  "n": 31,
  "modul": "Biokimia · Vit larut air: Pengantar & tiamin",
  "q": "Enzim jalur pentosa fosfat yang memerlukan TPP, dan aktivasinya in vitro di eritrosit dipakai sebagai indeks status nutrisi tiamin, adalah…",
  "opsi": [
   "Transaldolase",
   "Glukosa-6-fosfat dehidrogenase",
   "Glutation reduktase",
   "Transketolase",
   "6-fosfoglukonat dehidrogenase"
  ],
  "kunciIndex": 3,
  "kunci": "Transketolase",
  "rationale": "Slide: **TPP koenzim transketolase** dalam reaksi pentosa fosfat; slide Status Nutrisi Vitamin B1: **apo-transketolase eritrosit diaktivasi dengan penambahan TPP in vitro** → indeks status tiamin (makin besar kenaikan aktivitas, makin defisien). Transaldolase tidak butuh TPP. Glutation reduktase eritrosit dipakai untuk status riboflavin (literatur).  —  **Diskriminator:** trans-**keto**-lase = TPP (B1); trans-**aldo**-lase = tanpa koenzim vitamin.",
  "grup": "Vit larut air: Pengantar & tiamin",
  "bahas": "Slide: **TPP koenzim transketolase** dalam reaksi pentosa fosfat; slide Status Nutrisi Vitamin B1: **apo-transketolase eritrosit diaktivasi dengan penambahan TPP in vitro** → indeks status tiamin (makin besar kenaikan aktivitas, makin defisien). Transaldolase tidak butuh TPP. Glutation reduktase eritrosit dipakai untuk status riboflavin (literatur).",
  "diskriminator": "trans-**keto**-lase = TPP (B1); trans-**aldo**-lase = tanpa koenzim vitamin.",
  "level": "medium"
 },
 {
  "n": 32,
  "modul": "Biokimia · Vit larut air: Pengantar & tiamin",
  "q": "Pria 45 tahun peminum alkohol berat datang dengan kebingungan, jalan sempoyongan, dan gangguan gerak bola mata. Laktat dan piruvat darah meningkat. Defisiensi vitamin dan dasar asidosis laktatnya adalah…",
  "opsi": [
   "Niasin; NAD+ habis sehingga glikolisis terhenti sebelum membentuk piruvat",
   "Biotin; oksaloasetat tidak terbentuk sehingga laktat tidak dapat dioksidasi",
   "Piridoksin; transaminasi alanin terhambat sehingga laktat dan piruvat naik",
   "Kobalamin; metilmalonil-KoA menumpuk dan menghambat laktat dehidrogenase",
   "Tiamin; piruvat tidak dapat diubah menjadi asetil-KoA lalu dialihkan ke laktat"
  ],
  "kunciIndex": 4,
  "kunci": "Tiamin; piruvat tidak dapat diubah menjadi asetil-KoA lalu dialihkan ke laktat",
  "rationale": "Slide Efek Defisiensi Tiamin: (1) beri-beri, (2) **ensefalopati Wernicke dengan psikosis Korsakoff, diasosiasikan pemakaian alkohol**, (3) **asidosis laktat: tanpa TPP piruvat tidak bisa diubah menjadi asetil-KoA → laktat, piruvat darah meningkat**. Bila NAD+ habis, piruvat justru tidak menumpuk; trias klinis Wernicke pada pecandu alkohol menunjuk tiamin.  —  **Diskriminator:** alkoholik + bingung/ataksia/oftalmoplegia + **piruvat dan laktat naik** = blok **PDH** (TPP).",
  "grup": "Vit larut air: Pengantar & tiamin",
  "bahas": "Slide Efek Defisiensi Tiamin: (1) beri-beri, (2) **ensefalopati Wernicke dengan psikosis Korsakoff, diasosiasikan pemakaian alkohol**, (3) **asidosis laktat: tanpa TPP piruvat tidak bisa diubah menjadi asetil-KoA → laktat, piruvat darah meningkat**. Bila NAD+ habis, piruvat justru tidak menumpuk; trias klinis Wernicke pada pecandu alkohol menunjuk tiamin.",
  "diskriminator": "alkoholik + bingung/ataksia/oftalmoplegia + **piruvat dan laktat naik** = blok **PDH** (TPP).",
  "level": "hard"
 },
 {
  "n": 33,
  "modul": "Biokimia · Vit larut air: Pengantar & tiamin",
  "q": "Beri-beri basah dibedakan dari beri-beri kering oleh adanya…",
  "opsi": [
   "Udem, sesak napas, dan gagal jantung",
   "Kelemahan otot dan kelumpuhan tungkai",
   "Dermatitis, diare, dan demensia",
   "Kheilosis, glositis, dan seborea",
   "Konfabulasi dan amnesia anterograd"
  ],
  "kunciIndex": 0,
  "kunci": "Udem, sesak napas, dan gagal jantung",
  "rationale": "Slide Lanjutan beri-beri: **kering** = kelemahan otot, kerusakan saraf, kelumpuhan; **basah** = **udem, sesak napas, gagal jantung**. Trias 3D = pellagra; kheilosis/glositis = riboflavin; konfabulasi/amnesia = Korsakoff (bentuk SSP defisiensi tiamin).  —  **Diskriminator:** **basah** = ada cairan (udem, jantung); **kering** = saraf/otot saja.",
  "grup": "Vit larut air: Pengantar & tiamin",
  "bahas": "Slide Lanjutan beri-beri: **kering** = kelemahan otot, kerusakan saraf, kelumpuhan; **basah** = **udem, sesak napas, gagal jantung**. Trias 3D = pellagra; kheilosis/glositis = riboflavin; konfabulasi/amnesia = Korsakoff (bentuk SSP defisiensi tiamin).",
  "diskriminator": "**basah** = ada cairan (udem, jantung); **kering** = saraf/otot saja.",
  "level": "medium"
 },
 {
  "n": 34,
  "modul": "Biokimia · Vit larut air: Pengantar & tiamin",
  "q": "Selain sebagai koenzim, TPP berperan dalam konduksi saraf dengan cara…",
  "opsi": [
   "Mengaktifkan pompa Na+/K+-ATPase di sepanjang membran akson",
   "Memfosforilasi dan mengaktifkan saluran klorida membran saraf",
   "Menjadi prekursor langsung asetilkolin di celah sinaps saraf",
   "Membantu sintesis sfingolipid untuk pembentukan mielin saraf",
   "Menghambat saluran kalsium tipe-L di ujung saraf presinaps"
  ],
  "kunciIndex": 1,
  "kunci": "Memfosforilasi dan mengaktifkan saluran klorida membran saraf",
  "rationale": "Slide Lanjutan tiamin: **TPP berperan dalam konduksi saraf, memfosforilasi dan mengaktivasi saluran klorida dalam membran saraf**; tabel juga menulis 'mengatur saluran Cl- dalam konduksi saraf'. Sintesis sfingolipid untuk mielin adalah peran PLP (B6).  —  **Diskriminator:** TPP di saraf → saluran **Cl-**; PLP (B6) di saraf → **sfingolipid/mielin**.",
  "grup": "Vit larut air: Pengantar & tiamin",
  "bahas": "Slide Lanjutan tiamin: **TPP berperan dalam konduksi saraf, memfosforilasi dan mengaktivasi saluran klorida dalam membran saraf**; tabel juga menulis 'mengatur saluran Cl- dalam konduksi saraf'. Sintesis sfingolipid untuk mielin adalah peran PLP (B6).",
  "diskriminator": "TPP di saraf → saluran **Cl-**; PLP (B6) di saraf → **sfingolipid/mielin**.",
  "level": "medium"
 },
 {
  "n": 35,
  "modul": "Biokimia · Vit larut air: Pengantar & tiamin",
  "q": "Struktur tiamin tersusun atas dua cincin, dan karbon reaktif koenzim TPP berada pada cincin…",
  "opsi": [
   "Pirimidin dan tiazol; karbon reaktif di cincin pirimidin",
   "Pteridin dan tiazol; karbon reaktif di cincin pteridin",
   "Pirimidin dan tiazol; karbon reaktif di cincin tiazol",
   "Piridin dan imidazol; karbon reaktif di cincin imidazol",
   "Isoaloksazin dan ribitol; karbon reaktif di gugus ribitol"
  ],
  "kunciIndex": 2,
  "kunci": "Pirimidin dan tiazol; karbon reaktif di cincin tiazol",
  "rationale": "Slide struktur tiamin: **bagian pirimidin + bagian tiazol**; slide Lanjutan: TPP memberikan **karbon reaktif pada bagian tiazol** (bentuk karbanion, Gambar 45-9) yang ditambahkan ke gugus karboksil piruvat lalu dilepas sebagai CO2. Pteridin = folat; piridin = niasin/B6; isoaloksazin-ribitol = riboflavin.  —  **Diskriminator:** nama 'tia-min' = **tia**zol (mengandung S) + a**min**; karbanion di **tiazol**.",
  "grup": "Vit larut air: Pengantar & tiamin",
  "bahas": "Slide struktur tiamin: **bagian pirimidin + bagian tiazol**; slide Lanjutan: TPP memberikan **karbon reaktif pada bagian tiazol** (bentuk karbanion, Gambar 45-9) yang ditambahkan ke gugus karboksil piruvat lalu dilepas sebagai CO2. Pteridin = folat; piridin = niasin/B6; isoaloksazin-ribitol = riboflavin.",
  "diskriminator": "nama 'tia-min' = **tia**zol (mengandung S) + a**min**; karbanion di **tiazol**.",
  "level": "medium"
 },
 {
  "n": 36,
  "modul": "Biokimia · Vit larut air: Riboflavin & niasin",
  "q": "Bentuk koenzim aktif riboflavin adalah…",
  "opsi": [
   "NAD dan NADP",
   "FMN dan FAD",
   "TPP dan TDP",
   "PLP dan PMP",
   "THF dan metil-THF"
  ],
  "kunciIndex": 1,
  "kunci": "FMN dan FAD",
  "rationale": "Slide Vitamin B2: bentuk aktif sebagai koenzim = **flavin mononukleotida (FMN) dan flavin adenin dinukleotida (FAD)**, gugus prostetik flavoprotein. NAD/NADP = niasin; TPP = tiamin; PLP/PMP = B6; THF = folat.  —  **Diskriminator:** **fla**vin = ribo**fla**vin; nikotinamida = niasin.",
  "grup": "Vit larut air: Riboflavin & niasin",
  "bahas": "Slide Vitamin B2: bentuk aktif sebagai koenzim = **flavin mononukleotida (FMN) dan flavin adenin dinukleotida (FAD)**, gugus prostetik flavoprotein. NAD/NADP = niasin; TPP = tiamin; PLP/PMP = B6; THF = folat.",
  "diskriminator": "**fla**vin = ribo**fla**vin; nikotinamida = niasin.",
  "level": "easy"
 },
 {
  "n": 37,
  "modul": "Biokimia · Vit larut air: Riboflavin & niasin",
  "q": "Sintesis koenzim flavin dari riboflavin berlangsung dengan urutan…",
  "opsi": [
   "Riboflavin menerima AMP dari ATP menjadi FAD, lalu FAD dihidrolisis menjadi FMN aktif",
   "Riboflavin berkondensasi dengan NAD+ menjadi FAD, lalu FAD difosforilasi menjadi FMN",
   "Riboflavin difosforilasi ATP menjadi FMN, lalu AMP dari ATP dipindah ke FMN membentuk FAD",
   "Riboflavin difosforilasi dua kali oleh ATP menjadi FMN tanpa membutuhkan AMP sama sekali",
   "Riboflavin menerima ADP-ribosa dari NAD+ menjadi FMN, lalu AMP ditambahkan menjadi FAD"
  ],
  "kunciIndex": 2,
  "kunci": "Riboflavin difosforilasi ATP menjadi FMN, lalu AMP dari ATP dipindah ke FMN membentuk FAD",
  "rationale": "Slide Vitamin B2: **FMN disintesis dengan fosforilasi riboflavin yang bergantung ATP**, sedangkan **FAD disintesis lewat reaksi berikutnya dengan ATP, di mana bagian AMP-nya ditransfer ke FMN**. Jadi FMN mendahului FAD.  —  **Diskriminator:** FMN = riboflavin + **P**; FAD = FMN + **AMP** (dinukleotida).",
  "grup": "Vit larut air: Riboflavin & niasin",
  "bahas": "Slide Vitamin B2: **FMN disintesis dengan fosforilasi riboflavin yang bergantung ATP**, sedangkan **FAD disintesis lewat reaksi berikutnya dengan ATP, di mana bagian AMP-nya ditransfer ke FMN**. Jadi FMN mendahului FAD.",
  "diskriminator": "FMN = riboflavin + **P**; FAD = FMN + **AMP** (dinukleotida).",
  "level": "medium"
 },
 {
  "n": 38,
  "modul": "Biokimia · Vit larut air: Riboflavin & niasin",
  "q": "Enzim eritrosit yang mereduksi GSSG menjadi GSH dengan NADPH dan sangat bergantung pada FAD adalah…",
  "opsi": [
   "Glutation peroksidase",
   "Glukosa-6-fosfat dehidrogenase",
   "Superoksida dismutase",
   "Glutation reduktase",
   "Katalase"
  ],
  "kunciIndex": 3,
  "kunci": "Glutation reduktase",
  "rationale": "Slide Lanjutan riboflavin: reaksi **NADPH + H+ + GSSG → NADP+ + 2GSH** dikatalisis **glutation reduktase – FAD**. **Catatan:** kalimat slide yang sama menulis 'enzim **glutation peroksidase** eritrosit sangat membutuhkan FAD'; itu keliru, sebab glutation peroksidase adalah selenoenzim (slide mineral) yang mengoksidasi GSH menjadi GSSG. Yang butuh FAD adalah reduktasenya.  —  **Diskriminator:** re**duk**tase **men**-reduksi GSSG (FAD, NADPH); **perok**sidase mengoksidasi GSH (Se).",
  "grup": "Vit larut air: Riboflavin & niasin",
  "bahas": "Slide Lanjutan riboflavin: reaksi **NADPH + H+ + GSSG → NADP+ + 2GSH** dikatalisis **glutation reduktase – FAD**. **Catatan:** kalimat slide yang sama menulis 'enzim **glutation peroksidase** eritrosit sangat membutuhkan FAD'; itu keliru, sebab glutation peroksidase adalah selenoenzim (slide mineral) yang mengoksidasi GSH menjadi GSSG. Yang butuh FAD adalah reduktasenya.",
  "diskriminator": "re**duk**tase **men**-reduksi GSSG (FAD, NADPH); **perok**sidase mengoksidasi GSH (Se).",
  "level": "medium"
 },
 {
  "n": 39,
  "modul": "Biokimia · Vit larut air: Riboflavin & niasin",
  "q": "Mahasiswi 21 tahun memakai kontrasepsi oral dan hampir tidak pernah minum susu. Ia mengeluh sudut bibir pecah-pecah, lidah merah dan perih, mata panas gatal, dan silau terhadap cahaya. Defisiensi yang paling mungkin adalah…",
  "opsi": [
   "Niasin",
   "Tiamin",
   "Piridoksin",
   "Vitamin C",
   "Riboflavin"
  ],
  "kunciIndex": 4,
  "kunci": "Riboflavin",
  "rationale": "Slide Vitamin B2: sumber utama **susu dan produk olahannya**; kebutuhan meningkat pada **kehamilan, menyusui, dan kontrasepsi oral steroid**; gejala defisiensi: mata panas gatal, **tidak tahan cahaya**, bibir dan mulut panas → **kheilosis, stomatitis, glositis**, pelebaran kapiler sekitar mata. Pellagra (niasin) lebih menonjol dermatitis area terpapar matahari, diare, demensia.  —  **Diskriminator:** mulut-lidah-**mata** (fotofobia) + kurang **susu** = riboflavin.",
  "grup": "Vit larut air: Riboflavin & niasin",
  "bahas": "Slide Vitamin B2: sumber utama **susu dan produk olahannya**; kebutuhan meningkat pada **kehamilan, menyusui, dan kontrasepsi oral steroid**; gejala defisiensi: mata panas gatal, **tidak tahan cahaya**, bibir dan mulut panas → **kheilosis, stomatitis, glositis**, pelebaran kapiler sekitar mata. Pellagra (niasin) lebih menonjol dermatitis area terpapar matahari, diare, demensia.",
  "diskriminator": "mulut-lidah-**mata** (fotofobia) + kurang **susu** = riboflavin.",
  "level": "hard"
 },
 {
  "n": 40,
  "modul": "Biokimia · Vit larut air: Riboflavin & niasin",
  "q": "Pria 40 tahun, makanan pokoknya jagung, mengalami dermatitis simetris kemerahan-gelap pada daerah terpapar matahari, termasuk pita melingkari leher (Casal's necklace) dan punggung tangan, disertai diare kronik, mudah lupa, dan bingung. Penyakit ini disebabkan defisiensi…",
  "opsi": [
   "Niasin",
   "Kobalamin",
   "Askorbat",
   "Biotin",
   "Tiamin"
  ],
  "kunciIndex": 0,
  "kunci": "Niasin",
  "rationale": "**[UB asli · UB 1.3 #18]** Naskah asli hanya memuat foto (pria dengan dermatitis gelap melingkari leher, slide 'Deficiency of Niacin: Pellagra'); batang soal ditulis ulang sebagai vinyet tanpa gambar. Kunci kating **niasin** sesuai. Slide Gejala Kekurangan: **pellagra** = dermatitis, diare, demensia, tremor, nafsu makan hilang, bingung. Jagung sebagai makanan pokok (literatur): niasinnya terikat dan triptofannya rendah.  —  **Diskriminator:** **3D** (dermatitis fotosensitif, diare, demensia) = pellagra = niasin.",
  "grup": "Vit larut air: Riboflavin & niasin",
  "bahas": "**[UB asli · UB 1.3 #18]** Naskah asli hanya memuat foto (pria dengan dermatitis gelap melingkari leher, slide 'Deficiency of Niacin: Pellagra'); batang soal ditulis ulang sebagai vinyet tanpa gambar. Kunci kating **niasin** sesuai. Slide Gejala Kekurangan: **pellagra** = dermatitis, diare, demensia, tremor, nafsu makan hilang, bingung. Jagung sebagai makanan pokok (literatur): niasinnya terikat dan triptofannya rendah.",
  "diskriminator": "**3D** (dermatitis fotosensitif, diare, demensia) = pellagra = niasin.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #18"
 },
 {
  "n": 41,
  "modul": "Biokimia · Vit larut air: Riboflavin & niasin",
  "q": "NAD adalah bentuk aktif suatu vitamin dalam metabolisme glukosa, lemak, dan alkohol. Asam amino yang dapat dipakai tubuh untuk menyintesis vitamin tersebut adalah…",
  "opsi": [
   "Leusin",
   "Lisin",
   "Fenilalanin",
   "Glisin",
   "Triptofan"
  ],
  "kunciIndex": 4,
  "kunci": "Triptofan",
  "rationale": "**[UB asli · UB 1.3 #82]** Slide Vit. B3: bentuk aktif **NAD dan NADP**, dibutuhkan dalam metabolisme glukosa, lemak, alkohol; **berbeda dengan vitamin B lain, dapat disintesis dalam tubuh dari triptofan**. Kunci kating triptofan sesuai. **Catatan:** naskah asli memuat opsi 'fumarat', yang bukan asam amino; diganti fenilalanin (asam amino aromatik tetangga).  —  **Diskriminator:** niasin = satu-satunya vitamin B yang dapat dibuat dari asam amino (**triptofan**).",
  "grup": "Vit larut air: Riboflavin & niasin",
  "bahas": "**[UB asli · UB 1.3 #82]** Slide Vit. B3: bentuk aktif **NAD dan NADP**, dibutuhkan dalam metabolisme glukosa, lemak, alkohol; **berbeda dengan vitamin B lain, dapat disintesis dalam tubuh dari triptofan**. Kunci kating triptofan sesuai. **Catatan:** naskah asli memuat opsi 'fumarat', yang bukan asam amino; diganti fenilalanin (asam amino aromatik tetangga).",
  "diskriminator": "niasin = satu-satunya vitamin B yang dapat dibuat dari asam amino (**triptofan**).",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #82"
 },
 {
  "n": 42,
  "modul": "Biokimia · Vit larut air: Riboflavin & niasin",
  "q": "Dalam tubuh, konversi triptofan menjadi niasin berlangsung dengan perbandingan…",
  "opsi": [
   "60 mg triptofan setara 1 mg niasin",
   "6 mg triptofan setara 1 mg niasin",
   "1 mg triptofan setara 60 mg niasin",
   "10 mg triptofan setara 1 mg niasin",
   "600 mg triptofan setara 1 mg niasin"
  ],
  "kunciIndex": 0,
  "kunci": "60 mg triptofan setara 1 mg niasin",
  "rationale": "Slide Sumber, Kebutuhan, Keracunan: **dalam tubuh 60 mg triptofan ≈ 1 mg niasin**; kebutuhan dinyatakan sebagai niasin ekuivalen (NE), RDA 6,6 mg NE/1000 kalori (±13 mg/hari). Konversinya tidak efisien, sehingga diet rendah triptofan dan niasin mudah menimbulkan pellagra.  —  **Diskriminator:** angka **60** : 1 → triptofan hanya 'cadangan' niasin yang mahal.",
  "grup": "Vit larut air: Riboflavin & niasin",
  "bahas": "Slide Sumber, Kebutuhan, Keracunan: **dalam tubuh 60 mg triptofan ≈ 1 mg niasin**; kebutuhan dinyatakan sebagai niasin ekuivalen (NE), RDA 6,6 mg NE/1000 kalori (±13 mg/hari). Konversinya tidak efisien, sehingga diet rendah triptofan dan niasin mudah menimbulkan pellagra.",
  "diskriminator": "angka **60** : 1 → triptofan hanya 'cadangan' niasin yang mahal.",
  "level": "medium"
 },
 {
  "n": 43,
  "modul": "Biokimia · Vit larut air: Riboflavin & niasin",
  "q": "Selain sebagai koenzim redoks, NAD+ berfungsi sebagai sumber ADP-ribosa untuk…",
  "opsi": [
   "Sintesis koenzim A dari fosfopantetein di sel hati",
   "Poli-ADP-ribosilasi nukleoprotein dalam perbaikan DNA",
   "Pembentukan FAD dari FMN pada sintesis flavoprotein",
   "Transfer unit satu karbon pada sintesis cincin purin",
   "Karboksilasi residu glutamat pada faktor pembekuan"
  ],
  "kunciIndex": 1,
  "kunci": "Poli-ADP-ribosilasi nukleoprotein dalam perbaikan DNA",
  "rationale": "Slide Lanjutan niasin: **NAD sumber ADP-ribosa untuk ADP-ribosilasi protein dan poli-ADP-ribosilasi nukleoprotein yang terlibat dalam mekanisme perbaikan DNA**; ADP-ribosa siklik dan NAADP meningkatkan Ca intraseluler sebagai respons neurotransmiter/hormon. FAD dibentuk dari FMN + AMP (dari ATP), bukan ADP-ribosa.  —  **Diskriminator:** NAD non-redoks = **donor ADP-ribosa** (DNA repair, sinyal Ca2+).",
  "grup": "Vit larut air: Riboflavin & niasin",
  "bahas": "Slide Lanjutan niasin: **NAD sumber ADP-ribosa untuk ADP-ribosilasi protein dan poli-ADP-ribosilasi nukleoprotein yang terlibat dalam mekanisme perbaikan DNA**; ADP-ribosa siklik dan NAADP meningkatkan Ca intraseluler sebagai respons neurotransmiter/hormon. FAD dibentuk dari FMN + AMP (dari ATP), bukan ADP-ribosa.",
  "diskriminator": "NAD non-redoks = **donor ADP-ribosa** (DNA repair, sinyal Ca2+).",
  "level": "medium"
 },
 {
  "n": 44,
  "modul": "Biokimia · Vit larut air: Pantotenat, B6 & biotin",
  "q": "Vitamin yang berperan sebagai komponen fungsional koenzim A dan acyl carrier protein (ACP) dalam sintesis asam lemak adalah…",
  "opsi": [
   "Asam askorbat",
   "Asam folat",
   "Asam pantotenat",
   "Kobalamin",
   "Biotin (vitamin H)"
  ],
  "kunciIndex": 2,
  "kunci": "Asam pantotenat",
  "rationale": "**[UB asli · UB 1.3 #88]** Tabel fungsi vitamin larut air: **B5 (asam pantotenat) = komponen fungsional KoA dan ACP dalam sintesis asam lemak** dan metabolisme. Kunci kating sesuai. Naskah asli hanya empat opsi; biotin ditambahkan sebagai pengecoh tetangga (biotin = koenzim asetil-KoA karboksilase, bukan komponen KoA/ACP).  —  **Diskriminator:** pembawa gugus **asil** (KoA, ACP) = **pantotenat**; penambah CO2 = biotin.",
  "grup": "Vit larut air: Pantotenat, B6 & biotin",
  "bahas": "**[UB asli · UB 1.3 #88]** Tabel fungsi vitamin larut air: **B5 (asam pantotenat) = komponen fungsional KoA dan ACP dalam sintesis asam lemak** dan metabolisme. Kunci kating sesuai. Naskah asli hanya empat opsi; biotin ditambahkan sebagai pengecoh tetangga (biotin = koenzim asetil-KoA karboksilase, bukan komponen KoA/ACP).",
  "diskriminator": "pembawa gugus **asil** (KoA, ACP) = **pantotenat**; penambah CO2 = biotin.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #88"
 },
 {
  "n": 45,
  "modul": "Biokimia · Vit larut air: Pantotenat, B6 & biotin",
  "q": "Menurut tabel kuliah, defisiensi asam pantotenat dikaitkan dengan kerusakan saraf perifer berupa…",
  "opsi": [
   "Beri-beri kering dengan kelumpuhan otot tungkai",
   "Degenerasi gabungan subakut medula spinalis",
   "Ensefalopati Wernicke dengan psikosis Korsakoff",
   "Burning feet syndrome (telapak kaki terasa terbakar)",
   "Kejang akibat kurangnya sintesis neurotransmiter"
  ],
  "kunciIndex": 3,
  "kunci": "Burning feet syndrome (telapak kaki terasa terbakar)",
  "rationale": "Tabel fungsi dan penyakit defisiensi: **B5 → kerusakan saraf perifer, burning feet syndrome**. **Catatan:** slide menulis 'burning **food** syndrome', salah ketik dari burning **feet** syndrome. Beri-beri dan Wernicke = tiamin; degenerasi medula spinalis = B12; kejang = B6.  —  **Diskriminator:** neuropati 'kaki terbakar' = B**5**; neuropati beri-beri = B**1**; medula spinalis = B**12**.",
  "grup": "Vit larut air: Pantotenat, B6 & biotin",
  "bahas": "Tabel fungsi dan penyakit defisiensi: **B5 → kerusakan saraf perifer, burning feet syndrome**. **Catatan:** slide menulis 'burning **food** syndrome', salah ketik dari burning **feet** syndrome. Beri-beri dan Wernicke = tiamin; degenerasi medula spinalis = B12; kejang = B6.",
  "diskriminator": "neuropati 'kaki terbakar' = B**5**; neuropati beri-beri = B**1**; medula spinalis = B**12**.",
  "level": "medium"
 },
 {
  "n": 46,
  "modul": "Biokimia · Vit larut air: Pantotenat, B6 & biotin",
  "q": "Vitamin yang berperan sebagai koenzim transaminasi dan dekarboksilasi asam amino adalah…",
  "opsi": [
   "Niasin",
   "Biotin",
   "Piridoksin",
   "Riboflavin",
   "Tiamin"
  ],
  "kunciIndex": 2,
  "kunci": "Piridoksin",
  "rationale": "**[UB asli · UB 1.3 #17]** Tabel: **B6 (piridoksin, piridoksal, piridoksamin) = koenzim transaminasi dan dekarboksilasi asam amino** serta glikogen fosforilase. Kunci kating sesuai. Tiamin juga koenzim dekarboksilasi, tetapi dekarboksilasi oksidatif **asam α-keto**, bukan asam amino. **Catatan:** slide B6 menulis vitamin B6 'difosforilasi menjadi PLP oleh enzim oksidase'; fosforilasi dikerjakan kinase, oksidase mengubah piridoksin/piridoksamin fosfat menjadi PLP.  —  **Diskriminator:** substrat **asam amino** (transaminasi, dekarboksilasi) = PLP; substrat **asam α-keto** = TPP.",
  "grup": "Vit larut air: Pantotenat, B6 & biotin",
  "bahas": "**[UB asli · UB 1.3 #17]** Tabel: **B6 (piridoksin, piridoksal, piridoksamin) = koenzim transaminasi dan dekarboksilasi asam amino** serta glikogen fosforilase. Kunci kating sesuai. Tiamin juga koenzim dekarboksilasi, tetapi dekarboksilasi oksidatif **asam α-keto**, bukan asam amino. **Catatan:** slide B6 menulis vitamin B6 'difosforilasi menjadi PLP oleh enzim oksidase'; fosforilasi dikerjakan kinase, oksidase mengubah piridoksin/piridoksamin fosfat menjadi PLP.",
  "diskriminator": "substrat **asam amino** (transaminasi, dekarboksilasi) = PLP; substrat **asam α-keto** = TPP.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #17"
 },
 {
  "n": 47,
  "modul": "Biokimia · Vit larut air: Pantotenat, B6 & biotin",
  "q": "PLP diperlukan pada reaksi awal sintesis heme. Enzim yang dimaksud adalah…",
  "opsi": [
   "ALA dehidratase, dua ALA menjadi porfobilinogen",
   "Ferokelatase, memasukkan Fe2+ ke protoporfirin",
   "Piruvat karboksilase, piruvat menjadi oksaloasetat",
   "ALA sintase, kondensasi suksinil-KoA dengan glisin",
   "Glikogen sintase, menambah glukosa dari UDP-glukosa"
  ],
  "kunciIndex": 3,
  "kunci": "ALA sintase, kondensasi suksinil-KoA dengan glisin",
  "rationale": "Slide Lanjutan B6: **PLP diperlukan dalam sintesis heme pada awal reaksi**; gambar Harper 32-5: suksinil-KoA + glisin → α-amino-β-ketoadipat → ALA oleh **ALA sintase (piridoksal fosfat)** di mitokondria. ALA dehidratase (sitosol) tidak memakai PLP. Akibatnya defisiensi B6 dapat memberi anemia.  —  **Diskriminator:** langkah pertama heme = **glisin** (asam amino) → butuh **PLP**.",
  "grup": "Vit larut air: Pantotenat, B6 & biotin",
  "bahas": "Slide Lanjutan B6: **PLP diperlukan dalam sintesis heme pada awal reaksi**; gambar Harper 32-5: suksinil-KoA + glisin → α-amino-β-ketoadipat → ALA oleh **ALA sintase (piridoksal fosfat)** di mitokondria. ALA dehidratase (sitosol) tidak memakai PLP. Akibatnya defisiensi B6 dapat memberi anemia.",
  "diskriminator": "langkah pertama heme = **glisin** (asam amino) → butuh **PLP**.",
  "level": "medium"
 },
 {
  "n": 48,
  "modul": "Biokimia · Vit larut air: Pantotenat, B6 & biotin",
  "q": "Pada reaksi fosforolisis yang melepaskan glukosa dari glikogen di hati dan otot, PLP berperan sebagai koenzim enzim…",
  "opsi": [
   "Glikogen sintase",
   "Enzim pencabang glikogen",
   "Glukosa-6-fosfatase",
   "Fosfoglukomutase",
   "Glikogen fosforilase"
  ],
  "kunciIndex": 4,
  "kunci": "Glikogen fosforilase",
  "rationale": "Slide Lanjutan B6: **PLP koenzim dalam reaksi fosforilasi yang membantu pelepasan glikogen di hati dan otot** → glikogen fosforilase (tabel: 'glikogen fosforilase'). Sebagian besar PLP tubuh justru tersimpan di enzim ini pada otot (literatur).  —  **Diskriminator:** PLP tidak hanya untuk asam amino: ingat **glikogen fosforilase**.",
  "grup": "Vit larut air: Pantotenat, B6 & biotin",
  "bahas": "Slide Lanjutan B6: **PLP koenzim dalam reaksi fosforilasi yang membantu pelepasan glikogen di hati dan otot** → glikogen fosforilase (tabel: 'glikogen fosforilase'). Sebagian besar PLP tubuh justru tersimpan di enzim ini pada otot (literatur).",
  "diskriminator": "PLP tidak hanya untuk asam amino: ingat **glikogen fosforilase**.",
  "level": "medium"
 },
 {
  "n": 49,
  "modul": "Biokimia · Vit larut air: Pantotenat, B6 & biotin",
  "q": "Pasien TB paru mendapat isoniazid berbulan-bulan tanpa suplemen B6, lalu muncul kesemutan, kejang, dan ruam kulit mirip pellagra. Ruam mirip pellagra ini paling tepat dijelaskan karena…",
  "opsi": [
   "PLP diperlukan untuk sintesis niasin dari triptofan",
   "PLP diperlukan untuk mengubah riboflavin menjadi FAD",
   "Defisiensi B6 menghambat absorpsi niasin di ileum",
   "PLP adalah koenzim transketolase pembentuk NADPH",
   "Defisiensi B6 menaikkan ekskresi triptofan ke empedu"
  ],
  "kunciIndex": 0,
  "kunci": "PLP diperlukan untuk sintesis niasin dari triptofan",
  "rationale": "Slide Lanjutan B6: **PLP diperlukan dalam sintesis niasin dari triptofan**, juga sintesis heme, perubahan linoleat → arakidonat, dan sfingolipid mielin. Isoniazid mengganggu B6 (literatur), sehingga jalur triptofan → niasin macet dan timbul gambaran mirip pellagra; neuropati dan kejang adalah gejala kekurangan B6 sendiri. Transketolase memakai TPP.  —  **Diskriminator:** pellagra 'sekunder' tanpa kurang niasin diet → cari **B6** (jalur triptofan → niasin).",
  "grup": "Vit larut air: Pantotenat, B6 & biotin",
  "bahas": "Slide Lanjutan B6: **PLP diperlukan dalam sintesis niasin dari triptofan**, juga sintesis heme, perubahan linoleat → arakidonat, dan sfingolipid mielin. Isoniazid mengganggu B6 (literatur), sehingga jalur triptofan → niasin macet dan timbul gambaran mirip pellagra; neuropati dan kejang adalah gejala kekurangan B6 sendiri. Transketolase memakai TPP.",
  "diskriminator": "pellagra 'sekunder' tanpa kurang niasin diet → cari **B6** (jalur triptofan → niasin).",
  "level": "hard"
 },
 {
  "n": 50,
  "modul": "Biokimia · Vit larut air: Pantotenat, B6 & biotin",
  "q": "Konsumsi putih telur mentah dalam jumlah besar dan lama dapat menimbulkan defisiensi vitamin… karena protein avidin mengikatnya.",
  "opsi": [
   "Riboflavin",
   "Biotin",
   "Asam pantotenat",
   "Tiamin",
   "Kobalamin"
  ],
  "kunciIndex": 1,
  "kunci": "Biotin",
  "rationale": "Slide Biotin: cincin imidazol penting sebagai **pengikat avidin (protein utama putih telur)** → biotin dari telur mentah tak dapat dilepas. Pemasakan mendenaturasi avidin (literatur).  —  **Diskriminator:** **avidin** putih telur mentah ↔ **biotin**.",
  "grup": "Vit larut air: Pantotenat, B6 & biotin",
  "bahas": "Slide Biotin: cincin imidazol penting sebagai **pengikat avidin (protein utama putih telur)** → biotin dari telur mentah tak dapat dilepas. Pemasakan mendenaturasi avidin (literatur).",
  "diskriminator": "**avidin** putih telur mentah ↔ **biotin**.",
  "level": "easy"
 },
 {
  "n": 51,
  "modul": "Biokimia · Vit larut air: Pantotenat, B6 & biotin",
  "q": "Biotin adalah koenzim reaksi karboksilasi. Contoh enzimnya yang berperan pada glukoneogenesis adalah…",
  "opsi": [
   "Piruvat karboksilase",
   "Piruvat dehidrogenase",
   "Fosfoenolpiruvat karboksikinase",
   "γ-glutamil karboksilase",
   "Laktat dehidrogenase"
  ],
  "kunciIndex": 0,
  "kunci": "Piruvat karboksilase",
  "rationale": "Slide Biotin: **koenzim bagi enzim piruvat karboksilase**; tabel: koenzim reaksi karboksilasi pada glukoneogenesis dan sintesis asam lemak. PEPCK memakai GTP tanpa biotin; γ-glutamil karboksilase memakai vitamin K; piruvat dehidrogenase memakai TPP.  —  **Diskriminator:** karboksilase yang memakai **ATP + HCO3-** (piruvat, asetil-KoA, propionil-KoA) = **biotin**.",
  "grup": "Vit larut air: Pantotenat, B6 & biotin",
  "bahas": "Slide Biotin: **koenzim bagi enzim piruvat karboksilase**; tabel: koenzim reaksi karboksilasi pada glukoneogenesis dan sintesis asam lemak. PEPCK memakai GTP tanpa biotin; γ-glutamil karboksilase memakai vitamin K; piruvat dehidrogenase memakai TPP.",
  "diskriminator": "karboksilase yang memakai **ATP + HCO3-** (piruvat, asetil-KoA, propionil-KoA) = **biotin**.",
  "level": "medium"
 },
 {
  "n": 52,
  "modul": "Biokimia · Vit larut air: Pantotenat, B6 & biotin",
  "q": "Piruvat karboksilase memerlukan satu koenzim vitamin dan satu unsur logam. Menurut kuliah vitamin dan kuliah mineral, pasangan yang tepat adalah…",
  "opsi": [
   "Tiamin dan magnesium",
   "Biotin dan mangan",
   "Biotin dan molibdenum",
   "Vitamin K dan mangan",
   "Piridoksin dan zink"
  ],
  "kunciIndex": 1,
  "kunci": "Biotin dan mangan",
  "rationale": "Slide Biotin: koenzim **piruvat karboksilase**; slide Mangan: **komponen enzim piruvat karboksilase**, SOD mitokondria, aktivator arginase. Tiamin + Mg2+ adalah pasangan TPP pada piruvat **dehidrogenase**; molibdenum menyusun oksidase (xantin, aldehid, sulfit).  —  **Diskriminator:** piruvat **karboksilase** = biotin + **Mn**; piruvat **dehidrogenase** = TPP + **Mg**.",
  "grup": "Vit larut air: Pantotenat, B6 & biotin",
  "bahas": "Slide Biotin: koenzim **piruvat karboksilase**; slide Mangan: **komponen enzim piruvat karboksilase**, SOD mitokondria, aktivator arginase. Tiamin + Mg2+ adalah pasangan TPP pada piruvat **dehidrogenase**; molibdenum menyusun oksidase (xantin, aldehid, sulfit).",
  "diskriminator": "piruvat **karboksilase** = biotin + **Mn**; piruvat **dehidrogenase** = TPP + **Mg**.",
  "level": "hard"
 },
 {
  "n": 53,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Mineral yang berperan dalam metabolisme asam folat saat poliglutamat dari sayuran dihidrolisis menjadi monoglutamat di mukosa usus adalah…",
  "opsi": [
   "Mg",
   "Mn",
   "Zn",
   "Cu",
   "Ca"
  ],
  "kunciIndex": 2,
  "kunci": "Zn",
  "rationale": "**[UB asli · UB 1.3 #21]** Slide Asam Folat: folat sayuran dalam bentuk **poliglutamat harus dihidrolisis menjadi monoglutamat di mukosa usus dengan bantuan Zn**, lalu diikat reseptor folat mikrovili. Kunci kating Zn sesuai. **Catatan:** naskah asli memuat opsi Zn dua kali; duplikatnya diganti Cu.  —  **Diskriminator:** folat poliglutamat → monoglutamat = enzim (konjugase) bergantung **Zn**.",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "**[UB asli · UB 1.3 #21]** Slide Asam Folat: folat sayuran dalam bentuk **poliglutamat harus dihidrolisis menjadi monoglutamat di mukosa usus dengan bantuan Zn**, lalu diikat reseptor folat mikrovili. Kunci kating Zn sesuai. **Catatan:** naskah asli memuat opsi Zn dua kali; duplikatnya diganti Cu.",
  "diskriminator": "folat poliglutamat → monoglutamat = enzim (konjugase) bergantung **Zn**.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #21"
 },
 {
  "n": 54,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Dalam sintesis cincin purin, turunan tetrahidrofolat menyumbang atom…",
  "opsi": [
   "C4, C5, dan N7",
   "C6 saja",
   "N3 dan N9",
   "C2 dan C8",
   "N1 saja"
  ],
  "kunciIndex": 3,
  "kunci": "C2 dan C8",
  "rationale": "Slide Asam Folat: berperan dalam sintesis purin (guanin, adenin) **dalam pembentukan atom C nomor 2 dan 8**; gambar Harper 34-1: N10-formil-THF → C2, N5,N10-metenil-THF → C8. C4, C5, N7 dari glisin; C6 dari CO2; N3 dan N9 dari glutamin; N1 dari aspartat.  —  **Diskriminator:** folat = donor **karbon** tunggal → hanya posisi **C**, yaitu C2 dan C8.",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "Slide Asam Folat: berperan dalam sintesis purin (guanin, adenin) **dalam pembentukan atom C nomor 2 dan 8**; gambar Harper 34-1: N10-formil-THF → C2, N5,N10-metenil-THF → C8. C4, C5, N7 dari glisin; C6 dari CO2; N3 dan N9 dari glutamin; N1 dari aspartat.",
  "diskriminator": "folat = donor **karbon** tunggal → hanya posisi **C**, yaitu C2 dan C8.",
  "level": "medium"
 },
 {
  "n": 55,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Asam folat juga diperlukan pada katabolisme histidin menjadi asam glutamat. Unit satu karbon yang diterima THF pada jalur ini berbentuk…",
  "opsi": [
   "Metil (CH3)",
   "Metilen (CH2)",
   "Formil dari format",
   "Metenil dari serin",
   "Formimino"
  ],
  "kunciIndex": 4,
  "kunci": "Formimino",
  "rationale": "Slide Asam Folat: berperan dalam **perubahan histidin → asam glutamat**; gambar Harper 45-16: **histidin → formimino-THF** → metenil-THF. Metilen-THF berasal dari serin/glisin; formil-THF dari format. Pada defisiensi folat, FIGLU (formiminoglutamat) menumpuk di urin (literatur).  —  **Diskriminator:** his**ti**din → **formimino**-THF (FIGLU bila folat kurang).",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "Slide Asam Folat: berperan dalam **perubahan histidin → asam glutamat**; gambar Harper 45-16: **histidin → formimino-THF** → metenil-THF. Metilen-THF berasal dari serin/glisin; formil-THF dari format. Pada defisiensi folat, FIGLU (formiminoglutamat) menumpuk di urin (literatur).",
  "diskriminator": "his**ti**din → **formimino**-THF (FIGLU bila folat kurang).",
  "level": "medium"
 },
 {
  "n": 56,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Urutan perjalanan vitamin B12 makanan hingga diserap yang sesuai kuliah adalah…",
  "opsi": [
   "Lepas di lambung, ikat faktor intrinsik, lepas di usus halus, ikat protein R, diserap di jejunum",
   "Lepas di lambung, ikat protein R, lepas di usus halus, ikat transkobalamin II, diserap di jejunum",
   "Lepas di duodenum, ikat faktor intrinsik, lepas di ileum, ikat protein R, diserap di kolon",
   "Lepas di lambung, ikat protein R, lepas di usus halus, ikat faktor intrinsik, diserap di ileum",
   "Lepas di lambung, ikat transkobalamin II, lepas di usus halus, ikat faktor intrinsik, diserap di ileum"
  ],
  "kunciIndex": 3,
  "kunci": "Lepas di lambung, ikat protein R, lepas di usus halus, ikat faktor intrinsik, diserap di ileum",
  "rationale": "Slide Vitamin B12: di lambung B12 dilepas dari protein makanan → **berikatan protein R** → di usus halus dilepas → **diikat faktor intrinsik** → kompleks B12-IF diikat **reseptor mikrovili ileum** → diserap; di sel mukosa dipindah ke **transkobalamin II** → hati. **Catatan:** slide menulis bentuk paling stabil 'sianokobalamin disintesis oleh flora usus'; literatur menyebut sianokobalamin bentuk farmasi/hasil isolasi, bukan produk khas flora usus. Tidak dijadikan kunci.  —  **Diskriminator:** R (lambung) → IF (usus) → reseptor **ileum** → TC II (darah).",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "Slide Vitamin B12: di lambung B12 dilepas dari protein makanan → **berikatan protein R** → di usus halus dilepas → **diikat faktor intrinsik** → kompleks B12-IF diikat **reseptor mikrovili ileum** → diserap; di sel mukosa dipindah ke **transkobalamin II** → hati. **Catatan:** slide menulis bentuk paling stabil 'sianokobalamin disintesis oleh flora usus'; literatur menyebut sianokobalamin bentuk farmasi/hasil isolasi, bukan produk khas flora usus. Tidak dijadikan kunci.",
  "diskriminator": "R (lambung) → IF (usus) → reseptor **ileum** → TC II (darah).",
  "level": "hard"
 },
 {
  "n": 57,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Wanita 60 tahun dengan anemia makrositik, kesemutan simetris di kedua tungkai, dan gangguan rasa posisi. Antibodi anti-sel parietal positif. Defisiensi dan mekanismenya adalah…",
  "opsi": [
   "Asam folat; poliglutamat tidak terhidrolisis karena kekurangan zink usus",
   "Kobalamin; protein R tidak terbentuk sehingga B12 rusak oleh asam lambung",
   "Asam folat; reseptor folat mikrovili jejunum dirusak oleh autoantibodi",
   "Tiamin; TPP tidak terbentuk sehingga terjadi neuropati perifer dan anemia",
   "Kobalamin; faktor intrinsik tidak dibentuk sehingga absorpsi di ileum gagal"
  ],
  "kunciIndex": 4,
  "kunci": "Kobalamin; faktor intrinsik tidak dibentuk sehingga absorpsi di ileum gagal",
  "rationale": "Slide B12: **kekurangan dapat disebabkan gangguan absorpsi → anemia pernisiosa**; tabel: **anemia pernisiosa, anemia megaloblastik dengan degenerasi spinal cord**. Sel parietal penghasil faktor intrinsik dirusak autoimun (literatur), sehingga kompleks B12-IF tidak terbentuk. Folat juga memberi anemia megaloblastik, tetapi **tanpa** degenerasi medula spinalis.  —  **Diskriminator:** megaloblastik + **neurologis** (medula spinalis) = **B12**; megaloblastik saja = bisa folat.",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "Slide B12: **kekurangan dapat disebabkan gangguan absorpsi → anemia pernisiosa**; tabel: **anemia pernisiosa, anemia megaloblastik dengan degenerasi spinal cord**. Sel parietal penghasil faktor intrinsik dirusak autoimun (literatur), sehingga kompleks B12-IF tidak terbentuk. Folat juga memberi anemia megaloblastik, tetapi **tanpa** degenerasi medula spinalis.",
  "diskriminator": "megaloblastik + **neurologis** (medula spinalis) = **B12**; megaloblastik saja = bisa folat.",
  "level": "hard"
 },
 {
  "n": 58,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Asiduria metilmalonat pada defisiensi kobalamin terjadi karena terganggunya enzim…",
  "opsi": [
   "Metilmalonil-KoA mutase",
   "Propionil-KoA karboksilase",
   "Homosistein metiltransferase",
   "Suksinil-KoA sintetase",
   "Asetil-KoA karboksilase"
  ],
  "kunciIndex": 0,
  "kunci": "Metilmalonil-KoA mutase",
  "rationale": "Slide pengantar: kurang kobalamin → anemia megaloblastik, anemia pernisiosa, **asiduria metilmalonat**; slide Kobalt: enzim yang memerlukan B12 = **metilmalonil-KoA mutase**, metil-THF oksidoreduktase, homosistein metiltransferase, ribonukleotida reduktase. Homosistein metiltransferase juga butuh B12 tetapi blokirnya menaikkan homosistein, bukan metilmalonat. Propionil-KoA karboksilase memakai biotin.  —  **Diskriminator:** metilmalonil-KoA → suksinil-KoA butuh **adenosil-B12 (mutase)**; homosistein → metionin butuh **metil-B12**.",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "Slide pengantar: kurang kobalamin → anemia megaloblastik, anemia pernisiosa, **asiduria metilmalonat**; slide Kobalt: enzim yang memerlukan B12 = **metilmalonil-KoA mutase**, metil-THF oksidoreduktase, homosistein metiltransferase, ribonukleotida reduktase. Homosistein metiltransferase juga butuh B12 tetapi blokirnya menaikkan homosistein, bukan metilmalonat. Propionil-KoA karboksilase memakai biotin.",
  "diskriminator": "metilmalonil-KoA → suksinil-KoA butuh **adenosil-B12 (mutase)**; homosistein → metionin butuh **metil-B12**.",
  "level": "medium"
 },
 {
  "n": 59,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Mengapa defisiensi kobalamin saja dapat menimbulkan anemia megaloblastik yang menyerupai defisiensi folat?",
  "opsi": [
   "B12 diperlukan menghidrolisis folat poliglutamat di mukosa usus halus",
   "B12 diperlukan mengubah metil-THF menjadi THF sehingga folat aktif tersedia",
   "B12 adalah koenzim timidilat sintase yang membentuk TMP untuk DNA",
   "B12 mengangkut folat dalam plasma bersama transkobalamin II ke sumsum",
   "B12 mereduksi dihidrofolat menjadi tetrahidrofolat di sel eritroblas"
  ],
  "kunciIndex": 1,
  "kunci": "B12 diperlukan mengubah metil-THF menjadi THF sehingga folat aktif tersedia",
  "rationale": "Slide B12 lanjutan: fungsi B12 **diperlukan untuk mengubah folat menjadi bentuk aktif folat yang berperan dalam sintesis DNA**; tabel: B12 koenzim transfer fragmen 1-C dan metabolisme folat; kekurangan bersama folat → gangguan sintesis DNA → **anemia megaloblastik**. Reaksi homosistein metiltransferase memakai metil-THF; tanpa B12 folat terperangkap sebagai metil-THF (literatur: methyl-folate trap). Hidrolisis poliglutamat memakai Zn; reduksi DHF memakai DHF reduktase.  —  **Diskriminator:** B12 'membuka kunci' **metil-THF** → THF; tanpa B12 folat ada tetapi **terperangkap**.",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "Slide B12 lanjutan: fungsi B12 **diperlukan untuk mengubah folat menjadi bentuk aktif folat yang berperan dalam sintesis DNA**; tabel: B12 koenzim transfer fragmen 1-C dan metabolisme folat; kekurangan bersama folat → gangguan sintesis DNA → **anemia megaloblastik**. Reaksi homosistein metiltransferase memakai metil-THF; tanpa B12 folat terperangkap sebagai metil-THF (literatur: methyl-folate trap). Hidrolisis poliglutamat memakai Zn; reduksi DHF memakai DHF reduktase.",
  "diskriminator": "B12 'membuka kunci' **metil-THF** → THF; tanpa B12 folat ada tetapi **terperangkap**.",
  "level": "hard"
 },
 {
  "n": 60,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Vitamin C berperan sebagai kofaktor hidroksilasi residu… dalam sintesis kolagen.",
  "opsi": [
   "Glisin dan alanin",
   "Glutamat dan aspartat",
   "Prolin dan lisin",
   "Serin dan treonin",
   "Triptofan dan tirosin"
  ],
  "kunciIndex": 2,
  "kunci": "Prolin dan lisin",
  "rationale": "Tabel fungsi vitamin larut air: **vitamin C = koenzim dalam hidroksilasi prolin dan lisin dalam sintesis kolagen**, antioksidan, meningkatkan absorpsi besi. Karboksilasi glutamat = vitamin K.  —  **Diskriminator:** kolagen: **prolin/lisin** dihidroksilasi (C); glutamat dikarboksilasi (K).",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "Tabel fungsi vitamin larut air: **vitamin C = koenzim dalam hidroksilasi prolin dan lisin dalam sintesis kolagen**, antioksidan, meningkatkan absorpsi besi. Karboksilasi glutamat = vitamin K.",
  "diskriminator": "kolagen: **prolin/lisin** dihidroksilasi (C); glutamat dikarboksilasi (K).",
  "level": "easy"
 },
 {
  "n": 61,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Vitamin C meningkatkan absorpsi besi non-heme di usus karena…",
  "opsi": [
   "Mengoksidasi Fe2+ menjadi Fe3+ agar cepat terikat transferin",
   "Mereduksi Fe3+ menjadi Fe2+ yang lebih larut dan mudah diserap",
   "Meningkatkan sintesis apoferitin di dalam sel mukosa usus",
   "Melepaskan besi heme dari cincin porfirin di lumen usus",
   "Meningkatkan aktivitas seruloplasmin sebagai feroksidase"
  ],
  "kunciIndex": 1,
  "kunci": "Mereduksi Fe3+ menjadi Fe2+ yang lebih larut dan mudah diserap",
  "rationale": "Slide Vitamin C: membantu absorpsi **ion feri (Fe3+ diubah Fe2+)**; slide mineral Faktor yang Mempengaruhi Absorpsi Besi: senyawa pereduksi (gugus SH, **asam askorbat**) mereduksi Fe3+ → Fe2+ yang lebih larut dan mudah diserap. Oksidasi menjadi Fe3+ terjadi kemudian di plasma (seruloplasmin) untuk transferin.  —  **Diskriminator:** di **lumen**: Fe3+ → Fe2+ (reduksi, vitamin C); di **plasma**: Fe2+ → Fe3+ (oksidasi, seruloplasmin).",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "Slide Vitamin C: membantu absorpsi **ion feri (Fe3+ diubah Fe2+)**; slide mineral Faktor yang Mempengaruhi Absorpsi Besi: senyawa pereduksi (gugus SH, **asam askorbat**) mereduksi Fe3+ → Fe2+ yang lebih larut dan mudah diserap. Oksidasi menjadi Fe3+ terjadi kemudian di plasma (seruloplasmin) untuk transferin.",
  "diskriminator": "di **lumen**: Fe3+ → Fe2+ (reduksi, vitamin C); di **plasma**: Fe2+ → Fe3+ (oksidasi, seruloplasmin).",
  "level": "medium"
 },
 {
  "n": 62,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Pria lansia hidup sendiri, berbulan-bulan hanya makan roti dan kopi. Gusinya bengkak, merah, mudah berdarah, beberapa gigi goyah, ada perdarahan bawah kulit, dan luka lama sembuh. Gangguan biokimia utama yang mendasarinya adalah…",
  "opsi": [
   "Karboksilasi glutamat faktor pembekuan terganggu sehingga darah sulit membeku",
   "Sintesis ALA terganggu sehingga heme kurang dan kapiler menjadi rapuh",
   "Hidroksilasi prolin dan lisin prokolagen terganggu sehingga kolagen lemah",
   "Peroksidasi lipid membran tak terkendali sehingga eritrosit mudah lisis",
   "Sintesis DNA terganggu sehingga epitel gusi tidak dapat beregenerasi"
  ],
  "kunciIndex": 2,
  "kunci": "Hidroksilasi prolin dan lisin prokolagen terganggu sehingga kolagen lemah",
  "rationale": "Slide Defisiensi Vitamin C: **skorbut**; kerusakan jaringan rongga mulut, tulang, gigi; kerusakan pembuluh darah; kerusakan **matriks jaringan ikat dan zat perekat antarsel**; papila interdental hiperemik, mudah berdarah; serat pengikat akar gigi ke alveolus putus sehingga **gigi goyah**. Dasarnya hidroksilasi prolin/lisin pada sintesis kolagen. Gangguan karboksilasi glutamat (vitamin K) memberi perdarahan tanpa gigi goyah dan luka sulit sembuh.  —  **Diskriminator:** perdarahan + **gusi/gigi goyah + luka lambat sembuh** = kolagen (C); perdarahan + PT memanjang = K.",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "Slide Defisiensi Vitamin C: **skorbut**; kerusakan jaringan rongga mulut, tulang, gigi; kerusakan pembuluh darah; kerusakan **matriks jaringan ikat dan zat perekat antarsel**; papila interdental hiperemik, mudah berdarah; serat pengikat akar gigi ke alveolus putus sehingga **gigi goyah**. Dasarnya hidroksilasi prolin/lisin pada sintesis kolagen. Gangguan karboksilasi glutamat (vitamin K) memberi perdarahan tanpa gigi goyah dan luka sulit sembuh.",
  "diskriminator": "perdarahan + **gusi/gigi goyah + luka lambat sembuh** = kolagen (C); perdarahan + PT memanjang = K.",
  "level": "hard"
 },
 {
  "n": 63,
  "modul": "Biokimia · Vit larut air: Folat, B12 & vitamin C",
  "q": "Asupan vitamin C berlebihan dalam jangka panjang meningkatkan risiko batu ginjal karena…",
  "opsi": [
   "Kelebihannya dikeluarkan sebagai asam urat di urin",
   "Menaikkan absorpsi fosfat sehingga terbentuk kalsium fosfat",
   "Mengasamkan urin secara berlebihan sehingga sistin mengendap",
   "Kelebihannya dikeluarkan sebagai asam oksalat di urin",
   "Dioksidasi menjadi dehidroaskorbat yang langsung mengkristal"
  ],
  "kunciIndex": 3,
  "kunci": "Kelebihannya dikeluarkan sebagai asam oksalat di urin",
  "rationale": "Slide Sumber dan Berlebihan: **kelebihan vitamin C dikeluarkan dalam bentuk asam oksalat → risiko pembentukan batu ginjal**; gejala kelebihan lain: mual, kejang perut, diare, sakit kepala. Dehidroaskorbat adalah hasil oksidasi ireversibel, bukan bahan batu.  —  **Diskriminator:** vitamin C berlebih → **oksalat** → batu kalsium oksalat.",
  "grup": "Vit larut air: Folat, B12 & vitamin C",
  "bahas": "Slide Sumber dan Berlebihan: **kelebihan vitamin C dikeluarkan dalam bentuk asam oksalat → risiko pembentukan batu ginjal**; gejala kelebihan lain: mual, kejang perut, diare, sakit kepala. Dehidroaskorbat adalah hasil oksidasi ireversibel, bukan bahan batu.",
  "diskriminator": "vitamin C berlebih → **oksalat** → batu kalsium oksalat.",
  "level": "medium"
 },
 {
  "n": 64,
  "modul": "Biokimia · Mineral: Kalsium, fosfor & magnesium",
  "q": "Mineral berikut yang tergolong makromineral menurut kuliah adalah…",
  "opsi": [
   "Selenium (Se)",
   "Kromium (Cr)",
   "Molibdenum (Mo)",
   "Tembaga (Cu)",
   "Belerang (S)"
  ],
  "kunciIndex": 4,
  "kunci": "Belerang (S)",
  "rationale": "Slide Mineral: **makromineral = Ca, Mg, Na, K, P, S, Cl**; trace elemen esensial = Fe, I, Cu, Zn, Mn, F, Co, Mo, Se, Cr; possibly essential = Ni, tin, V, Si; non-esensial = Al, B, Ge, Cd, As, Pb, Hg. Belerang makromineral walau jarang diingat.  —  **Diskriminator:** makromineral = **tujuh**: Ca, P, Mg (tulang) + Na, K, Cl (elektrolit) + **S**.",
  "grup": "Mineral: Kalsium, fosfor & magnesium",
  "bahas": "Slide Mineral: **makromineral = Ca, Mg, Na, K, P, S, Cl**; trace elemen esensial = Fe, I, Cu, Zn, Mn, F, Co, Mo, Se, Cr; possibly essential = Ni, tin, V, Si; non-esensial = Al, B, Ge, Cd, As, Pb, Hg. Belerang makromineral walau jarang diingat.",
  "diskriminator": "makromineral = **tujuh**: Ca, P, Mg (tulang) + Na, K, Cl (elektrolit) + **S**.",
  "level": "easy"
 },
 {
  "n": 65,
  "modul": "Biokimia · Mineral: Kalsium, fosfor & magnesium",
  "q": "Sekitar 99 % kalsium tubuh terdapat di… dalam bentuk…",
  "opsi": [
   "Skeleton; kristal kalsium fosfat (hidroksiapatit)",
   "Otot rangka; kalsium yang terikat pada troponin C",
   "Plasma; kalsium terionisasi yang dapat berdifusi",
   "Skeleton; kalsium karbonat amorf di matriks kolagen",
   "Hepar; kalsium yang terikat feritin dan hemosiderin"
  ],
  "kunciIndex": 0,
  "kunci": "Skeleton; kristal kalsium fosfat (hidroksiapatit)",
  "rationale": "Slide Kalsium: jumlahnya terbanyak dibanding mineral lain (±1200 g/70 kg); **99 % di skeleton**; konstituen anorganik utama tulang adalah **kristal kalsium fosfat (mineral hidroksiapatit)**. Sebagian kecil di cairan tubuh (terionisasi) untuk koagulasi dan eksitabilitas.  —  **Diskriminator:** Ca tulang = **fosfat** (hidroksiapatit), bukan karbonat.",
  "grup": "Mineral: Kalsium, fosfor & magnesium",
  "bahas": "Slide Kalsium: jumlahnya terbanyak dibanding mineral lain (±1200 g/70 kg); **99 % di skeleton**; konstituen anorganik utama tulang adalah **kristal kalsium fosfat (mineral hidroksiapatit)**. Sebagian kecil di cairan tubuh (terionisasi) untuk koagulasi dan eksitabilitas.",
  "diskriminator": "Ca tulang = **fosfat** (hidroksiapatit), bukan karbonat.",
  "level": "easy"
 },
 {
  "n": 66,
  "modul": "Biokimia · Mineral: Kalsium, fosfor & magnesium",
  "q": "Faktor yang mempermudah absorpsi kalsium di usus halus bagian atas adalah…",
  "opsi": [
   "Fitat, oksalat, dan fosfat diet tinggi",
   "Suasana usus basa dan asam lemak bebas",
   "Diet rendah protein dan serat sereal",
   "Kafein, alkohol, dan antasida basa",
   "Vitamin D, laktosa, dan protein diet"
  ],
  "kunciIndex": 4,
  "kunci": "Vitamin D, laktosa, dan protein diet",
  "rationale": "Slide Absorpsi Kalsium: transport aktif terutama di usus halus bagian atas, diatur 1,25(OH)2-kolekalsiferol; **dipermudah vitamin D, laktosa, protein** (diet tinggi protein 15 % Ca diserap, rendah protein 5 %); flora asidofilik menurunkan pH dan membantu. **Dihambat** fitat, oksalat, fosfat (garam Ca tak larut), usus basa, dan asam lemak bebas (sabun Ca).  —  **Diskriminator:** asam + laktosa + protein + vitamin D → **naik**; fitat/oksalat/fosfat/basa/lemak → **turun**.",
  "grup": "Mineral: Kalsium, fosfor & magnesium",
  "bahas": "Slide Absorpsi Kalsium: transport aktif terutama di usus halus bagian atas, diatur 1,25(OH)2-kolekalsiferol; **dipermudah vitamin D, laktosa, protein** (diet tinggi protein 15 % Ca diserap, rendah protein 5 %); flora asidofilik menurunkan pH dan membantu. **Dihambat** fitat, oksalat, fosfat (garam Ca tak larut), usus basa, dan asam lemak bebas (sabun Ca).",
  "diskriminator": "asam + laktosa + protein + vitamin D → **naik**; fitat/oksalat/fosfat/basa/lemak → **turun**.",
  "level": "medium"
 },
 {
  "n": 67,
  "modul": "Biokimia · Mineral: Kalsium, fosfor & magnesium",
  "q": "Pasien dengan steatorea kronik mengalami hipokalsemia. Mekanisme lokal di lumen usus yang disebut kuliah adalah…",
  "opsi": [
   "Asam lemak bebas bereaksi dengan Ca membentuk sabun Ca tak larut",
   "Garam empedu mengikat Ca dan membawanya keluar bersama feses",
   "Trigliserida menghambat sekresi PTH sehingga kalsium tidak diserap",
   "Asam lemak bebas menurunkan pH sehingga garam Ca terlalu larut",
   "Lemak tak tercerna meningkatkan ekskresi Ca melalui urin pasien"
  ],
  "kunciIndex": 0,
  "kunci": "Asam lemak bebas bereaksi dengan Ca membentuk sabun Ca tak larut",
  "rationale": "Slide Absorpsi Ca: dihambat oleh **gangguan absorpsi lemak → asam lemak bebas bereaksi dengan Ca → sabun Ca yang tidak larut**. Garam Ca justru kurang larut di suasana basa, bukan terlalu larut di suasana asam. (Steatorea juga mengurangi absorpsi vitamin D, efek tambahan.)  —  **Diskriminator:** steatorea → Ca 'disabunkan' (**saponifikasi**) di lumen.",
  "grup": "Mineral: Kalsium, fosfor & magnesium",
  "bahas": "Slide Absorpsi Ca: dihambat oleh **gangguan absorpsi lemak → asam lemak bebas bereaksi dengan Ca → sabun Ca yang tidak larut**. Garam Ca justru kurang larut di suasana basa, bukan terlalu larut di suasana asam. (Steatorea juga mengurangi absorpsi vitamin D, efek tambahan.)",
  "diskriminator": "steatorea → Ca 'disabunkan' (**saponifikasi**) di lumen.",
  "level": "hard"
 },
 {
  "n": 68,
  "modul": "Biokimia · Mineral: Kalsium, fosfor & magnesium",
  "q": "Pasien muntah hebat berhari-hari sehingga terjadi alkalosis metabolik. Ia mengalami spasme karpopedal walau kalsium serum total normal. Penjelasannya adalah…",
  "opsi": [
   "pH darah naik meningkatkan ekskresi kalsium total sehingga timbul tetani",
   "pH darah naik menurunkan fraksi kalsium terionisasi sehingga timbul tetani",
   "Alkalosis menekan kalsitriol ginjal sehingga absorpsi kalsium terhenti",
   "Muntah membuang kalsium lambung sehingga kalsium total turun drastis",
   "pH darah naik menaikkan fraksi kalsium terionisasi sehingga otot kaku"
  ],
  "kunciIndex": 1,
  "kunci": "pH darah naik menurunkan fraksi kalsium terionisasi sehingga timbul tetani",
  "rationale": "Slide Metabolisme Ca: Ca plasma dalam tiga fraksi (terionisasi/difusibel, terikat protein/non-difusibel, terikat sitrat) yang saling seimbang; **penurunan Ca serum terionisasi → tetani, karena pH darah naik (alkalotic tetany, gastric tetany)**. Pada alkalosis, protein makin banyak mengikat Ca sehingga fraksi ion turun meski total tetap.  —  **Diskriminator:** alkalosis → Ca **terionisasi** turun (total tetap) → tetani; 'gastric tetany' = muntah.",
  "grup": "Mineral: Kalsium, fosfor & magnesium",
  "bahas": "Slide Metabolisme Ca: Ca plasma dalam tiga fraksi (terionisasi/difusibel, terikat protein/non-difusibel, terikat sitrat) yang saling seimbang; **penurunan Ca serum terionisasi → tetani, karena pH darah naik (alkalotic tetany, gastric tetany)**. Pada alkalosis, protein makin banyak mengikat Ca sehingga fraksi ion turun meski total tetap.",
  "diskriminator": "alkalosis → Ca **terionisasi** turun (total tetap) → tetani; 'gastric tetany' = muntah.",
  "level": "hard"
 },
 {
  "n": 69,
  "modul": "Biokimia · Mineral: Kalsium, fosfor & magnesium",
  "q": "Hasil laboratorium yang khas untuk hiperparatiroidisme menurut kuliah adalah…",
  "opsi": [
   "Ca serum turun, fosfat serum naik, fosfatase alkali normal",
   "Ca serum naik, fosfat serum naik, fosfatase alkali turun",
   "Ca serum naik, fosfat serum turun, fosfatase alkali naik",
   "Ca serum normal, fosfat serum turun, fosfatase alkali turun",
   "Ca serum turun, fosfat serum turun, fosfatase alkali naik"
  ],
  "kunciIndex": 2,
  "kunci": "Ca serum naik, fosfat serum turun, fosfatase alkali naik",
  "rationale": "Slide Status Penyakit: hiperparatiroidisme → **hiperkalsemia (12–22 mg/dL), fosfat serum turun**, reabsorpsi fosfat tubulus berkurang, **aktivitas fosfatase naik**, fosfor dan Ca urin naik dari dekalsifikasi tulang. Hipoparatiroid (pascaoperasi) → Ca < 7 mg/dL, fosfat darah tinggi.  —  **Diskriminator:** PTH: **Ca naik, P turun** (fosfaturia); tanpa PTH: Ca turun, P naik.",
  "grup": "Mineral: Kalsium, fosfor & magnesium",
  "bahas": "Slide Status Penyakit: hiperparatiroidisme → **hiperkalsemia (12–22 mg/dL), fosfat serum turun**, reabsorpsi fosfat tubulus berkurang, **aktivitas fosfatase naik**, fosfor dan Ca urin naik dari dekalsifikasi tulang. Hipoparatiroid (pascaoperasi) → Ca < 7 mg/dL, fosfat darah tinggi.",
  "diskriminator": "PTH: **Ca naik, P turun** (fosfaturia); tanpa PTH: Ca turun, P naik.",
  "level": "medium"
 },
 {
  "n": 70,
  "modul": "Biokimia · Mineral: Kalsium, fosfor & magnesium",
  "q": "Anak laki-laki 3 tahun dengan tungkai bengkok khas rakhitis tidak membaik dengan vitamin D dosis biasa. Fosfat serum rendah, ekskresi fosfat urin meningkat, dan ibunya mengalami kelainan serupa. Kelainan yang paling sesuai adalah…",
  "opsi": [
   "Rakhitis nutrisional akibat kurang paparan sinar UV dan asupan vitamin D",
   "Hipoparatiroidisme dengan fosfat serum tinggi dan kalsium serum rendah",
   "Hiperparatiroidisme primer akibat adenoma kelenjar paratiroid sejak lahir",
   "Rakhitis hipofosfatemik familial akibat defek transport fosfat usus dan tubulus",
   "Osteoporosis akibat diet tinggi protein yang meningkatkan kalsium urin"
  ],
  "kunciIndex": 3,
  "kunci": "Rakhitis hipofosfatemik familial akibat defek transport fosfat usus dan tubulus",
  "rationale": "Slide Renal Ricket: **familial hypophosphatemic rickets**, diturunkan **X-linked dominant**, P serum rendah, ekskresi urin meningkat, absorpsi Ca dan P usus berkurang, akibat **defek transport P oleh usus dan tubulus ginjal**; vitamin D dosis reguler tidak menghilangkan gejala → **rakhitis resisten vitamin D**. **Catatan:** slide menulis 'ekskresi bersama urin meningkat (**hipofosfaturia**)'; yang dimaksud fosfaturia/hiperfosfaturia. Slide juga menyamakan 'renal rickets' dengan rakhitis hipofosfatemik familial, padahal dalam literatur renal rickets biasanya dipakai untuk osteodistrofi ginjal pada gagal ginjal kronik.  —  **Diskriminator:** rakhitis yang **tak mempan vitamin D** + fosfat bocor ke urin + turunan = **hipofosfatemik familial**.",
  "grup": "Mineral: Kalsium, fosfor & magnesium",
  "bahas": "Slide Renal Ricket: **familial hypophosphatemic rickets**, diturunkan **X-linked dominant**, P serum rendah, ekskresi urin meningkat, absorpsi Ca dan P usus berkurang, akibat **defek transport P oleh usus dan tubulus ginjal**; vitamin D dosis reguler tidak menghilangkan gejala → **rakhitis resisten vitamin D**. **Catatan:** slide menulis 'ekskresi bersama urin meningkat (**hipofosfaturia**)'; yang dimaksud fosfaturia/hiperfosfaturia. Slide juga menyamakan 'renal rickets' dengan rakhitis hipofosfatemik familial, padahal dalam literatur renal rickets biasanya dipakai untuk osteodistrofi ginjal pada gagal ginjal kronik.",
  "diskriminator": "rakhitis yang **tak mempan vitamin D** + fosfat bocor ke urin + turunan = **hipofosfatemik familial**.",
  "level": "hard"
 },
 {
  "n": 71,
  "modul": "Biokimia · Mineral: Kalsium, fosfor & magnesium",
  "q": "Bayi pada minggu pertama yang diberi susu sapi lebih berisiko mengalami tetani hipokalsemik dibanding bayi ASI. Alasannya menurut kuliah adalah…",
  "opsi": [
   "Asupan kalsium tinggi; rasio Ca:P susu sapi 4:1, ASI 1:1",
   "Susu sapi tidak mengandung laktosa sehingga Ca tak terserap",
   "Asupan fosfor tinggi; rasio Ca:P susu sapi 1,2:1, ASI 2:1",
   "Asupan fosfor rendah; rasio Ca:P susu sapi 2:1, ASI 1,2:1",
   "Susu sapi tidak mengandung protein pembantu absorpsi Ca"
  ],
  "kunciIndex": 2,
  "kunci": "Asupan fosfor tinggi; rasio Ca:P susu sapi 1,2:1, ASI 2:1",
  "rationale": "Slide Kebutuhan dan Sumber fosfor: rasio Ca:P **susu sapi 1,2:1**, **susu manusia 2:1**; rasio yang dianjurkan untuk bayi 1,5:1 karena **intake P dari susu sapi dapat berkontribusi pada tetani hipokalsemik selama minggu pertama kehidupan**. Slide Metabolisme: bila salah satu (Ca atau P) diberikan banyak, ekskresi yang lain meningkat.  —  **Diskriminator:** fosfat **berlebih** → menekan Ca terionisasi → tetani neonatal.",
  "grup": "Mineral: Kalsium, fosfor & magnesium",
  "bahas": "Slide Kebutuhan dan Sumber fosfor: rasio Ca:P **susu sapi 1,2:1**, **susu manusia 2:1**; rasio yang dianjurkan untuk bayi 1,5:1 karena **intake P dari susu sapi dapat berkontribusi pada tetani hipokalsemik selama minggu pertama kehidupan**. Slide Metabolisme: bila salah satu (Ca atau P) diberikan banyak, ekskresi yang lain meningkat.",
  "diskriminator": "fosfat **berlebih** → menekan Ca terionisasi → tetani neonatal.",
  "level": "hard"
 },
 {
  "n": 72,
  "modul": "Biokimia · Mineral: Kalsium, fosfor & magnesium",
  "q": "Magnesium adalah kation utama di… dan di dalam sel berfungsi sebagai aktivator enzim…",
  "opsi": [
   "Cairan ekstrasel (plasma); enzim transfer gugus amino",
   "Jaringan lunak (intrasel); enzim karboksilasi glutamat",
   "Tulang dan gigi; enzim hidroksilasi residu prolin",
   "Jaringan lunak (intrasel); enzim transfer gugus fosfat",
   "Cairan serebrospinal; enzim transfer unit satu karbon"
  ],
  "kunciIndex": 3,
  "kunci": "Jaringan lunak (intrasel); enzim transfer gugus fosfat",
  "rationale": "Slide Magnesium: tubuh mengandung ±21 g Mg, 70 % terikat Ca dan P (tulang), sisanya di jaringan lunak; **kation utama jaringan lunak**; Mg intrasel berfungsi sebagai **aktivator enzim transfer gugus fosfat** (kinase, juga Mg2+ untuk TPP). RDA pria 350 mg, wanita 300 mg/hari.  —  **Diskriminator:** Mg2+ menempel pada **fosfat** (ATP, TPP) → semua kinase butuh Mg.",
  "grup": "Mineral: Kalsium, fosfor & magnesium",
  "bahas": "Slide Magnesium: tubuh mengandung ±21 g Mg, 70 % terikat Ca dan P (tulang), sisanya di jaringan lunak; **kation utama jaringan lunak**; Mg intrasel berfungsi sebagai **aktivator enzim transfer gugus fosfat** (kinase, juga Mg2+ untuk TPP). RDA pria 350 mg, wanita 300 mg/hari.",
  "diskriminator": "Mg2+ menempel pada **fosfat** (ATP, TPP) → semua kinase butuh Mg.",
  "level": "easy"
 },
 {
  "n": 73,
  "modul": "Biokimia · Mineral: Besi",
  "q": "Besi non-heme yang terikat protein (protein besi-sulfur) ditemukan pada enzim…",
  "opsi": [
   "Katalase dan peroksidase di peroksisom sel",
   "Hemoglobin dan mioglobin di eritrosit dan otot",
   "Sitokrom c dan sitokrom oksidase mitokondria",
   "Seruloplasmin dan superoksida dismutase plasma",
   "Suksinat dehidrogenase dan NADH dehidrogenase"
  ],
  "kunciIndex": 4,
  "kunci": "Suksinat dehidrogenase dan NADH dehidrogenase",
  "rationale": "Slide Besi Fungsi dan Distribusi: **besi heme** = Hb, mioglobin, sitokrom, katalase, peroksidase; **besi non-heme terikat protein = NADH dehidrogenase, suksinat dehidrogenase, protein besi-sulfur**. Seruloplasmin adalah protein tembaga.  —  **Diskriminator:** ada cincin porfirin (Hb, sitokrom, katalase) = **heme**; kluster Fe-S (kompleks I, II) = **non-heme**.",
  "grup": "Mineral: Besi",
  "bahas": "Slide Besi Fungsi dan Distribusi: **besi heme** = Hb, mioglobin, sitokrom, katalase, peroksidase; **besi non-heme terikat protein = NADH dehidrogenase, suksinat dehidrogenase, protein besi-sulfur**. Seruloplasmin adalah protein tembaga.",
  "diskriminator": "ada cincin porfirin (Hb, sitokrom, katalase) = **heme**; kluster Fe-S (kompleks I, II) = **non-heme**.",
  "level": "medium"
 },
 {
  "n": 74,
  "modul": "Biokimia · Mineral: Besi",
  "q": "Karena tubuh tidak memiliki jalur ekskresi untuk kelebihan besi, kadar besi tubuh terutama dikendalikan pada tahap…",
  "opsi": [
   "Absorpsi di usus",
   "Filtrasi di glomerulus",
   "Sekresi ke empedu",
   "Pengeluaran keringat",
   "Penyimpanan di limpa"
  ],
  "kunciIndex": 0,
  "kunci": "Absorpsi di usus",
  "rationale": "Slide Absorpsi Besi: kondisi normal besi diet sedikit diabsorpsi, ekskresi minimal; **tidak ada jalur ekskresi kelebihan besi, absorpsi harus dikendalikan**, jika tidak terakumulasi sampai toksik. Dari diet 10–20 mg/hari, < 10 % diserap. Ginjal gagal mengekskresi besi karena besi plasma terikat protein dan tidak terfiltrasi. **Catatan:** slide menulis absorpsi besi berlangsung 'di lambung dan duodenum'; literatur menyebut duodenum dan jejunum proksimal, dan kuliah Biokimia Pencernaan menaruh besi di jejunum. Lokasi ini tidak dijadikan kunci.  —  **Diskriminator:** besi = mineral yang diatur di **pintu masuk** (absorpsi), bukan pintu keluar.",
  "grup": "Mineral: Besi",
  "bahas": "Slide Absorpsi Besi: kondisi normal besi diet sedikit diabsorpsi, ekskresi minimal; **tidak ada jalur ekskresi kelebihan besi, absorpsi harus dikendalikan**, jika tidak terakumulasi sampai toksik. Dari diet 10–20 mg/hari, < 10 % diserap. Ginjal gagal mengekskresi besi karena besi plasma terikat protein dan tidak terfiltrasi. **Catatan:** slide menulis absorpsi besi berlangsung 'di lambung dan duodenum'; literatur menyebut duodenum dan jejunum proksimal, dan kuliah Biokimia Pencernaan menaruh besi di jejunum. Lokasi ini tidak dijadikan kunci.",
  "diskriminator": "besi = mineral yang diatur di **pintu masuk** (absorpsi), bukan pintu keluar.",
  "level": "easy"
 },
 {
  "n": 75,
  "modul": "Biokimia · Mineral: Besi",
  "q": "Menurut teori mucosal block, faktor pengontrol absorpsi besi di sel epitel usus adalah…",
  "opsi": [
   "Jumlah transferin bebas di dalam lumen usus",
   "Jumlah apoferitin pengikat besi di sel mukosa",
   "Kadar seruloplasmin di dalam sel mukosa usus",
   "Jumlah hemosiderin di dalam sel mukosa usus",
   "Kadar asam askorbat di dalam lumen usus"
  ],
  "kunciIndex": 1,
  "kunci": "Jumlah apoferitin pengikat besi di sel mukosa",
  "rationale": "Slide Mekanisme Absorpsi Besi: pengaturan oleh sel epitel usus (**teori mucosal block**); **jumlah protein pengikat besi (apoferitin) di sel mukosa merupakan faktor pengontrol**: Fe2+ dioksidasi menjadi Fe3+ dan berikatan dengan apoferitin → feritin; bila jenuh, tidak ada ambilan besi. Slide berikutnya menambahkan bahwa feritin intestinal lebih berperan sebagai penyimpan daripada pengontrol (pandangan lebih baru).  —  **Diskriminator:** mucosal block = sel mukosa **penuh feritin** → menolak besi baru.",
  "grup": "Mineral: Besi",
  "bahas": "Slide Mekanisme Absorpsi Besi: pengaturan oleh sel epitel usus (**teori mucosal block**); **jumlah protein pengikat besi (apoferitin) di sel mukosa merupakan faktor pengontrol**: Fe2+ dioksidasi menjadi Fe3+ dan berikatan dengan apoferitin → feritin; bila jenuh, tidak ada ambilan besi. Slide berikutnya menambahkan bahwa feritin intestinal lebih berperan sebagai penyimpan daripada pengontrol (pandangan lebih baru).",
  "diskriminator": "mucosal block = sel mukosa **penuh feritin** → menolak besi baru.",
  "level": "medium"
 },
 {
  "n": 76,
  "modul": "Biokimia · Mineral: Besi",
  "q": "Di plasma, besi diangkut transferin dalam bentuk… dan konversinya dipercepat oleh…",
  "opsi": [
   "Fe3+; seruloplasmin yang bekerja sebagai feroksidase",
   "Fe2+; ferireduktase yang mereduksi besi dari mukosa",
   "Fe3+; xantin oksidase yang mengandung molibdenum",
   "Fe2+; seruloplasmin yang bekerja sebagai feroksidase",
   "Fe3+; asam askorbat plasma yang bekerja sebagai reduktor"
  ],
  "kunciIndex": 0,
  "kunci": "Fe3+; seruloplasmin yang bekerja sebagai feroksidase",
  "rationale": "Slide Transport dalam Plasma: besi keluar dari sel mukosa ke darah portal sebagai Fe2+, **di plasma dioksidasi menjadi Fe3+ lalu berikatan dengan transferin** (2 atom Fe3+/mol); **seruloplasmin beraktivitas katalitik (serum feroksidase) mengubah Fe2+ → Fe3+**, memacu inkorporasi ke transferin. Ferireduktase bekerja saat memobilisasi feritin hepar.  —  **Diskriminator:** transferin hanya menerima **Fe3+**; pengoksidasinya = **seruloplasmin (Cu)**.",
  "grup": "Mineral: Besi",
  "bahas": "Slide Transport dalam Plasma: besi keluar dari sel mukosa ke darah portal sebagai Fe2+, **di plasma dioksidasi menjadi Fe3+ lalu berikatan dengan transferin** (2 atom Fe3+/mol); **seruloplasmin beraktivitas katalitik (serum feroksidase) mengubah Fe2+ → Fe3+**, memacu inkorporasi ke transferin. Ferireduktase bekerja saat memobilisasi feritin hepar.",
  "diskriminator": "transferin hanya menerima **Fe3+**; pengoksidasinya = **seruloplasmin (Cu)**.",
  "level": "medium"
 },
 {
  "n": 77,
  "modul": "Biokimia · Mineral: Besi",
  "q": "Wanita 28 tahun dengan menstruasi berlebihan, Hb rendah, eritrosit hipokrom mikrositer. Profil besi yang paling sesuai adalah…",
  "opsi": [
   "Besi serum turun, TIBC turun, persen kapasitas tak jenuh normal",
   "Besi serum turun, TIBC naik, kapasitas ikat besi tak jenuh naik",
   "Besi serum naik, TIBC turun, saturasi transferin mendekati 90 %",
   "Besi serum normal, TIBC normal, simpanan hemosiderin meningkat",
   "Besi serum turun, TIBC naik, saturasi transferin ikut meningkat"
  ],
  "kunciIndex": 1,
  "kunci": "Besi serum turun, TIBC naik, kapasitas ikat besi tak jenuh naik",
  "rationale": "Slide Defisiensi Besi: **anemia hipokromik mikrositik**. Slide kadar besi: normal besi terikat protein 100–140 µg/dL, TIBC 300–360 µg/dL (hanya 30–40 % terpakai); **anemia defisiensi besi: besi terikat protein plasma rendah, TIBC naik → kapasitas ikat tak jenuh > normal**. Penyakit hepar: TIBC rendah, persen tak jenuh tidak berbeda bermakna. Hemokromatosis: saturasi ±90 %.  —  **Diskriminator:** ADB: tubuh 'lapar besi' → **transferin (TIBC) naik**, saturasi turun.",
  "grup": "Mineral: Besi",
  "bahas": "Slide Defisiensi Besi: **anemia hipokromik mikrositik**. Slide kadar besi: normal besi terikat protein 100–140 µg/dL, TIBC 300–360 µg/dL (hanya 30–40 % terpakai); **anemia defisiensi besi: besi terikat protein plasma rendah, TIBC naik → kapasitas ikat tak jenuh > normal**. Penyakit hepar: TIBC rendah, persen tak jenuh tidak berbeda bermakna. Hemokromatosis: saturasi ±90 %.",
  "diskriminator": "ADB: tubuh 'lapar besi' → **transferin (TIBC) naik**, saturasi turun.",
  "level": "hard"
 },
 {
  "n": 78,
  "modul": "Biokimia · Mineral: Besi",
  "q": "Pria 50 tahun dengan kulit kecokelatan (bronze), diabetes melitus baru, dan sirosis hepatis. Saturasi transferin sekitar 90 %. Mekanisme penyakitnya adalah…",
  "opsi": [
   "Defisiensi seruloplasmin sehingga tembaga menumpuk di hepar dan ganglia basalis",
   "Feritin intestinal berlebih menghambat absorpsi besi sehingga terjadi anemia berat",
   "Absorpsi besi berlebih tanpa jalur ekskresi; besi bebas merusak hepar dan pankreas",
   "Besi heme gagal dilepas dari cincin porfirin sehingga menumpuk di lapisan kulit",
   "Fe3+ berlebih difiltrasi glomerulus lalu merusak tubulus dan menimbulkan diabetes"
  ],
  "kunciIndex": 2,
  "kunci": "Absorpsi besi berlebih tanpa jalur ekskresi; besi bebas merusak hepar dan pankreas",
  "rationale": "Slide Hemosiderosis/hemokromatosis: individu dengan kapasitas absorpsi Fe berlebih (20–45 %) setelah beberapa tahun (40–50 g) → **bronzed pigmentation kulit/hemokromatosis**; **efek toksik Fe tak terikat → kerusakan hepar (sirosis), DM, fibrosis pankreas**; protein pengikat Fe serum normal 30 % jenuh, pada hemokromatosis **90 % jenuh**. Besi terikat protein tidak terfiltrasi glomerulus.  —  **Diskriminator:** trias **bronze + DM + sirosis** + saturasi ~90 % = hemokromatosis (absorpsi tak terkendali).",
  "grup": "Mineral: Besi",
  "bahas": "Slide Hemosiderosis/hemokromatosis: individu dengan kapasitas absorpsi Fe berlebih (20–45 %) setelah beberapa tahun (40–50 g) → **bronzed pigmentation kulit/hemokromatosis**; **efek toksik Fe tak terikat → kerusakan hepar (sirosis), DM, fibrosis pankreas**; protein pengikat Fe serum normal 30 % jenuh, pada hemokromatosis **90 % jenuh**. Besi terikat protein tidak terfiltrasi glomerulus.",
  "diskriminator": "trias **bronze + DM + sirosis** + saturasi ~90 % = hemokromatosis (absorpsi tak terkendali).",
  "level": "hard"
 },
 {
  "n": 79,
  "modul": "Biokimia · Mineral: Besi",
  "q": "\"Siderosis Bantu\" pada masyarakat Bantu di Afrika terjadi karena…",
  "opsi": [
   "Diet tinggi fosfat dan fitat dari sereal utuh tiap hari",
   "Transfusi darah berulang pada penderita anemia hemolitik",
   "Mutasi turunan yang meningkatkan absorpsi besi di usus",
   "Diet tinggi jagung dan rendah fosfat, dimasak di wadah besi",
   "Diet tinggi daging merah, hati, dan buah sumber vitamin C"
  ],
  "kunciIndex": 3,
  "kunci": "Diet tinggi jagung dan rendah fosfat, dimasak di wadah besi",
  "rationale": "Slide Siderosis: **siderosis Bantu** = diet tinggi jagung, **rendah fosfor**, makanan **dimasak dengan alat dari besi**; kombinasi diet rendah fosfat dan tinggi besi meningkatkan absorpsi → siderosis; anemia defisiensi besi tidak dijumpai di masyarakat Bantu. Fosfat dan fitat justru menghambat absorpsi besi. Transfusi berulang = hemosiderosis transfusional; mutasi turunan = hemokromatosis.  —  **Diskriminator:** fosfat **mengendapkan** besi → diet **rendah fosfat** + besi tinggi = absorpsi berlebih.",
  "grup": "Mineral: Besi",
  "bahas": "Slide Siderosis: **siderosis Bantu** = diet tinggi jagung, **rendah fosfor**, makanan **dimasak dengan alat dari besi**; kombinasi diet rendah fosfat dan tinggi besi meningkatkan absorpsi → siderosis; anemia defisiensi besi tidak dijumpai di masyarakat Bantu. Fosfat dan fitat justru menghambat absorpsi besi. Transfusi berulang = hemosiderosis transfusional; mutasi turunan = hemokromatosis.",
  "diskriminator": "fosfat **mengendapkan** besi → diet **rendah fosfat** + besi tinggi = absorpsi berlebih.",
  "level": "medium"
 },
 {
  "n": 80,
  "modul": "Biokimia · Mineral: Besi",
  "q": "Bentuk simpanan besi yang larut dan mudah dimobilisasi saat terjadi perdarahan adalah…",
  "opsi": [
   "Hemosiderin, bentuk koloid",
   "Transferin, di plasma darah",
   "Laktoferin, di sekret kelenjar",
   "Mioglobin, di serabut otot",
   "Feritin, terutama di hepar"
  ],
  "kunciIndex": 4,
  "kunci": "Feritin, terutama di hepar",
  "rationale": "Slide Metabolisme besi: bentuk simpanan = **feritin dan hemosiderin**. **Feritin**: cadangan jangka pendek/sedang untuk melindungi kehilangan besi tiba-tiba karena perdarahan, di usus, **hepar (700 mg)**, limpa, sumsum tulang, **bentuk yang larut**. Hemosiderin terbentuk bila besi melebihi kapasitas feritin, bentuk koloid (35 % besi). Transferin adalah pengangkut, bukan simpanan.  —  **Diskriminator:** feritin = simpanan **larut, cepat**; hemosiderin = simpanan **tak larut, berlebih**.",
  "grup": "Mineral: Besi",
  "bahas": "Slide Metabolisme besi: bentuk simpanan = **feritin dan hemosiderin**. **Feritin**: cadangan jangka pendek/sedang untuk melindungi kehilangan besi tiba-tiba karena perdarahan, di usus, **hepar (700 mg)**, limpa, sumsum tulang, **bentuk yang larut**. Hemosiderin terbentuk bila besi melebihi kapasitas feritin, bentuk koloid (35 % besi). Transferin adalah pengangkut, bukan simpanan.",
  "diskriminator": "feritin = simpanan **larut, cepat**; hemosiderin = simpanan **tak larut, berlebih**.",
  "level": "easy"
 },
 {
  "n": 81,
  "modul": "Biokimia · Mineral: Trace elemen lain",
  "q": "Defisiensi tembaga dapat menimbulkan anemia karena…",
  "opsi": [
   "Tembaga merupakan atom pusat cincin heme pada hemoglobin manusia",
   "Tembaga diperlukan menghidrolisis folat poliglutamat di usus halus",
   "Tembaga menyusun faktor intrinsik untuk absorpsi vitamin B12",
   "Transport besi seluler dan plasma terganggu akibat feroksidase turun",
   "Tembaga adalah kofaktor ALA sintase pada langkah awal sintesis heme"
  ],
  "kunciIndex": 3,
  "kunci": "Transport besi seluler dan plasma terganggu akibat feroksidase turun",
  "rationale": "Slide Besi: **defek sintesis Hb karena anemia dijumpai pada defisiensi Cu**; **abnormalitas metabolisme Fe selama defisiensi Cu karena defek transport Fe seluler dan plasma**. Slide Copper: seruloplasmin berfungsi sebagai **enzim feroksidase** dalam metabolisme Fe. Hidrolisis poliglutamat butuh Zn; ALA sintase butuh PLP.  —  **Diskriminator:** anemia yang tidak membaik dengan besi saja → pikirkan **Cu (seruloplasmin)**.",
  "grup": "Mineral: Trace elemen lain",
  "bahas": "Slide Besi: **defek sintesis Hb karena anemia dijumpai pada defisiensi Cu**; **abnormalitas metabolisme Fe selama defisiensi Cu karena defek transport Fe seluler dan plasma**. Slide Copper: seruloplasmin berfungsi sebagai **enzim feroksidase** dalam metabolisme Fe. Hidrolisis poliglutamat butuh Zn; ALA sintase butuh PLP.",
  "diskriminator": "anemia yang tidak membaik dengan besi saja → pikirkan **Cu (seruloplasmin)**.",
  "level": "medium"
 },
 {
  "n": 82,
  "modul": "Biokimia · Mineral: Trace elemen lain",
  "q": "Defisiensi iodium jangka panjang menyebabkan…",
  "opsi": [
   "Fluorosis dan bercak email gigi",
   "Anemia hipokromik mikrositik",
   "Gangguan toleransi glukosa",
   "Kalsifikasi jaringan lunak dan ginjal",
   "Hipertrofi kelenjar tiroid (gondok)"
  ],
  "kunciIndex": 4,
  "kunci": "Hipertrofi kelenjar tiroid (gondok)",
  "rationale": "Slide Iodin: diperlukan dalam **sintesis hormon tiroid**; kebutuhan 100–150 µg/hari dewasa; **defisiensi jangka lama → hipertrofi tiroid**. Fluorosis = kelebihan F; gangguan toleransi glukosa = kekurangan Cr; anemia hipokrom = kekurangan Fe/Cu.  —  **Diskriminator:** iodium → hormon tiroid → kurang = kelenjar **membesar** mengompensasi.",
  "grup": "Mineral: Trace elemen lain",
  "bahas": "Slide Iodin: diperlukan dalam **sintesis hormon tiroid**; kebutuhan 100–150 µg/hari dewasa; **defisiensi jangka lama → hipertrofi tiroid**. Fluorosis = kelebihan F; gangguan toleransi glukosa = kekurangan Cr; anemia hipokrom = kekurangan Fe/Cu.",
  "diskriminator": "iodium → hormon tiroid → kurang = kelenjar **membesar** mengompensasi.",
  "level": "easy"
 },
 {
  "n": 83,
  "modul": "Biokimia · Mineral: Trace elemen lain",
  "q": "Asetazolamid menghambat karbonat anhidrase dengan cara…",
  "opsi": [
   "Mengikat atom Zn di molekul enzim",
   "Mengikat atom Cu di molekul enzim",
   "Mengikat atom Mg di molekul enzim",
   "Mengikat atom Mo di molekul enzim",
   "Mengikat atom Se di molekul enzim"
  ],
  "kunciIndex": 0,
  "kunci": "Mengikat atom Zn di molekul enzim",
  "rationale": "Slide Zink: Zn komponen esensial alkohol DH, fosfatase alkali, **karbonat anhidrase**, prokarboksipeptidase, SOD; **asetazolamid menghambat aktivitas CA dengan berikatan dengan atom Zn yang terdapat dalam molekul enzim**.  —  **Diskriminator:** karbonat anhidrase = metaloenzim **Zn**.",
  "grup": "Mineral: Trace elemen lain",
  "bahas": "Slide Zink: Zn komponen esensial alkohol DH, fosfatase alkali, **karbonat anhidrase**, prokarboksipeptidase, SOD; **asetazolamid menghambat aktivitas CA dengan berikatan dengan atom Zn yang terdapat dalam molekul enzim**.",
  "diskriminator": "karbonat anhidrase = metaloenzim **Zn**.",
  "level": "medium"
 },
 {
  "n": 84,
  "modul": "Biokimia · Mineral: Trace elemen lain",
  "q": "Kelompok enzim yang mengandung zink menurut kuliah adalah…",
  "opsi": [
   "Xantin oksidase, aldehid oksidase, dan sulfit oksidase",
   "Alkohol dehidrogenase, fosfatase alkali, karbonat anhidrase",
   "Sitokrom c oksidase, seruloplasmin, dan hemosianin",
   "Piruvat karboksilase, arginase, dan SOD mitokondria",
   "Glutation peroksidase dan enzim respirasi gugus SH"
  ],
  "kunciIndex": 1,
  "kunci": "Alkohol dehidrogenase, fosfatase alkali, karbonat anhidrase",
  "rationale": "Slide Zink: **alkohol DH, alkalin fosfatase, karbonat anhidrase, prokarboksipeptidase, SOD**; retinen reduktase identik dengan ADH. Xantin/aldehid/sulfit oksidase = **Mo**; sitokrom c oksidase, seruloplasmin, hemosianin = **Cu**; piruvat karboksilase, arginase (aktivasi), SOD mitokondria = **Mn**; glutation peroksidase = **Se**.  —  **Diskriminator:** Zn = **hidrolase/dehidrogenase** (ADH, ALP, CA); Mo = **oksidase** (xantin, sulfit); Cu = **oksidase** rantai napas/feroksidase.",
  "grup": "Mineral: Trace elemen lain",
  "bahas": "Slide Zink: **alkohol DH, alkalin fosfatase, karbonat anhidrase, prokarboksipeptidase, SOD**; retinen reduktase identik dengan ADH. Xantin/aldehid/sulfit oksidase = **Mo**; sitokrom c oksidase, seruloplasmin, hemosianin = **Cu**; piruvat karboksilase, arginase (aktivasi), SOD mitokondria = **Mn**; glutation peroksidase = **Se**.",
  "diskriminator": "Zn = **hidrolase/dehidrogenase** (ADH, ALP, CA); Mo = **oksidase** (xantin, sulfit); Cu = **oksidase** rantai napas/feroksidase.",
  "level": "medium"
 },
 {
  "n": 85,
  "modul": "Biokimia · Mineral: Trace elemen lain",
  "q": "Darah untuk pemeriksaan glukosa ditampung dalam tabung berisi natrium fluorida agar glikolisis oleh sel darah berhenti. Dasar biokimia yang sesuai kuliah adalah…",
  "opsi": [
   "Fluorida menghambat heksokinase dengan cara mengikat atom Zn-nya",
   "Fluorida menghambat akonitase sehingga siklus asam sitrat berhenti",
   "Fluorida menghambat enolase, enzim glikolisis yang diaktivasi Mg",
   "Fluorida menghambat piruvat kinase dengan cara mengikat ion K+",
   "Fluorida mengoksidasi NADH sehingga dehidrogenase gliseraldehida berhenti"
  ],
  "kunciIndex": 2,
  "kunci": "Fluorida menghambat enolase, enzim glikolisis yang diaktivasi Mg",
  "rationale": "Slide Fluorine: **F merupakan inhibitor enzim yang diaktivasi Mg (enolase)**. Penghambatan akonitase adalah efek **fluoroasetat** (setelah diubah menjadi fluorositrat), bukan ion fluorida. Penggunaan tabung NaF untuk sampel glukosa berasal dari literatur klinis.  —  **Diskriminator:** **fluorida** → enolase (glikolisis); **fluoroasetat** → fluorositrat → akonitase (Krebs).",
  "grup": "Mineral: Trace elemen lain",
  "bahas": "Slide Fluorine: **F merupakan inhibitor enzim yang diaktivasi Mg (enolase)**. Penghambatan akonitase adalah efek **fluoroasetat** (setelah diubah menjadi fluorositrat), bukan ion fluorida. Penggunaan tabung NaF untuk sampel glukosa berasal dari literatur klinis.",
  "diskriminator": "**fluorida** → enolase (glikolisis); **fluoroasetat** → fluorositrat → akonitase (Krebs).",
  "level": "hard"
 },
 {
  "n": 86,
  "modul": "Biokimia · Mineral: Trace elemen lain",
  "q": "Asupan molibdenum yang berlebihan dalam diet dapat menimbulkan gejala defisiensi…",
  "opsi": [
   "Besi",
   "Tembaga",
   "Zink",
   "Selenium",
   "Mangan"
  ],
  "kunciIndex": 1,
  "kunci": "Tembaga",
  "rationale": "Slide Molibdenum: komponen esensial **xantin oksidase, aldehid oksidase, sulfit oksidase** (detoksifikasi sulfit → sulfat); **diet Mo berlebih menginduksi simptom defisiensi tembaga**.  —  **Diskriminator:** Mo berlebih ↔ **Cu** turun (antagonis).",
  "grup": "Mineral: Trace elemen lain",
  "bahas": "Slide Molibdenum: komponen esensial **xantin oksidase, aldehid oksidase, sulfit oksidase** (detoksifikasi sulfit → sulfat); **diet Mo berlebih menginduksi simptom defisiensi tembaga**.",
  "diskriminator": "Mo berlebih ↔ **Cu** turun (antagonis).",
  "level": "medium"
 },
 {
  "n": 87,
  "modul": "Biokimia · Mineral: Trace elemen lain",
  "q": "Glutation peroksidase (mengandung Se) dan glutation reduktase (mengandung FAD) bekerja berpasangan melindungi eritrosit. Pernyataan yang benar adalah…",
  "opsi": [
   "Peroksidase mereduksi GSSG menjadi GSH; reduktase membentuk GSSG dari H2O2 sel",
   "Peroksidase memakai NADPH langsung; reduktase memakai H2O2 sebagai substratnya",
   "Peroksidase mengoksidasi GSH jadi GSSG; reduktase memulihkan GSH dengan NADPH",
   "Peroksidase dan reduktase sama-sama mengandung Se dan sama-sama membentuk GSSG",
   "Reduktase membentuk glutation teroksidasi; peroksidase menghasilkan NADPH baru"
  ],
  "kunciIndex": 2,
  "kunci": "Peroksidase mengoksidasi GSH jadi GSSG; reduktase memulihkan GSH dengan NADPH",
  "rationale": "Slide Selenium: **glutation peroksidase** (1 atom Se/subunit) mengkatalisis **2 GSH + H2O2 → GSSG + 2 H2O** dan GSH + ROOH → GSSG + ROH + H2O; reaksi pemulihan **NADPH + H+ + GSSG → 2 GSH** dikatalisis **glutation reduktase** (FAD, slide riboflavin). **Catatan:** slide Se menulis 'glutation teroksidasi dibentuk oleh aktivitas glutation reduktase'; itu terbalik, sebab reduktase membentuk glutation **tereduksi** (GSH), sesuai panah reaksi di slide yang sama.  —  **Diskriminator:** **peroksidase** memakai GSH untuk membuang peroksida (Se); **reduktase** mengisi ulang GSH (FAD + NADPH).",
  "grup": "Mineral: Trace elemen lain",
  "bahas": "Slide Selenium: **glutation peroksidase** (1 atom Se/subunit) mengkatalisis **2 GSH + H2O2 → GSSG + 2 H2O** dan GSH + ROOH → GSSG + ROH + H2O; reaksi pemulihan **NADPH + H+ + GSSG → 2 GSH** dikatalisis **glutation reduktase** (FAD, slide riboflavin). **Catatan:** slide Se menulis 'glutation teroksidasi dibentuk oleh aktivitas glutation reduktase'; itu terbalik, sebab reduktase membentuk glutation **tereduksi** (GSH), sesuai panah reaksi di slide yang sama.",
  "diskriminator": "**peroksidase** memakai GSH untuk membuang peroksida (Se); **reduktase** mengisi ulang GSH (FAD + NADPH).",
  "level": "hard"
 },
 {
  "n": 88,
  "modul": "Biokimia · Mineral: Trace elemen lain",
  "q": "Kromium trivalen berperan dalam tubuh dengan cara…",
  "opsi": [
   "Menjadi komponen vitamin B12 untuk pembentukan eritrosit",
   "Mengaktifkan arginase pada tahap akhir siklus urea",
   "Menjadi komponen esensial xantin oksidase di hati",
   "Bekerja bersama insulin memacu penggunaan glukosa",
   "Menyusun hormon tiroid tiroksin dan triiodotironin"
  ],
  "kunciIndex": 3,
  "kunci": "Bekerja bersama insulin memacu penggunaan glukosa",
  "rationale": "Slide Kromium: total tubuh dewasa < 6 mg; **kromium trivalen bekerja bersama insulin memacu penggunaan glukosa**. Komponen B12 = kobalt; aktivator arginase = mangan; xantin oksidase = molibdenum; hormon tiroid = iodium.  —  **Diskriminator:** Cr ↔ **insulin**; Co ↔ **B12**; Mn ↔ arginase/piruvat karboksilase.",
  "grup": "Mineral: Trace elemen lain",
  "bahas": "Slide Kromium: total tubuh dewasa < 6 mg; **kromium trivalen bekerja bersama insulin memacu penggunaan glukosa**. Komponen B12 = kobalt; aktivator arginase = mangan; xantin oksidase = molibdenum; hormon tiroid = iodium.",
  "diskriminator": "Cr ↔ **insulin**; Co ↔ **B12**; Mn ↔ arginase/piruvat karboksilase.",
  "level": "easy"
 },
 {
  "n": 89,
  "modul": "Biokimia · Mineral: Trace elemen lain",
  "q": "Mineral yang menjadi komponen SOD mitokondria serta mengaktifkan arginase dan isositrat dehidrogenase adalah…",
  "opsi": [
   "Magnesium",
   "Molibdenum",
   "Tembaga",
   "Kobalt",
   "Mangan"
  ],
  "kunciIndex": 4,
  "kunci": "Mangan",
  "rationale": "Slide Mangan: esensial untuk struktur tulang, reproduksi, fungsi SSP; **komponen piruvat karboksilase dan SOD mitokondria; mengaktifkan arginase**, isositrat DH, dan beberapa fosfotransferase; menghambat peroksidasi lipid; penyimpanan utama di ginjal dan hepar. SOD sitosol mengandung Cu dan Zn (slide Copper/Zink).  —  **Diskriminator:** SOD **mitokondria** = **Mn**; SOD sitosol = Cu-Zn.",
  "grup": "Mineral: Trace elemen lain",
  "bahas": "Slide Mangan: esensial untuk struktur tulang, reproduksi, fungsi SSP; **komponen piruvat karboksilase dan SOD mitokondria; mengaktifkan arginase**, isositrat DH, dan beberapa fosfotransferase; menghambat peroksidasi lipid; penyimpanan utama di ginjal dan hepar. SOD sitosol mengandung Cu dan Zn (slide Copper/Zink).",
  "diskriminator": "SOD **mitokondria** = **Mn**; SOD sitosol = Cu-Zn.",
  "level": "easy"
 },
 {
  "n": 90,
  "modul": "Biokimia · Mineral: Trace elemen lain",
  "q": "Kobalt dibutuhkan manusia terutama sebagai…",
  "opsi": [
   "Konstituen vitamin B12 untuk pembentukan eritrosit",
   "Aktivator enzim transfer fosfat di dalam otot",
   "Komponen sitokrom c oksidase rantai respirasi",
   "Komponen metalotionein pengikat logam di ginjal",
   "Kofaktor sulfit oksidase untuk detoksifikasi sulfit"
  ],
  "kunciIndex": 0,
  "kunci": "Konstituen vitamin B12 untuk pembentukan eritrosit",
  "rationale": "Slide Kobalt: **konstituen vitamin B12** (penting untuk pembentukan sel darah merah); enzim yang memerlukan B12: metilmalonil-KoA mutase, metil-THF oksidoreduktase, homosistein metiltransferase, ribonukleotida reduktase; mikroorganisme rumen memakai Co untuk sintesis B12. Metalotionein = Cd/Zn; sulfit oksidase = Mo; sitokrom c oksidase = Cu.  —  **Diskriminator:** manusia tidak memakai Co bebas; Co berguna hanya **di dalam B12**.",
  "grup": "Mineral: Trace elemen lain",
  "bahas": "Slide Kobalt: **konstituen vitamin B12** (penting untuk pembentukan sel darah merah); enzim yang memerlukan B12: metilmalonil-KoA mutase, metil-THF oksidoreduktase, homosistein metiltransferase, ribonukleotida reduktase; mikroorganisme rumen memakai Co untuk sintesis B12. Metalotionein = Cd/Zn; sulfit oksidase = Mo; sitokrom c oksidase = Cu.",
  "diskriminator": "manusia tidak memakai Co bebas; Co berguna hanya **di dalam B12**.",
  "level": "medium"
 }
];
