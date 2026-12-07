/* Bank soal Blok 1.3 — MATERI DOSEN: Metabolisme Protein (Jarot Subandono, FK UNS 2026), PDF 55 hlm.
   Disusun sendiri dari teks + render halaman (bagan transaminasi, siklus urea Harper, glukoneogenesis-TCA Lehninger,
   kerangka karbon Stryer). Bukan naskah asli; kunci dari analisis berkas. Butir UB asli ditandai [UB asli · UB 1.3 #n]
   (#14, 31, 33, 34, 35, 36, 98, 103).
   Ditandai **Catatan:** SGOT/SGPT disebut "produk" transaminasi (enzim); definisi deaminasi = definisi transaminasi;
   lisin "ganda" (literatur & gambar Stryer di slide: ketogenik murni) — pengecoh lisin di UB #14 diganti;
   "Alanin hidroksilase" (fenilalanin hidroksilase); PKU "tirosin tidak terbentuk … albino" vs slide sebelumnya;
   skrining PKU "aktivitas enzim di darah" (baku: kadar fenilalanin); teks siklus urea 1 ATP vs bagan 2 ATP di CPS I.
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }.
   Markup **tebal** saja (bukan HTML). Nomor n jangan diubah: progres localStorage dikunci per n. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-protein"] = [
 {
  "n": 1,
  "modul": "Biokimia · Protein: struktur, fungsi & interaksi",
  "q": "Menurut kuliah, unsur utama penyusun protein adalah…",
  "opsi": [
   "Asam lemak",
   "Monosakarida",
   "Asam amino",
   "Nukleotida",
   "Gliserol"
  ],
  "kunciIndex": 2,
  "kunci": "Asam amino",
  "rationale": "Slide Pendahuluan: unsur utama penyusun protein adalah asam amino. Protein sederhana hanya berisi asam amino; protein kompleks berisi asam amino plus bahan lain. Asam lemak dan gliserol menyusun lipid, monosakarida menyusun karbohidrat, nukleotida menyusun asam nukleat.  —  **Diskriminator:** tanya monomer → protein = asam amino; jangan tertukar dengan monomer makromolekul tetangga.",
  "grup": "Protein: struktur, fungsi & interaksi",
  "bahas": "Slide Pendahuluan: unsur utama penyusun protein adalah asam amino. Protein sederhana hanya berisi asam amino; protein kompleks berisi asam amino plus bahan lain. Asam lemak dan gliserol menyusun lipid, monosakarida menyusun karbohidrat, nukleotida menyusun asam nukleat.",
  "diskriminator": "tanya monomer → protein = asam amino; jangan tertukar dengan monomer makromolekul tetangga.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Biokimia · Protein: struktur, fungsi & interaksi",
  "q": "Hemoglobin, lipoprotein, dan glikoprotein digolongkan sebagai protein kompleks karena…",
  "opsi": [
   "mengandung asam amino plus gugus tambahan bukan asam amino",
   "tersusun dari lebih dari dua puluh jenis asam amino berbeda",
   "selalu memiliki struktur kuarterner dengan beberapa subunit",
   "hanya dapat disintesis oleh ribosom pada retikulum endoplasma",
   "mengandung ikatan disulfida di antara rantai polipeptidanya"
  ],
  "kunciIndex": 0,
  "kunci": "mengandung asam amino plus gugus tambahan bukan asam amino",
  "rationale": "Slide Pendahuluan: protein kompleks = asam amino + bahan tambahan, yaitu heme (hemoglobin), lipid (lipoprotein), atau karbohidrat (glikoprotein). Jumlah jenis asam amino, struktur kuarterner, atau ikatan disulfida tidak menentukan golongan sederhana/kompleks.  —  **Diskriminator:** sederhana = hanya asam amino; kompleks = ada gugus prostetik/tambahan (heme, lipid, karbohidrat).",
  "grup": "Protein: struktur, fungsi & interaksi",
  "bahas": "Slide Pendahuluan: protein kompleks = asam amino + bahan tambahan, yaitu heme (hemoglobin), lipid (lipoprotein), atau karbohidrat (glikoprotein). Jumlah jenis asam amino, struktur kuarterner, atau ikatan disulfida tidak menentukan golongan sederhana/kompleks.",
  "diskriminator": "sederhana = hanya asam amino; kompleks = ada gugus prostetik/tambahan (heme, lipid, karbohidrat).",
  "level": "easy"
 },
 {
  "n": 3,
  "modul": "Biokimia · Protein: struktur, fungsi & interaksi",
  "q": "Pasangan protein dan kelompok fungsinya yang tepat menurut pembagian di kuliah adalah…",
  "opsi": [
   "Tubulin – protein kontraktil",
   "Transferin – protein struktural",
   "Aktin – protein regulator",
   "Keratin – protein transport",
   "Interferon – protein pelindung"
  ],
  "kunciIndex": 4,
  "kunci": "Interferon – protein pelindung",
  "rationale": "Slide Macam dan Fungsi Protein: pelindung = Ig, interferon; transport = Hb, albumin, lipoprotein, transferin; kontraktil = aktin, miosin; struktural = kolagen, tubulin, keratin; regulator = hormon. Tubulin dan keratin struktural, aktin kontraktil, transferin pengangkut besi.  —  **Diskriminator:** transferin = TRANS-port (besi); tubulin/keratin/kolagen = struktural; aktin-miosin = kontraktil.",
  "grup": "Protein: struktur, fungsi & interaksi",
  "bahas": "Slide Macam dan Fungsi Protein: pelindung = Ig, interferon; transport = Hb, albumin, lipoprotein, transferin; kontraktil = aktin, miosin; struktural = kolagen, tubulin, keratin; regulator = hormon. Tubulin dan keratin struktural, aktin kontraktil, transferin pengangkut besi.",
  "diskriminator": "transferin = TRANS-port (besi); tubulin/keratin/kolagen = struktural; aktin-miosin = kontraktil.",
  "level": "medium"
 },
 {
  "n": 4,
  "modul": "Biokimia · Protein: struktur, fungsi & interaksi",
  "q": "Penyakit sapi gila (prion) dipakai dosen sebagai contoh prinsip…",
  "opsi": [
   "mutasi kodon start yang menghentikan sintesis protein",
   "perubahan bentuk protein yang mengubah fungsinya",
   "kekurangan asam amino esensial yang merusak otak",
   "hidrolisis ikatan peptida oleh protease lisosom",
   "penumpukan amonia akibat siklus urea yang macet"
  ],
  "kunciIndex": 1,
  "kunci": "perubahan bentuk protein yang mengubah fungsinya",
  "rationale": "Slide Struktur Protein: \"Protein berubah bentuk, berubah fungsi\", contohnya prion (mad cow). Pada prion, urutan asam aminonya sama, tetapi konformasinya (struktur sekunder–tersier) berubah dan protein menjadi patogen. Pengecoh lain menyangkut sintesis, gizi, atau katabolisme, bukan konformasi.  —  **Diskriminator:** prion = urutan SAMA, lipatan BERBEDA → fungsi berubah.",
  "grup": "Protein: struktur, fungsi & interaksi",
  "bahas": "Slide Struktur Protein: \"Protein berubah bentuk, berubah fungsi\", contohnya prion (mad cow). Pada prion, urutan asam aminonya sama, tetapi konformasinya (struktur sekunder–tersier) berubah dan protein menjadi patogen. Pengecoh lain menyangkut sintesis, gizi, atau katabolisme, bukan konformasi.",
  "diskriminator": "prion = urutan SAMA, lipatan BERBEDA → fungsi berubah.",
  "level": "medium"
 },
 {
  "n": 5,
  "modul": "Biokimia · Protein: struktur, fungsi & interaksi",
  "q": "Masuknya SARS-CoV-2 ke sel manusia memerlukan kecocokan antara protein spike virus dengan reseptor…",
  "opsi": [
   "CD4 (glikoprotein limfosit T helper)",
   "CXCR4 (reseptor kemokin pada sel T)",
   "reseptor transferin pada membran eritroblas",
   "ACE2 (angiotensin converting enzyme 2)",
   "GLUT1 (pengangkut glukosa di membran)"
  ],
  "kunciIndex": 3,
  "kunci": "ACE2 (angiotensin converting enzyme 2)",
  "rationale": "Slide Host-Pathogen Interaction: ligan–reseptor, protein spike SARS-CoV-2 dengan reseptor ACE2. CD4 dan CXCR4 adalah reseptor HIV (slide berikutnya), bukan SARS-CoV-2.  —  **Diskriminator:** SARS-CoV-2 → ACE2; HIV → CD4 + koreseptor CCR5/CXCR4.",
  "grup": "Protein: struktur, fungsi & interaksi",
  "bahas": "Slide Host-Pathogen Interaction: ligan–reseptor, protein spike SARS-CoV-2 dengan reseptor ACE2. CD4 dan CXCR4 adalah reseptor HIV (slide berikutnya), bukan SARS-CoV-2.",
  "diskriminator": "SARS-CoV-2 → ACE2; HIV → CD4 + koreseptor CCR5/CXCR4.",
  "level": "medium"
 },
 {
  "n": 6,
  "modul": "Biokimia · Protein: struktur, fungsi & interaksi",
  "q": "Setelah gp120 HIV berikatan dengan CD4, perubahan konformasi yang membuka gp41 untuk fusi membran dipicu oleh ikatan gp120 dengan…",
  "opsi": [
   "reseptor ACE2 pada epitel saluran napas",
   "reseptor kemokin CCR5 atau CXCR4",
   "imunoglobulin permukaan pada limfosit B",
   "reseptor transferin pada membran sel",
   "protein roptri parasit di makrofag"
  ],
  "kunciIndex": 1,
  "kunci": "reseptor kemokin CCR5 atau CXCR4",
  "rationale": "Slide Interaksi Ligan Reseptor: setelah gp120 menempel ke CD4, interaksi gp120 dengan reseptor kemokin CCR5 atau CXCR4 mengubah konformasi kompleks gp120/gp41 dan memaparkan gp41 untuk fusi membran. Inti slide: perlu kecocokan struktur ligan dan reseptor.  —  **Diskriminator:** HIV butuh DUA reseptor: CD4 (primer) + CCR5/CXCR4 (koreseptor kemokin).",
  "grup": "Protein: struktur, fungsi & interaksi",
  "bahas": "Slide Interaksi Ligan Reseptor: setelah gp120 menempel ke CD4, interaksi gp120 dengan reseptor kemokin CCR5 atau CXCR4 mengubah konformasi kompleks gp120/gp41 dan memaparkan gp41 untuk fusi membran. Inti slide: perlu kecocokan struktur ligan dan reseptor.",
  "diskriminator": "HIV butuh DUA reseptor: CD4 (primer) + CCR5/CXCR4 (koreseptor kemokin).",
  "level": "medium"
 },
 {
  "n": 7,
  "modul": "Biokimia · Protein: struktur, fungsi & interaksi",
  "q": "Enzim reverse transcriptase (RT) pada infeksi HIV berfungsi…",
  "opsi": [
   "menyisipkan DNA virus ke kromosom hospes",
   "menerjemahkan RNA virus menjadi protein",
   "memotong poliprotein virus menjadi protein matang",
   "mengubah genom RNA virus menjadi DNA",
   "menyalin DNA provirus menjadi mRNA baru"
  ],
  "kunciIndex": 3,
  "kunci": "mengubah genom RNA virus menjadi DNA",
  "rationale": "Slide Infeksi HIV: enzim RT mengubah genom RNA menjadi DNA; genom itu kemudian berintegrasi dengan kromosom hospes menjadi provirus. Penyisipan ke kromosom dikerjakan integrase, pemotongan poliprotein oleh protease (literatur), dan penyalinan provirus menjadi mRNA oleh RNA polimerase hospes.  —  **Diskriminator:** reverse = arah terbalik dari dogma sentral: RNA → DNA.",
  "grup": "Protein: struktur, fungsi & interaksi",
  "bahas": "Slide Infeksi HIV: enzim RT mengubah genom RNA menjadi DNA; genom itu kemudian berintegrasi dengan kromosom hospes menjadi provirus. Penyisipan ke kromosom dikerjakan integrase, pemotongan poliprotein oleh protease (literatur), dan penyalinan provirus menjadi mRNA oleh RNA polimerase hospes.",
  "diskriminator": "reverse = arah terbalik dari dogma sentral: RNA → DNA.",
  "level": "medium"
 },
 {
  "n": 8,
  "modul": "Biokimia · Protein: struktur, fungsi & interaksi",
  "q": "Pada ultrastruktur takizoit Toxoplasma gondii, organel di ujung apikal yang perannya dalam invasi dan intervensi imun ditonjolkan dosen adalah…",
  "opsi": [
   "Roptri (rhoptry)",
   "Apikoplas (apicoplast)",
   "Mikronema (microneme)",
   "Granula padat (dense granule)",
   "Konoid (conoid)"
  ],
  "kunciIndex": 0,
  "kunci": "Roptri (rhoptry)",
  "rationale": "Slide Ultrastruktur Takizoit dan slide berikutnya: \"Peran protein roptri – immune intervention\". Gambar ultrastruktur memuat roptri, mikronema, konoid, granula padat, dan apikoplas; yang judul slidenya disorot sebagai protein invasi adalah roptri.  —  **Diskriminator:** slide berjudul 'PERAN PROTEIN ROPTRI' → roptri.",
  "grup": "Protein: struktur, fungsi & interaksi",
  "bahas": "Slide Ultrastruktur Takizoit dan slide berikutnya: \"Peran protein roptri – immune intervention\". Gambar ultrastruktur memuat roptri, mikronema, konoid, granula padat, dan apikoplas; yang judul slidenya disorot sebagai protein invasi adalah roptri.",
  "diskriminator": "slide berjudul 'PERAN PROTEIN ROPTRI' → roptri.",
  "level": "medium"
 },
 {
  "n": 9,
  "modul": "Biokimia · Pencernaan protein",
  "q": "Menurut kuliah, pencernaan protein secara biokimiawi dimulai di…",
  "opsi": [
   "Rongga mulut",
   "Duodenum",
   "Jejunum",
   "Esofagus",
   "Lambung"
  ],
  "kunciIndex": 4,
  "kunci": "Lambung",
  "rationale": "Slide Lambung: pencernaan protein secara biokimiawi dimulai di lambung (pepsin). Rongga mulut tidak menyekresi protease; duodenum dan jejunum adalah tahap lanjut (tripsin, kimotripsin, peptidase).  —  **Diskriminator:** karbohidrat mulai di mulut (amilase ludah), lipid sedikit di mulut/lambung, protein mulai di LAMBUNG.",
  "grup": "Pencernaan protein",
  "bahas": "Slide Lambung: pencernaan protein secara biokimiawi dimulai di lambung (pepsin). Rongga mulut tidak menyekresi protease; duodenum dan jejunum adalah tahap lanjut (tripsin, kimotripsin, peptidase).",
  "diskriminator": "karbohidrat mulai di mulut (amilase ludah), lipid sedikit di mulut/lambung, protein mulai di LAMBUNG.",
  "level": "easy"
 },
 {
  "n": 10,
  "modul": "Biokimia · Pencernaan protein",
  "q": "Pepsinogen disekresi oleh…",
  "opsi": [
   "Sel parietal (oxyntic cell)",
   "Sel leher mukus (mucous neck)",
   "Sel utama (chief cell)",
   "Sel G (penghasil gastrin)",
   "Sel enteroendokrin (sel EC)"
  ],
  "kunciIndex": 2,
  "kunci": "Sel utama (chief cell)",
  "rationale": "Slide Lambung: sel parietal → HCl; chief cell → zimogen/proenzim pepsinogen → pepsin. Sel G menghasilkan gastrin, sel leher mukus menghasilkan mukus.  —  **Diskriminator:** chief = enzim (pepsinogen); parietal = asam (HCl).",
  "grup": "Pencernaan protein",
  "bahas": "Slide Lambung: sel parietal → HCl; chief cell → zimogen/proenzim pepsinogen → pepsin. Sel G menghasilkan gastrin, sel leher mukus menghasilkan mukus.",
  "diskriminator": "chief = enzim (pepsinogen); parietal = asam (HCl).",
  "level": "easy"
 },
 {
  "n": 11,
  "modul": "Biokimia · Pencernaan protein",
  "q": "Peran HCl lambung dalam pencernaan protein, sesuai bagan di kuliah, adalah…",
  "opsi": [
   "menghidrolisis ikatan peptida langsung menjadi asam amino bebas",
   "mengaktifkan tripsinogen menjadi tripsin di dalam lumen lambung",
   "menetralkan kimus sebelum kimus masuk ke bagian duodenum",
   "memecah proteosa menjadi dipeptida di permukaan mukosa lambung",
   "mengubah pepsinogen menjadi pepsin dan memberi pH optimumnya"
  ],
  "kunciIndex": 4,
  "kunci": "mengubah pepsinogen menjadi pepsin dan memberi pH optimumnya",
  "rationale": "Slide Lambung: HCl (sel parietal) → panah ke pepsinogen → pepsin, pH 1,5–2,5. HCl bukan enzim, jadi tidak menghidrolisis protein sampai asam amino. Tripsinogen diaktifkan di duodenum (enteropeptidase, literatur); penetralan kimus adalah tugas bikarbonat pankreas.  —  **Diskriminator:** HCl = aktivator + penyedia pH, bukan pemotong peptida.",
  "grup": "Pencernaan protein",
  "bahas": "Slide Lambung: HCl (sel parietal) → panah ke pepsinogen → pepsin, pH 1,5–2,5. HCl bukan enzim, jadi tidak menghidrolisis protein sampai asam amino. Tripsinogen diaktifkan di duodenum (enteropeptidase, literatur); penetralan kimus adalah tugas bikarbonat pankreas.",
  "diskriminator": "HCl = aktivator + penyedia pH, bukan pemotong peptida.",
  "level": "medium"
 },
 {
  "n": 12,
  "modul": "Biokimia · Pencernaan protein",
  "q": "pH optimum kerja pepsin menurut slide adalah…",
  "opsi": [
   "3,5–4,5",
   "1,5–2,5",
   "5,5–6,5",
   "7,0–7,4",
   "7,8–8,5"
  ],
  "kunciIndex": 1,
  "kunci": "1,5–2,5",
  "rationale": "Slide Lambung: pepsin bekerja pada pH 1,5–2,5. pH netral–basa adalah lingkungan enzim pankreas di usus halus.  —  **Diskriminator:** pepsin = enzim lambung = pH sangat asam.",
  "grup": "Pencernaan protein",
  "bahas": "Slide Lambung: pepsin bekerja pada pH 1,5–2,5. pH netral–basa adalah lingkungan enzim pankreas di usus halus.",
  "diskriminator": "pepsin = enzim lambung = pH sangat asam.",
  "level": "easy"
 },
 {
  "n": 13,
  "modul": "Biokimia · Pencernaan protein",
  "q": "Hasil kerja pepsin terhadap protein makanan di lambung adalah…",
  "opsi": [
   "Asam amino bebas",
   "Dipeptida dan tripeptida",
   "Proteosa dan pepton",
   "Polipeptida dan glukosa",
   "Oligopeptida dan amonia"
  ],
  "kunciIndex": 2,
  "kunci": "Proteosa dan pepton",
  "rationale": "Slide Lambung: protein → proteosa & pepton oleh pepsin. Asam amino bebas baru dihasilkan di usus halus oleh eksopeptidase (slide Katabolisme protein di usus halus). Pencernaan tidak menghasilkan amonia maupun glukosa dari protein.  —  **Diskriminator:** pepsin = endopeptidase → potongan besar (proteosa, pepton), bukan asam amino bebas.",
  "grup": "Pencernaan protein",
  "bahas": "Slide Lambung: protein → proteosa & pepton oleh pepsin. Asam amino bebas baru dihasilkan di usus halus oleh eksopeptidase (slide Katabolisme protein di usus halus). Pencernaan tidak menghasilkan amonia maupun glukosa dari protein.",
  "diskriminator": "pepsin = endopeptidase → potongan besar (proteosa, pepton), bukan asam amino bebas.",
  "level": "medium"
 },
 {
  "n": 14,
  "modul": "Biokimia · Pencernaan protein",
  "q": "Enzim berikut yang tergolong endopeptidase adalah…",
  "opsi": [
   "Karboksipeptidase",
   "Aminopeptidase",
   "Dipeptidase",
   "Kimotripsin",
   "Tripeptidase"
  ],
  "kunciIndex": 3,
  "kunci": "Kimotripsin",
  "rationale": "Slide usus halus: endopeptidase = pepsin, tripsin, kimotripsin; eksopeptidase = karboksipeptidase, aminopeptidase, tripeptidase, dipeptidase.  —  **Diskriminator:** nama berakhiran -peptidase dengan awalan ujung (karboksi-, amino-) atau ukuran (di-, tri-) = EKSO.",
  "grup": "Pencernaan protein",
  "bahas": "Slide usus halus: endopeptidase = pepsin, tripsin, kimotripsin; eksopeptidase = karboksipeptidase, aminopeptidase, tripeptidase, dipeptidase.",
  "diskriminator": "nama berakhiran -peptidase dengan awalan ujung (karboksi-, amino-) atau ukuran (di-, tri-) = EKSO.",
  "level": "easy"
 },
 {
  "n": 15,
  "modul": "Biokimia · Pencernaan protein",
  "q": "Perbedaan endopeptidase dan eksopeptidase yang benar adalah…",
  "opsi": [
   "endopeptidase memutus ikatan di tengah rantai, eksopeptidase dari ujungnya",
   "endopeptidase bekerja di dalam sel, eksopeptidase bekerja di lumen usus",
   "endopeptidase hanya dari lambung, eksopeptidase hanya dari pankreas",
   "endopeptidase menghasilkan asam amino, eksopeptidase menghasilkan pepton",
   "endopeptidase butuh pH basa, eksopeptidase selalu butuh pH asam"
  ],
  "kunciIndex": 0,
  "kunci": "endopeptidase memutus ikatan di tengah rantai, eksopeptidase dari ujungnya",
  "rationale": "Slide usus halus: endopeptidase memutus ikatan peptida di dalam rantai → peptida/polipeptida; eksopeptidase memecah dari ujung amino atau karboksil → asam amino dan sisa peptida. Endo- merujuk letak ikatan, bukan letak kerja di dalam sel. Tripsin (endopeptidase) berasal dari pankreas, bukan lambung.  —  **Diskriminator:** endo/ekso = posisi IKATAN di rantai, bukan lokasi enzim.",
  "grup": "Pencernaan protein",
  "bahas": "Slide usus halus: endopeptidase memutus ikatan peptida di dalam rantai → peptida/polipeptida; eksopeptidase memecah dari ujung amino atau karboksil → asam amino dan sisa peptida. Endo- merujuk letak ikatan, bukan letak kerja di dalam sel. Tripsin (endopeptidase) berasal dari pankreas, bukan lambung.",
  "diskriminator": "endo/ekso = posisi IKATAN di rantai, bukan lokasi enzim.",
  "level": "medium"
 },
 {
  "n": 16,
  "modul": "Biokimia · Pencernaan protein",
  "q": "Enzim yang memotong rantai polipeptida pada ujung karboksil bebas adalah…",
  "opsi": [
   "Kimotripsin",
   "Aminopeptidase",
   "Dipeptidase",
   "Karboksipeptidase",
   "Enteropeptidase (enterokinase)"
  ],
  "kunciIndex": 3,
  "kunci": "Karboksipeptidase",
  "rationale": "Slide usus halus: karboksipeptidase memotong pada ujung karboksil bebas; aminopeptidase pada ujung amino bebas. Kimotripsin adalah endopeptidase; enteropeptidase (literatur) mengaktifkan tripsinogen, bukan pemotong ujung rantai.  —  **Diskriminator:** nama eksopeptidase = nama ujung yang dipotong (karboksi-/amino-).",
  "grup": "Pencernaan protein",
  "bahas": "Slide usus halus: karboksipeptidase memotong pada ujung karboksil bebas; aminopeptidase pada ujung amino bebas. Kimotripsin adalah endopeptidase; enteropeptidase (literatur) mengaktifkan tripsinogen, bukan pemotong ujung rantai.",
  "diskriminator": "nama eksopeptidase = nama ujung yang dipotong (karboksi-/amino-).",
  "level": "medium"
 },
 {
  "n": 17,
  "modul": "Biokimia · Pencernaan protein",
  "q": "Terdapat banyak enzim yang memecah protein. Enzim yang bekerja pada tingkat terkecil, yaitu memecah peptida berisi dua asam amino, adalah…",
  "opsi": [
   "Pepsin",
   "Tripsin",
   "Dipeptidase",
   "Karboksipeptidase",
   "Aminopeptidase"
  ],
  "kunciIndex": 2,
  "kunci": "Dipeptidase",
  "rationale": "**[UB asli · UB 1.3 #98]** Kunci kating: dipeptidase, sesuai slide. Dipeptidase memecah dipeptida menjadi dua asam amino bebas, tahap paling akhir pencernaan protein. Pepsin dan tripsin endopeptidase yang menghasilkan potongan besar; karboksipeptidase dan aminopeptidase memangkas satu per satu dari ujung polipeptida yang lebih panjang. Batang soal kating (\"tingkat terkecil\") diperjelas.  —  **Diskriminator:** urutan ukuran substrat: protein (pepsin) → polipeptida (tripsin, kimotripsin) → oligopeptida (karboksi-/aminopeptidase) → tripeptida → DIPEPTIDA.",
  "grup": "Pencernaan protein",
  "bahas": "**[UB asli · UB 1.3 #98]** Kunci kating: dipeptidase, sesuai slide. Dipeptidase memecah dipeptida menjadi dua asam amino bebas, tahap paling akhir pencernaan protein. Pepsin dan tripsin endopeptidase yang menghasilkan potongan besar; karboksipeptidase dan aminopeptidase memangkas satu per satu dari ujung polipeptida yang lebih panjang. Batang soal kating (\"tingkat terkecil\") diperjelas.",
  "diskriminator": "urutan ukuran substrat: protein (pepsin) → polipeptida (tripsin, kimotripsin) → oligopeptida (karboksi-/aminopeptidase) → tripeptida → DIPEPTIDA.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #98"
 },
 {
  "n": 18,
  "modul": "Biokimia · Pencernaan protein",
  "q": "Seorang bayi dengan defisiensi enteropeptidase (enterokinase) bawaan mengalami diare kronik, edema, dan hipoproteinemia. Pencernaan protein terganggu terutama karena…",
  "opsi": [
   "tripsinogen tidak teraktifkan, sehingga zimogen pankreas lain ikut tidak aktif",
   "pepsinogen di lambung gagal diubah menjadi pepsin oleh asam lambung",
   "dipeptidase brush border tidak dapat disekresi ke dalam lumen usus halus",
   "HCl lambung tidak terbentuk sehingga protein makanan tidak terdenaturasi",
   "asam amino bebas gagal diserap oleh enterosit jejunum karena transporter rusak"
  ],
  "kunciIndex": 0,
  "kunci": "tripsinogen tidak teraktifkan, sehingga zimogen pankreas lain ikut tidak aktif",
  "rationale": "(literatur) Enteropeptidase brush border mengaktifkan tripsinogen menjadi tripsin; tripsin lalu mengaktifkan kimotripsinogen, proelastase, dan prokarboksipeptidase. Tanpa enzim ini seluruh endopeptidase dan karboksipeptidase pankreas tetap zimogen. Pepsin tetap aktif karena aktivasinya oleh HCl, jadi pencernaan lambung tidak terganggu. Kuliah menyebut tripsin dan kimotripsin sebagai endopeptidase usus halus.  —  **Diskriminator:** zimogen pankreas → kunci kaskadenya tripsin; tripsin diaktifkan enteropeptidase.",
  "grup": "Pencernaan protein",
  "bahas": "(literatur) Enteropeptidase brush border mengaktifkan tripsinogen menjadi tripsin; tripsin lalu mengaktifkan kimotripsinogen, proelastase, dan prokarboksipeptidase. Tanpa enzim ini seluruh endopeptidase dan karboksipeptidase pankreas tetap zimogen. Pepsin tetap aktif karena aktivasinya oleh HCl, jadi pencernaan lambung tidak terganggu. Kuliah menyebut tripsin dan kimotripsin sebagai endopeptidase usus halus.",
  "diskriminator": "zimogen pankreas → kunci kaskadenya tripsin; tripsin diaktifkan enteropeptidase.",
  "level": "hard"
 },
 {
  "n": 19,
  "modul": "Biokimia · Nitrogen & dekarboksilasi",
  "q": "Metabolisme asam amino disebut bagian dari metabolisme unsur tertentu, karena unsur itu dimiliki protein tetapi (menurut slide) tidak dimiliki karbohidrat dan lemak. Unsur tersebut adalah…",
  "opsi": [
   "Oksigen",
   "Nitrogen",
   "Karbon",
   "Hidrogen",
   "Belerang"
  ],
  "kunciIndex": 1,
  "kunci": "Nitrogen",
  "rationale": "Slide Metabolisme protein: metabolisme asam amino adalah bagian dari metabolisme nitrogen; N masuk tubuh lewat protein makanan dan tidak dimiliki karbohidrat maupun lemak (trigliserida). C, H, O dimiliki ketiga makronutrien. Belerang hanya ada pada sebagian asam amino (sistein, metionin).  —  **Diskriminator:** unsur pembeda protein = N (gugus amino).",
  "grup": "Nitrogen & dekarboksilasi",
  "bahas": "Slide Metabolisme protein: metabolisme asam amino adalah bagian dari metabolisme nitrogen; N masuk tubuh lewat protein makanan dan tidak dimiliki karbohidrat maupun lemak (trigliserida). C, H, O dimiliki ketiga makronutrien. Belerang hanya ada pada sebagian asam amino (sistein, metionin).",
  "diskriminator": "unsur pembeda protein = N (gugus amino).",
  "level": "easy"
 },
 {
  "n": 20,
  "modul": "Biokimia · Nitrogen & dekarboksilasi",
  "q": "Tiga proses metabolisme asam amino alfa yang dibahas di kuliah adalah…",
  "opsi": [
   "Glikolisis, transaminasi, deaminasi",
   "Dekarboksilasi, hidrolisis, glikasi",
   "Transaminasi, fosforilasi, beta-oksidasi",
   "Deaminasi, lipogenesis, ketogenesis",
   "Dekarboksilasi, transaminasi, deaminasi"
  ],
  "kunciIndex": 4,
  "kunci": "Dekarboksilasi, transaminasi, deaminasi",
  "rationale": "Slide Metabolisme protein dan asam amino alfa: (1) dekarboksilasi, (2) transaminasi, (3) deaminasi. Ketiganya mengenai gugus -COOH atau -NH2 asam amino; glikolisis, lipogenesis, dan beta-oksidasi adalah jalur karbohidrat/lipid.  —  **Diskriminator:** tiga reaksi = tiga cara mengutak-atik gugus fungsi asam amino: lepas COOH, pindah NH2, lepas NH2.",
  "grup": "Nitrogen & dekarboksilasi",
  "bahas": "Slide Metabolisme protein dan asam amino alfa: (1) dekarboksilasi, (2) transaminasi, (3) deaminasi. Ketiganya mengenai gugus -COOH atau -NH2 asam amino; glikolisis, lipogenesis, dan beta-oksidasi adalah jalur karbohidrat/lipid.",
  "diskriminator": "tiga reaksi = tiga cara mengutak-atik gugus fungsi asam amino: lepas COOH, pindah NH2, lepas NH2.",
  "level": "easy"
 },
 {
  "n": 21,
  "modul": "Biokimia · Nitrogen & dekarboksilasi",
  "q": "Reaksi dekarboksilasi asam amino RCH(NH2)COOH oleh enzim dekarboksilase menghasilkan…",
  "opsi": [
   "Asam keto alfa dan NH3",
   "Asam amino baru dan asam keto baru",
   "Amina primer dan CO2",
   "Urea dan ornitin",
   "Karbamoil fosfat dan ADP"
  ],
  "kunciIndex": 2,
  "kunci": "Amina primer dan CO2",
  "rationale": "Slide Proses Dekarboksilasi: gugus karboksil (-COOH) dilepas sebagai CO2 dan dihasilkan senyawa amino primer (RCH2NH2). Asam keto + NH3 adalah hasil deaminasi oksidatif; pasangan asam amino baru + asam keto baru adalah transaminasi.  —  **Diskriminator:** de-KARBOKSIL-asi → yang hilang COOH (jadi CO2), gugus amino tetap.",
  "grup": "Nitrogen & dekarboksilasi",
  "bahas": "Slide Proses Dekarboksilasi: gugus karboksil (-COOH) dilepas sebagai CO2 dan dihasilkan senyawa amino primer (RCH2NH2). Asam keto + NH3 adalah hasil deaminasi oksidatif; pasangan asam amino baru + asam keto baru adalah transaminasi.",
  "diskriminator": "de-KARBOKSIL-asi → yang hilang COOH (jadi CO2), gugus amino tetap.",
  "level": "easy"
 },
 {
  "n": 22,
  "modul": "Biokimia · Nitrogen & dekarboksilasi",
  "q": "Contoh senyawa yang terbentuk melalui reaksi dekarboksilasi asam amino adalah…",
  "opsi": [
   "Histamin dari histidin",
   "Tirosin dari fenilalanin",
   "Glutamat dari α-ketoglutarat",
   "Arginin dari argininosuksinat",
   "Piruvat dari alanin"
  ],
  "kunciIndex": 0,
  "kunci": "Histamin dari histidin",
  "rationale": "(literatur) Histamin = histidin yang kehilangan CO2 (amina biogenik), sesuai rumus dekarboksilasi di slide. Tirosin dibentuk dengan hidroksilasi, glutamat dari α-ketoglutarat dan piruvat dari alanin lewat transaminasi, arginin dari pemecahan argininosuksinat dalam siklus urea.  —  **Diskriminator:** dekarboksilasi menghasilkan AMINA (histamin, serotonin, GABA, dopamin), bukan asam amino atau asam keto.",
  "grup": "Nitrogen & dekarboksilasi",
  "bahas": "(literatur) Histamin = histidin yang kehilangan CO2 (amina biogenik), sesuai rumus dekarboksilasi di slide. Tirosin dibentuk dengan hidroksilasi, glutamat dari α-ketoglutarat dan piruvat dari alanin lewat transaminasi, arginin dari pemecahan argininosuksinat dalam siklus urea.",
  "diskriminator": "dekarboksilasi menghasilkan AMINA (histamin, serotonin, GABA, dopamin), bukan asam amino atau asam keto.",
  "level": "medium"
 },
 {
  "n": 23,
  "modul": "Biokimia · Nitrogen & dekarboksilasi",
  "q": "Hasil dekarboksilasi disebut slide sebagai zat antara yang masih mengandung N karena…",
  "opsi": [
   "gugus amino dipindahkan ke asam keto alfa lain oleh aminotransferase",
   "gugus amino dilepas sebagai NH3 bebas lalu diikat kembali oleh glutamat",
   "nitrogen diikat ornitin menjadi sitrulin di dalam mitokondria hepar",
   "nitrogen diubah menjadi urea di sitoplasma lalu dibuang lewat ginjal",
   "gugus amino tetap ada; hanya gugus karboksil yang lepas sebagai CO2"
  ],
  "kunciIndex": 4,
  "kunci": "gugus amino tetap ada; hanya gugus karboksil yang lepas sebagai CO2",
  "rationale": "Slide Proses Dekarboksilasi: memisahkan gugus karboksil sehingga terjadi ikatan baru berupa zat antara yang masih mengandung N; produk = amina primer + CO2. Pemindahan gugus amino adalah transaminasi; pelepasan NH3 adalah deaminasi.  —  **Diskriminator:** dekarboksilasi: N tetap tinggal; transaminasi: N pindah; deaminasi: N lepas.",
  "grup": "Nitrogen & dekarboksilasi",
  "bahas": "Slide Proses Dekarboksilasi: memisahkan gugus karboksil sehingga terjadi ikatan baru berupa zat antara yang masih mengandung N; produk = amina primer + CO2. Pemindahan gugus amino adalah transaminasi; pelepasan NH3 adalah deaminasi.",
  "diskriminator": "dekarboksilasi: N tetap tinggal; transaminasi: N pindah; deaminasi: N lepas.",
  "level": "medium"
 },
 {
  "n": 24,
  "modul": "Biokimia · Transaminasi",
  "q": "Pemindahan gugus amino dari satu asam amino ke asam keto alfa sehingga terbentuk asam amino baru dan asam keto baru disebut…",
  "opsi": [
   "Deaminasi oksidatif",
   "Transaminasi",
   "Dekarboksilasi",
   "Transamidasi",
   "Hidrolisis peptida"
  ],
  "kunciIndex": 1,
  "kunci": "Transaminasi",
  "rationale": "Slide Transamination: pemindahan gugus amino dari asam amino satu ke asam amino lainnya (melalui asam keto). Deaminasi oksidatif melepas NH3 bebas, dekarboksilasi melepas CO2.  —  **Diskriminator:** trans- = pindah; tidak ada NH3 bebas yang dilepas.",
  "grup": "Transaminasi",
  "bahas": "Slide Transamination: pemindahan gugus amino dari asam amino satu ke asam amino lainnya (melalui asam keto). Deaminasi oksidatif melepas NH3 bebas, dekarboksilasi melepas CO2.",
  "diskriminator": "trans- = pindah; tidak ada NH3 bebas yang dilepas.",
  "level": "easy"
 },
 {
  "n": 25,
  "modul": "Biokimia · Transaminasi",
  "q": "Pada bagan transaminasi di kuliah, akseptor gugus amino yang ditandai adalah α-ketoglutarat. Asam amino baru yang terbentuk darinya adalah…",
  "opsi": [
   "Glutamin",
   "Aspartat",
   "Alanin",
   "Glutamat",
   "Ornitin"
  ],
  "kunciIndex": 3,
  "kunci": "Glutamat",
  "rationale": "Bagan slide Transamination: asam amino + α-KG → (aminotransferase, PLP) → asam keto baru + GLU. α-ketoglutarat menerima NH2 menjadi glutamat. Glutamin adalah glutamat + NH3 (bentuk angkut amonia), bukan produk transaminasi.  —  **Diskriminator:** α-KG + NH2 → glutamat; glutamat + NH3 → glutamin.",
  "grup": "Transaminasi",
  "bahas": "Bagan slide Transamination: asam amino + α-KG → (aminotransferase, PLP) → asam keto baru + GLU. α-ketoglutarat menerima NH2 menjadi glutamat. Glutamin adalah glutamat + NH3 (bentuk angkut amonia), bukan produk transaminasi.",
  "diskriminator": "α-KG + NH2 → glutamat; glutamat + NH3 → glutamin.",
  "level": "medium"
 },
 {
  "n": 26,
  "modul": "Biokimia · Transaminasi",
  "q": "Kofaktor aminotransferase yang tertulis PLP pada bagan transaminasi berasal dari vitamin…",
  "opsi": [
   "B1 (tiamin)",
   "B6 (piridoksin)",
   "B2 (riboflavin)",
   "B3 (niasin)",
   "B12 (kobalamin)"
  ],
  "kunciIndex": 1,
  "kunci": "B6 (piridoksin)",
  "rationale": "Bagan slide: aminotransferase dengan PLP (piridoksal fosfat), bentuk aktif vitamin B6. TPP dari B1 dipakai dekarboksilasi oksidatif asam keto (PDH, α-KGDH), bukan transaminasi.  —  **Diskriminator:** semua reaksi pada gugus amino asam amino (transaminasi, dekarboksilasi) → PLP/B6.",
  "grup": "Transaminasi",
  "bahas": "Bagan slide: aminotransferase dengan PLP (piridoksal fosfat), bentuk aktif vitamin B6. TPP dari B1 dipakai dekarboksilasi oksidatif asam keto (PDH, α-KGDH), bukan transaminasi.",
  "diskriminator": "semua reaksi pada gugus amino asam amino (transaminasi, dekarboksilasi) → PLP/B6.",
  "level": "medium"
 },
 {
  "n": 27,
  "modul": "Biokimia · Transaminasi",
  "q": "Kofaktor yang dipakai bersama oleh aminotransferase dan oleh dekarboksilase asam amino (misalnya pembentukan histamin) adalah…",
  "opsi": [
   "Tiamin pirofosfat (vitamin B1)",
   "Biotin (vitamin B7)",
   "Tetrahidrofolat (asam folat)",
   "Piridoksal fosfat (vitamin B6)",
   "Adenosilkobalamin (vitamin B12)"
  ],
  "kunciIndex": 3,
  "kunci": "Piridoksal fosfat (vitamin B6)",
  "rationale": "Bagan transaminasi di slide menuliskan PLP. (literatur) Dekarboksilase asam amino (histidin, glutamat, DOPA) juga memakai PLP. TPP dipakai dekarboksilasi oksidatif asam ALFA-KETO, biotin untuk karboksilasi, B12 untuk mutase metilmalonil-KoA.  —  **Diskriminator:** dekarboksilasi ASAM AMINO = PLP; dekarboksilasi ASAM KETO = TPP.",
  "grup": "Transaminasi",
  "bahas": "Bagan transaminasi di slide menuliskan PLP. (literatur) Dekarboksilase asam amino (histidin, glutamat, DOPA) juga memakai PLP. TPP dipakai dekarboksilasi oksidatif asam ALFA-KETO, biotin untuk karboksilasi, B12 untuk mutase metilmalonil-KoA.",
  "diskriminator": "dekarboksilasi ASAM AMINO = PLP; dekarboksilasi ASAM KETO = TPP.",
  "level": "hard"
 },
 {
  "n": 28,
  "modul": "Biokimia · Transaminasi",
  "q": "SGPT (ALT) mengkatalisis pemindahan gugus amino pada pasangan reaksi…",
  "opsi": [
   "alanin + α-ketoglutarat → piruvat + glutamat",
   "aspartat + α-ketoglutarat → oksaloasetat + glutamat",
   "glutamat + NAD+ → α-ketoglutarat + NH4+",
   "ornitin + karbamoil fosfat → sitrulin + Pi",
   "fenilalanin + O2 → tirosin + H2O"
  ],
  "kunciIndex": 0,
  "kunci": "alanin + α-ketoglutarat → piruvat + glutamat",
  "rationale": "Slide Transamination menyebut SGOT dan SGPT. SGPT = alanin aminotransferase (ALT): alanin ↔ piruvat. SGOT = aspartat aminotransferase (AST): aspartat ↔ oksaloasetat. Glutamat dehidrogenase (deaminasi), OTC (siklus urea), dan fenilalanin hidroksilase bukan transaminase.  —  **Diskriminator:** P di SGPT = Piruvat (alanin); O di SGOT = Oksaloasetat (aspartat).",
  "grup": "Transaminasi",
  "bahas": "Slide Transamination menyebut SGOT dan SGPT. SGPT = alanin aminotransferase (ALT): alanin ↔ piruvat. SGOT = aspartat aminotransferase (AST): aspartat ↔ oksaloasetat. Glutamat dehidrogenase (deaminasi), OTC (siklus urea), dan fenilalanin hidroksilase bukan transaminase.",
  "diskriminator": "P di SGPT = Piruvat (alanin); O di SGOT = Oksaloasetat (aspartat).",
  "level": "medium"
 },
 {
  "n": 29,
  "modul": "Biokimia · Transaminasi",
  "q": "Slide transaminasi menulis \"produk yang dihasilkan antara lain SGOT dan SGPT\". Pernyataan yang benar tentang SGOT dan SGPT adalah…",
  "opsi": [
   "Keduanya asam amino baru hasil transaminasi di dalam hepatosit",
   "Keduanya asam keto alfa yang dilepas hepatosit ke dalam darah",
   "Keduanya hormon hepar yang memicu transaminasi di otot rangka",
   "Keduanya koenzim turunan vitamin B6 untuk reaksi transaminasi",
   "Keduanya enzim aminotransferase yang mengkatalisis transaminasi"
  ],
  "kunciIndex": 4,
  "kunci": "Keduanya enzim aminotransferase yang mengkatalisis transaminasi",
  "rationale": "**Catatan:** slide menyebut SGOT dan SGPT sebagai \"produk\" transaminasi. Itu keliru: SGOT (AST) dan SGPT (ALT) adalah ENZIM yang mengkatalisis transaminasi (serum glutamic-oxaloacetic/pyruvic transaminase). Produknya adalah asam amino baru dan asam keto baru. Koenzimnya PLP, bukan SGOT/SGPT.  —  **Diskriminator:** akhiran -ase / transaminASE = enzim, bukan produk.",
  "grup": "Transaminasi",
  "bahas": "**Catatan:** slide menyebut SGOT dan SGPT sebagai \"produk\" transaminasi. Itu keliru: SGOT (AST) dan SGPT (ALT) adalah ENZIM yang mengkatalisis transaminasi (serum glutamic-oxaloacetic/pyruvic transaminase). Produknya adalah asam amino baru dan asam keto baru. Koenzimnya PLP, bukan SGOT/SGPT.",
  "diskriminator": "akhiran -ase / transaminASE = enzim, bukan produk.",
  "level": "hard"
 },
 {
  "n": 30,
  "modul": "Biokimia · Transaminasi",
  "q": "Pria 39 tahun dengan hepatitis virus akut: SGPT 850 U/L, SGOT 600 U/L. Peningkatan kedua nilai ini mencerminkan…",
  "opsi": [
   "peningkatan transaminasi karena asupan protein yang berlebihan",
   "produksi urea hepar yang naik untuk membuang amonia darah",
   "kebocoran aminotransferase dari hepatosit yang rusak ke darah",
   "aktivasi enzim oleh vitamin B6 yang beredar dalam plasma",
   "penurunan ekskresi enzim melalui ginjal yang ikut rusak"
  ],
  "kunciIndex": 2,
  "kunci": "kebocoran aminotransferase dari hepatosit yang rusak ke darah",
  "rationale": "(literatur) SGOT/SGPT adalah enzim intraseluler (transaminase di slide). Kenaikannya di serum menandakan kerusakan sel yang membocorkan isi sel, terutama hepatosit (SGPT lebih spesifik hati). Kadarnya tidak naik karena diet tinggi protein atau karena produksi urea.  —  **Diskriminator:** enzim intrasel di serum = penanda KERUSAKAN sel, bukan aktivitas jalur.",
  "grup": "Transaminasi",
  "bahas": "(literatur) SGOT/SGPT adalah enzim intraseluler (transaminase di slide). Kenaikannya di serum menandakan kerusakan sel yang membocorkan isi sel, terutama hepatosit (SGPT lebih spesifik hati). Kadarnya tidak naik karena diet tinggi protein atau karena produksi urea.",
  "diskriminator": "enzim intrasel di serum = penanda KERUSAKAN sel, bukan aktivitas jalur.",
  "level": "hard"
 },
 {
  "n": 31,
  "modul": "Biokimia · Transaminasi",
  "q": "Pada bagan 'Asam amino, glukoneogenesis dan TCA', aspartat terbentuk melalui transaminasi dari…",
  "opsi": [
   "Piruvat",
   "α-Ketoglutarat",
   "Suksinil-KoA",
   "Asetil-KoA",
   "Oksaloasetat"
  ],
  "kunciIndex": 4,
  "kunci": "Oksaloasetat",
  "rationale": "Bagan slide (Lehninger Fig. 16-4): oksaloasetat ⇄ (transaminase) aspartat; piruvat ⇄ alanin; α-ketoglutarat ⇄ glutamat. Suksinil-KoA dan asetil-KoA tidak menerima gugus amino langsung menjadi asam amino standar.  —  **Diskriminator:** pasangan asam keto–asam amino: piruvat–alanin, OAA–aspartat, α-KG–glutamat.",
  "grup": "Transaminasi",
  "bahas": "Bagan slide (Lehninger Fig. 16-4): oksaloasetat ⇄ (transaminase) aspartat; piruvat ⇄ alanin; α-ketoglutarat ⇄ glutamat. Suksinil-KoA dan asetil-KoA tidak menerima gugus amino langsung menjadi asam amino standar.",
  "diskriminator": "pasangan asam keto–asam amino: piruvat–alanin, OAA–aspartat, α-KG–glutamat.",
  "level": "medium"
 },
 {
  "n": 32,
  "modul": "Biokimia · Transaminasi",
  "q": "Fungsi utama transaminasi dalam katabolisme asam amino adalah…",
  "opsi": [
   "membuang nitrogen langsung sebagai urea ke dalam darah",
   "mengumpulkan nitrogen dari banyak asam amino ke glutamat",
   "membentuk amina biogenik seperti histamin dan serotonin",
   "mengubah asam amino langsung menjadi asetil-KoA di sitosol",
   "menyintesis asam amino esensial dari asam keto di hepar"
  ],
  "kunciIndex": 1,
  "kunci": "mengumpulkan nitrogen dari banyak asam amino ke glutamat",
  "rationale": "Bagan transaminasi: berbagai asam amino menyerahkan NH2 ke α-KG → glutamat. Glutamat lalu dideaminasi (melepas NH3) atau menyerahkan N ke siklus urea. Transaminasi tidak membuang N sebagai urea; amina biogenik dibuat lewat dekarboksilasi; asam amino esensial tidak dapat dibuat karena tubuh tidak punya kerangka karbonnya.  —  **Diskriminator:** transaminasi = MEMINDAHKAN N, bukan membuangnya; buangannya lewat deaminasi + siklus urea.",
  "grup": "Transaminasi",
  "bahas": "Bagan transaminasi: berbagai asam amino menyerahkan NH2 ke α-KG → glutamat. Glutamat lalu dideaminasi (melepas NH3) atau menyerahkan N ke siklus urea. Transaminasi tidak membuang N sebagai urea; amina biogenik dibuat lewat dekarboksilasi; asam amino esensial tidak dapat dibuat karena tubuh tidak punya kerangka karbonnya.",
  "diskriminator": "transaminasi = MEMINDAHKAN N, bukan membuangnya; buangannya lewat deaminasi + siklus urea.",
  "level": "medium"
 },
 {
  "n": 33,
  "modul": "Biokimia · Deaminasi & nasib amonia",
  "q": "Definisi deaminasi pada slide (pemindahan -NH2 ke asam keto alfa sehingga terbentuk asam amino baru) sebenarnya menggambarkan transaminasi. Deaminasi oksidatif yang baku adalah…",
  "opsi": [
   "pemindahan gugus amino alanin ke α-ketoglutarat oleh alanin transaminase",
   "pelepasan gugus karboksil asam amino sebagai CO2 oleh dekarboksilase",
   "pelepasan gugus amino glutamat sebagai NH3 oleh glutamat dehidrogenase",
   "penggabungan NH3 dengan glutamat menjadi glutamin oleh glutamin sintetase",
   "pemecahan arginin menjadi urea dan ornitin oleh arginase di sitosol"
  ],
  "kunciIndex": 2,
  "kunci": "pelepasan gugus amino glutamat sebagai NH3 oleh glutamat dehidrogenase",
  "rationale": "**Catatan:** slide Deaminasi mendefinisikannya sebagai pemindahan -NH2 dari asam amino donor ke asam keto akseptor sehingga terbentuk asam amino baru dan asam keto baru, padahal itu definisi transaminasi di slide sebelumnya. (Harper, Lehninger) Deaminasi oksidatif = gugus amino dilepas sebagai NH3 bebas, terutama oleh glutamat dehidrogenase di mitokondria hepar, dengan sisa asam keto alfa (α-ketoglutarat). Glutamin sintetase justru mengikat NH3.  —  **Diskriminator:** deaminasi menghasilkan NH3 BEBAS; transaminasi tidak.",
  "grup": "Deaminasi & nasib amonia",
  "bahas": "**Catatan:** slide Deaminasi mendefinisikannya sebagai pemindahan -NH2 dari asam amino donor ke asam keto akseptor sehingga terbentuk asam amino baru dan asam keto baru, padahal itu definisi transaminasi di slide sebelumnya. (Harper, Lehninger) Deaminasi oksidatif = gugus amino dilepas sebagai NH3 bebas, terutama oleh glutamat dehidrogenase di mitokondria hepar, dengan sisa asam keto alfa (α-ketoglutarat). Glutamin sintetase justru mengikat NH3.",
  "diskriminator": "deaminasi menghasilkan NH3 BEBAS; transaminasi tidak.",
  "level": "hard"
 },
 {
  "n": 34,
  "modul": "Biokimia · Deaminasi & nasib amonia",
  "q": "Hasil deaminasi yang sudah tidak mengandung nitrogen adalah…",
  "opsi": [
   "Amina primer hasil dekarboksilasi",
   "Glutamin sebagai pengangkut amonia",
   "Karbamoil fosfat di mitokondria",
   "Asam keto alfa (kerangka karbon)",
   "Urea yang akan dibuang lewat ginjal"
  ],
  "kunciIndex": 3,
  "kunci": "Asam keto alfa (kerangka karbon)",
  "rationale": "Slide Deaminasi dan slide berikutnya: setelah gugus amino lepas, tersisa asam keto alfa (kerangka karbon) yang bisa dioksidasi jadi CO2 + H2O, diubah ke glukosa, atau ke asetoasetat. Amina primer, glutamin, karbamoil fosfat, dan urea semuanya masih mengandung N.  —  **Diskriminator:** pisahkan dua nasib: bagian TANPA N (kerangka karbon) vs bagian BER-N (NH3).",
  "grup": "Deaminasi & nasib amonia",
  "bahas": "Slide Deaminasi dan slide berikutnya: setelah gugus amino lepas, tersisa asam keto alfa (kerangka karbon) yang bisa dioksidasi jadi CO2 + H2O, diubah ke glukosa, atau ke asetoasetat. Amina primer, glutamin, karbamoil fosfat, dan urea semuanya masih mengandung N.",
  "diskriminator": "pisahkan dua nasib: bagian TANPA N (kerangka karbon) vs bagian BER-N (NH3).",
  "level": "easy"
 },
 {
  "n": 35,
  "modul": "Biokimia · Deaminasi & nasib amonia",
  "q": "Menurut kuliah, sebagian besar (±58 %) senyawa tanpa N hasil deaminasi akan…",
  "opsi": [
   "masuk jalur karbohidrat: dioksidasi jadi CO2 dan H2O atau dibentuk glukosa",
   "masuk jalur lipid: diubah menjadi asetoasetat lalu disimpan sebagai lemak",
   "dikeluarkan utuh melalui urin sebagai asam keto bebas tanpa diubah",
   "dirakit kembali menjadi protein baru melalui translasi di ribosom",
   "diikat ornitin lalu masuk siklus urea di dalam mitokondria hepar"
  ],
  "kunciIndex": 0,
  "kunci": "masuk jalur karbohidrat: dioksidasi jadi CO2 dan H2O atau dibentuk glukosa",
  "rationale": "Slide Peristiwa yang dialami persenyawaan tanpa N: umumnya (58 %) masuk garis metabolisme karbohidrat, lalu dioksidasi sempurna menjadi CO2 + H2O atau membentuk glukosa → glikogen. Karena itu sebagian besar asam amino glukogenik. Jalur lipid (asetoasetat) hanya untuk asam amino ketogenik seperti leusin.  —  **Diskriminator:** mayoritas asam amino glukogenik → nasib mayoritas kerangka karbon = jalur karbohidrat.",
  "grup": "Deaminasi & nasib amonia",
  "bahas": "Slide Peristiwa yang dialami persenyawaan tanpa N: umumnya (58 %) masuk garis metabolisme karbohidrat, lalu dioksidasi sempurna menjadi CO2 + H2O atau membentuk glukosa → glikogen. Karena itu sebagian besar asam amino glukogenik. Jalur lipid (asetoasetat) hanya untuk asam amino ketogenik seperti leusin.",
  "diskriminator": "mayoritas asam amino glukogenik → nasib mayoritas kerangka karbon = jalur karbohidrat.",
  "level": "medium"
 },
 {
  "n": 36,
  "modul": "Biokimia · Deaminasi & nasib amonia",
  "q": "Menurut slide, amonia dalam pool amonia tubuh dapat dipakai untuk keperluan anabolik berupa…",
  "opsi": [
   "sintesis kolesterol dan steroid",
   "sintesis asam lemak dan trigliserida",
   "sintesis glikogen dan laktosa",
   "sintesis purin dan pirimidin",
   "sintesis badan keton dan aseton"
  ],
  "kunciIndex": 3,
  "kunci": "sintesis purin dan pirimidin",
  "rationale": "Slide Peristiwa yang dialami persenyawaan yang masih mengandung N: masuk pool amoniak yang dipakai untuk (1) aminasi asam keto membentuk asam amino baru, (2) sintesis purin dan pirimidin. Kolesterol, asam lemak, glikogen, dan badan keton tidak mengandung nitrogen.  —  **Diskriminator:** pemakai N = molekul yang memang ber-N (asam amino, basa nukleotida).",
  "grup": "Deaminasi & nasib amonia",
  "bahas": "Slide Peristiwa yang dialami persenyawaan yang masih mengandung N: masuk pool amoniak yang dipakai untuk (1) aminasi asam keto membentuk asam amino baru, (2) sintesis purin dan pirimidin. Kolesterol, asam lemak, glikogen, dan badan keton tidak mengandung nitrogen.",
  "diskriminator": "pemakai N = molekul yang memang ber-N (asam amino, basa nukleotida).",
  "level": "medium"
 },
 {
  "n": 37,
  "modul": "Biokimia · Deaminasi & nasib amonia",
  "q": "Karena amonia toksik, di jaringan ia didetoksifikasi dengan diubah menjadi senyawa yang lalu diangkut melalui darah. Senyawa itu adalah…",
  "opsi": [
   "Glutamat",
   "Aspartat",
   "Glutamin",
   "Ornitin",
   "Kreatinin"
  ],
  "kunciIndex": 2,
  "kunci": "Glutamin",
  "rationale": "Slide yang sama: amonia yang toksik ditawarkan/didetoksifikasi dengan diubah menjadi glutamin, diangkut melalui darah ke ginjal (\"tidak ada sirkulasi amoniak dalam darah\"), lalu diekskresikan melalui urin sebagai amoniak. Glutamat adalah prekursornya (glutamat + NH3 → glutamin). Kreatinin bukan pengangkut amonia.  —  **Diskriminator:** glutamIN = glutamat yang sudah 'menyimpan' satu NH3 lagi (amida).",
  "grup": "Deaminasi & nasib amonia",
  "bahas": "Slide yang sama: amonia yang toksik ditawarkan/didetoksifikasi dengan diubah menjadi glutamin, diangkut melalui darah ke ginjal (\"tidak ada sirkulasi amoniak dalam darah\"), lalu diekskresikan melalui urin sebagai amoniak. Glutamat adalah prekursornya (glutamat + NH3 → glutamin). Kreatinin bukan pengangkut amonia.",
  "diskriminator": "glutamIN = glutamat yang sudah 'menyimpan' satu NH3 lagi (amida).",
  "level": "medium"
 },
 {
  "n": 38,
  "modul": "Biokimia · Deaminasi & nasib amonia",
  "q": "Menurut slide, glutamin pengangkut amonia yang tiba di ginjal akhirnya…",
  "opsi": [
   "melepas amonia yang diekskresikan melalui urin",
   "diubah menjadi urea oleh arginase di tubulus ginjal",
   "disimpan sebagai protein cadangan di otot rangka",
   "diubah menjadi kreatinin lalu difiltrasi glomerulus",
   "dikembalikan ke hepar untuk dioksidasi menjadi CO2"
  ],
  "kunciIndex": 0,
  "kunci": "melepas amonia yang diekskresikan melalui urin",
  "rationale": "Slide: glutamin diangkut melalui darah ke ginjal, kemudian diekskresikan melalui urin sebagai amoniak. Urea dibentuk di hepar (siklus urea), bukan di ginjal; kreatinin berasal dari kreatin otot.  —  **Diskriminator:** ginjal membuang N dalam dua bentuk: urea (dari hepar) dan NH4+ (dari glutamin di ginjal).",
  "grup": "Deaminasi & nasib amonia",
  "bahas": "Slide: glutamin diangkut melalui darah ke ginjal, kemudian diekskresikan melalui urin sebagai amoniak. Urea dibentuk di hepar (siklus urea), bukan di ginjal; kreatinin berasal dari kreatin otot.",
  "diskriminator": "ginjal membuang N dalam dua bentuk: urea (dari hepar) dan NH4+ (dari glutamin di ginjal).",
  "level": "medium"
 },
 {
  "n": 39,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Asam amino yang merupakan ketogenik murni adalah…",
  "opsi": [
   "Isoleusin",
   "Leusin",
   "Tirosin",
   "Fenilalanin",
   "Valin"
  ],
  "kunciIndex": 1,
  "kunci": "Leusin",
  "rationale": "**[UB asli · UB 1.3 #14]** Kunci kating: leusin, sesuai slide (\"hanya leusin asam amino bersifat ketogenik murni\"). Isoleusin, tirosin, fenilalanin bersifat ganda; valin glukogenik (suksinil-KoA). **Catatan:** naskah kating memuat lisin sebagai pengecoh. Slide memang menyebut lisin ganda, tetapi gambar Stryer di slide kuliah yang sama dan literatur baku (Harper, Lippincott) menggolongkan lisin juga ketogenik murni, sehingga soal asli punya dua jawaban yang dapat dibenarkan. Lisin diganti tirosin; pengecoh lain dilengkapi (soal kating hanya tiga opsi).  —  **Diskriminator:** ketogenik murni = L: Leusin (dan Lisin menurut literatur).",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "**[UB asli · UB 1.3 #14]** Kunci kating: leusin, sesuai slide (\"hanya leusin asam amino bersifat ketogenik murni\"). Isoleusin, tirosin, fenilalanin bersifat ganda; valin glukogenik (suksinil-KoA). **Catatan:** naskah kating memuat lisin sebagai pengecoh. Slide memang menyebut lisin ganda, tetapi gambar Stryer di slide kuliah yang sama dan literatur baku (Harper, Lippincott) menggolongkan lisin juga ketogenik murni, sehingga soal asli punya dua jawaban yang dapat dibenarkan. Lisin diganti tirosin; pengecoh lain dilengkapi (soal kating hanya tiga opsi).",
  "diskriminator": "ketogenik murni = L: Leusin (dan Lisin menurut literatur).",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #14"
 },
 {
  "n": 40,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Menurut slide, asam amino berikut yang bersifat ganda (glukogenik sekaligus ketogenik) adalah…",
  "opsi": [
   "Leusin",
   "Alanin",
   "Glutamat",
   "Aspartat",
   "Isoleusin"
  ],
  "kunciIndex": 4,
  "kunci": "Isoleusin",
  "rationale": "Slide: lisin, isoleusin, fenilalanin, dan tirosin bersifat ganda. Leusin ketogenik murni; alanin (piruvat), glutamat (α-KG), dan aspartat (oksaloasetat) glukogenik murni.  —  **Diskriminator:** isoleusin = dipecah jadi suksinil-KoA (gluko) + asetil-KoA (keto).",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "Slide: lisin, isoleusin, fenilalanin, dan tirosin bersifat ganda. Leusin ketogenik murni; alanin (piruvat), glutamat (α-KG), dan aspartat (oksaloasetat) glukogenik murni.",
  "diskriminator": "isoleusin = dipecah jadi suksinil-KoA (gluko) + asetil-KoA (keto).",
  "level": "medium"
 },
 {
  "n": 41,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Sebagian besar asam amino disebut glukogenik karena…",
  "opsi": [
   "kerangka karbonnya menjadi asetil-KoA yang lalu dipakai menyusun glukosa",
   "gugus aminonya dipakai langsung oleh hepar untuk menyusun molekul glukosa",
   "kerangka karbonnya menjadi piruvat atau zat antara Krebs yang bisa ke glukosa",
   "kerangka karbonnya menjadi asetoasetat yang lalu diubah hepar ke glukosa",
   "kerangka karbonnya disimpan sebagai glikogen otot tanpa melewati Krebs"
  ],
  "kunciIndex": 2,
  "kunci": "kerangka karbonnya menjadi piruvat atau zat antara Krebs yang bisa ke glukosa",
  "rationale": "Slide Metabolisme atom karbon dan bagan glukoneogenesis-TCA: kerangka karbon asam amino glukogenik masuk sebagai piruvat, α-KG, suksinil-KoA, fumarat, atau oksaloasetat, lalu lewat oksaloasetat → PEP → glukosa. Asetil-KoA dan asetoasetat tidak bisa menjadi glukosa secara netto (dua karbonnya hilang sebagai CO2 dalam Krebs). Nitrogen tidak ikut menyusun glukosa.  —  **Diskriminator:** glukogenik = berakhir di zat antara yang bisa menjadi OAA; ketogenik = berakhir di asetil-KoA/asetoasetat.",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "Slide Metabolisme atom karbon dan bagan glukoneogenesis-TCA: kerangka karbon asam amino glukogenik masuk sebagai piruvat, α-KG, suksinil-KoA, fumarat, atau oksaloasetat, lalu lewat oksaloasetat → PEP → glukosa. Asetil-KoA dan asetoasetat tidak bisa menjadi glukosa secara netto (dua karbonnya hilang sebagai CO2 dalam Krebs). Nitrogen tidak ikut menyusun glukosa.",
  "diskriminator": "glukogenik = berakhir di zat antara yang bisa menjadi OAA; ketogenik = berakhir di asetil-KoA/asetoasetat.",
  "level": "hard"
 },
 {
  "n": 42,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Leusin tidak dapat dipakai untuk glukoneogenesis karena…",
  "opsi": [
   "kerangka karbonnya hanya menjadi asetil-KoA dan asetoasetat",
   "leusin tidak dapat mengalami transaminasi di dalam hepar",
   "leusin langsung dibuang lewat urin dalam bentuk badan keton",
   "leusin hanya dimetabolisme di otak, tidak sampai ke hepar",
   "kerangka karbonnya menjadi oksaloasetat yang terjebak di mitokondria"
  ],
  "kunciIndex": 0,
  "kunci": "kerangka karbonnya hanya menjadi asetil-KoA dan asetoasetat",
  "rationale": "Slide: leusin ketogenik murni, berubah menjadi lemak melalui asam asetoasetat. Asetil-KoA tidak dapat diubah netto menjadi piruvat atau oksaloasetat (PDH ireversibel; di Krebs dua karbon lepas sebagai CO2). Leusin tetap ditransaminasi seperti asam amino rantai cabang lain (literatur: terutama di otot).  —  **Diskriminator:** asetil-KoA → glukosa: TIDAK mungkin secara netto.",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "Slide: leusin ketogenik murni, berubah menjadi lemak melalui asam asetoasetat. Asetil-KoA tidak dapat diubah netto menjadi piruvat atau oksaloasetat (PDH ireversibel; di Krebs dua karbon lepas sebagai CO2). Leusin tetap ditransaminasi seperti asam amino rantai cabang lain (literatur: terutama di otot).",
  "diskriminator": "asetil-KoA → glukosa: TIDAK mungkin secara netto.",
  "level": "hard"
 },
 {
  "n": 43,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Menurut slide, kelompok asam amino pembentuk piruvat adalah…",
  "opsi": [
   "Glutamat, glutamin, prolin, histidin",
   "Metionin, isoleusin, valin",
   "Aspartat dan asparagin",
   "Fenilalanin, tirosin, lisin, triptofan",
   "Alanin, serin, glisin, sistein"
  ],
  "kunciIndex": 4,
  "kunci": "Alanin, serin, glisin, sistein",
  "rationale": "Slide Metabolisme atom karbon kerangka asam amino alfa: pembentuk piruvat = hidroksiprolin, treonin, glisin, alanin, sistein, serin; pembentuk asetil-KoA = fenilalanin, tirosin, lisin, triptofan; α-KG = glutamat, glutamin, prolin, arginin, histidin; suksinil-KoA = metionin, isoleusin, valin; oksaloasetat = aspartat, asparagin.  —  **Diskriminator:** asam amino kecil (3C atau kurang: alanin, serin, glisin, sistein) → piruvat (3C).",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "Slide Metabolisme atom karbon kerangka asam amino alfa: pembentuk piruvat = hidroksiprolin, treonin, glisin, alanin, sistein, serin; pembentuk asetil-KoA = fenilalanin, tirosin, lisin, triptofan; α-KG = glutamat, glutamin, prolin, arginin, histidin; suksinil-KoA = metionin, isoleusin, valin; oksaloasetat = aspartat, asparagin.",
  "diskriminator": "asam amino kecil (3C atau kurang: alanin, serin, glisin, sistein) → piruvat (3C).",
  "level": "easy"
 },
 {
  "n": 44,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Selain glutamat dan glutamin, asam amino yang kerangka karbonnya masuk siklus Krebs lewat α-ketoglutarat adalah…",
  "opsi": [
   "Valin",
   "Histidin",
   "Asparagin",
   "Serin",
   "Tirosin"
  ],
  "kunciIndex": 1,
  "kunci": "Histidin",
  "rationale": "Slide: kelompok pembentuk α-ketoglutarat = glutamat, glutamin, prolin, arginin, histidin (asam amino 5C). Valin → suksinil-KoA, asparagin → oksaloasetat, serin → piruvat, tirosin → fumarat + asetoasetat.  —  **Diskriminator:** kelompok 'glutamat 5C': glutamat, glutamin, prolin, arginin, histidin → α-KG (5C).",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "Slide: kelompok pembentuk α-ketoglutarat = glutamat, glutamin, prolin, arginin, histidin (asam amino 5C). Valin → suksinil-KoA, asparagin → oksaloasetat, serin → piruvat, tirosin → fumarat + asetoasetat.",
  "diskriminator": "kelompok 'glutamat 5C': glutamat, glutamin, prolin, arginin, histidin → α-KG (5C).",
  "level": "medium"
 },
 {
  "n": 45,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Metionin, isoleusin, dan valin masuk siklus Krebs melalui…",
  "opsi": [
   "Fumarat",
   "Oksaloasetat",
   "α-Ketoglutarat",
   "Suksinil-KoA",
   "Asetil-KoA"
  ],
  "kunciIndex": 3,
  "kunci": "Suksinil-KoA",
  "rationale": "Slide: kelompok pembentuk suksinil-KoA = metionin, isoleusin, valin (bagan Lehninger juga memuat propionat → suksinil-KoA).  —  **Diskriminator:** jalur propionil-KoA → metilmalonil-KoA → SUKSINIL-KoA: Met, Ile, Val (dan Thr).",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "Slide: kelompok pembentuk suksinil-KoA = metionin, isoleusin, valin (bagan Lehninger juga memuat propionat → suksinil-KoA).",
  "diskriminator": "jalur propionil-KoA → metilmalonil-KoA → SUKSINIL-KoA: Met, Ile, Val (dan Thr).",
  "level": "easy"
 },
 {
  "n": 46,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Aspartat dan asparagin masuk siklus Krebs sebagai…",
  "opsi": [
   "Suksinil-KoA",
   "Oksaloasetat",
   "α-Ketoglutarat",
   "Piruvat",
   "Asetil-KoA"
  ],
  "kunciIndex": 1,
  "kunci": "Oksaloasetat",
  "rationale": "Slide: kelompok pembentuk oksaloasetat = aspartat dan asparagin (asam amino 4C → OAA 4C, lewat transaminasi).  —  **Diskriminator:** hitung karbon: aspartat 4C ↔ oksaloasetat 4C.",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "Slide: kelompok pembentuk oksaloasetat = aspartat dan asparagin (asam amino 4C → OAA 4C, lewat transaminasi).",
  "diskriminator": "hitung karbon: aspartat 4C ↔ oksaloasetat 4C.",
  "level": "easy"
 },
 {
  "n": 47,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Fenilalanin dan tirosin bersifat glukogenik sekaligus ketogenik karena kerangka karbonnya dipecah menjadi…",
  "opsi": [
   "Piruvat dan oksaloasetat",
   "Suksinil-KoA dan propionat",
   "α-Ketoglutarat dan glutamat",
   "Fumarat dan asetoasetat",
   "Oksaloasetat dan aspartat"
  ],
  "kunciIndex": 3,
  "kunci": "Fumarat dan asetoasetat",
  "rationale": "Bagan di slide (Lehninger dan Stryer): tirosin/fenilalanin → fumarat (masuk Krebs, glukogenik) dan → asetoasetil-KoA/asetil-KoA (ketogenik). Pasangan lain seluruhnya glukogenik, sehingga tidak menjelaskan sifat ketogenik.  —  **Diskriminator:** sifat ganda = SATU produk glukogenik + SATU produk ketogenik.",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "Bagan di slide (Lehninger dan Stryer): tirosin/fenilalanin → fumarat (masuk Krebs, glukogenik) dan → asetoasetil-KoA/asetil-KoA (ketogenik). Pasangan lain seluruhnya glukogenik, sehingga tidak menjelaskan sifat ketogenik.",
  "diskriminator": "sifat ganda = SATU produk glukogenik + SATU produk ketogenik.",
  "level": "hard"
 },
 {
  "n": 48,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Pada puasa lama, alanin dari otot dipakai hepar untuk glukoneogenesis. Urutan yang sesuai bagan 'Asam amino, glukoneogenesis dan TCA' adalah…",
  "opsi": [
   "alanin → piruvat → oksaloasetat → fosfoenolpiruvat → glukosa",
   "alanin → asetil-KoA → sitrat → oksaloasetat → glukosa",
   "alanin → piruvat → asetil-KoA → fosfoenolpiruvat → glukosa",
   "alanin → fumarat → malat → fosfoenolpiruvat → glukosa",
   "alanin → laktat → asetil-KoA → oksaloasetat → glukosa"
  ],
  "kunciIndex": 0,
  "kunci": "alanin → piruvat → oksaloasetat → fosfoenolpiruvat → glukosa",
  "rationale": "Bagan slide: alanin → (transaminase) piruvat → (piruvat karboksilase) oksaloasetat → (PEP karboksikinase) fosfoenolpiruvat → glukosa (panah tebal = jalur utama glukoneogenesis). Jalur lewat asetil-KoA tidak dapat menghasilkan glukosa netto.  —  **Diskriminator:** glukoneogenesis dari piruvat memutar lewat OAA → PEP, tidak pernah lewat asetil-KoA.",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "Bagan slide: alanin → (transaminase) piruvat → (piruvat karboksilase) oksaloasetat → (PEP karboksikinase) fosfoenolpiruvat → glukosa (panah tebal = jalur utama glukoneogenesis). Jalur lewat asetil-KoA tidak dapat menghasilkan glukosa netto.",
  "diskriminator": "glukoneogenesis dari piruvat memutar lewat OAA → PEP, tidak pernah lewat asetil-KoA.",
  "level": "hard"
 },
 {
  "n": 49,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Pada bagan glukoneogenesis dari asam amino di slide, enzim yang mengubah oksaloasetat menjadi fosfoenolpiruvat adalah…",
  "opsi": [
   "Piruvat karboksilase (PC)",
   "Piruvat kinase (PK)",
   "Piruvat dehidrogenase (PDH)",
   "Malat dehidrogenase (MDH)",
   "PEP karboksikinase (PEPCK)"
  ],
  "kunciIndex": 4,
  "kunci": "PEP karboksikinase (PEPCK)",
  "rationale": "Bagan slide (Lehninger Fig. 16-4): piruvat → OAA oleh piruvat karboksilase; OAA → PEP oleh phosphoenolpyruvate carboxykinase. Piruvat kinase bekerja searah glikolisis (PEP → piruvat), PDH mengubah piruvat menjadi asetil-KoA.  —  **Diskriminator:** karboksil-ASE menambah CO2 (piruvat → OAA); karboksiKINASE melepas CO2 + memakai GTP (OAA → PEP).",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "Bagan slide (Lehninger Fig. 16-4): piruvat → OAA oleh piruvat karboksilase; OAA → PEP oleh phosphoenolpyruvate carboxykinase. Piruvat kinase bekerja searah glikolisis (PEP → piruvat), PDH mengubah piruvat menjadi asetil-KoA.",
  "diskriminator": "karboksil-ASE menambah CO2 (piruvat → OAA); karboksiKINASE melepas CO2 + memakai GTP (OAA → PEP).",
  "level": "medium"
 },
 {
  "n": 50,
  "modul": "Biokimia · Kerangka karbon: glukogenik & ketogenik",
  "q": "Menurut literatur baku (Harper, Lippincott) dan gambar Stryer yang juga dipasang di slide kuliah, pasangan asam amino yang ketogenik murni adalah…",
  "opsi": [
   "Leusin dan isoleusin",
   "Lisin dan triptofan",
   "Leusin dan lisin",
   "Fenilalanin dan tirosin",
   "Leusin dan valin"
  ],
  "kunciIndex": 2,
  "kunci": "Leusin dan lisin",
  "rationale": "**Catatan:** teks slide menyebut \"hanya leusin\" ketogenik murni dan memasukkan lisin ke kelompok ganda (serta tidak menyebut triptofan). Gambar Stryer pada slide 'asam amino masuk siklus Krebs lewat mana' mewarnai leusin dan lisin sebagai ketogenik saja, sesuai Harper dan Lippincott. Isoleusin, triptofan, fenilalanin, tirosin bersifat ganda; valin glukogenik.  —  **Diskriminator:** ketogenik murni = dua L: Leusin, Lisin (literatur).",
  "grup": "Kerangka karbon: glukogenik & ketogenik",
  "bahas": "**Catatan:** teks slide menyebut \"hanya leusin\" ketogenik murni dan memasukkan lisin ke kelompok ganda (serta tidak menyebut triptofan). Gambar Stryer pada slide 'asam amino masuk siklus Krebs lewat mana' mewarnai leusin dan lisin sebagai ketogenik saja, sesuai Harper dan Lippincott. Isoleusin, triptofan, fenilalanin, tirosin bersifat ganda; valin glukogenik.",
  "diskriminator": "ketogenik murni = dua L: Leusin, Lisin (literatur).",
  "level": "hard"
 },
 {
  "n": 51,
  "modul": "Biokimia · Siklus urea",
  "q": "Siklus urea (siklus ornitin) berlangsung terutama di…",
  "opsi": [
   "Ginjal",
   "Otot rangka",
   "Usus halus",
   "Otak",
   "Hepar"
  ],
  "kunciIndex": 4,
  "kunci": "Hepar",
  "rationale": "Slide Katabolisme protein: hepar sebagai pusat metabolisme mengubah amonia menjadi urea melalui siklus urea; ginjal hanya mengeluarkan ureum lewat urin.  —  **Diskriminator:** hepar MEMBUAT urea, ginjal MEMBUANG urea.",
  "grup": "Siklus urea",
  "bahas": "Slide Katabolisme protein: hepar sebagai pusat metabolisme mengubah amonia menjadi urea melalui siklus urea; ginjal hanya mengeluarkan ureum lewat urin.",
  "diskriminator": "hepar MEMBUAT urea, ginjal MEMBUANG urea.",
  "level": "easy"
 },
 {
  "n": 52,
  "modul": "Biokimia · Siklus urea",
  "q": "Amonia masuk ke siklus ornitin bersama sebuah gas. Gas apakah itu?",
  "opsi": [
   "CO (karbonmonoksida)",
   "CO2 (karbondioksida)",
   "N2 (nitrogen)",
   "O2 (oksigen)",
   "NO (nitrogen monoksida)"
  ],
  "kunciIndex": 1,
  "kunci": "CO2 (karbondioksida)",
  "rationale": "**[UB asli · UB 1.3 #31]** Kunci kating: CO2, sesuai slide Siklus Urea: molekul NH3 bereaksi dengan CO2 + ATP, dikatalisis karbamoil fosfat sintetase, membentuk karbamoil fosfat. (Harper) bentuk yang dipakai enzim sebenarnya bikarbonat (HCO3-), bentuk terhidrasi CO2. Soal kating hanya tiga opsi; dua pengecoh ditambahkan.  —  **Diskriminator:** karbon urea berasal dari CO2/HCO3-; dua N-nya dari NH3 dan aspartat.",
  "grup": "Siklus urea",
  "bahas": "**[UB asli · UB 1.3 #31]** Kunci kating: CO2, sesuai slide Siklus Urea: molekul NH3 bereaksi dengan CO2 + ATP, dikatalisis karbamoil fosfat sintetase, membentuk karbamoil fosfat. (Harper) bentuk yang dipakai enzim sebenarnya bikarbonat (HCO3-), bentuk terhidrasi CO2. Soal kating hanya tiga opsi; dua pengecoh ditambahkan.",
  "diskriminator": "karbon urea berasal dari CO2/HCO3-; dua N-nya dari NH3 dan aspartat.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #31"
 },
 {
  "n": 53,
  "modul": "Biokimia · Siklus urea",
  "q": "Substrat awal / fase pertama pembentukan urea dibantu oleh enzim…",
  "opsi": [
   "Ornitin transkarbamoilase (OTC)",
   "Arginase (ARG1)",
   "Karbamoil fosfat sintetase I (CPS I)",
   "Argininosuksinat liase (ASL)",
   "Argininosuksinat sintetase (ASS)"
  ],
  "kunciIndex": 2,
  "kunci": "Karbamoil fosfat sintetase I (CPS I)",
  "rationale": "**[UB asli · UB 1.3 #35]** Kunci kating: carbamoyl phosphate synthase 1, sesuai slide: NH3 + CO2 + ATP → karbamoil fosfat oleh karbamoil-P sintetase, di mitokondria. OTC adalah langkah berikutnya (karbamoil fosfat + ornitin → sitrulin).  —  **Diskriminator:** langkah PERTAMA = membuat bahan baku (karbamoil fosfat) = CPS I.",
  "grup": "Siklus urea",
  "bahas": "**[UB asli · UB 1.3 #35]** Kunci kating: carbamoyl phosphate synthase 1, sesuai slide: NH3 + CO2 + ATP → karbamoil fosfat oleh karbamoil-P sintetase, di mitokondria. OTC adalah langkah berikutnya (karbamoil fosfat + ornitin → sitrulin).",
  "diskriminator": "langkah PERTAMA = membuat bahan baku (karbamoil fosfat) = CPS I.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #35"
 },
 {
  "n": 54,
  "modul": "Biokimia · Siklus urea",
  "q": "Produk akhir siklus urea, yaitu urea, dilepaskan dengan bantuan enzim…",
  "opsi": [
   "Karbamoil fosfat sintetase I (CPS I)",
   "Ornitin transkarbamoilase (OTC)",
   "Argininosuksinat liase (ASL)",
   "Arginase (ARG1)",
   "Argininosuksinat sintetase (ASS)"
  ],
  "kunciIndex": 3,
  "kunci": "Arginase (ARG1)",
  "rationale": "**[UB asli · UB 1.3 #34]** Kunci kating: arginase, sesuai slide: arginin dipecah oleh arginase menjadi urea dan ornitin; ornitin kembali ke mitokondria untuk putaran berikutnya.  —  **Diskriminator:** urea selalu 'dipotong' dari ARGININ → ARGInase.",
  "grup": "Siklus urea",
  "bahas": "**[UB asli · UB 1.3 #34]** Kunci kating: arginase, sesuai slide: arginin dipecah oleh arginase menjadi urea dan ornitin; ornitin kembali ke mitokondria untuk putaran berikutnya.",
  "diskriminator": "urea selalu 'dipotong' dari ARGININ → ARGInase.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #34"
 },
 {
  "n": 55,
  "modul": "Biokimia · Siklus urea",
  "q": "Dalam siklus urea, senyawa yang pembentukannya secara langsung memerlukan ATP adalah…",
  "opsi": [
   "Argininosuksinat",
   "Urea",
   "Sitrulin",
   "Fumarat",
   "Ornitin"
  ],
  "kunciIndex": 0,
  "kunci": "Argininosuksinat",
  "rationale": "**[UB asli · UB 1.3 #33]** Kunci kating: pembentukan argininosuksinat, sesuai slide: sitrulin + aspartat → argininosuksinat oleh \"condensing enzyme\" (argininosuksinat sintetase) dan ATP (bagan: Mg-ATP → AMP + PPi). **Catatan:** pembahasan kating sendiri mengakui karbamoil fosfat juga dibentuk dengan ATP (2 ATP, di mitokondria) tetapi tidak tersedia di opsi; slide pun menempatkannya sebelum \"reaksi awal siklus urea\". Sitrulin dibentuk tanpa ATP langsung (energinya dari ikatan fosfat karbamoil fosfat), jadi bukan jawaban. Kunci kating tetap benar.  —  **Diskriminator:** ATP dipakai di dua titik: CPS I (2 ATP, mitokondria) dan argininosuksinat sintetase (1 ATP → AMP, sitosol).",
  "grup": "Siklus urea",
  "bahas": "**[UB asli · UB 1.3 #33]** Kunci kating: pembentukan argininosuksinat, sesuai slide: sitrulin + aspartat → argininosuksinat oleh \"condensing enzyme\" (argininosuksinat sintetase) dan ATP (bagan: Mg-ATP → AMP + PPi). **Catatan:** pembahasan kating sendiri mengakui karbamoil fosfat juga dibentuk dengan ATP (2 ATP, di mitokondria) tetapi tidak tersedia di opsi; slide pun menempatkannya sebelum \"reaksi awal siklus urea\". Sitrulin dibentuk tanpa ATP langsung (energinya dari ikatan fosfat karbamoil fosfat), jadi bukan jawaban. Kunci kating tetap benar.",
  "diskriminator": "ATP dipakai di dua titik: CPS I (2 ATP, mitokondria) dan argininosuksinat sintetase (1 ATP → AMP, sitosol).",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #33"
 },
 {
  "n": 56,
  "modul": "Biokimia · Siklus urea",
  "q": "Asam amino pada siklus ornitin yang langsung menghasilkan urea adalah…",
  "opsi": [
   "Sitrulin",
   "Ornitin",
   "Fumarat",
   "Arginin",
   "Karnitin"
  ],
  "kunciIndex": 3,
  "kunci": "Arginin",
  "rationale": "**[UB asli · UB 1.3 #103]** Kunci kating: arginin, sesuai slide: arginin + H2O → (arginase) urea + ornitin. Sitrulin adalah prekursor argininosuksinat, fumarat adalah hasil samping pemecahan argininosuksinat, karnitin (pengecoh asli) adalah pengangkut asam lemak, bukan bagian siklus urea.  —  **Diskriminator:** urea langsung dari ARGININ; ornitin = sisa yang didaur ulang.",
  "grup": "Siklus urea",
  "bahas": "**[UB asli · UB 1.3 #103]** Kunci kating: arginin, sesuai slide: arginin + H2O → (arginase) urea + ornitin. Sitrulin adalah prekursor argininosuksinat, fumarat adalah hasil samping pemecahan argininosuksinat, karnitin (pengecoh asli) adalah pengangkut asam lemak, bukan bagian siklus urea.",
  "diskriminator": "urea langsung dari ARGININ; ornitin = sisa yang didaur ulang.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #103"
 },
 {
  "n": 57,
  "modul": "Biokimia · Siklus urea",
  "q": "Urutan zat antara siklus urea yang benar adalah…",
  "opsi": [
   "ornitin → arginin → argininosuksinat → sitrulin → ornitin",
   "sitrulin → ornitin → arginin → argininosuksinat → sitrulin",
   "ornitin → sitrulin → argininosuksinat → arginin → ornitin",
   "ornitin → argininosuksinat → sitrulin → arginin → ornitin",
   "arginin → sitrulin → ornitin → argininosuksinat → arginin"
  ],
  "kunciIndex": 2,
  "kunci": "ornitin → sitrulin → argininosuksinat → arginin → ornitin",
  "rationale": "Slide Siklus Urea: karbamoil-P + ornitin → sitrulin; sitrulin + aspartat → argininosuksinat; argininosuksinat → arginin + fumarat; arginin → urea + ornitin.  —  **Diskriminator:** tambah karbamoil (sitrulin) → tambah aspartat (argininosuksinat) → lepas fumarat (arginin) → lepas urea (kembali ornitin).",
  "grup": "Siklus urea",
  "bahas": "Slide Siklus Urea: karbamoil-P + ornitin → sitrulin; sitrulin + aspartat → argininosuksinat; argininosuksinat → arginin + fumarat; arginin → urea + ornitin.",
  "diskriminator": "tambah karbamoil (sitrulin) → tambah aspartat (argininosuksinat) → lepas fumarat (arginin) → lepas urea (kembali ornitin).",
  "level": "medium"
 },
 {
  "n": 58,
  "modul": "Biokimia · Siklus urea",
  "q": "Kondensasi karbamoil fosfat dengan ornitin menjadi sitrulin dikatalisis oleh…",
  "opsi": [
   "Ornitin transkarbamoilase",
   "Karbamoil fosfat sintetase I",
   "Argininosuksinat sintetase",
   "Argininosuksinat liase",
   "Arginase"
  ],
  "kunciIndex": 0,
  "kunci": "Ornitin transkarbamoilase",
  "rationale": "Slide: karbamoil-P berkondensasi dengan ornitin, dikatalisis ornitin transkarbamoilase, membentuk sitrulin. Nama enzim = memindahkan gugus karbamoil ke ornitin.  —  **Diskriminator:** trans-KARBAMOIL-ase ke ORNITIN → ornitin transkarbamoilase.",
  "grup": "Siklus urea",
  "bahas": "Slide: karbamoil-P berkondensasi dengan ornitin, dikatalisis ornitin transkarbamoilase, membentuk sitrulin. Nama enzim = memindahkan gugus karbamoil ke ornitin.",
  "diskriminator": "trans-KARBAMOIL-ase ke ORNITIN → ornitin transkarbamoilase.",
  "level": "medium"
 },
 {
  "n": 59,
  "modul": "Biokimia · Siklus urea",
  "q": "Atom nitrogen kedua pada urea masuk ke siklus urea melalui asam amino yang berkondensasi dengan sitrulin, yaitu…",
  "opsi": [
   "Glutamat",
   "Aspartat",
   "Glutamin",
   "Alanin",
   "Glisin"
  ],
  "kunciIndex": 1,
  "kunci": "Aspartat",
  "rationale": "Slide: argininosuksinat dibentuk dari kondensasi sitrulin dengan aspartat. N pertama urea berasal dari NH3 (via karbamoil fosfat), N kedua dari aspartat. Glutamat menyuplai NH3 lewat deaminasi dan aspartat lewat transaminasi, tetapi tidak masuk siklus secara langsung.  —  **Diskriminator:** dua N urea: satu dari NH3 bebas, satu dari ASPARTAT.",
  "grup": "Siklus urea",
  "bahas": "Slide: argininosuksinat dibentuk dari kondensasi sitrulin dengan aspartat. N pertama urea berasal dari NH3 (via karbamoil fosfat), N kedua dari aspartat. Glutamat menyuplai NH3 lewat deaminasi dan aspartat lewat transaminasi, tetapi tidak masuk siklus secara langsung.",
  "diskriminator": "dua N urea: satu dari NH3 bebas, satu dari ASPARTAT.",
  "level": "medium"
 },
 {
  "n": 60,
  "modul": "Biokimia · Siklus urea",
  "q": "Pemecahan argininosuksinat oleh enzim yang di slide disebut 'arginosuksinase' menghasilkan…",
  "opsi": [
   "Urea dan ornitin",
   "Sitrulin dan aspartat",
   "Ornitin dan fumarat",
   "Arginin dan malat",
   "Arginin dan fumarat"
  ],
  "kunciIndex": 4,
  "kunci": "Arginin dan fumarat",
  "rationale": "Slide: argininosuksinat dipecah oleh arginosuksinase (argininosuksinat liase) menjadi arginin dan fumarat. Urea + ornitin adalah hasil arginase; fumarat baru menjadi malat di siklus Krebs.  —  **Diskriminator:** kerangka karbon aspartat keluar sebagai FUMARAT; nitrogennya tertinggal di arginin.",
  "grup": "Siklus urea",
  "bahas": "Slide: argininosuksinat dipecah oleh arginosuksinase (argininosuksinat liase) menjadi arginin dan fumarat. Urea + ornitin adalah hasil arginase; fumarat baru menjadi malat di siklus Krebs.",
  "diskriminator": "kerangka karbon aspartat keluar sebagai FUMARAT; nitrogennya tertinggal di arginin.",
  "level": "medium"
 },
 {
  "n": 61,
  "modul": "Biokimia · Siklus urea",
  "q": "Fumarat yang dilepas siklus urea kembali menjadi aspartat untuk putaran berikutnya melalui urutan…",
  "opsi": [
   "fumarat → suksinat → oksaloasetat → (transaminasi) aspartat",
   "fumarat → oksaloasetat → sitrat → (transaminasi) aspartat",
   "fumarat → malat → oksaloasetat → (transaminasi) aspartat",
   "fumarat → malat → oksaloasetat → (dekarboksilasi) aspartat",
   "fumarat → malat → piruvat → (transaminasi) aspartat"
  ],
  "kunciIndex": 2,
  "kunci": "fumarat → malat → oksaloasetat → (transaminasi) aspartat",
  "rationale": "Slide Keterlibatan Siklus Krebs dengan Siklus Urea: fumarat → malat → oksaloasetat → (transaminasi) aspartat, yang dipakai membentuk argininosuksinat. Dekarboksilasi tidak menambahkan gugus amino; suksinat berada sebelum fumarat dalam siklus Krebs.  —  **Diskriminator:** aspartat dibuat dari OAA dengan MENAMBAH NH2 = transaminasi (pasangan OAA–aspartat).",
  "grup": "Siklus urea",
  "bahas": "Slide Keterlibatan Siklus Krebs dengan Siklus Urea: fumarat → malat → oksaloasetat → (transaminasi) aspartat, yang dipakai membentuk argininosuksinat. Dekarboksilasi tidak menambahkan gugus amino; suksinat berada sebelum fumarat dalam siklus Krebs.",
  "diskriminator": "aspartat dibuat dari OAA dengan MENAMBAH NH2 = transaminasi (pasangan OAA–aspartat).",
  "level": "hard"
 },
 {
  "n": 62,
  "modul": "Biokimia · Siklus urea",
  "q": "Langkah siklus urea yang berlangsung di dalam mitokondria hepatosit adalah…",
  "opsi": [
   "pembentukan karbamoil fosfat dan sitrulin",
   "pembentukan argininosuksinat dan arginin",
   "pemecahan arginin menjadi urea dan ornitin",
   "pelepasan fumarat dari argininosuksinat",
   "kondensasi sitrulin dengan aspartat"
  ],
  "kunciIndex": 0,
  "kunci": "pembentukan karbamoil fosfat dan sitrulin",
  "rationale": "Bagan Harper di slide: CPS I dan ornitin transkarbamoilase berada di dalam mitokondria; sitrulin keluar ke sitosol untuk dibentuk argininosuksinat, arginin, lalu urea. Pembahasan kating #33 juga menulis karbamoil fosfat di mitokondria, argininosuksinat di sitoplasma.  —  **Diskriminator:** dua langkah pertama (CPS I, OTC) di MITOKONDRIA; tiga sisanya di SITOSOL.",
  "grup": "Siklus urea",
  "bahas": "Bagan Harper di slide: CPS I dan ornitin transkarbamoilase berada di dalam mitokondria; sitrulin keluar ke sitosol untuk dibentuk argininosuksinat, arginin, lalu urea. Pembahasan kating #33 juga menulis karbamoil fosfat di mitokondria, argininosuksinat di sitoplasma.",
  "diskriminator": "dua langkah pertama (CPS I, OTC) di MITOKONDRIA; tiga sisanya di SITOSOL.",
  "level": "medium"
 },
 {
  "n": 63,
  "modul": "Biokimia · Siklus urea",
  "q": "Berdasarkan bagan Harper di slide, energi yang dipakai untuk membentuk satu molekul urea adalah…",
  "opsi": [
   "1 ATP, setara 1 ikatan fosfat berenergi tinggi",
   "2 ATP, setara 2 ikatan fosfat berenergi tinggi",
   "3 ATP, setara 3 ikatan fosfat berenergi tinggi",
   "4 ATP, setara 4 ikatan fosfat berenergi tinggi",
   "3 ATP, setara 4 ikatan fosfat berenergi tinggi"
  ],
  "kunciIndex": 4,
  "kunci": "3 ATP, setara 4 ikatan fosfat berenergi tinggi",
  "rationale": "Bagan: CPS I memakai 2 Mg-ATP → 2 ADP + Pi; argininosuksinat sintetase memakai 1 ATP → AMP + PPi (dua ikatan berenergi tinggi). Total 3 ATP = 4 ikatan berenergi tinggi. **Catatan:** teks slide hanya menulis \"NH3 + CO2 + ATP\" seolah satu ATP; bagan pada slide yang sama menunjukkan 2 ATP di langkah ini.  —  **Diskriminator:** ATP → AMP menghabiskan DUA ikatan berenergi tinggi, bukan satu.",
  "grup": "Siklus urea",
  "bahas": "Bagan: CPS I memakai 2 Mg-ATP → 2 ADP + Pi; argininosuksinat sintetase memakai 1 ATP → AMP + PPi (dua ikatan berenergi tinggi). Total 3 ATP = 4 ikatan berenergi tinggi. **Catatan:** teks slide hanya menulis \"NH3 + CO2 + ATP\" seolah satu ATP; bagan pada slide yang sama menunjukkan 2 ATP di langkah ini.",
  "diskriminator": "ATP → AMP menghabiskan DUA ikatan berenergi tinggi, bukan satu.",
  "level": "hard"
 },
 {
  "n": 64,
  "modul": "Biokimia · Siklus urea",
  "q": "Pada bagan siklus urea di slide, N-asetilglutamat tercantum di dekat langkah pertama. Perannya adalah…",
  "opsi": [
   "donor nitrogen kedua yang langsung membentuk molekul urea",
   "aktivator alosterik wajib bagi karbamoil fosfat sintetase I",
   "substrat yang berkondensasi dengan ornitin membentuk sitrulin",
   "kofaktor arginase untuk memecah arginin menjadi urea",
   "pengangkut ornitin dari sitosol masuk ke dalam mitokondria"
  ],
  "kunciIndex": 1,
  "kunci": "aktivator alosterik wajib bagi karbamoil fosfat sintetase I",
  "rationale": "(Harper) N-asetilglutamat adalah aktivator alosterik yang mutlak diperlukan CPS I; tanpanya CPS I tidak aktif. Bagan slide menempatkannya pada reaksi 1. Donor N kedua adalah aspartat; substrat bagi ornitin adalah karbamoil fosfat.  —  **Diskriminator:** CPS I (mitokondria, urea) butuh N-asetilglutamat; CPS II (sitosol, pirimidin) tidak.",
  "grup": "Siklus urea",
  "bahas": "(Harper) N-asetilglutamat adalah aktivator alosterik yang mutlak diperlukan CPS I; tanpanya CPS I tidak aktif. Bagan slide menempatkannya pada reaksi 1. Donor N kedua adalah aspartat; substrat bagi ornitin adalah karbamoil fosfat.",
  "diskriminator": "CPS I (mitokondria, urea) butuh N-asetilglutamat; CPS II (sitosol, pirimidin) tidak.",
  "level": "hard"
 },
 {
  "n": 65,
  "modul": "Biokimia · Siklus urea",
  "q": "Bayi laki-laki 3 hari datang dengan muntah, letargi, dan amonia darah sangat tinggi. Asam orotat urin meningkat, sitrulin plasma rendah. Enzim yang paling mungkin defisien adalah…",
  "opsi": [
   "Karbamoil fosfat sintetase I",
   "Argininosuksinat sintetase",
   "Argininosuksinat liase",
   "Ornitin transkarbamoilase",
   "Arginase"
  ],
  "kunciIndex": 3,
  "kunci": "Ornitin transkarbamoilase",
  "rationale": "(literatur) Pada defisiensi OTC, karbamoil fosfat menumpuk di mitokondria, bocor ke sitosol, dan masuk jalur pirimidin → asam orotat naik; sitrulin tidak terbentuk sehingga rendah. Defisiensi CPS I juga hiperamonemia dengan sitrulin rendah, tetapi asam orotat tidak naik. Defisiensi argininosuksinat sintetase memberi sitrulin tinggi. Enzim dan urutannya sesuai slide Siklus Urea.  —  **Diskriminator:** hiperamonemia + orotat naik + sitrulin rendah = blok tepat SETELAH karbamoil fosfat (OTC).",
  "grup": "Siklus urea",
  "bahas": "(literatur) Pada defisiensi OTC, karbamoil fosfat menumpuk di mitokondria, bocor ke sitosol, dan masuk jalur pirimidin → asam orotat naik; sitrulin tidak terbentuk sehingga rendah. Defisiensi CPS I juga hiperamonemia dengan sitrulin rendah, tetapi asam orotat tidak naik. Defisiensi argininosuksinat sintetase memberi sitrulin tinggi. Enzim dan urutannya sesuai slide Siklus Urea.",
  "diskriminator": "hiperamonemia + orotat naik + sitrulin rendah = blok tepat SETELAH karbamoil fosfat (OTC).",
  "level": "hard"
 },
 {
  "n": 66,
  "modul": "Biokimia · Amonia, ureum & kreatinin",
  "q": "Hepar mengubah amonia menjadi urea karena…",
  "opsi": [
   "urea dapat dipakai kembali untuk sintesis protein",
   "urea relatif kurang beracun dibandingkan amonia",
   "urea menjadi sumber energi utama bagi sel ginjal",
   "amonia sama sekali tidak dapat larut dalam plasma",
   "urea diperlukan hepar untuk membentuk asam empedu"
  ],
  "kunciIndex": 1,
  "kunci": "urea relatif kurang beracun dibandingkan amonia",
  "rationale": "Slide Katabolisme Protein: amonia sangat beracun; hepar mengubahnya menjadi urea yang relatif kurang beracun, lalu urea dikeluarkan ginjal. Urea tidak dipakai ulang untuk sintesis protein maupun asam empedu.  —  **Diskriminator:** siklus urea = jalur DETOKSIFIKASI nitrogen.",
  "grup": "Amonia, ureum & kreatinin",
  "bahas": "Slide Katabolisme Protein: amonia sangat beracun; hepar mengubahnya menjadi urea yang relatif kurang beracun, lalu urea dikeluarkan ginjal. Urea tidak dipakai ulang untuk sintesis protein maupun asam empedu.",
  "diskriminator": "siklus urea = jalur DETOKSIFIKASI nitrogen.",
  "level": "easy"
 },
 {
  "n": 67,
  "modul": "Biokimia · Amonia, ureum & kreatinin",
  "q": "Ureum dikeluarkan dari tubuh terutama oleh…",
  "opsi": [
   "Hepar melalui empedu",
   "Paru melalui ekspirasi",
   "Kulit melalui keringat",
   "Ginjal melalui urin",
   "Usus melalui feses"
  ],
  "kunciIndex": 3,
  "kunci": "Ginjal melalui urin",
  "rationale": "Slide: ureum dikeluarkan oleh ginjal melalui urin. Hepar membentuk urea, bukan membuangnya.  —  **Diskriminator:** pabrik urea = hepar; saluran buang urea = ginjal.",
  "grup": "Amonia, ureum & kreatinin",
  "bahas": "Slide: ureum dikeluarkan oleh ginjal melalui urin. Hepar membentuk urea, bukan membuangnya.",
  "diskriminator": "pabrik urea = hepar; saluran buang urea = ginjal.",
  "level": "easy"
 },
 {
  "n": 68,
  "modul": "Biokimia · Amonia, ureum & kreatinin",
  "q": "Kreatinin, menurut kuliah, adalah produk metabolisme protein yang terutama berasal dari…",
  "opsi": [
   "Otot",
   "Hepar",
   "Ginjal",
   "Usus halus",
   "Otak"
  ],
  "kunciIndex": 0,
  "kunci": "Otot",
  "rationale": "Slide Metabolisme/Katabolisme Protein: kreatinin merupakan produk metabolisme protein (di otot). (literatur) Kreatinin terbentuk nonenzimatik dari kreatin fosfat otot dengan laju relatif tetap, sehingga dipakai menilai fungsi ginjal.  —  **Diskriminator:** kreatinin ~ massa OTOT; ureum ~ asupan protein + fungsi hepar.",
  "grup": "Amonia, ureum & kreatinin",
  "bahas": "Slide Metabolisme/Katabolisme Protein: kreatinin merupakan produk metabolisme protein (di otot). (literatur) Kreatinin terbentuk nonenzimatik dari kreatin fosfat otot dengan laju relatif tetap, sehingga dipakai menilai fungsi ginjal.",
  "diskriminator": "kreatinin ~ massa OTOT; ureum ~ asupan protein + fungsi hepar.",
  "level": "medium"
 },
 {
  "n": 69,
  "modul": "Biokimia · Amonia, ureum & kreatinin",
  "q": "Pada penderita gagal ginjal kronik, penanda fungsi ginjal yang menurut dosen kini lebih dipercaya dibandingkan ureum adalah…",
  "opsi": [
   "Amonia darah",
   "Asam urat serum",
   "SGPT serum",
   "Albumin serum",
   "Kreatinin serum"
  ],
  "kunciIndex": 4,
  "kunci": "Kreatinin serum",
  "rationale": "Slide Makna Amonia–Urea: pada CRF/GGK kadar ureum meningkat, \"meski saat ini lebih dipercaya kadar creatinine dibandingkan urea\". Slide berikutnya: ureum dan kreatinin (terutama) dipakai menilai fungsi ginjal. Amonia mencerminkan fungsi hepar.  —  **Diskriminator:** penanda ginjal = ureum + kreatinin (kreatinin lebih andal); penanda hepar–siklus urea = amonia.",
  "grup": "Amonia, ureum & kreatinin",
  "bahas": "Slide Makna Amonia–Urea: pada CRF/GGK kadar ureum meningkat, \"meski saat ini lebih dipercaya kadar creatinine dibandingkan urea\". Slide berikutnya: ureum dan kreatinin (terutama) dipakai menilai fungsi ginjal. Amonia mencerminkan fungsi hepar.",
  "diskriminator": "penanda ginjal = ureum + kreatinin (kreatinin lebih andal); penanda hepar–siklus urea = amonia.",
  "level": "medium"
 },
 {
  "n": 70,
  "modul": "Biokimia · Amonia, ureum & kreatinin",
  "q": "Seorang pria 55 tahun dengan sirosis hepatis datang dengan penurunan kesadaran dan flapping tremor; amonia darah tinggi. Penjelasan biokimia yang paling tepat adalah…",
  "opsi": [
   "ginjal gagal membuang ureum sehingga ureum diubah menjadi kreatinin",
   "otot memproduksi kreatinin berlebih yang dipecah menjadi amonia",
   "hepar gagal mengubah amonia menjadi urea melalui siklus urea",
   "pankreas gagal menyekresi protease sehingga asam amino menumpuk",
   "dekarboksilasi asam amino di otak membentuk amonia secara berlebihan"
  ],
  "kunciIndex": 2,
  "kunci": "hepar gagal mengubah amonia menjadi urea melalui siklus urea",
  "rationale": "Slide Makna Amonia–Urea: apabila hepar mengalami kerusakan berat, amonia akan meningkat, karena hepar adalah tempat siklus urea. Amonia yang menumpuk bersifat toksik bagi otak (ensefalopati hepatik, literatur). Ureum tidak diubah menjadi kreatinin, dan dekarboksilasi menghasilkan amina + CO2, bukan amonia.  —  **Diskriminator:** amonia naik → curigai HEPAR; ureum/kreatinin naik → curigai GINJAL.",
  "grup": "Amonia, ureum & kreatinin",
  "bahas": "Slide Makna Amonia–Urea: apabila hepar mengalami kerusakan berat, amonia akan meningkat, karena hepar adalah tempat siklus urea. Amonia yang menumpuk bersifat toksik bagi otak (ensefalopati hepatik, literatur). Ureum tidak diubah menjadi kreatinin, dan dekarboksilasi menghasilkan amina + CO2, bukan amonia.",
  "diskriminator": "amonia naik → curigai HEPAR; ureum/kreatinin naik → curigai GINJAL.",
  "level": "hard"
 },
 {
  "n": 71,
  "modul": "Biokimia · Amonia, ureum & kreatinin",
  "q": "Pasien A menderita gagal hati berat, pasien B menderita gagal ginjal kronik. Pola laboratorium yang paling sesuai adalah…",
  "opsi": [
   "A: ureum dan kreatinin naik; B: amonia naik, ureum cenderung rendah",
   "A: amonia turun, ureum naik; B: amonia naik, kreatinin turun",
   "A: kreatinin naik saja; B: amonia dan SGPT naik bersamaan",
   "A dan B: amonia naik, ureum naik, kreatinin tetap normal",
   "A: amonia naik, ureum cenderung rendah; B: ureum dan kreatinin naik"
  ],
  "kunciIndex": 4,
  "kunci": "A: amonia naik, ureum cenderung rendah; B: ureum dan kreatinin naik",
  "rationale": "Slide Makna Amonia–Urea: kerusakan hepar berat → amonia meningkat (dan karena siklus urea lumpuh, urea yang dibentuk berkurang); kerusakan ginjal berat (CRF/GGK) → ureum meningkat, kreatinin lebih dipercaya. Kedua kelainan berada di dua ujung jalur: pembentukan (hepar) vs pembuangan (ginjal).  —  **Diskriminator:** hepar = PEMBUAT urea (gagal → amonia naik, urea turun); ginjal = PEMBUANG urea (gagal → ureum naik).",
  "grup": "Amonia, ureum & kreatinin",
  "bahas": "Slide Makna Amonia–Urea: kerusakan hepar berat → amonia meningkat (dan karena siklus urea lumpuh, urea yang dibentuk berkurang); kerusakan ginjal berat (CRF/GGK) → ureum meningkat, kreatinin lebih dipercaya. Kedua kelainan berada di dua ujung jalur: pembentukan (hepar) vs pembuangan (ginjal).",
  "diskriminator": "hepar = PEMBUAT urea (gagal → amonia naik, urea turun); ginjal = PEMBUANG urea (gagal → ureum naik).",
  "level": "hard"
 },
 {
  "n": 72,
  "modul": "Biokimia · Fenilketonuria",
  "q": "Fenilketonuria (PKU) merupakan salah satu gangguan metabolisme yang ditandai dengan…",
  "opsi": [
   "Tidak aktifnya enzim fenilalanin transferase",
   "Tidak aktifnya enzim fenilalanin hidroksilase",
   "Tidak adanya melanin",
   "Tidak adanya tirosin",
   "Tidak aktifnya enzim fenilalanin hidrogenase"
  ],
  "kunciIndex": 1,
  "kunci": "Tidak aktifnya enzim fenilalanin hidroksilase",
  "rationale": "**[UB asli · UB 1.3 #36]** Kunci kating: fenilalanin hidroksilase, sesuai slide (gangguan aktivitas fenilalanin hidroksilase → fenilalanin tidak diubah menjadi tirosin). \"Tidak adanya tirosin\" dan \"tidak adanya melanin\" bukan penanda: slide sendiri menyebut tirosin tetap ada dari protein makanan dan pigmen hanya berkurang. Fenilalanin transferase dan hidrogenase tidak dikenal pada jalur ini.  —  **Diskriminator:** PKU = blok HIDROKSILASI fenilalanin → tirosin.",
  "grup": "Fenilketonuria",
  "bahas": "**[UB asli · UB 1.3 #36]** Kunci kating: fenilalanin hidroksilase, sesuai slide (gangguan aktivitas fenilalanin hidroksilase → fenilalanin tidak diubah menjadi tirosin). \"Tidak adanya tirosin\" dan \"tidak adanya melanin\" bukan penanda: slide sendiri menyebut tirosin tetap ada dari protein makanan dan pigmen hanya berkurang. Fenilalanin transferase dan hidrogenase tidak dikenal pada jalur ini.",
  "diskriminator": "PKU = blok HIDROKSILASI fenilalanin → tirosin.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #36"
 },
 {
  "n": 73,
  "modul": "Biokimia · Fenilketonuria",
  "q": "Pada keadaan normal, fenilalanin diubah menjadi tirosin oleh enzim…",
  "opsi": [
   "Alanin hidroksilase",
   "Tirosinase",
   "Fenilalanin hidroksilase",
   "Fenilalanin transaminase",
   "Tirosin hidroksilase"
  ],
  "kunciIndex": 2,
  "kunci": "Fenilalanin hidroksilase",
  "rationale": "Slide PKU: fenilalanin → tirosin oleh fenilalanin hidroksilase (fenilalanin 4-monooksigenase). **Catatan:** slide Ringkasan Fenilketonuria menulis \"enzim Alanin Hidroksilase\"; itu salah ketik, slide sesudahnya sendiri menulis fenilalanin hidroksilase. Tirosinase mengubah tirosin menuju melanin; tirosin hidroksilase membuat DOPA untuk katekolamin.  —  **Diskriminator:** nama enzim = substrat + reaksi: FENILALANIN di-HIDROKSIL-asi.",
  "grup": "Fenilketonuria",
  "bahas": "Slide PKU: fenilalanin → tirosin oleh fenilalanin hidroksilase (fenilalanin 4-monooksigenase). **Catatan:** slide Ringkasan Fenilketonuria menulis \"enzim Alanin Hidroksilase\"; itu salah ketik, slide sesudahnya sendiri menulis fenilalanin hidroksilase. Tirosinase mengubah tirosin menuju melanin; tirosin hidroksilase membuat DOPA untuk katekolamin.",
  "diskriminator": "nama enzim = substrat + reaksi: FENILALANIN di-HIDROKSIL-asi.",
  "level": "easy"
 },
 {
  "n": 74,
  "modul": "Biokimia · Fenilketonuria",
  "q": "Pada PKU, fenilalanin yang menumpuk dialihkan menjadi fenilpiruvat oleh enzim…",
  "opsi": [
   "Dekarboksilase",
   "Hidroksilase",
   "Dehidrogenase",
   "Transaminase",
   "Tirosinase"
  ],
  "kunciIndex": 3,
  "kunci": "Transaminase",
  "rationale": "Slide PKU: fenilalanin diubah menjadi asam fenilpiruvat oleh transaminase (\"disabotase\" transaminase). Fenilpiruvat lalu direduksi dehidrogenase (NADH) menjadi fenillaktat, atau diubah menjadi fenilasetat. Hidroksilase justru yang defisien.  —  **Diskriminator:** asam amino → asam KETO (fenilpiruvat) = transaminasi.",
  "grup": "Fenilketonuria",
  "bahas": "Slide PKU: fenilalanin diubah menjadi asam fenilpiruvat oleh transaminase (\"disabotase\" transaminase). Fenilpiruvat lalu direduksi dehidrogenase (NADH) menjadi fenillaktat, atau diubah menjadi fenilasetat. Hidroksilase justru yang defisien.",
  "diskriminator": "asam amino → asam KETO (fenilpiruvat) = transaminasi.",
  "level": "medium"
 },
 {
  "n": 75,
  "modul": "Biokimia · Fenilketonuria",
  "q": "Senyawa 'fenilketon' yang banyak dikeluarkan lewat urin penderita PKU adalah…",
  "opsi": [
   "Fenilpiruvat, fenillaktat, fenilasetat",
   "Homogentisat, fumarat, asetoasetat",
   "Tirosin, DOPA, dan melanin",
   "Fenilalanin, tirosin, triptofan",
   "Asam orotat, sitrulin, ornitin"
  ],
  "kunciIndex": 0,
  "kunci": "Fenilpiruvat, fenillaktat, fenilasetat",
  "rationale": "Slide Ringkasan PKU: senyawa fenilketon = fenilpiruvat, fenillaktat, fenilasetat, dikeluarkan lewat urin sehingga disebut fenilketonuria. Homogentisat adalah metabolit alkaptonuria (literatur); asam orotat dan sitrulin terkait kelainan siklus urea.  —  **Diskriminator:** semua metabolit PKU berawalan FENIL- (fenilpiruvat = keton → nama penyakitnya).",
  "grup": "Fenilketonuria",
  "bahas": "Slide Ringkasan PKU: senyawa fenilketon = fenilpiruvat, fenillaktat, fenilasetat, dikeluarkan lewat urin sehingga disebut fenilketonuria. Homogentisat adalah metabolit alkaptonuria (literatur); asam orotat dan sitrulin terkait kelainan siklus urea.",
  "diskriminator": "semua metabolit PKU berawalan FENIL- (fenilpiruvat = keton → nama penyakitnya).",
  "level": "medium"
 },
 {
  "n": 76,
  "modul": "Biokimia · Fenilketonuria",
  "q": "Menurut slide, fenilpiruvat diubah menjadi fenillaktat oleh dehidrogenase dengan koenzim…",
  "opsi": [
   "FADH2 (bentuk tereduksi FAD)",
   "NADPH (bentuk tereduksi NADP)",
   "PLP (piridoksal fosfat)",
   "NADH (bentuk tereduksi NAD)",
   "TPP (tiamin pirofosfat)"
  ],
  "kunciIndex": 3,
  "kunci": "NADH (bentuk tereduksi NAD)",
  "rationale": "Slide PKU: asam fenilpiruvat dikatalisis DH-ase dengan Ko DH-ase NADH menghasilkan asam fenillaktat. Reduksi keto → hidroksi (seperti piruvat → laktat) memakai NADH. PLP dipakai pada langkah transaminasi sebelumnya.  —  **Diskriminator:** fenilpiruvat → fenilLAKTAT meniru piruvat → LAKTAT (LDH, NADH).",
  "grup": "Fenilketonuria",
  "bahas": "Slide PKU: asam fenilpiruvat dikatalisis DH-ase dengan Ko DH-ase NADH menghasilkan asam fenillaktat. Reduksi keto → hidroksi (seperti piruvat → laktat) memakai NADH. PLP dipakai pada langkah transaminasi sebelumnya.",
  "diskriminator": "fenilpiruvat → fenilLAKTAT meniru piruvat → LAKTAT (LDH, NADH).",
  "level": "medium"
 },
 {
  "n": 77,
  "modul": "Biokimia · Fenilketonuria",
  "q": "Anak dengan PKU berkulit sangat terang dan berambut pirang. Penjelasan yang paling tepat adalah…",
  "opsi": [
   "tirosin sama sekali tidak ada sehingga melanin tidak terbentuk",
   "melanosit rusak oleh fenilpiruvat sehingga timbul albinisme",
   "fenilalanin tinggi mengganggu pembentukan melanin dari tirosin",
   "tirosinase tidak disintesis karena mutasi pada gen yang sama",
   "fenillaktat mengikat melanin dan membuangnya bersama urin"
  ],
  "kunciIndex": 2,
  "kunci": "fenilalanin tinggi mengganggu pembentukan melanin dari tirosin",
  "rationale": "Slide lanjutan PKU: ketidakmampuan membuat tirosin bukan penyebab utamanya, karena tirosin tetap ada dari protein makanan (kasein susu); produksi melanin terganggu karena kadar fenilalanin yang tinggi (literatur: menghambat tirosinase secara kompetitif). **Catatan:** slide Gejala PKU justru menulis \"tirosin tidak terbentuk … menimbulkan albino\"; itu bertentangan dengan slide sebelumnya, dan PKU menyebabkan hipopigmentasi, bukan albinisme.  —  **Diskriminator:** PKU = HIPOpigmentasi karena fenilalanin menghambat; albinisme = tirosinase sendiri yang defisien.",
  "grup": "Fenilketonuria",
  "bahas": "Slide lanjutan PKU: ketidakmampuan membuat tirosin bukan penyebab utamanya, karena tirosin tetap ada dari protein makanan (kasein susu); produksi melanin terganggu karena kadar fenilalanin yang tinggi (literatur: menghambat tirosinase secara kompetitif). **Catatan:** slide Gejala PKU justru menulis \"tirosin tidak terbentuk … menimbulkan albino\"; itu bertentangan dengan slide sebelumnya, dan PKU menyebabkan hipopigmentasi, bukan albinisme.",
  "diskriminator": "PKU = HIPOpigmentasi karena fenilalanin menghambat; albinisme = tirosinase sendiri yang defisien.",
  "level": "hard"
 },
 {
  "n": 78,
  "modul": "Biokimia · Fenilketonuria",
  "q": "Seorang bayi didiagnosis PKU melalui skrining neonatus. Tatalaksana utama menurut kuliah adalah…",
  "opsi": [
   "diet rendah fenilalanin sedini mungkin, minimal sampai usia tiga tahun",
   "diet tanpa tirosin seumur hidup agar fenilpiruvat tidak terbentuk",
   "suplementasi fenilalanin dosis tinggi agar tirosin dapat terbentuk",
   "diet rendah protein untuk menurunkan amonia darah yang meningkat",
   "vitamin B6 dosis tinggi untuk mempercepat kerja enzim transaminase"
  ],
  "kunciIndex": 0,
  "kunci": "diet rendah fenilalanin sedini mungkin, minimal sampai usia tiga tahun",
  "rationale": "Slide: pengobatan berpusat pada diagnosis dini dan diet rendah fenilalanin, dipertahankan paling tidak sampai umur tiga tahun saat perkembangan otak lengkap. Tirosin justru perlu dipenuhi dari diet. **Catatan:** slide menulis skrining neonatus menguji aktivitas fenilalanin 4-monooksigenase dalam darah; skrining baku (Guthrie, literatur) mengukur KADAR fenilalanin darah, karena enzim ini berada di hepar.  —  **Diskriminator:** kurangi SUBSTRAT yang menumpuk (fenilalanin), cukupi PRODUK yang tidak terbentuk (tirosin).",
  "grup": "Fenilketonuria",
  "bahas": "Slide: pengobatan berpusat pada diagnosis dini dan diet rendah fenilalanin, dipertahankan paling tidak sampai umur tiga tahun saat perkembangan otak lengkap. Tirosin justru perlu dipenuhi dari diet. **Catatan:** slide menulis skrining neonatus menguji aktivitas fenilalanin 4-monooksigenase dalam darah; skrining baku (Guthrie, literatur) mengukur KADAR fenilalanin darah, karena enzim ini berada di hepar.",
  "diskriminator": "kurangi SUBSTRAT yang menumpuk (fenilalanin), cukupi PRODUK yang tidak terbentuk (tirosin).",
  "level": "medium"
 },
 {
  "n": 79,
  "modul": "Biokimia · Fenilketonuria",
  "q": "Pada penderita PKU, tirosin berubah status menjadi asam amino…",
  "opsi": [
   "nonesensial, tetap disintesis dari fenilalanin",
   "esensial bersyarat, harus dipenuhi dari makanan",
   "toksik, sehingga harus dihilangkan dari diet",
   "ketogenik murni, sehingga asupannya dibatasi",
   "tidak dibutuhkan, karena melanin dari fenilalanin"
  ],
  "kunciIndex": 1,
  "kunci": "esensial bersyarat, harus dipenuhi dari makanan",
  "rationale": "Normalnya tirosin dibuat dari fenilalanin (nonesensial). Pada PKU jalur itu terblok, sehingga tirosin harus dari makanan; slide menyebut tirosin tetap ada dari protein makanan seperti kasein susu. Tirosin bersifat ganda (glukogenik dan ketogenik), bukan ketogenik murni.  —  **Diskriminator:** asam amino yang dibuat dari asam amino lain menjadi esensial bila jalur pembuatnya putus.",
  "grup": "Fenilketonuria",
  "bahas": "Normalnya tirosin dibuat dari fenilalanin (nonesensial). Pada PKU jalur itu terblok, sehingga tirosin harus dari makanan; slide menyebut tirosin tetap ada dari protein makanan seperti kasein susu. Tirosin bersifat ganda (glukogenik dan ketogenik), bukan ketogenik murni.",
  "diskriminator": "asam amino yang dibuat dari asam amino lain menjadi esensial bila jalur pembuatnya putus.",
  "level": "medium"
 },
 {
  "n": 80,
  "modul": "Biokimia · Fenilketonuria",
  "q": "Retardasi mental berat pada PKU yang tidak diobati terutama disebabkan oleh…",
  "opsi": [
   "kekurangan melanin di neuron yang menghambat hantaran impuls saraf",
   "hiperamonemia karena siklus urea ikut terhambat oleh fenilpiruvat",
   "hipoglikemia berat karena fenilalanin tidak dapat menjadi glukosa",
   "kekurangan tirosin total yang menghentikan sintesis protein otak",
   "fenilalanin dan senyawa fenilketon tinggi yang merusak otak berkembang"
  ],
  "kunciIndex": 4,
  "kunci": "fenilalanin dan senyawa fenilketon tinggi yang merusak otak berkembang",
  "rationale": "Slide: penumpukan fenilalanin darah → transaminasi menghasilkan fenilpiruvat abnormal yang merusak perkembangan otak bayi; senyawa fenilketon meracuni otak. Itulah alasan diet dipertahankan sampai perkembangan otak lengkap (±3 tahun). Kekurangan melanin hanya memengaruhi pigmen; siklus urea tidak ikut terhambat.  —  **Diskriminator:** kerusakan PKU datang dari yang MENUMPUK (fenilalanin, fenilketon), bukan dari yang kurang.",
  "grup": "Fenilketonuria",
  "bahas": "Slide: penumpukan fenilalanin darah → transaminasi menghasilkan fenilpiruvat abnormal yang merusak perkembangan otak bayi; senyawa fenilketon meracuni otak. Itulah alasan diet dipertahankan sampai perkembangan otak lengkap (±3 tahun). Kekurangan melanin hanya memengaruhi pigmen; siklus urea tidak ikut terhambat.",
  "diskriminator": "kerusakan PKU datang dari yang MENUMPUK (fenilalanin, fenilketon), bukan dari yang kurang.",
  "level": "hard"
 },
 {
  "n": 81,
  "modul": "Biokimia · Sintesis protein",
  "q": "Sintesis protein (translasi) terjadi di…",
  "opsi": [
   "Nukleus",
   "Lisosom",
   "Ribosom",
   "Aparatus Golgi",
   "Peroksisom"
  ],
  "kunciIndex": 2,
  "kunci": "Ribosom",
  "rationale": "Slide Biosintesis Protein: sintesis protein terjadi di ribosom. Nukleus adalah tempat transkripsi; Golgi memodifikasi protein setelah translasi.  —  **Diskriminator:** transkripsi = nukleus; translasi = ribosom.",
  "grup": "Sintesis protein",
  "bahas": "Slide Biosintesis Protein: sintesis protein terjadi di ribosom. Nukleus adalah tempat transkripsi; Golgi memodifikasi protein setelah translasi.",
  "diskriminator": "transkripsi = nukleus; translasi = ribosom.",
  "level": "easy"
 },
 {
  "n": 82,
  "modul": "Biokimia · Sintesis protein",
  "q": "Menurut dogma sentral di slide, pembawa informasi genetik dari DNA ke tempat sintesis protein adalah…",
  "opsi": [
   "mRNA",
   "tRNA",
   "rRNA",
   "snRNA",
   "miRNA"
  ],
  "kunciIndex": 0,
  "kunci": "mRNA",
  "rationale": "Slide Biosintesis Protein: DNA = materi genetik, mRNA = pembawa informasi genetik, tRNA membawa antikodon (dan asam amino), sintesis di ribosom (rRNA penyusunnya).  —  **Diskriminator:** m = messenger (pembawa pesan); t = transfer (pembawa asam amino).",
  "grup": "Sintesis protein",
  "bahas": "Slide Biosintesis Protein: DNA = materi genetik, mRNA = pembawa informasi genetik, tRNA membawa antikodon (dan asam amino), sintesis di ribosom (rRNA penyusunnya).",
  "diskriminator": "m = messenger (pembawa pesan); t = transfer (pembawa asam amino).",
  "level": "easy"
 },
 {
  "n": 83,
  "modul": "Biokimia · Sintesis protein",
  "q": "Pernyataan yang benar tentang kodon dan antikodon adalah…",
  "opsi": [
   "Kodon terdapat pada tRNA, antikodon pada mRNA",
   "Kodon dan antikodon sama-sama terdapat di rRNA",
   "Kodon terdapat pada DNA, antikodon pada mRNA",
   "Antikodon terdapat pada ribosom, kodon di tRNA",
   "Kodon terdapat pada mRNA, antikodon pada tRNA"
  ],
  "kunciIndex": 4,
  "kunci": "Kodon terdapat pada mRNA, antikodon pada tRNA",
  "rationale": "Slide: mRNA membawa kodon, tRNA membawa antikodon; pesanan asam amino dikode oleh kodon mRNA.  —  **Diskriminator:** kodon = 'pesanan' di naskah (mRNA); antikodon = 'pembaca' pesanan (tRNA).",
  "grup": "Sintesis protein",
  "bahas": "Slide: mRNA membawa kodon, tRNA membawa antikodon; pesanan asam amino dikode oleh kodon mRNA.",
  "diskriminator": "kodon = 'pesanan' di naskah (mRNA); antikodon = 'pembaca' pesanan (tRNA).",
  "level": "medium"
 },
 {
  "n": 84,
  "modul": "Biokimia · Sintesis protein",
  "q": "Menurut slide, sintesis protein selalu dimulai dengan kodon start yang mengode asam amino…",
  "opsi": [
   "Leusin",
   "Metionin",
   "Glisin",
   "Triptofan",
   "Alanin"
  ],
  "kunciIndex": 1,
  "kunci": "Metionin",
  "rationale": "Slide Biosintesis Protein: start codon selalu dimulai dengan metionin (AUG) dan sintesis protein diakhiri dengan stop codon.  —  **Diskriminator:** AUG = start = metionin.",
  "grup": "Sintesis protein",
  "bahas": "Slide Biosintesis Protein: start codon selalu dimulai dengan metionin (AUG) dan sintesis protein diakhiri dengan stop codon.",
  "diskriminator": "AUG = start = metionin.",
  "level": "easy"
 },
 {
  "n": 85,
  "modul": "Biokimia · Sintesis protein",
  "q": "Ikatan yang merangkai satu asam amino dengan asam amino lain pada sintesis protein adalah…",
  "opsi": [
   "Ikatan glikosidik",
   "Ikatan fosfodiester",
   "Ikatan ester",
   "Ikatan peptida",
   "Ikatan disulfida"
  ],
  "kunciIndex": 3,
  "kunci": "Ikatan peptida",
  "rationale": "Slide: asam amino satu dengan yang lain dirangkai dengan ikatan peptida (gugus karboksil + gugus amino). Glikosidik menghubungkan gula, fosfodiester menghubungkan nukleotida, disulfida menghubungkan dua sistein (struktur tersier), bukan rantai utama.  —  **Diskriminator:** rantai utama protein = ikatan peptida; jembatan sistein–sistein = disulfida.",
  "grup": "Sintesis protein",
  "bahas": "Slide: asam amino satu dengan yang lain dirangkai dengan ikatan peptida (gugus karboksil + gugus amino). Glikosidik menghubungkan gula, fosfodiester menghubungkan nukleotida, disulfida menghubungkan dua sistein (struktur tersier), bukan rantai utama.",
  "diskriminator": "rantai utama protein = ikatan peptida; jembatan sistein–sistein = disulfida.",
  "level": "easy"
 }
];
