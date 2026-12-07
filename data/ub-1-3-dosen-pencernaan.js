/* Bank soal Blok 1.3 — MATERI DOSEN: Biokimia Pencernaan (Jarot Subandono, FK UNS 2026), 52 slide. 85 soal.
   Disusun sendiri dari teks shape + notes + render slide (slide 21, 27, 29, 49 teksnya di gambar). Bukan naskah asli.
   n 65–85 ditambahkan 1 Des 2026 dari berkas PPT versi baru (md5 berbeda): omics/epigenom, SCA (Harper Fig. 1-1),
   lintas katabolik-anabolik, rumus bangun peptida, kaskade enteropeptidase, GLUT5/SGLT1, jalur heme & DMT1, tabel ileum.
   Butir UB asli ditandai [UB asli · UB 1.3 #n]: #54, #55, #66, #69, #73, #91, #105.
   Konflik ditandai **Catatan:**: tempat absorpsi Fe (tabel: jejunum vs gambar Harper: duodenum), nama "Salmonella thyposa".
   Catatan baru: UB #66 opsi kating "Peptidase" (istilah umum, rancu) diganti elastase.
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }.
   Markup **tebal** saja (bukan HTML). Nomor n jangan diubah: progres localStorage dikunci per n. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-pencernaan"] = [
 {
  "n": 1,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Definisi pencernaan menurut slide adalah…",
  "opsi": [
   "Pemecahan makromolekul menjadi mikromolekul dengan bantuan enzim agar dapat diabsorpsi",
   "Penyerapan mikromolekul hasil hidrolisis ke pembuluh darah dan limfe usus",
   "Pendorongan isi saluran cerna ke arah anal oleh gerak peristaltik usus",
   "Penyusunan mikromolekul menjadi makromolekul sel dengan bantuan enzim",
   "Pengubahan mikromolekul menjadi energi ATP di dalam mitokondria sel"
  ],
  "kunciIndex": 0,
  "kunci": "Pemecahan makromolekul menjadi mikromolekul dengan bantuan enzim agar dapat diabsorpsi",
  "rationale": "Slide Definisi Pencernaan: proses pemecahan makromolekul (KH, P, L dll) menjadi mikromolekul dengan bantuan enzim agar dapat diabsorpsi pembuluh darah usus dan digunakan tubuh.  —  **Diskriminator:** pencernaan = MEMECAH (sebelum absorpsi); absorpsi = menyerap; anabolisme = menyusun.",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "Slide Definisi Pencernaan: proses pemecahan makromolekul (KH, P, L dll) menjadi mikromolekul dengan bantuan enzim agar dapat diabsorpsi pembuluh darah usus dan digunakan tubuh.",
  "diskriminator": "pencernaan = MEMECAH (sebelum absorpsi); absorpsi = menyerap; anabolisme = menyusun.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Dari empat komponen pencernaan di slide, bantuan utamanya berasal dari…",
  "opsi": [
   "Bakteri kolon",
   "Enzim",
   "Vitamin",
   "Asam lambung saja",
   "Hormon"
  ],
  "kunciIndex": 1,
  "kunci": "Enzim",
  "rationale": "4 komponen: memecah makromolekul, terutama dengan bantuan enzim, menjadi mikromolekul/sari makanan, siap diserap pembuluh darah usus.  —  **Diskriminator:** kunci definisi biokimia pencernaan = enzimatis (hidrolisis).",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "4 komponen: memecah makromolekul, terutama dengan bantuan enzim, menjadi mikromolekul/sari makanan, siap diserap pembuluh darah usus.",
  "diskriminator": "kunci definisi biokimia pencernaan = enzimatis (hidrolisis).",
  "level": "easy"
 },
 {
  "n": 3,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Gluten tersusun dari dua protein utama, yaitu…",
  "opsi": [
   "Albumin dan globulin",
   "Glutenin dan kasein (protein susu)",
   "Kolagen dan elastin",
   "Glutenin dan gliadin",
   "Kasein dan whey"
  ],
  "kunciIndex": 3,
  "kunci": "Glutenin dan gliadin",
  "rationale": "Slide Nutrigenomik dan Biokimia: gluten (gandum, jelai, gandum hitam) terdiri dari glutenin dan gliadin.  —  **Diskriminator:** gluten → glu-tenin + gli-adin.",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "Slide Nutrigenomik dan Biokimia: gluten (gandum, jelai, gandum hitam) terdiri dari glutenin dan gliadin.",
  "diskriminator": "gluten → glu-tenin + gli-adin.",
  "level": "easy"
 },
 {
  "n": 4,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Pada penyakit celiac, komponen gluten yang memicu respons imun dan peradangan usus menurut slide adalah…",
  "opsi": [
   "Laktosa",
   "Kasein",
   "Amilopektin",
   "Glutenin",
   "Gliadin"
  ],
  "kunciIndex": 4,
  "kunci": "Gliadin",
  "rationale": "Slide: bagi penderita celiac/sensitivitas gluten, tubuh bereaksi tidak normal terhadap gliadin sehingga memicu respons imun dan peradangan usus.  —  **Diskriminator:** yang bereaksi gliadin, bukan glutenin.",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "Slide: bagi penderita celiac/sensitivitas gluten, tubuh bereaksi tidak normal terhadap gliadin sehingga memicu respons imun dan peradangan usus.",
  "diskriminator": "yang bereaksi gliadin, bukan glutenin.",
  "level": "easy"
 },
 {
  "n": 5,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Personalized nutrition menyesuaikan pola makan berdasarkan…",
  "opsi": [
   "Kebiasaan makan keluarga dan budaya daerah asal",
   "Pedoman gizi seimbang nasional untuk seluruh penduduk",
   "Karakteristik individu: genetik, metabolisme, dan mikrobiota usus",
   "Angka kecukupan gizi rata-rata populasi menurut kelompok umur",
   "Ketersediaan dan harga bahan pangan di daerah setempat"
  ],
  "kunciIndex": 2,
  "kunci": "Karakteristik individu: genetik, metabolisme, dan mikrobiota usus",
  "rationale": "Slide: personalized nutrition = penyesuaian pola makan berdasar karakteristik individu (genetik, metabolisme, mikrobiota usus, respons terhadap makanan); sering memakai tes DNA.  —  **Diskriminator:** personal = per individu, bukan rata-rata populasi.",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "Slide: personalized nutrition = penyesuaian pola makan berdasar karakteristik individu (genetik, metabolisme, mikrobiota usus, respons terhadap makanan); sering memakai tes DNA.",
  "diskriminator": "personal = per individu, bukan rata-rata populasi.",
  "level": "easy"
 },
 {
  "n": 6,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Gambar 'Biochemistry and Medicine' (Kennelly 2023) menggambarkan hubungan biokimia dan kedokteran sebagai…",
  "opsi": [
   "Satu arah: hanya kedokteran yang memanfaatkan temuan biokimia",
   "Satu arah: hanya penyakit yang membuka temuan biokimia baru",
   "Terpisah: biokimia ilmu dasar tanpa kaitan dengan penyakit",
   "Dua arah: biokimia menjelaskan penyakit dan penyakit membuka jalur biokimia",
   "Terbatas: biokimia hanya berguna untuk penyakit genetik"
  ],
  "kunciIndex": 3,
  "kunci": "Dua arah: biokimia menjelaskan penyakit dan penyakit membuka jalur biokimia",
  "rationale": "Figure 1-1 Harper: a two-way street — pengetahuan biokimia menerangkan penyakit (mis. sickle cell anemia), sebaliknya analisis penyakit membuka jalur biokimia baru.  —  **Diskriminator:** 'two-way street' → dua arah; contoh di slide berikutnya eritrosit normal vs SCA.",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "Figure 1-1 Harper: a two-way street — pengetahuan biokimia menerangkan penyakit (mis. sickle cell anemia), sebaliknya analisis penyakit membuka jalur biokimia baru.",
  "diskriminator": "'two-way street' → dua arah; contoh di slide berikutnya eritrosit normal vs SCA.",
  "level": "medium"
 },
 {
  "n": 7,
  "modul": "Biokimia · Enzim",
  "q": "Pernyataan slide tentang sifat kimia enzim adalah…",
  "opsi": [
   "Semua enzim RNA, kecuali protease yang berupa protein",
   "Semua enzim protein, kecuali ribozim yang berupa RNA",
   "Semua enzim protein, kecuali koenzim yang berupa vitamin",
   "Semua enzim protein tanpa pengecualian apa pun",
   "Semua enzim protein, kecuali lipase yang berupa lipid"
  ],
  "kunciIndex": 1,
  "kunci": "Semua enzim protein, kecuali ribozim yang berupa RNA",
  "rationale": "Slide Enzim: semua enzim adalah protein, kecuali ribozim (termasuk RNA).  —  **Diskriminator:** pengecualian = ribozim (ribo- = RNA).",
  "grup": "Enzim",
  "bahas": "Slide Enzim: semua enzim adalah protein, kecuali ribozim (termasuk RNA).",
  "diskriminator": "pengecualian = ribozim (ribo- = RNA).",
  "level": "easy"
 },
 {
  "n": 8,
  "modul": "Biokimia · Enzim",
  "q": "Kerja enzim yang spesifik (memecah satu macam substrat) dijelaskan dengan teori…",
  "opsi": [
   "Teori gerbang",
   "Teori kemiosmotik",
   "Teori sel",
   "Teori sliding filament",
   "Lock and key"
  ],
  "kunciIndex": 4,
  "kunci": "Lock and key",
  "rationale": "Slide: kerja enzim spesifik, contoh lipase, ingat teori lock and key (fenomena reseptorologi).  —  **Diskriminator:** kunci–gembok = satu enzim cocok satu substrat.",
  "grup": "Enzim",
  "bahas": "Slide: kerja enzim spesifik, contoh lipase, ingat teori lock and key (fenomena reseptorologi).",
  "diskriminator": "kunci–gembok = satu enzim cocok satu substrat.",
  "level": "medium"
 },
 {
  "n": 9,
  "modul": "Biokimia · Enzim",
  "q": "Aktivator ptialin (amilase saliva) yang disebut slide adalah…",
  "opsi": [
   "Ion kalsium (Ca2+)",
   "Ion klorida (Cl−)",
   "Ion besi (Fe2+)",
   "Ion bikarbonat (HCO3−)",
   "Ion hidrogen (H+)"
  ],
  "kunciIndex": 1,
  "kunci": "Ion klorida (Cl−)",
  "rationale": "Slide: perlu aktivator, misalnya ptialin: Cl−/kumur. Tabel Guyton di kuliah fisiologi juga mencatat Cl− sebagai aktivator amilase.  —  **Diskriminator:** amilase (saliva maupun pankreas) diaktifkan Cl−; HCl justru menginaktifkan ptialin.",
  "grup": "Enzim",
  "bahas": "Slide: perlu aktivator, misalnya ptialin: Cl−/kumur. Tabel Guyton di kuliah fisiologi juga mencatat Cl− sebagai aktivator amilase.",
  "diskriminator": "amilase (saliva maupun pankreas) diaktifkan Cl−; HCl justru menginaktifkan ptialin.",
  "level": "easy"
 },
 {
  "n": 10,
  "modul": "Biokimia · Enzim",
  "q": "Ptialin yang tertelan masuk ke lambung tidak dapat melanjutkan pencernaan karena…",
  "opsi": [
   "Substrat amilum di lambung sudah habis dicerna",
   "Ptialin dihidrolisis empedu di dalam lambung",
   "pH lambung jauh di bawah pH optimum ptialin",
   "Suhu lambung jauh di atas suhu optimum ptialin",
   "Ptialin dihambat langsung oleh hormon gastrin"
  ],
  "kunciIndex": 2,
  "kunci": "pH lambung jauh di bawah pH optimum ptialin",
  "rationale": "Slide: amilase mulut/ptialin ada yang tertelan ke lambung tetapi tidak dapat melanjutkan pencernaan karena pH-nya tidak sesuai. Ini contoh 'perlu pH optimum'.  —  **Diskriminator:** pH saliva hampir netral (6,35–6,85) vs lambung sangat asam.",
  "grup": "Enzim",
  "bahas": "Slide: amilase mulut/ptialin ada yang tertelan ke lambung tetapi tidak dapat melanjutkan pencernaan karena pH-nya tidak sesuai. Ini contoh 'perlu pH optimum'.",
  "diskriminator": "pH saliva hampir netral (6,35–6,85) vs lambung sangat asam.",
  "level": "medium"
 },
 {
  "n": 11,
  "modul": "Biokimia · Enzim",
  "q": "Suhu kerja enzim tubuh manusia menurut slide adalah sekitar…",
  "opsi": [
   "Tidak dipengaruhi suhu karena enzim katalis",
   "60 °C; di bawah itu enzim tidak aktif",
   "37 °C; bila dipanaskan enzim dapat rusak",
   "37 °C; bila dipanaskan enzim makin aktif tanpa batas",
   "25 °C; pada 37 °C enzim mulai rusak"
  ],
  "kunciIndex": 2,
  "kunci": "37 °C; bila dipanaskan enzim dapat rusak",
  "rationale": "Slide: enzim pada tubuh manusia bekerja pada suhu 37; perlu suhu optimal; dipanaskan → bisa rusak (denaturasi protein).  —  **Diskriminator:** enzim = protein → panas berlebih = denaturasi.",
  "grup": "Enzim",
  "bahas": "Slide: enzim pada tubuh manusia bekerja pada suhu 37; perlu suhu optimal; dipanaskan → bisa rusak (denaturasi protein).",
  "diskriminator": "enzim = protein → panas berlebih = denaturasi.",
  "level": "easy"
 },
 {
  "n": 12,
  "modul": "Biokimia · Enzim",
  "q": "Contoh 'enzim biomol' EcoRI pada slide berperan dalam…",
  "opsi": [
   "Memotong DNA pada teknologi rekombinan, mis. produksi human insulin",
   "Mencerna amilum menjadi maltosa di rongga mulut",
   "Menyambung fragmen DNA pada teknologi rekombinan",
   "Menyambung (ligasi) fragmen DNA ke plasmid pada teknologi rekombinan human insulin",
   "Mengaktifkan tripsinogen menjadi tripsin di duodenum"
  ],
  "kunciIndex": 0,
  "kunci": "Memotong DNA pada teknologi rekombinan, mis. produksi human insulin",
  "rationale": "Slide: enzim biomol mis. EcoRI, memotong, ligasi; hasil: pepaya, kapas transgenik, tomat, kloning, human insulin. Gambar 'cloning into a plasmid'.  —  **Diskriminator:** EcoRI = enzim restriksi (pemotong DNA), pasangannya DNA ligase (penyambung).",
  "grup": "Enzim",
  "bahas": "Slide: enzim biomol mis. EcoRI, memotong, ligasi; hasil: pepaya, kapas transgenik, tomat, kloning, human insulin. Gambar 'cloning into a plasmid'.",
  "diskriminator": "EcoRI = enzim restriksi (pemotong DNA), pasangannya DNA ligase (penyambung).",
  "level": "medium"
 },
 {
  "n": 13,
  "modul": "Biokimia · Enzim",
  "q": "Pada reaksi E + S → ES → E + P, yang benar adalah…",
  "opsi": [
   "Enzim keluar dari reaksi dalam keadaan tidak berubah",
   "Enzim habis terpakai menjadi produk",
   "Produk bergabung kembali dengan enzim secara permanen",
   "Kompleks ES adalah produk akhir",
   "Substrat tidak berubah"
  ],
  "kunciIndex": 0,
  "kunci": "Enzim keluar dari reaksi dalam keadaan tidak berubah",
  "rationale": "Slide Reaksi Enzim: E + S → ES → E + P. Enzim muncul lagi di sisi kanan → katalis tidak ikut habis.  —  **Diskriminator:** E ada di kedua sisi persamaan = katalis.",
  "grup": "Enzim",
  "bahas": "Slide Reaksi Enzim: E + S → ES → E + P. Enzim muncul lagi di sisi kanan → katalis tidak ikut habis.",
  "diskriminator": "E ada di kedua sisi persamaan = katalis.",
  "level": "medium"
 },
 {
  "n": 14,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Komposisi saliva menurut slide adalah…",
  "opsi": [
   "Air ±99,42 %, ptialin, dan musin",
   "Air ±70 %, ptialin, dan laktase",
   "Air ±80 %, lipase, dan musin",
   "Air ±99,42 %, tripsin, dan bikarbonat",
   "Air ±99,42 %, pepsin, dan HCl"
  ],
  "kunciIndex": 0,
  "kunci": "Air ±99,42 %, ptialin, dan musin",
  "rationale": "Slide Pencernaan di Mulut: saliva: air (99,42 %), ptyalin/amilase mulut, musin; pH saliva 6,35–6,85.  —  **Diskriminator:** pepsin/HCl milik lambung, tripsin milik pankreas.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide Pencernaan di Mulut: saliva: air (99,42 %), ptyalin/amilase mulut, musin; pH saliva 6,35–6,85.",
  "diskriminator": "pepsin/HCl milik lambung, tripsin milik pankreas.",
  "level": "easy"
 },
 {
  "n": 15,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "pH saliva menurut slide adalah…",
  "opsi": [
   "6,35–6,85",
   "1,5–2,5",
   "5,35–5,85",
   "7,0–8,0",
   "7,35–7,45 (sama dengan pH darah)"
  ],
  "kunciIndex": 0,
  "kunci": "6,35–6,85",
  "rationale": "Slide: pH saliva 6,35–6,85 (hampir netral). Pepsin 1,5–2,5; getah pankreas 7–8.  —  **Diskriminator:** urutan pH: lambung (paling asam) < saliva (hampir netral) < pankreas (sedikit basa).",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: pH saliva 6,35–6,85 (hampir netral). Pepsin 1,5–2,5; getah pankreas 7–8.",
  "diskriminator": "urutan pH: lambung (paling asam) < saliva (hampir netral) < pankreas (sedikit basa).",
  "level": "easy"
 },
 {
  "n": 16,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Hasil kerja ptialin pada amilum di mulut adalah…",
  "opsi": [
   "Maltosa, belum dapat diserap",
   "Dekstrin, langsung diserap",
   "Sukrosa, belum dapat diserap",
   "Glukosa bebas yang langsung diserap mukosa mulut",
   "Glukosa, langsung diserap"
  ],
  "kunciIndex": 0,
  "kunci": "Maltosa, belum dapat diserap",
  "rationale": "Slide: karbohidrat/amilum → (ptialin) → maltosa (belum bisa diserap usus). Hanya monosakarida yang diserap.  —  **Diskriminator:** disakarida belum bisa diserap; harus dipecah brush border dulu.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: karbohidrat/amilum → (ptialin) → maltosa (belum bisa diserap usus). Hanya monosakarida yang diserap.",
  "diskriminator": "disakarida belum bisa diserap; harus dipecah brush border dulu.",
  "level": "easy"
 },
 {
  "n": 17,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Status pencernaan protein dan lipid di mulut menurut slide adalah…",
  "opsi": [
   "Protein menjadi proteosa dan pepton",
   "Keduanya belum terjadi pencernaan",
   "Lipid sudah menjadi asam lemak",
   "Keduanya sudah selesai dicerna",
   "Protein sudah menjadi asam amino"
  ],
  "kunciIndex": 1,
  "kunci": "Keduanya belum terjadi pencernaan",
  "rationale": "Slide: di mulut protein belum terjadi pencernaan, lipid belum terjadi pencernaan. Hanya amilum yang mulai dicerna.  —  **Diskriminator:** di mulut hanya KH (ptialin).",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: di mulut protein belum terjadi pencernaan, lipid belum terjadi pencernaan. Hanya amilum yang mulai dicerna.",
  "diskriminator": "di mulut hanya KH (ptialin).",
  "level": "easy"
 },
 {
  "n": 18,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Kelenjar penghasil saliva yang disebut slide adalah…",
  "opsi": [
   "Glandula parotis, lacrimalis, dan thyroidea accessoria",
   "Glandula Brunner dan Lieberkühn",
   "Glandula thyroidea, parathyroidea, dan parotis",
   "Glandula submandibularis, sublingualis, dan parotis",
   "Pankreas dan hati"
  ],
  "kunciIndex": 3,
  "kunci": "Glandula submandibularis, sublingualis, dan parotis",
  "rationale": "Slide: biokimiawi/enzimatis → saliva (produk kelenjar submandibularis, sublingualis, parotis).  —  **Diskriminator:** tiga kelenjar ludah mayor.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: biokimiawi/enzimatis → saliva (produk kelenjar submandibularis, sublingualis, parotis).",
  "diskriminator": "tiga kelenjar ludah mayor.",
  "level": "easy"
 },
 {
  "n": 19,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Pencernaan mekanis di mulut berfungsi untuk…",
  "opsi": [
   "Mengemulsi lemak agar mudah dicerna lipase",
   "Memperlunak makanan dan memperluas permukaan substrat",
   "Mengaktifkan ptialin dengan ion klorida",
   "Membunuh kuman dengan lisozim saliva",
   "Memecah ikatan glikosidik amilum menjadi maltosa"
  ],
  "kunciIndex": 1,
  "kunci": "Memperlunak makanan dan memperluas permukaan substrat",
  "rationale": "Slide: mekanis/mengunyah (gigi, lidah, otot pipi): memperlunak (ex: karak), memperluas permukaan substrat.  —  **Diskriminator:** mekanis tidak memutus ikatan kimia; ia memperbesar luas permukaan untuk enzim.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: mekanis/mengunyah (gigi, lidah, otot pipi): memperlunak (ex: karak), memperluas permukaan substrat.",
  "diskriminator": "mekanis tidak memutus ikatan kimia; ia memperbesar luas permukaan untuk enzim.",
  "level": "easy"
 },
 {
  "n": 20,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Sel parietal lambung menghasilkan…",
  "opsi": [
   "Gastrin",
   "HCl",
   "Tripsinogen",
   "Musin",
   "Pepsinogen"
  ],
  "kunciIndex": 1,
  "kunci": "HCl",
  "rationale": "Slide Pencernaan di Lambung: sel parietal → HCl; chief sel → zimogen/proenzim pepsinogen; sel epitel kelenjar mukosa → musin.  —  **Diskriminator:** parietal = asam; chief = enzim (zimogen).",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide Pencernaan di Lambung: sel parietal → HCl; chief sel → zimogen/proenzim pepsinogen; sel epitel kelenjar mukosa → musin.",
  "diskriminator": "parietal = asam; chief = enzim (zimogen).",
  "level": "easy"
 },
 {
  "n": 21,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Chief cell lambung menghasilkan…",
  "opsi": [
   "Musin",
   "Faktor intrinsik",
   "Bikarbonat",
   "HCl dan faktor intrinsik (sel oksintik)",
   "Pepsinogen (zimogen)"
  ],
  "kunciIndex": 4,
  "kunci": "Pepsinogen (zimogen)",
  "rationale": "Slide: chief sel → zimogen/proenzim pepsinogen → pepsin (pH 1,5–2,5).  —  **Diskriminator:** 'chief' = sel zimogenik (granula enzim).",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: chief sel → zimogen/proenzim pepsinogen → pepsin (pH 1,5–2,5).",
  "diskriminator": "'chief' = sel zimogenik (granula enzim).",
  "level": "easy"
 },
 {
  "n": 22,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "pH optimum pepsin menurut slide biokimia adalah…",
  "opsi": [
   "7–8",
   "1,5–2,5",
   "4,5–5,5",
   "8–9",
   "6,35–6,85"
  ],
  "kunciIndex": 1,
  "kunci": "1,5–2,5",
  "rationale": "Slide: pepsinogen → pepsin: pH 1,5–2,5. **Catatan:** kuliah fisiologi menulis pH lambung 1,6–2,4; angkanya berdekatan.  —  **Diskriminator:** pepsin bekerja di lingkungan paling asam.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: pepsinogen → pepsin: pH 1,5–2,5. **Catatan:** kuliah fisiologi menulis pH lambung 1,6–2,4; angkanya berdekatan.",
  "diskriminator": "pepsin bekerja di lingkungan paling asam.",
  "level": "easy"
 },
 {
  "n": 23,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Hasil kerja pepsin pada protein di lambung adalah…",
  "opsi": [
   "Polipeptida dan glukosa",
   "Dipeptida dan tripeptida",
   "Asam amino bebas",
   "Asam amino dan sisa peptida",
   "Proteosa dan pepton"
  ],
  "kunciIndex": 4,
  "kunci": "Proteosa dan pepton",
  "rationale": "Slide: protein → (pepsin) → proteosa & pepton (molekul antara; finalnya harus sampai asam amino); belum bisa diserap.  —  **Diskriminator:** pepsin = endopeptidase → memotong di tengah rantai → potongan besar, bukan asam amino.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: protein → (pepsin) → proteosa & pepton (molekul antara; finalnya harus sampai asam amino); belum bisa diserap.",
  "diskriminator": "pepsin = endopeptidase → memotong di tengah rantai → potongan besar, bukan asam amino.",
  "level": "easy"
 },
 {
  "n": 24,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Fungsi musin di lambung menurut slide adalah…",
  "opsi": [
   "Mengemulsi lemak sebelum ke duodenum",
   "Mengikat vitamin B12 untuk diserap",
   "Mengaktifkan pepsinogen menjadi pepsin",
   "Mencerna protein menjadi pepton",
   "Pelumas dan pelindung mukosa dari HCl"
  ],
  "kunciIndex": 4,
  "kunci": "Pelumas dan pelindung mukosa dari HCl",
  "rationale": "Slide: sel epitel kelenjar mukosa lambung menghasilkan musin (seperti musin saliva) → pelumas makanan dan proteksi mukosa lambung dari HCl.  —  **Diskriminator:** musin = mukus = pelindung/pelumas, tanpa aktivitas enzim.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: sel epitel kelenjar mukosa lambung menghasilkan musin (seperti musin saliva) → pelumas makanan dan proteksi mukosa lambung dari HCl.",
  "diskriminator": "musin = mukus = pelindung/pelumas, tanpa aktivitas enzim.",
  "level": "easy"
 },
 {
  "n": 25,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Fase sekresi getah lambung yang dirangsang rasa dan bau makanan (mis. bau sate) adalah…",
  "opsi": [
   "Fase absorptif",
   "Fase sefal",
   "Fase pasca-absorptif",
   "Fase intestinal",
   "Fase gaster"
  ],
  "kunciIndex": 1,
  "kunci": "Fase sefal",
  "rationale": "Slide: fase sefal distimulasi rasa, bau (bau sate); fase gaster dirangsang makanan di lambung (daging → pepton → gastrin di pilorus).  —  **Diskriminator:** sefal = kepala (indra), sebelum makanan sampai lambung.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: fase sefal distimulasi rasa, bau (bau sate); fase gaster dirangsang makanan di lambung (daging → pepton → gastrin di pilorus).",
  "diskriminator": "sefal = kepala (indra), sebelum makanan sampai lambung.",
  "level": "easy"
 },
 {
  "n": 26,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Pada fase gaster, pepton dari daging merangsang pilorus melepaskan…",
  "opsi": [
   "Histamin",
   "Gastrin",
   "Somatostatin",
   "Kolesistokinin",
   "Sekretin"
  ],
  "kunciIndex": 1,
  "kunci": "Gastrin",
  "rationale": "Slide: fase gaster: rangsang makanan di lambung, mis. daging → pepton → pilorus: gastrin → merangsang kelenjar di mukosa lambung.  —  **Diskriminator:** gastrin = hormon antrum/pilorus; sekretin & CCK = hormon duodenum.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: fase gaster: rangsang makanan di lambung, mis. daging → pepton → pilorus: gastrin → merangsang kelenjar di mukosa lambung.",
  "diskriminator": "gastrin = hormon antrum/pilorus; sekretin & CCK = hormon duodenum.",
  "level": "medium"
 },
 {
  "n": 27,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Lipase tidak berfungsi efektif di lambung menurut slide karena…",
  "opsi": [
   "Lambung belum berisi lemak yang teremulsi sempurna",
   "pH optimum lipase sedikit alkalis, pH lambung sangat asam",
   "Suhu lambung terlalu rendah untuk kerja lipase",
   "Lipase dihancurkan empedu yang refluks ke lambung",
   "pH optimum lipase sangat asam, pH lambung sedikit alkalis"
  ],
  "kunciIndex": 1,
  "kunci": "pH optimum lipase sedikit alkalis, pH lambung sangat asam",
  "rationale": "Slide: lipid: lipase tak berfungsi efektif karena pH lipase sedikit alkalis padahal pH lambung sangat asam.  —  **Diskriminator:** lagi-lagi prinsip pH optimum (sama seperti ptialin).",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: lipid: lipase tak berfungsi efektif karena pH lipase sedikit alkalis padahal pH lambung sangat asam.",
  "diskriminator": "lagi-lagi prinsip pH optimum (sama seperti ptialin).",
  "level": "medium"
 },
 {
  "n": 28,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Lama pengosongan lambung menurut slide adalah…",
  "opsi": [
   "10–15 menit",
   "30 menit",
   "3–5 jam",
   "2–3 hari",
   "12–24 jam"
  ],
  "kunciIndex": 2,
  "kunci": "3–5 jam",
  "rationale": "Slide: pengosongan lambung 3–5 jam.  —  **Diskriminator:** jam, bukan menit: makanan tinggal cukup lama untuk dicampur menjadi kimus.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide: pengosongan lambung 3–5 jam.",
  "diskriminator": "jam, bukan menit: makanan tinggal cukup lama untuk dicampur menjadi kimus.",
  "level": "easy"
 },
 {
  "n": 29,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Protease pencernaan disekresi dalam bentuk zimogen karena…",
  "opsi": [
   "Zimogen bekerja lebih cepat daripada enzim aktif",
   "Situs aktifnya tertutup agar tidak mencerna sel penghasilnya",
   "Zimogen lebih mudah melewati membran sel usus",
   "Zimogen tidak memerlukan pH optimum tertentu",
   "Zimogen lebih tahan terhadap pH asam lambung"
  ],
  "kunciIndex": 1,
  "kunci": "Situs aktifnya tertutup agar tidak mencerna sel penghasilnya",
  "rationale": "Slide Zymogen (Bender & Mayes): protease disekresi sebagai zimogen inaktif; situs aktif ditutupi bagian kecil rantai peptida yang dibuang lewat hidrolisis ikatan peptida spesifik.  —  **Diskriminator:** zimogen = pengaman: enzim baru aktif di lumen, bukan di dalam sel kelenjar.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide Zymogen (Bender & Mayes): protease disekresi sebagai zimogen inaktif; situs aktif ditutupi bagian kecil rantai peptida yang dibuang lewat hidrolisis ikatan peptida spesifik.",
  "diskriminator": "zimogen = pengaman: enzim baru aktif di lumen, bukan di dalam sel kelenjar.",
  "level": "medium"
 },
 {
  "n": 30,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Pepsinogen diaktifkan menjadi pepsin oleh…",
  "opsi": [
   "Enteropeptidase (enterokinase) dari sel epitel duodenum",
   "Enteropeptidase duodenum",
   "Tripsin dari pankreas",
   "HCl lambung dan pepsin aktif",
   "Bikarbonat dan empedu"
  ],
  "kunciIndex": 3,
  "kunci": "HCl lambung dan pepsin aktif",
  "rationale": "Slide Zymogen: pepsinogen diaktifkan menjadi pepsin oleh asam lambung dan oleh pepsin aktif (autokatalitik).  —  **Diskriminator:** di lambung: HCl + pepsin; di usus: enteropeptidase → tripsin.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide Zymogen: pepsinogen diaktifkan menjadi pepsin oleh asam lambung dan oleh pepsin aktif (autokatalitik).",
  "diskriminator": "di lambung: HCl + pepsin; di usus: enteropeptidase → tripsin.",
  "level": "medium"
 },
 {
  "n": 31,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Tripsinogen diaktifkan menjadi tripsin oleh…",
  "opsi": [
   "Pepsin dari lambung",
   "Amilase pankreas",
   "Enteropeptidase (enterokinase) duodenum",
   "HCl lambung yang ikut masuk ke duodenum bersama kimus",
   "Kimotripsin aktif"
  ],
  "kunciIndex": 2,
  "kunci": "Enteropeptidase (enterokinase) duodenum",
  "rationale": "Slide: di usus halus tripsinogen diaktifkan enteropeptidase yang disekresi sel epitel duodenum; bagan slide menulis 'enterokinase usus'.  —  **Diskriminator:** kunci rantai aktivasi = enterokinase usus; setelah itu tripsin mengambil alih.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide: di usus halus tripsinogen diaktifkan enteropeptidase yang disekresi sel epitel duodenum; bagan slide menulis 'enterokinase usus'.",
  "diskriminator": "kunci rantai aktivasi = enterokinase usus; setelah itu tripsin mengambil alih.",
  "level": "medium"
 },
 {
  "n": 32,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Setelah aktif, tripsin mengaktifkan…",
  "opsi": [
   "Enteropeptidase, proelastase, lipase",
   "Pepsinogen, prokarboksipeptidase, ptialin",
   "Ptialin, lipase saliva, laktase",
   "Kimotripsinogen, pepsinogen, amilase",
   "Kimotripsinogen, proelastase, prokarboksipeptidase"
  ],
  "kunciIndex": 4,
  "kunci": "Kimotripsinogen, proelastase, prokarboksipeptidase",
  "rationale": "Slide: tripsin kemudian mengaktifkan kimotripsinogen → kimotripsin, proelastase → elastase, prokarboksipeptidase → karboksipeptidase, proaminopeptidase → aminopeptidase.  —  **Diskriminator:** tripsin = 'saklar utama' zimogen pankreas.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide: tripsin kemudian mengaktifkan kimotripsinogen → kimotripsin, proelastase → elastase, prokarboksipeptidase → karboksipeptidase, proaminopeptidase → aminopeptidase.",
  "diskriminator": "tripsin = 'saklar utama' zimogen pankreas.",
  "level": "medium"
 },
 {
  "n": 33,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Pankreas disebut berfungsi ganda karena…",
  "opsi": [
   "Endokrin (insulin, glukagon) dan eksokrin (empedu)",
   "Endokrin (gastrin, sekretin) dan eksokrin (HCl)",
   "Penyimpan glikogen dan penghasil empedu",
   "Penyerap glukosa dan penghasil insulin",
   "Endokrin (insulin, glukagon) dan eksokrin (getah pencernaan)"
  ],
  "kunciIndex": 4,
  "kunci": "Endokrin (insulin, glukagon) dan eksokrin (getah pencernaan)",
  "rationale": "Slide Pencernaan di Intestinal: pankreas dwi fungsi: endokrin → insulin, glukagon; eksokrin → getah pankreas → pencernaan.  —  **Diskriminator:** empedu dibuat hati, bukan pankreas.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide Pencernaan di Intestinal: pankreas dwi fungsi: endokrin → insulin, glukagon; eksokrin → getah pankreas → pencernaan.",
  "diskriminator": "empedu dibuat hati, bukan pankreas.",
  "level": "easy"
 },
 {
  "n": 34,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "pH getah pankreas sekitar 7–8 terutama karena kandungan…",
  "opsi": [
   "Musin",
   "Ion klorida (Cl−)",
   "Ion hidrogen (H+) yang dipompa sel asiner",
   "Ion bikarbonat (HCO3−)",
   "Garam empedu"
  ],
  "kunciIndex": 3,
  "kunci": "Ion bikarbonat (HCO3−)",
  "rationale": "Slide: getah pankreas pH 7–8 karena ion HCO3−; berfungsi menetralkan kimus asam dari lambung.  —  **Diskriminator:** bikarbonat = penetral asam.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide: getah pankreas pH 7–8 karena ion HCO3−; berfungsi menetralkan kimus asam dari lambung.",
  "diskriminator": "bikarbonat = penetral asam.",
  "level": "medium"
 },
 {
  "n": 35,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Endopeptidase bekerja dengan cara…",
  "opsi": [
   "Memecah dipeptida dan tripeptida di brush border",
   "Memutus ikatan peptida di dalam rantai sehingga terbentuk peptida",
   "Menyambung asam amino menjadi rantai polipeptida baru",
   "Melepas asam amino satu per satu dari ujung karboksil rantai",
   "Melepas asam amino satu per satu dari ujung amino rantai"
  ],
  "kunciIndex": 1,
  "kunci": "Memutus ikatan peptida di dalam rantai sehingga terbentuk peptida",
  "rationale": "Slide: endopeptidase memutuskan ikatan peptida yang berada di dalam rantai protein → peptida dan polipeptida. Contoh: pepsin, tripsin, kimotripsin.  —  **Diskriminator:** endo = di dalam; ekso = di ujung.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide: endopeptidase memutuskan ikatan peptida yang berada di dalam rantai protein → peptida dan polipeptida. Contoh: pepsin, tripsin, kimotripsin.",
  "diskriminator": "endo = di dalam; ekso = di ujung.",
  "level": "medium"
 },
 {
  "n": 36,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Yang termasuk endopeptidase menurut slide adalah…",
  "opsi": [
   "Karboksipeptidase dan aminopeptidase",
   "Laktase dan maltase",
   "Pepsin, tripsin, dan kimotripsin",
   "Amilase dan lipase",
   "Dipeptidase dan tripeptidase"
  ],
  "kunciIndex": 2,
  "kunci": "Pepsin, tripsin, dan kimotripsin",
  "rationale": "Slide Endopeptidase: pepsin, tripsin, kimotripsin.  —  **Diskriminator:** nama berakhiran '-sin'/'-psin' di sini = endopeptidase; nama '...peptidase' dengan awalan arah (karboksi-, amino-, di-) = eksopeptidase.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide Endopeptidase: pepsin, tripsin, kimotripsin.",
  "diskriminator": "nama berakhiran '-sin'/'-psin' di sini = endopeptidase; nama '...peptidase' dengan awalan arah (karboksi-, amino-, di-) = eksopeptidase.",
  "level": "medium"
 },
 {
  "n": 37,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Enzim yang memotong rantai polipeptida pada ujung karboksil bebas adalah…",
  "opsi": [
   "Tripsin",
   "Karboksipeptidase",
   "Pepsin",
   "Enteropeptidase",
   "Aminopeptidase (pemotong ujung terminal)"
  ],
  "kunciIndex": 1,
  "kunci": "Karboksipeptidase",
  "rationale": "Slide Eksopeptidase: karboksipeptidase memotong pada ujung karboksil bebas; aminopeptidase pada ujung amino bebas.  —  **Diskriminator:** namanya = ujung yang diserang.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide Eksopeptidase: karboksipeptidase memotong pada ujung karboksil bebas; aminopeptidase pada ujung amino bebas.",
  "diskriminator": "namanya = ujung yang diserang.",
  "level": "medium"
 },
 {
  "n": 38,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Yang BUKAN eksopeptidase adalah…",
  "opsi": [
   "Aminopeptidase",
   "Dipeptidase",
   "Tripeptidase",
   "Karboksipeptidase",
   "Kimotripsin"
  ],
  "kunciIndex": 4,
  "kunci": "Kimotripsin",
  "rationale": "Slide eksopeptidase: karboksipeptidase, aminopeptidase, tripeptidase, dipeptidase. Kimotripsin termasuk endopeptidase.  —  **Diskriminator:** kimotripsin memotong di tengah rantai.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide eksopeptidase: karboksipeptidase, aminopeptidase, tripeptidase, dipeptidase. Kimotripsin termasuk endopeptidase.",
  "diskriminator": "kimotripsin memotong di tengah rantai.",
  "level": "medium"
 },
 {
  "n": 39,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Hasil kerja eksopeptidase pada rantai polipeptida adalah…",
  "opsi": [
   "Proteosa dan pepton (polipeptida besar)",
   "Dipeptida dan proteosa",
   "Peptida dan polipeptida",
   "Asam amino dan sisa peptida",
   "Polipeptida rantai panjang"
  ],
  "kunciIndex": 3,
  "kunci": "Asam amino dan sisa peptida",
  "rationale": "Slide: eksopeptidase memecah protein dari ujung rantai (amino atau karboksi) → menghasilkan asam amino dan sisa peptida.  —  **Diskriminator:** memotong dari ujung = melepas satu per satu asam amino.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide: eksopeptidase memecah protein dari ujung rantai (amino atau karboksi) → menghasilkan asam amino dan sisa peptida.",
  "diskriminator": "memotong dari ujung = melepas satu per satu asam amino.",
  "level": "medium"
 },
 {
  "n": 40,
  "modul": "Biokimia · Empedu & Usus Halus",
  "q": "Peranan empedu menurut slide adalah…",
  "opsi": [
   "Menghidrolisis trigliserida menjadi asam lemak secara enzimatik",
   "Mengaktifkan tripsinogen dan menetralkan kimus",
   "Menyerap vitamin B12 dan mengasamkan kimus",
   "Menurunkan tegangan permukaan lemak dan turut menetralkan kimus",
   "Mencerna protein dan menurunkan tegangan permukaan"
  ],
  "kunciIndex": 3,
  "kunci": "Menurunkan tegangan permukaan lemak dan turut menetralkan kimus",
  "rationale": "Slide Empedu: produk hati, berperan penting pada pencernaan terutama lemak; turut menetralkan chyme karena pH empedu agak alkalis; berfungsi menurunkan tegangan permukaan lemak.  —  **Diskriminator:** empedu = deterjen (emulsifikasi), bukan enzim; enzim pemecah lemaknya lipase pankreas (steapsin).",
  "grup": "Empedu & Usus Halus",
  "bahas": "Slide Empedu: produk hati, berperan penting pada pencernaan terutama lemak; turut menetralkan chyme karena pH empedu agak alkalis; berfungsi menurunkan tegangan permukaan lemak.",
  "diskriminator": "empedu = deterjen (emulsifikasi), bukan enzim; enzim pemecah lemaknya lipase pankreas (steapsin).",
  "level": "medium"
 },
 {
  "n": 41,
  "modul": "Biokimia · Empedu & Usus Halus",
  "q": "Empedu dihasilkan oleh…",
  "opsi": [
   "Lambung",
   "Kandung empedu",
   "Duodenum",
   "Hati",
   "Pankreas"
  ],
  "kunciIndex": 3,
  "kunci": "Hati",
  "rationale": "Slide: empedu merupakan produk hati. Kandung empedu hanya menyimpan dan memekatkan.  —  **Diskriminator:** dibuat hati, disimpan vesica fellea.",
  "grup": "Empedu & Usus Halus",
  "bahas": "Slide: empedu merupakan produk hati. Kandung empedu hanya menyimpan dan memekatkan.",
  "diskriminator": "dibuat hati, disimpan vesica fellea.",
  "level": "easy"
 },
 {
  "n": 42,
  "modul": "Biokimia · Empedu & Usus Halus",
  "q": "Enzim yang memecah lipid di usus halus menurut slide adalah…",
  "opsi": [
   "Ptialin",
   "Lipase saliva",
   "Steapsin (lipase pankreas)",
   "Enteropeptidase",
   "Pepsin yang masih aktif dari lambung"
  ],
  "kunciIndex": 2,
  "kunci": "Steapsin (lipase pankreas)",
  "rationale": "Slide: lipid → (steapsin, empedu) → monoasilgliserol, asam lemak & gliserol.  —  **Diskriminator:** steapsin = nama lama lipase pankreas.",
  "grup": "Empedu & Usus Halus",
  "bahas": "Slide: lipid → (steapsin, empedu) → monoasilgliserol, asam lemak & gliserol.",
  "diskriminator": "steapsin = nama lama lipase pankreas.",
  "level": "medium"
 },
 {
  "n": 43,
  "modul": "Biokimia · Empedu & Usus Halus",
  "q": "Produk akhir pencernaan lipid yang siap diserap menurut slide adalah…",
  "opsi": [
   "Monoasilgliserol, asam lemak, gliserol",
   "Kilomikron dan lipoprotein",
   "Trigliserida dan kolesterol utuh",
   "Trigliserida utuh yang dikemas menjadi kilomikron di lumen",
   "Diasilgliserol dan fosfolipid"
  ],
  "kunciIndex": 0,
  "kunci": "Monoasilgliserol, asam lemak, gliserol",
  "rationale": "Slide: di usus halus lipid → monoasilgliserol, asam lemak & gliserol. Kilomikron baru dibentuk di dalam enterosit.  —  **Diskriminator:** yang diserap = potongan; kilomikron = bentuk kemasan setelah diserap.",
  "grup": "Empedu & Usus Halus",
  "bahas": "Slide: di usus halus lipid → monoasilgliserol, asam lemak & gliserol. Kilomikron baru dibentuk di dalam enterosit.",
  "diskriminator": "yang diserap = potongan; kilomikron = bentuk kemasan setelah diserap.",
  "level": "easy"
 },
 {
  "n": 44,
  "modul": "Biokimia · Empedu & Usus Halus",
  "q": "Produk akhir pencernaan karbohidrat yang siap diserap adalah…",
  "opsi": [
   "Maltosa, sukrosa, dan laktosa (disakarida)",
   "Fruktosa, sukrosa, amilum",
   "Maltosa, sukrosa, laktosa",
   "Glukosa, maltosa, dekstrin",
   "Glukosa, fruktosa, galaktosa"
  ],
  "kunciIndex": 4,
  "kunci": "Glukosa, fruktosa, galaktosa",
  "rationale": "Slide: di usus halus KH/amilum → glukosa, fruktosa, galaktosa (sudah jadi monosakarida).  —  **Diskriminator:** hanya monosakarida yang diserap.",
  "grup": "Empedu & Usus Halus",
  "bahas": "Slide: di usus halus KH/amilum → glukosa, fruktosa, galaktosa (sudah jadi monosakarida).",
  "diskriminator": "hanya monosakarida yang diserap.",
  "level": "easy"
 },
 {
  "n": 45,
  "modul": "Biokimia · Empedu & Usus Halus",
  "q": "Intoleransi laktosa disebabkan oleh…",
  "opsi": [
   "Kelebihan laktase",
   "Alergi protein susu",
   "Defisiensi lipase",
   "Defisiensi enzim laktase",
   "Defisiensi amilase pankreas"
  ],
  "kunciIndex": 3,
  "kunci": "Defisiensi enzim laktase",
  "rationale": "Slide Intoleransi Laktosa: akibat defisiensi enzim laktase; bila mengonsumsi laktosa terjadi diare.  —  **Diskriminator:** intoleransi (enzim) ≠ alergi (imun terhadap protein susu).",
  "grup": "Empedu & Usus Halus",
  "bahas": "Slide Intoleransi Laktosa: akibat defisiensi enzim laktase; bila mengonsumsi laktosa terjadi diare.",
  "diskriminator": "intoleransi (enzim) ≠ alergi (imun terhadap protein susu).",
  "level": "easy"
 },
 {
  "n": 46,
  "modul": "Biokimia · Empedu & Usus Halus",
  "q": "Diare pada intoleransi laktosa terjadi karena…",
  "opsi": [
   "Empedu tidak disekresi sehingga lemak keluar di feses",
   "Glukosa darah turun sehingga motilitas usus meningkat",
   "Laktase berlebih merusak mukosa dan memicu sekresi",
   "Laktosa diserap berlebihan sehingga menarik air ke darah",
   "Laktosa tak tercerna menarik air ke lumen dan difermentasi bakteri"
  ],
  "kunciIndex": 4,
  "kunci": "Laktosa tak tercerna menarik air ke lumen dan difermentasi bakteri",
  "rationale": "Slide hanya menyebut akibatnya diare. Penurunannya: tanpa laktase, laktosa tidak dapat dipecah dan diserap → menahan air di lumen (osmotik) → masuk kolon → difermentasi bakteri (gas).  —  **Diskriminator:** yang tidak diserap = yang menarik air.",
  "grup": "Empedu & Usus Halus",
  "bahas": "Slide hanya menyebut akibatnya diare. Penurunannya: tanpa laktase, laktosa tidak dapat dipecah dan diserap → menahan air di lumen (osmotik) → masuk kolon → difermentasi bakteri (gas).",
  "diskriminator": "yang tidak diserap = yang menarik air.",
  "level": "hard"
 },
 {
  "n": 47,
  "modul": "Biokimia · Absorpsi",
  "q": "Penyerapan pasif (difusi) di mukosa usus bersifat…",
  "opsi": [
   "Menuruni gradien konsentrasi, dengan ATP, cepat",
   "Melawan gradien konsentrasi, tanpa energi, lambat",
   "Menuruni gradien konsentrasi, tanpa energi, lambat",
   "Memakai carrier spesifik dan ATP, lambat",
   "Melawan gradien konsentrasi, dengan energi, cepat"
  ],
  "kunciIndex": 2,
  "kunci": "Menuruni gradien konsentrasi, tanpa energi, lambat",
  "rationale": "Slide: penyerapan pasif/difusi menuruni gradien konsentrasi, tidak memerlukan energi, hanya saja berlangsung lambat.  —  **Diskriminator:** pasif = ikut arus (gradien).",
  "grup": "Absorpsi",
  "bahas": "Slide: penyerapan pasif/difusi menuruni gradien konsentrasi, tidak memerlukan energi, hanya saja berlangsung lambat.",
  "diskriminator": "pasif = ikut arus (gradien).",
  "level": "easy"
 },
 {
  "n": 48,
  "modul": "Biokimia · Absorpsi",
  "q": "Penyerapan aktif di usus bersifat…",
  "opsi": [
   "Menuruni gradien, tanpa energi, memerlukan carrier",
   "Mengikuti osmosis, tanpa energi, tanpa carrier",
   "Melawan gradien, memerlukan energi dan carrier spesifik",
   "Menuruni gradien, memerlukan energi, tanpa carrier",
   "Melawan gradien, tanpa energi, tanpa carrier"
  ],
  "kunciIndex": 2,
  "kunci": "Melawan gradien, memerlukan energi dan carrier spesifik",
  "rationale": "Slide: penyerapan aktif melawan gradien konsentrasi, memerlukan energi, memakai 'pengemban'/carrier spesifik. Contoh: pompa Na+ dibonceng masuknya glukosa.  —  **Diskriminator:** aktif = melawan arus → butuh energi.",
  "grup": "Absorpsi",
  "bahas": "Slide: penyerapan aktif melawan gradien konsentrasi, memerlukan energi, memakai 'pengemban'/carrier spesifik. Contoh: pompa Na+ dibonceng masuknya glukosa.",
  "diskriminator": "aktif = melawan arus → butuh energi.",
  "level": "easy"
 },
 {
  "n": 49,
  "modul": "Biokimia · Absorpsi",
  "q": "Dalam contoh slide, energi untuk absorpsi glukosa yang 'dibonceng' sodium pump berasal dari…",
  "opsi": [
   "Oksidasi asam lemak di lumen",
   "Gradien glukosa itu sendiri",
   "Gradien konsentrasi glukosa itu sendiri tanpa ATP",
   "Hidrolisis ATP oleh pompa Na+",
   "Pemanasan"
  ],
  "kunciIndex": 3,
  "kunci": "Hidrolisis ATP oleh pompa Na+",
  "rationale": "Slide: proses pendorongan Na+ ke luar sel ('sodium pump') diboncengi masuknya glukosa; energi diperoleh dari hidrolisis ATP. Gambar Harper: SGLT1 di sisi lumen, pompa Na+/K+ di basolateral.  —  **Diskriminator:** ATP dipakai pompa Na+, glukosa menumpang gradien Na+ (transpor aktif sekunder).",
  "grup": "Absorpsi",
  "bahas": "Slide: proses pendorongan Na+ ke luar sel ('sodium pump') diboncengi masuknya glukosa; energi diperoleh dari hidrolisis ATP. Gambar Harper: SGLT1 di sisi lumen, pompa Na+/K+ di basolateral.",
  "diskriminator": "ATP dipakai pompa Na+, glukosa menumpang gradien Na+ (transpor aktif sekunder).",
  "level": "medium"
 },
 {
  "n": 50,
  "modul": "Biokimia · Absorpsi",
  "q": "Pada gambar absorpsi Harper di slide, glukosa dan galaktosa masuk enterosit melalui…",
  "opsi": [
   "SGLT1 bersama Na+",
   "Endositosis",
   "GLUT5 tanpa Na+",
   "Difusi bebas lewat tight junction",
   "GLUT4 bergantung insulin"
  ],
  "kunciIndex": 0,
  "kunci": "SGLT1 bersama Na+",
  "rationale": "Gambar Harper (slide Absorpsi Glukosa): SGLT1 mengangkut glukosa/galaktosa bersama Na+; fruktosa masuk lewat GLUT5 yang tidak bergantung Na+; keluar basolateral lewat GLUT2.  —  **Diskriminator:** fruktosa = satu-satunya yang tidak ikut Na+ (GLUT5).",
  "grup": "Absorpsi",
  "bahas": "Gambar Harper (slide Absorpsi Glukosa): SGLT1 mengangkut glukosa/galaktosa bersama Na+; fruktosa masuk lewat GLUT5 yang tidak bergantung Na+; keluar basolateral lewat GLUT2.",
  "diskriminator": "fruktosa = satu-satunya yang tidak ikut Na+ (GLUT5).",
  "level": "medium"
 },
 {
  "n": 51,
  "modul": "Biokimia · Absorpsi",
  "q": "Absorpsi kalsium di usus membutuhkan…",
  "opsi": [
   "Vitamin D aktif dan calbindin",
   "Vitamin C dan suasana asam seperti pada besi",
   "Garam empedu saja",
   "Faktor intrinsik",
   "Insulin"
  ],
  "kunciIndex": 0,
  "kunci": "Vitamin D aktif dan calbindin",
  "rationale": "Slide Absorpsi Calcium: membutuhkan vitamin D (aktif); perlu calbindin (protein pengikat Ca intraseluler pada epitel usus untuk transpor melewati sitoplasma).  —  **Diskriminator:** Ca → vit D + calbindin; Fe → asam/vit C; B12 → faktor intrinsik (ileum).",
  "grup": "Absorpsi",
  "bahas": "Slide Absorpsi Calcium: membutuhkan vitamin D (aktif); perlu calbindin (protein pengikat Ca intraseluler pada epitel usus untuk transpor melewati sitoplasma).",
  "diskriminator": "Ca → vit D + calbindin; Fe → asam/vit C; B12 → faktor intrinsik (ileum).",
  "level": "easy"
 },
 {
  "n": 52,
  "modul": "Biokimia · Absorpsi",
  "q": "Calbindin berfungsi…",
  "opsi": [
   "Mengaktifkan vitamin D menjadi kalsitriol di dalam enterosit",
   "Mengikat vitamin B12 di lumen ileum",
   "Membawa Fe2+ melewati sitoplasma enterosit",
   "Memompa Ca2+ dari lumen ke dalam sel",
   "Membawa Ca2+ melewati sitoplasma enterosit"
  ],
  "kunciIndex": 4,
  "kunci": "Membawa Ca2+ melewati sitoplasma enterosit",
  "rationale": "Slide: calbindin = intracellular calcium-binding protein pada sel epitel intestinum yang membantu transportasi kalsium melewati sitoplasma sel.  —  **Diskriminator:** intra-seluler: menyangga Ca bebas agar tidak toksik sambil dibawa ke basolateral.",
  "grup": "Absorpsi",
  "bahas": "Slide: calbindin = intracellular calcium-binding protein pada sel epitel intestinum yang membantu transportasi kalsium melewati sitoplasma sel.",
  "diskriminator": "intra-seluler: menyangga Ca bebas agar tidak toksik sambil dibawa ke basolateral.",
  "level": "medium"
 },
 {
  "n": 53,
  "modul": "Biokimia · Absorpsi",
  "q": "Absorpsi zat besi ditingkatkan oleh…",
  "opsi": [
   "Kalsium dosis tinggi",
   "Antasida dan suasana basa",
   "Suasana asam dan vitamin C",
   "Antasida dan tanin dalam teh yang menetralkan asam",
   "Tanin dalam teh"
  ],
  "kunciIndex": 2,
  "kunci": "Suasana asam dan vitamin C",
  "rationale": "Slide: absorpsi Fe ditingkatkan suasana asam termasuk vitamin C; dihambat suasana basa seperti antasida dan tanin dalam teh.  —  **Diskriminator:** vitamin C mereduksi Fe3+ → Fe2+ yang dapat diangkut DMT1 (gambar Harper: ascorbate).",
  "grup": "Absorpsi",
  "bahas": "Slide: absorpsi Fe ditingkatkan suasana asam termasuk vitamin C; dihambat suasana basa seperti antasida dan tanin dalam teh.",
  "diskriminator": "vitamin C mereduksi Fe3+ → Fe2+ yang dapat diangkut DMT1 (gambar Harper: ascorbate).",
  "level": "easy"
 },
 {
  "n": 54,
  "modul": "Biokimia · Absorpsi",
  "q": "Pasien anemia defisiensi besi diberi tablet Fe. Kebiasaan yang paling menghambat absorpsinya menurut slide adalah…",
  "opsi": [
   "Meminum tablet Fe bersama jus jeruk yang kaya vitamin C",
   "Meminum tablet Fe di pagi hari",
   "Meminum tablet Fe bersama air putih",
   "Meminum tablet Fe bersama teh atau antasida",
   "Meminum tablet Fe saat perut kosong"
  ],
  "kunciIndex": 3,
  "kunci": "Meminum tablet Fe bersama teh atau antasida",
  "rationale": "Slide: absorpsi Fe dihambat suasana basa (antasida) dan tanin di dalam teh; ditingkatkan asam/vitamin C (jeruk).  —  **Diskriminator:** basa & tanin = hambat; asam & vitamin C = bantu.",
  "grup": "Absorpsi",
  "bahas": "Slide: absorpsi Fe dihambat suasana basa (antasida) dan tanin di dalam teh; ditingkatkan asam/vitamin C (jeruk).",
  "diskriminator": "basa & tanin = hambat; asam & vitamin C = bantu.",
  "level": "hard"
 },
 {
  "n": 55,
  "modul": "Biokimia · Absorpsi",
  "q": "Pada gambar absorpsi besi Harper di slide, hepcidin dari hati bekerja dengan…",
  "opsi": [
   "Meningkatkan ferroportin sehingga absorpsi besi naik",
   "Mengikat besi di lumen sehingga terbuang di feses",
   "Meningkatkan DMT1 sehingga Fe2+ lebih banyak masuk",
   "Menurunkan ferroportin sehingga membatasi absorpsi besi",
   "Mengubah Fe3+ menjadi Fe2+ di permukaan lumen"
  ],
  "kunciIndex": 3,
  "kunci": "Menurunkan ferroportin sehingga membatasi absorpsi besi",
  "rationale": "Keterangan Figure 43-3: hepcidin disekresi hati menurunkan sintesis ferroportin (eksporter basolateral) dan membatasi absorpsi besi.  —  **Diskriminator:** ferroportin = pintu keluar Fe ke darah; hepcidin menutup pintu.",
  "grup": "Absorpsi",
  "bahas": "Keterangan Figure 43-3: hepcidin disekresi hati menurunkan sintesis ferroportin (eksporter basolateral) dan membatasi absorpsi besi.",
  "diskriminator": "ferroportin = pintu keluar Fe ke darah; hepcidin menutup pintu.",
  "level": "hard"
 },
 {
  "n": 56,
  "modul": "Biokimia · Absorpsi",
  "q": "Tempat utama absorpsi asam empedu dan vitamin B12 menurut tabel slide adalah…",
  "opsi": [
   "Ileum",
   "Kolon",
   "Duodenum",
   "Jejunum",
   "Lambung"
  ],
  "kunciIndex": 0,
  "kunci": "Ileum",
  "rationale": "Tabel tempat absorpsi: ileum → asam empedu, vitamin B12, elektrolit, sebagian air. Jejunum → monosakarida, asam amino, peptida, lemak, vitamin, folat, elektrolit, besi.  —  **Diskriminator:** ileum = B12 + asam empedu (sirkulasi enterohepatik).",
  "grup": "Absorpsi",
  "bahas": "Tabel tempat absorpsi: ileum → asam empedu, vitamin B12, elektrolit, sebagian air. Jejunum → monosakarida, asam amino, peptida, lemak, vitamin, folat, elektrolit, besi.",
  "diskriminator": "ileum = B12 + asam empedu (sirkulasi enterohepatik).",
  "level": "medium"
 },
 {
  "n": 57,
  "modul": "Biokimia · Absorpsi",
  "q": "Menurut tabel 'Tempat absorpsi' di slide, zat besi diserap di…",
  "opsi": [
   "Rektum",
   "Jejunum",
   "Lambung",
   "Ileum, bersama vitamin B12",
   "Kolon"
  ],
  "kunciIndex": 1,
  "kunci": "Jejunum",
  "rationale": "Tabel slide: jejunum → glukosa, monosakarida, asam amino, lemak, vitamin, folat, elektrolit, **besi**, kalium; ileum → asam empedu, B12. **Catatan:** Figure 43-3 (Absorption of iron) di slide yang sama berlabel 'duodenal mucosal cell'; literatur umum menyebut besi terutama di duodenum dan jejunum proksimal. Duodenum tidak ada di tabel, jadi bila opsi duodenum muncul di ujian, itulah jawaban literatur.  —  **Diskriminator:** menurut tabel = jejunum; menurut gambar Harper/literatur = duodenum.",
  "grup": "Absorpsi",
  "bahas": "Tabel slide: jejunum → glukosa, monosakarida, asam amino, lemak, vitamin, folat, elektrolit, **besi**, kalium; ileum → asam empedu, B12. **Catatan:** Figure 43-3 (Absorption of iron) di slide yang sama berlabel 'duodenal mucosal cell'; literatur umum menyebut besi terutama di duodenum dan jejunum proksimal. Duodenum tidak ada di tabel, jadi bila opsi duodenum muncul di ujian, itulah jawaban literatur.",
  "diskriminator": "menurut tabel = jejunum; menurut gambar Harper/literatur = duodenum.",
  "level": "medium"
 },
 {
  "n": 58,
  "modul": "Biokimia · Absorpsi",
  "q": "Absorpsi glukosa, asam amino, dan asam lemak menurut tabel slide terutama terjadi di…",
  "opsi": [
   "Rektum",
   "Ileum terminal, bersama asam empedu",
   "Kolon",
   "Jejunum",
   "Lambung"
  ],
  "kunciIndex": 3,
  "kunci": "Jejunum",
  "rationale": "Tabel: jejunum → glukosa dan monosakarida lain, beberapa disakarida, monoasilgliserol, asam lemak, gliserol, kolesterol, asam amino, peptida, vitamin, folat, elektrolit, besi, kalium.  —  **Diskriminator:** jejunum = tempat absorpsi nutrien utama; ileum spesifik B12 & asam empedu.",
  "grup": "Absorpsi",
  "bahas": "Tabel: jejunum → glukosa dan monosakarida lain, beberapa disakarida, monoasilgliserol, asam lemak, gliserol, kolesterol, asam amino, peptida, vitamin, folat, elektrolit, besi, kalium.",
  "diskriminator": "jejunum = tempat absorpsi nutrien utama; ileum spesifik B12 & asam empedu.",
  "level": "medium"
 },
 {
  "n": 59,
  "modul": "Biokimia · Kolon & GALT",
  "q": "Peristiwa utama di kolon menurut slide adalah…",
  "opsi": [
   "Absorpsi air besar-besaran sehingga isi usus memadat",
   "Absorpsi vitamin B12 bersama faktor intrinsik",
   "Absorpsi utama glukosa dan asam amino",
   "Sekresi enzim pencernaan oleh sel goblet",
   "Pencernaan protein sisa oleh pepsin dan tripsin"
  ],
  "kunciIndex": 0,
  "kunci": "Absorpsi air besar-besaran sehingga isi usus memadat",
  "rationale": "Slide Pencernaan di Colon: sebagian besar makanan diserap di usus, sisanya masuk kolon; di kolon terjadi absorpsi air jumlah besar: isi usus ½ cair perlahan lebih padat.  —  **Diskriminator:** kolon = pengeringan feses.",
  "grup": "Kolon & GALT",
  "bahas": "Slide Pencernaan di Colon: sebagian besar makanan diserap di usus, sisanya masuk kolon; di kolon terjadi absorpsi air jumlah besar: isi usus ½ cair perlahan lebih padat.",
  "diskriminator": "kolon = pengeringan feses.",
  "level": "easy"
 },
 {
  "n": 60,
  "modul": "Biokimia · Kolon & GALT",
  "q": "Gas di kolon (CO2 dan lainnya) menurut slide terbentuk dari…",
  "opsi": [
   "Sekresi mukosa kolon",
   "Reaksi HCl dengan bikarbonat di lambung",
   "Pemecahan empedu oleh lipase",
   "Udara tertelan saja",
   "Fermentasi dan pembusukan oleh bakteri"
  ],
  "kunciIndex": 4,
  "kunci": "Fermentasi dan pembusukan oleh bakteri",
  "rationale": "Slide: dengan fermentasi & pembusukan oleh bakteri → gas (CO2 dkk).  —  **Diskriminator:** gas kolon = kerja BAKTERI, bukan sekresi tubuh.",
  "grup": "Kolon & GALT",
  "bahas": "Slide: dengan fermentasi & pembusukan oleh bakteri → gas (CO2 dkk).",
  "diskriminator": "gas kolon = kerja BAKTERI, bukan sekresi tubuh.",
  "level": "easy"
 },
 {
  "n": 61,
  "modul": "Biokimia · Kolon & GALT",
  "q": "Bau khas feses berasal dari indol dan skatol yang dibentuk bakteri dari asam amino…",
  "opsi": [
   "Alanin yang didekarboksilasi bakteri",
   "Leusin",
   "Glutamin",
   "Glisin",
   "Triptofan"
  ],
  "kunciIndex": 4,
  "kunci": "Triptofan",
  "rationale": "Slide: AA triptofan → indol & skatol (bau feses).  —  **Diskriminator:** triptofan punya cincin indol → produknya indol & skatol (metil-indol).",
  "grup": "Kolon & GALT",
  "bahas": "Slide: AA triptofan → indol & skatol (bau feses).",
  "diskriminator": "triptofan punya cincin indol → produknya indol & skatol (metil-indol).",
  "level": "easy"
 },
 {
  "n": 62,
  "modul": "Biokimia · Kolon & GALT",
  "q": "Pada gambar slide, sel M (microfold) di atas plak Peyer berperan sebagai…",
  "opsi": [
   "Penghasil enzim brush border disakaridase",
   "Penyerap utama lemak dan pembentuk kilomikron",
   "Penghasil mukus pelindung di atas plak Peyer",
   "Pintu masuk antigen (termasuk Salmonella typhi) ke jaringan limfoid",
   "Penghasil IgA yang disekresi ke lumen"
  ],
  "kunciIndex": 3,
  "kunci": "Pintu masuk antigen (termasuk Salmonella typhi) ke jaringan limfoid",
  "rationale": "Gambar slide: sel M di dome plak Peyer membawa antigen ke sel dendritik/limfosit; slide berikutnya menandai Salmonella masuk lewat sel M ('port de entre – alamat lengkap'). **Catatan:** slide menulis 'Salmonella thyposa'; nama baku Salmonella enterica serovar Typhi (S. typhi).  —  **Diskriminator:** sel M = sel pengambil sampel antigen GALT, bukan sel absorptif.",
  "grup": "Kolon & GALT",
  "bahas": "Gambar slide: sel M di dome plak Peyer membawa antigen ke sel dendritik/limfosit; slide berikutnya menandai Salmonella masuk lewat sel M ('port de entre – alamat lengkap'). **Catatan:** slide menulis 'Salmonella thyposa'; nama baku Salmonella enterica serovar Typhi (S. typhi).",
  "diskriminator": "sel M = sel pengambil sampel antigen GALT, bukan sel absorptif.",
  "level": "medium"
 },
 {
  "n": 63,
  "modul": "Biokimia · Kolon & GALT",
  "q": "Komponen folikel limfoid plak Peyer pada gambar slide yang merupakan area sel B adalah…",
  "opsi": [
   "Folikel dengan germinal center",
   "Dome di bawah sel M",
   "Area sel T di antara dua folikel",
   "Area sel T di samping folikel",
   "Epitel vili"
  ],
  "kunciIndex": 0,
  "kunci": "Folikel dengan germinal center",
  "rationale": "Gambar slide (Immunobiology): folikel (B-cell area) dengan germinal center di tengah, T-cell area di sisi kiri-kanannya, dome di bawah epitel bersel M.  —  **Diskriminator:** folikel/germinal center = B; antarfolikel = T.",
  "grup": "Kolon & GALT",
  "bahas": "Gambar slide (Immunobiology): folikel (B-cell area) dengan germinal center di tengah, T-cell area di sisi kiri-kanannya, dome di bawah epitel bersel M.",
  "diskriminator": "folikel/germinal center = B; antarfolikel = T.",
  "level": "medium"
 },
 {
  "n": 64,
  "modul": "Biokimia · Kolon & GALT",
  "q": "Simpulan slide tentang pencernaan protein adalah…",
  "opsi": [
   "Protein diubah menjadi kolesterol",
   "Protein dipecah menjadi gliserol",
   "Protein diserap utuh",
   "Protein dipecah menjadi asam amino",
   "Protein dipecah menjadi monoasilgliserol dan gliserol"
  ],
  "kunciIndex": 3,
  "kunci": "Protein dipecah menjadi asam amino",
  "rationale": "Simpulan: KH → monosakarida terutama glukosa; protein → asam amino; lemak → monoasilgliserol, asam lemak, gliserol.  —  **Diskriminator:** pasangkan makromolekul ↔ monomernya.",
  "grup": "Kolon & GALT",
  "bahas": "Simpulan: KH → monosakarida terutama glukosa; protein → asam amino; lemak → monoasilgliserol, asam lemak, gliserol.",
  "diskriminator": "pasangkan makromolekul ↔ monomernya.",
  "level": "easy"
 },
 {
  "n": 65,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Pada bagan 'Nutrigenomics' di slide, istilah untuk kumpulan lengkap metabolit bermolekul kecil di dalam tubuh adalah…",
  "opsi": [
   "Proteom",
   "Transkriptom",
   "Metabolom",
   "Epigenom",
   "Genom"
  ],
  "kunciIndex": 2,
  "kunci": "Metabolom",
  "rationale": "Bagan slide: metabolome = complete set of small-molecule metabolites; transcriptome = RNA pada populasi sel tertentu; proteome = kumpulan protein yang diekspresikan pada kondisi tertentu; epigenome = metilasi DNA dan modifikasi histon.  —  **Diskriminator:** akhiran '-om' = kumpulan lengkap; awalannya menyebut isinya (metabolit, transkrip RNA, protein).",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "Bagan slide: metabolome = complete set of small-molecule metabolites; transcriptome = RNA pada populasi sel tertentu; proteome = kumpulan protein yang diekspresikan pada kondisi tertentu; epigenome = metilasi DNA dan modifikasi histon.",
  "diskriminator": "akhiran '-om' = kumpulan lengkap; awalannya menyebut isinya (metabolit, transkrip RNA, protein).",
  "level": "medium"
 },
 {
  "n": 66,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Diet kaya folat dapat mengubah pola metilasi DNA tanpa mengubah urutan basanya. Pada bagan 'Nutrigenomics' di slide, lapisan yang dipengaruhi langsung oleh perubahan ini adalah…",
  "opsi": [
   "Genom (urutan DNA)",
   "Proteom",
   "Epigenom",
   "Metabolom",
   "Transkriptom"
  ],
  "kunciIndex": 2,
  "kunci": "Epigenom",
  "rationale": "Bagan slide: epigenome = DNA methylation dan histone modification, lapisan yang dipengaruhi nutrien di antara DNA dan RNA. Urutan DNA (genom) tidak berubah; transkriptom dan proteom berubah sebagai akibat lanjutan, bukan lapisan yang langsung dimodifikasi. Folat sebagai donor gugus metil adalah contoh literatur.  —  **Diskriminator:** 'epi-' = di atas gen: mengubah cara gen dibaca, bukan isi gennya.",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "Bagan slide: epigenome = DNA methylation dan histone modification, lapisan yang dipengaruhi nutrien di antara DNA dan RNA. Urutan DNA (genom) tidak berubah; transkriptom dan proteom berubah sebagai akibat lanjutan, bukan lapisan yang langsung dimodifikasi. Folat sebagai donor gugus metil adalah contoh literatur.",
  "diskriminator": "'epi-' = di atas gen: mengubah cara gen dibaca, bukan isi gennya.",
  "level": "medium"
 },
 {
  "n": 67,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Anak 6 tahun dengan anemia hemolitik kronik; apusan darah menunjukkan eritrosit berbentuk sabit. Menurut Figure 1-1 Harper ('Biochemistry and Medicine') di slide, penyakit ini terletak di bawah topik biokimia apa, dan bagaimana keterangan gambar menggolongkannya?",
  "opsi": [
   "Protein (hemoglobin); sekaligus disebut penyakit genetik",
   "Asam nukleat; digolongkan sebagai penyakit infeksi",
   "Lipid; digolongkan sebagai penyakit degeneratif",
   "Karbohidrat; disebut penyakit metabolik didapat (seperti DM)",
   "Protein; disebut penyakit didapat karena gizi buruk"
  ],
  "kunciIndex": 0,
  "kunci": "Protein (hemoglobin); sekaligus disebut penyakit genetik",
  "rationale": "Figure 1-1: asam nukleat ↔ penyakit genetik, protein ↔ anemia sel sabit, lipid ↔ aterosklerosis, karbohidrat ↔ diabetes melitus. Keterangannya menekankan bahwa anemia sel sabit adalah penyakit genetik (kelainan protein hemoglobin akibat mutasi gen), sedangkan aterosklerosis dan DM memiliki komponen genetik. Slide berikutnya menampilkan eritrosit normal dan SCA.  —  **Diskriminator:** SCA = protein (hemoglobin) yang salah karena gen yang salah: masuk kolom protein, tetapi tetap penyakit genetik.",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "Figure 1-1: asam nukleat ↔ penyakit genetik, protein ↔ anemia sel sabit, lipid ↔ aterosklerosis, karbohidrat ↔ diabetes melitus. Keterangannya menekankan bahwa anemia sel sabit adalah penyakit genetik (kelainan protein hemoglobin akibat mutasi gen), sedangkan aterosklerosis dan DM memiliki komponen genetik. Slide berikutnya menampilkan eritrosit normal dan SCA.",
  "diskriminator": "SCA = protein (hemoglobin) yang salah karena gen yang salah: masuk kolom protein, tetapi tetap penyakit genetik.",
  "level": "hard"
 },
 {
  "n": 68,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Menurut gambar hubungan energi lintas katabolik dan anabolik di slide, pernyataan yang benar adalah…",
  "opsi": [
   "Lintas anabolik menghasilkan ATP dari makromolekul sel",
   "Lintas katabolik menyusun asam amino menjadi protein sel",
   "Lintas katabolik menghasilkan ATP yang dipakai lintas biosintetik",
   "Lintas anabolik menghasilkan produk akhir miskin energi CO2, H2O, dan NH3",
   "ATP dihasilkan lintas biosintetik lalu dipakai lintas katabolik"
  ],
  "kunciIndex": 2,
  "kunci": "Lintas katabolik menghasilkan ATP yang dipakai lintas biosintetik",
  "rationale": "Gambar slide: nutrien penghasil energi (KH, lemak, protein) → katabolisme → produk akhir miskin energi (CO2, H2O, NH3) dan energi kimia ATP; ATP dipakai anabolisme untuk mengubah molekul pemula (asam amino, gula, asam lemak) menjadi makromolekul sel. Slide menambahkan bahwa katabolisme 'perlu bantuan pencernaan'.  —  **Diskriminator:** katabolisme = memecah & MENGHASILKAN ATP; anabolisme = menyusun & MEMAKAI ATP.",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "Gambar slide: nutrien penghasil energi (KH, lemak, protein) → katabolisme → produk akhir miskin energi (CO2, H2O, NH3) dan energi kimia ATP; ATP dipakai anabolisme untuk mengubah molekul pemula (asam amino, gula, asam lemak) menjadi makromolekul sel. Slide menambahkan bahwa katabolisme 'perlu bantuan pencernaan'.",
  "diskriminator": "katabolisme = memecah & MENGHASILKAN ATP; anabolisme = menyusun & MEMAKAI ATP.",
  "level": "medium"
 },
 {
  "n": 69,
  "modul": "Biokimia · Konsep Pencernaan & Nutrigenomik",
  "q": "Sukrosa oleh enzim sukrase diubah menjadi 1 fruktosa + 1 glukosa. Peristiwa ini termasuk…",
  "opsi": [
   "Katabolisme",
   "Anabolisme",
   "Glukoneogenesis",
   "Glikogenesis",
   "Absorpsi aktif"
  ],
  "kunciIndex": 0,
  "kunci": "Katabolisme",
  "rationale": "**[UB asli · UB 1.3 #69]** Katabolisme = pemecahan zat kompleks menjadi bentuk yang lebih sederhana, seperti disakarida sukrosa menjadi dua monosakarida (hidrolisis). Anabolisme menyusun molekul kompleks dari molekul sederhana dengan memakai energi. Glukoneogenesis dan glikogenesis adalah jalur anabolik; absorpsi adalah pengangkutan, bukan pemecahan. Naskah kating hanya memuat dua opsi; tiga ditambahkan.  —  **Diskriminator:** memecah = kata-; menyusun = ana-.",
  "grup": "Konsep Pencernaan & Nutrigenomik",
  "bahas": "**[UB asli · UB 1.3 #69]** Katabolisme = pemecahan zat kompleks menjadi bentuk yang lebih sederhana, seperti disakarida sukrosa menjadi dua monosakarida (hidrolisis). Anabolisme menyusun molekul kompleks dari molekul sederhana dengan memakai energi. Glukoneogenesis dan glikogenesis adalah jalur anabolik; absorpsi adalah pengangkutan, bukan pemecahan. Naskah kating hanya memuat dua opsi; tiga ditambahkan.",
  "diskriminator": "memecah = kata-; menyusun = ana-.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #69"
 },
 {
  "n": 70,
  "modul": "Biokimia · Enzim",
  "q": "Enzim ptialin berhenti bekerja di lambung karena perbedaan…",
  "opsi": [
   "Suhu",
   "Waktu",
   "pH",
   "Jumlah substrat",
   "Penyinaran"
  ],
  "kunciIndex": 2,
  "kunci": "pH",
  "rationale": "**[UB asli · UB 1.3 #54]** Slide enzim: kerja enzim dipengaruhi pH, suhu, kadar substrat, oksidator, penggojokan, penyinaran, dan perlu pH optimum (contoh: ptialin yang tertelan). pH saliva 6,35–6,85, sedangkan lambung sangat asam karena HCl; suhu lambung tetap ±37 °C. dr. Jarot menjelaskan ptialin berhenti karena terkena HCl lambung.  —  **Diskriminator:** mulut → lambung: suhu sama, yang berubah drastis adalah pH.",
  "grup": "Enzim",
  "bahas": "**[UB asli · UB 1.3 #54]** Slide enzim: kerja enzim dipengaruhi pH, suhu, kadar substrat, oksidator, penggojokan, penyinaran, dan perlu pH optimum (contoh: ptialin yang tertelan). pH saliva 6,35–6,85, sedangkan lambung sangat asam karena HCl; suhu lambung tetap ±37 °C. dr. Jarot menjelaskan ptialin berhenti karena terkena HCl lambung.",
  "diskriminator": "mulut → lambung: suhu sama, yang berubah drastis adalah pH.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #54"
 },
 {
  "n": 71,
  "modul": "Biokimia · Pencernaan Mulut & Lambung",
  "q": "Pria 55 tahun minum obat penghambat pompa proton (PPI) jangka panjang sehingga sekresi HCl lambungnya sangat rendah. Berdasarkan slide, dua proses pencernaan yang paling terganggu adalah…",
  "opsi": [
   "Kerja ptialin di mulut dan pengosongan lambung",
   "Aktivasi tripsinogen dan absorpsi kalsium",
   "Emulsifikasi lemak oleh empedu dan absorpsi B12 di ileum",
   "Kerja lipase lambung dan absorpsi glukosa lewat SGLT1",
   "Aktivasi pepsinogen dan absorpsi zat besi"
  ],
  "kunciIndex": 4,
  "kunci": "Aktivasi pepsinogen dan absorpsi zat besi",
  "rationale": "Slide zimogen: pepsinogen diaktifkan oleh asam lambung dan pepsin aktif, jadi HCl rendah menghambat pencernaan protein di lambung. Slide absorpsi besi: absorpsi ditingkatkan suasana asam dan dihambat suasana basa. Tripsinogen diaktifkan enteropeptidase, bukan HCl; ptialin bekerja di mulut sebelum terpapar HCl.  —  **Diskriminator:** HCl = pengaktif pepsinogen + 'teman' absorpsi besi; enteropeptidase = pengaktif tripsinogen.",
  "grup": "Pencernaan Mulut & Lambung",
  "bahas": "Slide zimogen: pepsinogen diaktifkan oleh asam lambung dan pepsin aktif, jadi HCl rendah menghambat pencernaan protein di lambung. Slide absorpsi besi: absorpsi ditingkatkan suasana asam dan dihambat suasana basa. Tripsinogen diaktifkan enteropeptidase, bukan HCl; ptialin bekerja di mulut sebelum terpapar HCl.",
  "diskriminator": "HCl = pengaktif pepsinogen + 'teman' absorpsi besi; enteropeptidase = pengaktif tripsinogen.",
  "level": "hard"
 },
 {
  "n": 72,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Bayi dengan diare kronik, edema, dan gagal tumbuh. Pemeriksaan menunjukkan defisiensi kongenital enteropeptidase (enterokinase). Menurut kutipan Bender & Mayes di slide, akibat utamanya adalah…",
  "opsi": [
   "Tripsinogen tak aktif; kimotripsinogen, proelastase, prokarboksipeptidase ikut tak aktif",
   "Pepsinogen tidak aktif sehingga protein tidak tercerna di lambung",
   "Amilase pankreas tidak aktif sehingga amilum tidak menjadi maltosa",
   "Lipase pankreas tidak aktif sehingga monoasilgliserol tidak terbentuk",
   "Laktase tidak aktif sehingga laktosa tak tercerna dan difermentasi bakteri kolon menjadi gas"
  ],
  "kunciIndex": 0,
  "kunci": "Tripsinogen tak aktif; kimotripsinogen, proelastase, prokarboksipeptidase ikut tak aktif",
  "rationale": "Slide: tripsinogen diaktifkan oleh enteropeptidase yang disekresi sel epitel duodenum; tripsin lalu mengaktifkan kimotripsinogen, proelastase, prokarboksipeptidase, dan proaminopeptidase. Tanpa enteropeptidase, seluruh kaskade protease pankreas macet sehingga protein tidak tercerna (hipoproteinemia → edema). Pepsinogen diaktifkan HCl, bukan enteropeptidase; amilase dan lipase bukan bagian kaskade zimogen ini.  —  **Diskriminator:** enteropeptidase = kunci pertama; tripsin = kunci induk untuk semua zimogen protease pankreas.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide: tripsinogen diaktifkan oleh enteropeptidase yang disekresi sel epitel duodenum; tripsin lalu mengaktifkan kimotripsinogen, proelastase, prokarboksipeptidase, dan proaminopeptidase. Tanpa enteropeptidase, seluruh kaskade protease pankreas macet sehingga protein tidak tercerna (hipoproteinemia → edema). Pepsinogen diaktifkan HCl, bukan enteropeptidase; amilase dan lipase bukan bagian kaskade zimogen ini.",
  "diskriminator": "enteropeptidase = kunci pertama; tripsin = kunci induk untuk semua zimogen protease pankreas.",
  "level": "hard"
 },
 {
  "n": 73,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Yang termasuk eksopeptidase adalah…",
  "opsi": [
   "Pepsin dan tripsin",
   "Dipeptidase dan tripeptidase",
   "Tripsin dan kimotripsin",
   "Kimotripsin dan elastase pankreas",
   "Pepsin dan kimotripsin"
  ],
  "kunciIndex": 1,
  "kunci": "Dipeptidase dan tripeptidase",
  "rationale": "**[UB asli · UB 1.3 #66]** Slide: eksopeptidase memecah protein dari ujung rantai (ujung amino atau karboksil) menghasilkan asam amino dan sisa peptida, yaitu karboksipeptidase, aminopeptidase, tripeptidase, dipeptidase. Endopeptidase memutus ikatan di dalam rantai: pepsin, tripsin, kimotripsin (elastase juga endopeptidase, Bender & Mayes). **Catatan:** opsi kating (dasapeptidase/tripeptidase, peptidase, pepsin, tripsin, kimotripsin) memuat 'Peptidase', istilah umum yang mencakup endo- maupun eksopeptidase; opsi disusun ulang menjadi pasangan enzim agar tidak rancu, kunci tetap dipeptidase/tripeptidase.  —  **Diskriminator:** akhiran '-peptidase' dengan angka/ujung (di-, tri-, amino-, karboksi-) = ekso; pepsin/tripsin/kimotripsin = endo.",
  "grup": "Zimogen & Protease",
  "bahas": "**[UB asli · UB 1.3 #66]** Slide: eksopeptidase memecah protein dari ujung rantai (ujung amino atau karboksil) menghasilkan asam amino dan sisa peptida, yaitu karboksipeptidase, aminopeptidase, tripeptidase, dipeptidase. Endopeptidase memutus ikatan di dalam rantai: pepsin, tripsin, kimotripsin (elastase juga endopeptidase, Bender & Mayes). **Catatan:** opsi kating (dasapeptidase/tripeptidase, peptidase, pepsin, tripsin, kimotripsin) memuat 'Peptidase', istilah umum yang mencakup endo- maupun eksopeptidase; opsi disusun ulang menjadi pasangan enzim agar tidak rancu, kunci tetap dipeptidase/tripeptidase.",
  "diskriminator": "akhiran '-peptidase' dengan angka/ujung (di-, tri-, amino-, karboksi-) = ekso; pepsin/tripsin/kimotripsin = endo.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #66"
 },
 {
  "n": 74,
  "modul": "Biokimia · Zimogen & Protease",
  "q": "Berdasarkan rumus bangun asam amino dan protein di slide, ikatan yang diputus protease saat pencernaan protein adalah ikatan antara…",
  "opsi": [
   "Gugus R (rantai samping) satu asam amino dan gugus R asam amino berikutnya",
   "Atom Cα dan gugus R pada asam amino yang sama",
   "Gugus α-karboksil satu asam amino dan gugus α-amino asam amino berikutnya",
   "Gugus α-amino dan atom Cα pada asam amino yang sama",
   "Gugus α-karboksil dan atom Cα pada asam amino yang sama"
  ],
  "kunciIndex": 2,
  "kunci": "Gugus α-karboksil satu asam amino dan gugus α-amino asam amino berikutnya",
  "rationale": "Slide: asam amino = Cα yang mengikat −COO−, +NH3, H, dan rantai samping R. Ikatan peptida terbentuk antara karboksil satu asam amino dan amino asam amino berikutnya dengan melepas H2O (lingkaran pada gambar menandai O−H dan H yang lepas). Protease menghidrolisis ikatan ini dengan menambahkan kembali H2O. Ikatan di dalam satu asam amino tidak diputus.  —  **Diskriminator:** pembentukan peptida = kondensasi (−H2O); pencernaan = hidrolisis (+H2O) pada ikatan yang sama.",
  "grup": "Zimogen & Protease",
  "bahas": "Slide: asam amino = Cα yang mengikat −COO−, +NH3, H, dan rantai samping R. Ikatan peptida terbentuk antara karboksil satu asam amino dan amino asam amino berikutnya dengan melepas H2O (lingkaran pada gambar menandai O−H dan H yang lepas). Protease menghidrolisis ikatan ini dengan menambahkan kembali H2O. Ikatan di dalam satu asam amino tidak diputus.",
  "diskriminator": "pembentukan peptida = kondensasi (−H2O); pencernaan = hidrolisis (+H2O) pada ikatan yang sama.",
  "level": "medium"
 },
 {
  "n": 75,
  "modul": "Biokimia · Empedu & Usus Halus",
  "q": "Pasien pasca pankreatektomi total tanpa terapi pengganti. Berdasarkan slide pencernaan intestinal, gambaran yang paling diharapkan adalah…",
  "opsi": [
   "Diare osmotik setelah minum susu, tanpa gangguan lain",
   "Anemia defisiensi besi saja tanpa gangguan pencernaan lemak",
   "Hipoglikemia berulang karena glukagon berlebih",
   "Gangguan pencernaan protein di lambung karena pepsin hilang",
   "Steatorea dan maldigesti protein, disertai diabetes melitus"
  ],
  "kunciIndex": 4,
  "kunci": "Steatorea dan maldigesti protein, disertai diabetes melitus",
  "rationale": "Slide: pankreas berfungsi ganda: endokrin (insulin, glukagon) dan eksokrin (getah pankreas untuk pencernaan, pH 7–8 karena HCO3−, tripsin dan kimotripsin dalam bentuk zimogen); steapsin (lipase pankreas) memecah lipid. Tanpa pankreas, lemak dan protein tidak tercerna, dan insulin hilang sehingga terjadi DM. Pepsin berasal dari chief cell lambung, tidak terpengaruh; intoleransi laktosa adalah defisiensi laktase usus.  —  **Diskriminator:** kehilangan pankreas = kehilangan dua fungsi sekaligus: eksokrin (enzim) + endokrin (insulin).",
  "grup": "Empedu & Usus Halus",
  "bahas": "Slide: pankreas berfungsi ganda: endokrin (insulin, glukagon) dan eksokrin (getah pankreas untuk pencernaan, pH 7–8 karena HCO3−, tripsin dan kimotripsin dalam bentuk zimogen); steapsin (lipase pankreas) memecah lipid. Tanpa pankreas, lemak dan protein tidak tercerna, dan insulin hilang sehingga terjadi DM. Pepsin berasal dari chief cell lambung, tidak terpengaruh; intoleransi laktosa adalah defisiensi laktase usus.",
  "diskriminator": "kehilangan pankreas = kehilangan dua fungsi sekaligus: eksokrin (enzim) + endokrin (insulin).",
  "level": "hard"
 },
 {
  "n": 76,
  "modul": "Biokimia · Empedu & Usus Halus",
  "q": "Wanita 45 tahun dengan batu yang menyumbat duktus koledokus. Fesesnya pucat, berminyak, dan berbau. Berdasarkan slide empedu, mekanisme gangguan pencernaan lemaknya adalah…",
  "opsi": [
   "Empedu tidak masuk usus, lemak tidak teremulsi sehingga steapsin sulit bekerja",
   "Empedu yang tertahan mengaktifkan lipase terlalu dini di saluran pankreas sehingga lipase habis sebelum mencapai usus",
   "Empedu tidak masuk usus sehingga tripsinogen tidak teraktivasi menjadi tripsin",
   "Empedu berlebih di usus mengasamkan kimus sehingga steapsin rusak",
   "Empedu tertahan sehingga hati berhenti membentuk enzim steapsin"
  ],
  "kunciIndex": 0,
  "kunci": "Empedu tidak masuk usus, lemak tidak teremulsi sehingga steapsin sulit bekerja",
  "rationale": "Slide: empedu, produk hati, berperan penting pada pencernaan terutama lemak: menurunkan tegangan permukaan lemak (emulsifikasi) dan ikut menetralkan kimus karena agak alkalis. Tanpa empedu, lemak tidak teremulsi, steapsin sulit menjangkau substrat, dan lemak keluar bersama feses (steatorea). Steapsin dibuat pankreas, bukan hati; tripsinogen diaktifkan enteropeptidase.  —  **Diskriminator:** empedu bukan enzim: ia menyiapkan lemak (emulsi) agar enzim (steapsin) bisa bekerja.",
  "grup": "Empedu & Usus Halus",
  "bahas": "Slide: empedu, produk hati, berperan penting pada pencernaan terutama lemak: menurunkan tegangan permukaan lemak (emulsifikasi) dan ikut menetralkan kimus karena agak alkalis. Tanpa empedu, lemak tidak teremulsi, steapsin sulit menjangkau substrat, dan lemak keluar bersama feses (steatorea). Steapsin dibuat pankreas, bukan hati; tripsinogen diaktifkan enteropeptidase.",
  "diskriminator": "empedu bukan enzim: ia menyiapkan lemak (emulsi) agar enzim (steapsin) bisa bekerja.",
  "level": "hard"
 },
 {
  "n": 77,
  "modul": "Biokimia · Absorpsi",
  "q": "Pada gambar absorpsi monosakarida Harper (Fig. 43-1) di slide, fruktosa masuk ke enterosit melalui…",
  "opsi": [
   "SGLT1 bersama ion Na+",
   "GLUT5 tanpa ion Na+, menuruni gradien",
   "GLUT2 di membran basolateral enterosit, menuju kapiler",
   "GLUT4 yang bergantung insulin",
   "Pompa Na+-K+ ATPase"
  ],
  "kunciIndex": 1,
  "kunci": "GLUT5 tanpa ion Na+, menuruni gradien",
  "rationale": "Fig. 43-1: SGLT1 membawa glukosa dan galaktosa bersama Na+ melawan gradien; GLUT5 adalah transporter fasilitatif yang tidak bergantung Na+ untuk fruktosa (dan juga glukosa, galaktosa) menuruni gradien; semua gula keluar ke kapiler melalui GLUT2 basolateral. GLUT4 adalah transporter otot/lemak yang diatur insulin.  —  **Diskriminator:** Na+ ikut = SGLT1 (glukosa, galaktosa, aktif); fruktosa = GLUT5 (pasif); keluar sel = GLUT2.",
  "grup": "Absorpsi",
  "bahas": "Fig. 43-1: SGLT1 membawa glukosa dan galaktosa bersama Na+ melawan gradien; GLUT5 adalah transporter fasilitatif yang tidak bergantung Na+ untuk fruktosa (dan juga glukosa, galaktosa) menuruni gradien; semua gula keluar ke kapiler melalui GLUT2 basolateral. GLUT4 adalah transporter otot/lemak yang diatur insulin.",
  "diskriminator": "Na+ ikut = SGLT1 (glukosa, galaktosa, aktif); fruktosa = GLUT5 (pasif); keluar sel = GLUT2.",
  "level": "medium"
 },
 {
  "n": 78,
  "modul": "Biokimia · Absorpsi",
  "q": "Pada percobaan usus terisolasi, pompa Na+-K+ ATPase basolateral dihambat dengan ouabain. Menurut gambar absorpsi Harper di slide, akibat yang paling tepat adalah…",
  "opsi": [
   "Absorpsi fruktosa berhenti, absorpsi glukosa tetap",
   "Absorpsi semua monosakarida tetap karena GLUT2 tidak memakai energi ATP secara langsung",
   "Absorpsi glukosa dan galaktosa (SGLT1) turun, fruktosa (GLUT5) relatif tetap",
   "Absorpsi glukosa justru naik karena Na+ menumpuk di dalam sel",
   "Absorpsi galaktosa tetap karena galaktosa hanya memakai GLUT5"
  ],
  "kunciIndex": 2,
  "kunci": "Absorpsi glukosa dan galaktosa (SGLT1) turun, fruktosa (GLUT5) relatif tetap",
  "rationale": "Fig. 43-1 dan slide penyerapan aktif: SGLT1 digandeng dengan pompa Na+-K+; pompa (memakai ATP) menjaga Na+ intrasel rendah sehingga glukosa dan galaktosa dapat 'membonceng' masuknya Na+ melawan gradien. Pompa dihambat → gradien Na+ hilang → SGLT1 melemah. Fruktosa masuk lewat GLUT5 tanpa Na+, jadi relatif tidak terpengaruh. Ouabain sebagai penghambat pompa adalah contoh literatur.  —  **Diskriminator:** transpor aktif sekunder: energinya 'dipinjam' dari gradien Na+ yang dibuat pompa ATP.",
  "grup": "Absorpsi",
  "bahas": "Fig. 43-1 dan slide penyerapan aktif: SGLT1 digandeng dengan pompa Na+-K+; pompa (memakai ATP) menjaga Na+ intrasel rendah sehingga glukosa dan galaktosa dapat 'membonceng' masuknya Na+ melawan gradien. Pompa dihambat → gradien Na+ hilang → SGLT1 melemah. Fruktosa masuk lewat GLUT5 tanpa Na+, jadi relatif tidak terpengaruh. Ouabain sebagai penghambat pompa adalah contoh literatur.",
  "diskriminator": "transpor aktif sekunder: energinya 'dipinjam' dari gradien Na+ yang dibuat pompa ATP.",
  "level": "hard"
 },
 {
  "n": 79,
  "modul": "Biokimia · Absorpsi",
  "q": "Protein yang membantu penyerapan kalsium (Ca) di usus adalah…",
  "opsi": [
   "Globulin",
   "Albumin",
   "IgA",
   "Calbindin",
   "Triptofan"
  ],
  "kunciIndex": 3,
  "kunci": "Calbindin",
  "rationale": "**[UB asli · UB 1.3 #91]** Slide absorpsi kalsium: membutuhkan vitamin D aktif dan calbindin, protein pengikat kalsium intrasel pada sel epitel usus yang membantu transportasi kalsium melewati sitoplasma. Albumin dan globulin adalah protein plasma; IgA adalah antibodi mukosa; triptofan adalah asam amino.  —  **Diskriminator:** Cal-bindin = calcium-binding: namanya sudah berisi fungsinya.",
  "grup": "Absorpsi",
  "bahas": "**[UB asli · UB 1.3 #91]** Slide absorpsi kalsium: membutuhkan vitamin D aktif dan calbindin, protein pengikat kalsium intrasel pada sel epitel usus yang membantu transportasi kalsium melewati sitoplasma. Albumin dan globulin adalah protein plasma; IgA adalah antibodi mukosa; triptofan adalah asam amino.",
  "diskriminator": "Cal-bindin = calcium-binding: namanya sudah berisi fungsinya.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #91"
 },
 {
  "n": 80,
  "modul": "Biokimia · Absorpsi",
  "q": "Defisiensi vitamin apa yang menyebabkan rakitis pada anak dan osteomalasia pada dewasa?",
  "opsi": [
   "Vitamin B",
   "Vitamin C",
   "Vitamin A",
   "Vitamin K",
   "Vitamin D"
  ],
  "kunciIndex": 4,
  "kunci": "Vitamin D",
  "rationale": "**[UB asli · UB 1.3 #105]** Rakitis dan osteomalasia terjadi karena mineralisasi tulang kurang akibat kalsium (dan fosfat) yang kurang terserap. Slide: absorpsi kalsium membutuhkan vitamin D aktif, yang memicu sintesis calbindin di enterosit. Vitamin C membantu absorpsi besi, bukan kalsium; vitamin K berperan pada pembekuan darah.  —  **Diskriminator:** rantai sebab: vitamin D → calbindin → absorpsi Ca → mineralisasi tulang.",
  "grup": "Absorpsi",
  "bahas": "**[UB asli · UB 1.3 #105]** Rakitis dan osteomalasia terjadi karena mineralisasi tulang kurang akibat kalsium (dan fosfat) yang kurang terserap. Slide: absorpsi kalsium membutuhkan vitamin D aktif, yang memicu sintesis calbindin di enterosit. Vitamin C membantu absorpsi besi, bukan kalsium; vitamin K berperan pada pembekuan darah.",
  "diskriminator": "rantai sebab: vitamin D → calbindin → absorpsi Ca → mineralisasi tulang.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #105"
 },
 {
  "n": 81,
  "modul": "Biokimia · Absorpsi",
  "q": "Seorang wanita minum tablet penambah zat besi bersamaan dengan obat antasida, sambil minum teh. Yang terjadi pada absorpsi besinya adalah…",
  "opsi": [
   "Menurun, karena suasana basa dan tanin teh menghambat absorpsi besi",
   "Meningkat, karena antasida melindungi mukosa duodenum",
   "Meningkat, karena tanin teh mereduksi Fe3+ menjadi Fe2+",
   "Tidak berubah, karena besi tablet diserap sebagai heme",
   "Tidak berubah, karena hepcidin dari hati yang menentukan seluruh absorpsi besi"
  ],
  "kunciIndex": 0,
  "kunci": "Menurun, karena suasana basa dan tanin teh menghambat absorpsi besi",
  "rationale": "**[UB asli · UB 1.3 #55]** Slide: absorpsi besi ditingkatkan suasana asam termasuk vitamin C, dan dihambat suasana basa seperti antasida serta tanin dalam teh. Reduksi Fe3+ → Fe2+ dilakukan askorbat, bukan tanin; besi tablet adalah besi non-heme, bukan heme. Naskah kating memuat dua opsi (menghambat/meningkatkan); tiga ditambahkan.  —  **Diskriminator:** asam & vitamin C = memperlancar besi; basa (antasida) & tanin (teh) = menghambat.",
  "grup": "Absorpsi",
  "bahas": "**[UB asli · UB 1.3 #55]** Slide: absorpsi besi ditingkatkan suasana asam termasuk vitamin C, dan dihambat suasana basa seperti antasida serta tanin dalam teh. Reduksi Fe3+ → Fe2+ dilakukan askorbat, bukan tanin; besi tablet adalah besi non-heme, bukan heme. Naskah kating memuat dua opsi (menghambat/meningkatkan); tiga ditambahkan.",
  "diskriminator": "asam & vitamin C = memperlancar besi; basa (antasida) & tanin (teh) = menghambat.",
  "level": "hard",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #55"
 },
 {
  "n": 82,
  "modul": "Biokimia · Absorpsi",
  "q": "Seorang remaja putri dengan anemia defisiensi besi dianjurkan minum tablet Fe bersama jus jeruk. Menurut gambar absorpsi besi Harper (Fig. 43-3) di slide, mekanisme manfaat vitamin C adalah…",
  "opsi": [
   "Mengikat Fe3+ menjadi feritin di dalam lumen usus",
   "Mereduksi Fe3+ menjadi Fe2+ yang dapat masuk lewat transporter logam divalen",
   "Mengubah Fe2+ menjadi heme sehingga masuk lewat transporter heme",
   "Menghambat hepcidin hati sehingga ferroportin basolateral meningkat dan besi keluar",
   "Mengoksidasi Fe2+ menjadi Fe3+ agar terikat transferin di lumen"
  ],
  "kunciIndex": 1,
  "kunci": "Mereduksi Fe3+ menjadi Fe2+ yang dapat masuk lewat transporter logam divalen",
  "rationale": "Fig. 43-3: di lumen, Fe3+ diubah menjadi Fe2+ oleh askorbat ('ascorbate, etc'), lalu Fe2+ masuk sel lewat divalent metal transporter (DMT1). Di dalam sel, Fe disimpan sebagai feritin (Fe3+) atau dikeluarkan lewat ferroportin, kemudian dibawa transferin dalam darah. Hepcidin dari hati, bukan vitamin C, yang mengatur ferroportin.  —  **Diskriminator:** transporter masuk hanya menerima Fe2+ ('divalent'); vitamin C = pereduksi Fe3+ → Fe2+.",
  "grup": "Absorpsi",
  "bahas": "Fig. 43-3: di lumen, Fe3+ diubah menjadi Fe2+ oleh askorbat ('ascorbate, etc'), lalu Fe2+ masuk sel lewat divalent metal transporter (DMT1). Di dalam sel, Fe disimpan sebagai feritin (Fe3+) atau dikeluarkan lewat ferroportin, kemudian dibawa transferin dalam darah. Hepcidin dari hati, bukan vitamin C, yang mengatur ferroportin.",
  "diskriminator": "transporter masuk hanya menerima Fe2+ ('divalent'); vitamin C = pereduksi Fe3+ → Fe2+.",
  "level": "hard"
 },
 {
  "n": 83,
  "modul": "Biokimia · Absorpsi",
  "q": "Dua orang sama-sama mengonsumsi 10 mg besi: satu dari daging merah, satu dari bayam. Menurut gambar absorpsi besi Harper (Fig. 43-3) di slide, perbedaan jalur besi dari daging adalah…",
  "opsi": [
   "Besi heme harus direduksi vitamin C dahulu menjadi Fe2+ sebelum masuk lewat DMT1 seperti besi bayam",
   "Besi heme diserap utuh ke darah tanpa melewati ferroportin",
   "Heme masuk lewat transporter heme; Fe2+ dilepas heme oksigenase di dalam sel",
   "Besi heme langsung disimpan sebagai feritin di lumen usus",
   "Besi heme masuk lewat GLUT5 bersama fruktosa dari makanan"
  ],
  "kunciIndex": 2,
  "kunci": "Heme masuk lewat transporter heme; Fe2+ dilepas heme oksigenase di dalam sel",
  "rationale": "Fig. 43-3: heme masuk sel mukosa duodenum lewat heme transporter, lalu heme oksigenase melepaskan Fe2+ yang bergabung dengan jalur Fe2+ non-heme (disimpan sebagai feritin atau keluar lewat ferroportin → transferin). Besi non-heme dari bayam harus dalam bentuk Fe2+ untuk masuk lewat DMT1, sehingga bergantung pada askorbat dan suasana asam.  —  **Diskriminator:** heme = pintu masuk sendiri (transporter heme); non-heme = pintu Fe2+ (DMT1), perlu reduksi.",
  "grup": "Absorpsi",
  "bahas": "Fig. 43-3: heme masuk sel mukosa duodenum lewat heme transporter, lalu heme oksigenase melepaskan Fe2+ yang bergabung dengan jalur Fe2+ non-heme (disimpan sebagai feritin atau keluar lewat ferroportin → transferin). Besi non-heme dari bayam harus dalam bentuk Fe2+ untuk masuk lewat DMT1, sehingga bergantung pada askorbat dan suasana asam.",
  "diskriminator": "heme = pintu masuk sendiri (transporter heme); non-heme = pintu Fe2+ (DMT1), perlu reduksi.",
  "level": "hard"
 },
 {
  "n": 84,
  "modul": "Biokimia · Absorpsi",
  "q": "Pasien pasca reseksi ileum terminal luas akibat penyakit Crohn. Berdasarkan tabel 'Tempat absorpsi' di slide, gangguan yang paling diharapkan adalah…",
  "opsi": [
   "Malabsorpsi glukosa dan asam amino",
   "Defisiensi besi dan folat karena hilangnya jejunum",
   "Gangguan absorpsi air sehingga feses selalu keras",
   "Defisiensi vitamin B12 dan malabsorpsi asam empedu",
   "Gangguan pencernaan amilum karena ptialin hilang"
  ],
  "kunciIndex": 3,
  "kunci": "Defisiensi vitamin B12 dan malabsorpsi asam empedu",
  "rationale": "Tabel slide: ileum menyerap asam empedu, vitamin B12, elektrolit, sebagian air; jejunum menyerap glukosa, asam amino, lemak, folat, besi. Reseksi ileum → B12 tidak terserap (anemia megaloblastik, literatur) dan asam empedu tidak kembali ke hati sehingga pencernaan lemak terganggu. Absorpsi glukosa dan asam amino ditangani jejunum yang masih utuh.  —  **Diskriminator:** ileum = 'B12 + empedu'; jejunum = hampir semua nutrien lain.",
  "grup": "Absorpsi",
  "bahas": "Tabel slide: ileum menyerap asam empedu, vitamin B12, elektrolit, sebagian air; jejunum menyerap glukosa, asam amino, lemak, folat, besi. Reseksi ileum → B12 tidak terserap (anemia megaloblastik, literatur) dan asam empedu tidak kembali ke hati sehingga pencernaan lemak terganggu. Absorpsi glukosa dan asam amino ditangani jejunum yang masih utuh.",
  "diskriminator": "ileum = 'B12 + empedu'; jejunum = hampir semua nutrien lain.",
  "level": "hard"
 },
 {
  "n": 85,
  "modul": "Biokimia · Kolon & GALT",
  "q": "Indol dan skatol merupakan hasil pemecahan asam amino yang memengaruhi bau tinja. Asam amino penghasil molekul tersebut adalah…",
  "opsi": [
   "Lisin",
   "Fenilalanin",
   "Metionin",
   "Leusin",
   "Triptofan"
  ],
  "kunciIndex": 4,
  "kunci": "Triptofan",
  "rationale": "**[UB asli · UB 1.3 #73]** Slide pencernaan di kolon: asam amino triptofan → indol dan skatol (bau feses), melalui pembusukan bakteri. Indol adalah inti cincin pada rantai samping triptofan, jadi hanya triptofan yang dapat menghasilkannya. Metionin menghasilkan senyawa belerang; fenilalanin bercincin benzena, bukan indol.  —  **Diskriminator:** indol = cincin pada triptofan; namanya ikut di 'indol-skatol'.",
  "grup": "Kolon & GALT",
  "bahas": "**[UB asli · UB 1.3 #73]** Slide pencernaan di kolon: asam amino triptofan → indol dan skatol (bau feses), melalui pembusukan bakteri. Indol adalah inti cincin pada rantai samping triptofan, jadi hanya triptofan yang dapat menghasilkannya. Metionin menghasilkan senyawa belerang; fenilalanin bercincin benzena, bukan indol.",
  "diskriminator": "indol = cincin pada triptofan; namanya ikut di 'indol-skatol'.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #73"
 }
];
