/* Bank soal Blok 1.3 — MATERI DOSEN: Metabolic Regulation / Regulasi Metabolisme (Dr. dr. R.Aj. Sri Wulandari, MSc), PPTX 43 slide.
   Disusun dari teks shape + notes + render slide (bagan Tortora/Guyton/Harper). Bukan naskah asli; kunci dari analisis berkas.
   Butir UB asli ditandai [UB asli · UB 1.3 #n] (#7, #8, #32, #80, #85).
   Ditandai **Catatan:** slide 6 jalur pentosa fosfat "menghasilkan asam keto/asam amino" (keliru); slide 10 "Glucose 1-phosphatase"
   (maksudnya glukosa 1-fosfat); slide 11 glukoneogenesis "dari lemak" (hanya gliserol); slide 32 nama "Insulin-like Growth Hormone
   Factor-1" (baku IGF-1); naskah UB #80 opsi kembar epinefrin/adrenalin, #7 opsi "proteogenesis"; pembahasan kating #32 rancu.
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }.
   Markup **tebal** saja (bukan HTML). Nomor n jangan diubah: progres localStorage dikunci per n. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-regulasi"] = [
 {
  "n": 1,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Fosforilasi sebuah enzim oleh protein kinase sehingga aktivitasnya berubah termasuk mekanisme regulasi metabolik tingkat sel yang disebut…",
  "opsi": [
   "Modulasi alosterik",
   "Perubahan ekspresi gen",
   "Modifikasi kovalen",
   "Kontrol ketersediaan substrat",
   "Kompartementalisasi organel"
  ],
  "kunciIndex": 2,
  "kunci": "Modifikasi kovalen",
  "rationale": "Slide pengantar: regulasi tingkat sel = kontrol aktivitas enzim, modulasi alosterik, **modifikasi kovalen (mis. fosforilasi)**, dan perubahan ekspresi gen. Fosforilasi menambahkan gugus fosfat secara kovalen pada residu enzim; modulasi alosterik hanya pengikatan nonkovalen yang reversibel di situs lain.  —  **Diskriminator:** ada ikatan kimia baru pada enzim (fosfat) → kovalen; hanya menempel di situs lain → alosterik.",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide pengantar: regulasi tingkat sel = kontrol aktivitas enzim, modulasi alosterik, **modifikasi kovalen (mis. fosforilasi)**, dan perubahan ekspresi gen. Fosforilasi menambahkan gugus fosfat secara kovalen pada residu enzim; modulasi alosterik hanya pengikatan nonkovalen yang reversibel di situs lain.",
  "diskriminator": "ada ikatan kimia baru pada enzim (fosfat) → kovalen; hanya menempel di situs lain → alosterik.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Sitrat menghambat fosfofruktokinase-1 dengan berikatan secara reversibel pada situs selain situs aktif. Mekanisme ini merupakan contoh…",
  "opsi": [
   "Regulasi alosterik",
   "Modifikasi kovalen oleh kinase",
   "Induksi sintesis enzim",
   "Hambatan kompetitif di situs aktif",
   "Aktivasi proteolitik zimogen"
  ],
  "kunciIndex": 0,
  "kunci": "Regulasi alosterik",
  "rationale": "Slide 9 (bagan regulasi glikolisis–glukoneogenesis): sitrat (−) pada PFK-1. Pengikatan efektor di situs lain yang mengubah konformasi enzim = alosterik. Modifikasi kovalen memerlukan enzim lain (kinase/fosfatase); induksi enzim mengubah jumlah enzim, bukan konformasinya.  —  **Diskriminator:** efektor metabolit kecil + situs lain + cepat & reversibel → alosterik.",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide 9 (bagan regulasi glikolisis–glukoneogenesis): sitrat (−) pada PFK-1. Pengikatan efektor di situs lain yang mengubah konformasi enzim = alosterik. Modifikasi kovalen memerlukan enzim lain (kinase/fosfatase); induksi enzim mengubah jumlah enzim, bukan konformasinya.",
  "diskriminator": "efektor metabolit kecil + situs lain + cepat & reversibel → alosterik.",
  "level": "medium"
 },
 {
  "n": 3,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Mekanisme regulasi yang efeknya paling lambat (jam hingga hari) tetapi mengubah JUMLAH enzim, seperti kerja kortisol pada enzim glukoneogenesis hati, adalah…",
  "opsi": [
   "Fosforilasi enzim yang sudah ada oleh protein kinase",
   "Aktivasi alosterik oleh AMP",
   "Hambatan umpan balik oleh produk",
   "Perubahan konsentrasi substrat",
   "Perubahan ekspresi gen (induksi enzim)"
  ],
  "kunciIndex": 4,
  "kunci": "Perubahan ekspresi gen (induksi enzim)",
  "rationale": "Slide 14: glukokortikoid meningkatkan glukoneogenesis hati **dengan menginduksi sintesis enzim kunci**. Induksi = transkripsi + translasi enzim baru, sehingga lambat tetapi bertahan. Fosforilasi dan efek alosterik bekerja dalam detik–menit pada enzim yang sudah ada.  —  **Diskriminator:** mengubah jumlah enzim → ekspresi gen (lambat); mengubah aktivitas enzim yang ada → alosterik/kovalen (cepat).",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide 14: glukokortikoid meningkatkan glukoneogenesis hati **dengan menginduksi sintesis enzim kunci**. Induksi = transkripsi + translasi enzim baru, sehingga lambat tetapi bertahan. Fosforilasi dan efek alosterik bekerja dalam detik–menit pada enzim yang sudah ada.",
  "diskriminator": "mengubah jumlah enzim → ekspresi gen (lambat); mengubah aktivitas enzim yang ada → alosterik/kovalen (cepat).",
  "level": "medium"
 },
 {
  "n": 4,
  "modul": "Biokimia · Absorpsi & nasib glukosa",
  "q": "Glukosa masuk ke enterosit melalui membran apikal dengan cara…",
  "opsi": [
   "Difusi terfasilitasi lewat GLUT2",
   "Transpor aktif sekunder bersama Na+ (SGLT)",
   "Transpor aktif primer memakai ATP langsung",
   "Endositosis berperantara reseptor",
   "Difusi sederhana melintasi lipid membran"
  ],
  "kunciIndex": 1,
  "kunci": "Transpor aktif sekunder bersama Na+ (SGLT)",
  "rationale": "Slide 5: glukosa masuk sisi apikal lewat **transpor aktif sekunder** (simporter Na+–glukosa, SGLT) dan keluar sisi basal lewat difusi terfasilitasi (GLUT2). SGLT tidak menghidrolisis ATP sendiri.  —  **Diskriminator:** apikal = SGLT (bersama Na+); basolateral = GLUT2 (difusi terfasilitasi).",
  "grup": "Absorpsi & nasib glukosa",
  "bahas": "Slide 5: glukosa masuk sisi apikal lewat **transpor aktif sekunder** (simporter Na+–glukosa, SGLT) dan keluar sisi basal lewat difusi terfasilitasi (GLUT2). SGLT tidak menghidrolisis ATP sendiri.",
  "diskriminator": "apikal = SGLT (bersama Na+); basolateral = GLUT2 (difusi terfasilitasi).",
  "level": "easy"
 },
 {
  "n": 5,
  "modul": "Biokimia · Absorpsi & nasib glukosa",
  "q": "Energi yang dipakai SGLT untuk memasukkan glukosa melawan gradien konsentrasinya berasal dari…",
  "opsi": [
   "Hidrolisis ATP langsung oleh protein SGLT itu sendiri",
   "Gradien H+ yang dibangun pompa proton di membran apikal",
   "Gradien glukosa dari lumen usus menuju darah kapiler",
   "Gradien Na+ yang dibangun Na+-K+-ATPase basolateral",
   "Fosforilasi glukosa oleh heksokinase di membran apikal"
  ],
  "kunciIndex": 3,
  "kunci": "Gradien Na+ yang dibangun Na+-K+-ATPase basolateral",
  "rationale": "Notes slide 5: SGLT tidak memakai ATP secara langsung; ia bergantung pada gradien Na+ yang dibangun **Na+-K+-ATPase**, yang menjaga Na+ intrasel sangat rendah. Itulah arti 'sekunder': ATP dipakai di pompa lain.  —  **Diskriminator:** aktif PRIMER = ATP di protein itu sendiri; aktif SEKUNDER = menumpang gradien ion yang dibuat pompa lain.",
  "grup": "Absorpsi & nasib glukosa",
  "bahas": "Notes slide 5: SGLT tidak memakai ATP secara langsung; ia bergantung pada gradien Na+ yang dibangun **Na+-K+-ATPase**, yang menjaga Na+ intrasel sangat rendah. Itulah arti 'sekunder': ATP dipakai di pompa lain.",
  "diskriminator": "aktif PRIMER = ATP di protein itu sendiri; aktif SEKUNDER = menumpang gradien ion yang dibuat pompa lain.",
  "level": "medium"
 },
 {
  "n": 6,
  "modul": "Biokimia · Absorpsi & nasib glukosa",
  "q": "Dalam percobaan, Na+-K+-ATPase basolateral enterosit dihambat ouabain sementara glukosa lumen tetap tinggi. Apa yang terjadi pada ambilan glukosa apikal?",
  "opsi": [
   "Tetap, karena SGLT memakai ATP dari sitosol sendiri",
   "Naik, karena Na+ intrasel yang tinggi menarik glukosa masuk",
   "Tetap, karena GLUT2 apikal mengambil alih seluruh ambilan",
   "Turun, karena ouabain langsung menutup kanal GLUT2 basal",
   "Turun, karena gradien Na+ yang menggerakkan SGLT hilang"
  ],
  "kunciIndex": 4,
  "kunci": "Turun, karena gradien Na+ yang menggerakkan SGLT hilang",
  "rationale": "Notes slide 5: SGLT bergantung pada gradien Na+ dari Na+-K+-ATPase. Pompa dihambat → Na+ intrasel naik → gradien Na+ hilang → SGLT tidak lagi dapat mendorong glukosa masuk melawan gradien. SGLT tidak punya aktivitas ATPase sendiri. (Ouabain sebagai penghambat pompa: literatur.)  —  **Diskriminator:** matikan pompa primer → semua transpor sekunder yang menumpang gradiennya ikut berhenti.",
  "grup": "Absorpsi & nasib glukosa",
  "bahas": "Notes slide 5: SGLT bergantung pada gradien Na+ dari Na+-K+-ATPase. Pompa dihambat → Na+ intrasel naik → gradien Na+ hilang → SGLT tidak lagi dapat mendorong glukosa masuk melawan gradien. SGLT tidak punya aktivitas ATPase sendiri. (Ouabain sebagai penghambat pompa: literatur.)",
  "diskriminator": "matikan pompa primer → semua transpor sekunder yang menumpang gradiennya ikut berhenti.",
  "level": "hard"
 },
 {
  "n": 7,
  "modul": "Biokimia · Absorpsi & nasib glukosa",
  "q": "Menurut slide nasib glukosa setelah absorpsi, glukosa yang disimpan di jaringan adiposa berada dalam bentuk…",
  "opsi": [
   "Glikogen",
   "Trigliserida",
   "Glukosa-6-fosfat",
   "Laktat",
   "Asam amino"
  ],
  "kunciIndex": 1,
  "kunci": "Trigliserida",
  "rationale": "Slide 6: glukosa disimpan sebagai glikogen di hati atau otot (glikogenesis), atau **diubah menjadi trigliserida di jaringan adiposa**. Adiposa bukan gudang glikogen utama.  —  **Diskriminator:** hati & otot → glikogen; adiposa → trigliserida.",
  "grup": "Absorpsi & nasib glukosa",
  "bahas": "Slide 6: glukosa disimpan sebagai glikogen di hati atau otot (glikogenesis), atau **diubah menjadi trigliserida di jaringan adiposa**. Adiposa bukan gudang glikogen utama.",
  "diskriminator": "hati & otot → glikogen; adiposa → trigliserida.",
  "level": "easy"
 },
 {
  "n": 8,
  "modul": "Biokimia · Absorpsi & nasib glukosa",
  "q": "Jalur pentosa fosfat (pentose monophosphate pathway) menghasilkan…",
  "opsi": [
   "Asam keto dan asam amino nonesensial",
   "Laktat dan NAD+",
   "Asetil-KoA dan ATP",
   "Ribosa-5-fosfat dan NADPH",
   "Glikogen dan UDP-glukosa"
  ],
  "kunciIndex": 3,
  "kunci": "Ribosa-5-fosfat dan NADPH",
  "rationale": "Bagan Key Molecules (slide 34, nomor 3): glukosa-6-fosfat → **ribosa-5-fosfat dan NADPH** → DNA dan RNA. **Catatan:** slide 6 menulis glukosa diubah menjadi 'ketoacids, amino acids, or protein (by pentose monophosphate pathway)'. Itu keliru: jalur pentosa fosfat menghasilkan ribosa-5-fosfat dan NADPH (Harper, Lehninger), bukan asam keto atau asam amino. Dipakai versi bagan slide 34.  —  **Diskriminator:** pentosa → gula 5C (ribosa) untuk nukleotida + NADPH untuk sintesis reduktif.",
  "grup": "Absorpsi & nasib glukosa",
  "bahas": "Bagan Key Molecules (slide 34, nomor 3): glukosa-6-fosfat → **ribosa-5-fosfat dan NADPH** → DNA dan RNA. **Catatan:** slide 6 menulis glukosa diubah menjadi 'ketoacids, amino acids, or protein (by pentose monophosphate pathway)'. Itu keliru: jalur pentosa fosfat menghasilkan ribosa-5-fosfat dan NADPH (Harper, Lehninger), bukan asam keto atau asam amino. Dipakai versi bagan slide 34.",
  "diskriminator": "pentosa → gula 5C (ribosa) untuk nukleotida + NADPH untuk sintesis reduktif.",
  "level": "medium"
 },
 {
  "n": 9,
  "modul": "Biokimia · Absorpsi & nasib glukosa",
  "q": "Eritrosit hanya memperoleh ATP dari glikolisis karena…",
  "opsi": [
   "Tidak memiliki heksokinase",
   "Tidak memiliki transporter GLUT",
   "Tidak memiliki mitokondria",
   "Kekurangan oksigen intrasel",
   "Tidak memiliki NAD+ sitosol"
  ],
  "kunciIndex": 2,
  "kunci": "Tidak memiliki mitokondria",
  "rationale": "Notes slide 8: glikolisis terjadi di sitosol, tahap berikutnya (dekarboksilasi piruvat, Krebs, rantai transpor elektron) di mitokondria; karena itu **sel darah merah yang tidak bermitokondria** hanya mendapat ATP dari glikolisis. Eritrosit justru membawa oksigen, jadi bukan kekurangan O2.  —  **Diskriminator:** tempat jalur: glikolisis = sitosol; Krebs + ETC = mitokondria.",
  "grup": "Absorpsi & nasib glukosa",
  "bahas": "Notes slide 8: glikolisis terjadi di sitosol, tahap berikutnya (dekarboksilasi piruvat, Krebs, rantai transpor elektron) di mitokondria; karena itu **sel darah merah yang tidak bermitokondria** hanya mendapat ATP dari glikolisis. Eritrosit justru membawa oksigen, jadi bukan kekurangan O2.",
  "diskriminator": "tempat jalur: glikolisis = sitosol; Krebs + ETC = mitokondria.",
  "level": "easy"
 },
 {
  "n": 10,
  "modul": "Biokimia · Absorpsi & nasib glukosa",
  "q": "Menurut notes slide Glucose Metabolism, jumlah ATP yang secara realistis dihasilkan dari oksidasi sempurna satu glukosa adalah…",
  "opsi": [
   "30–32 ATP",
   "36–38 ATP",
   "26–28 ATP",
   "2 ATP",
   "12 ATP"
  ],
  "kunciIndex": 0,
  "kunci": "30–32 ATP",
  "rationale": "Notes slide 8: secara teori rantai transpor elektron menghasilkan 34 ATP (total maksimal 38), tetapi rata-rata hanya **26–28 ATP dari ETC**, sehingga total **30–32 ATP**. 26–28 adalah porsi ETC saja; 2 ATP adalah hasil glikolisis netto.  —  **Diskriminator:** bedakan porsi ETC (26–28) dari total per glukosa (30–32).",
  "grup": "Absorpsi & nasib glukosa",
  "bahas": "Notes slide 8: secara teori rantai transpor elektron menghasilkan 34 ATP (total maksimal 38), tetapi rata-rata hanya **26–28 ATP dari ETC**, sehingga total **30–32 ATP**. 26–28 adalah porsi ETC saja; 2 ATP adalah hasil glikolisis netto.",
  "diskriminator": "bedakan porsi ETC (26–28) dari total per glukosa (30–32).",
  "level": "medium"
 },
 {
  "n": 11,
  "modul": "Biokimia · Absorpsi & nasib glukosa",
  "q": "Seorang pasien syok mengalami hipoksia jaringan berat. Tahap metabolisme glukosa yang masih dapat berlangsung di sel ototnya adalah…",
  "opsi": [
   "Dekarboksilasi oksidatif piruvat di mitokondria",
   "Siklus Krebs dengan reoksidasi NADH oleh O2",
   "Glikolisis di sitosol hingga piruvat lalu laktat",
   "Fosforilasi oksidatif di membran dalam mitokondria",
   "β-oksidasi asam lemak di matriks mitokondria"
  ],
  "kunciIndex": 2,
  "kunci": "Glikolisis di sitosol hingga piruvat lalu laktat",
  "rationale": "Notes slide 8: glikolisis dapat berjalan aerob maupun anaerob, tetapi **tahap berikutnya memerlukan O2**. Tanpa O2, NADH tidak dapat direoksidasi oleh rantai transpor elektron sehingga Krebs dan β-oksidasi ikut berhenti; piruvat diubah menjadi laktat untuk meregenerasi NAD+ (bagan Key Molecules, reaksi anaerob).  —  **Diskriminator:** tanpa O2 hanya sitosol yang jalan → glikolisis → laktat.",
  "grup": "Absorpsi & nasib glukosa",
  "bahas": "Notes slide 8: glikolisis dapat berjalan aerob maupun anaerob, tetapi **tahap berikutnya memerlukan O2**. Tanpa O2, NADH tidak dapat direoksidasi oleh rantai transpor elektron sehingga Krebs dan β-oksidasi ikut berhenti; piruvat diubah menjadi laktat untuk meregenerasi NAD+ (bagan Key Molecules, reaksi anaerob).",
  "diskriminator": "tanpa O2 hanya sitosol yang jalan → glikolisis → laktat.",
  "level": "hard"
 },
 {
  "n": 12,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Pada bagan regulasi, enzim glikolisis yang dihambat oleh produknya sendiri, glukosa-6-fosfat, adalah…",
  "opsi": [
   "Heksokinase",
   "Fosfofruktokinase-1",
   "Piruvat kinase",
   "Glukosa-6-fosfatase",
   "Fruktosa-1,6-bisfosfatase"
  ],
  "kunciIndex": 0,
  "kunci": "Heksokinase",
  "rationale": "Slide 9: glukosa-6-fosfat (−) pada **heksokinase**. Glukosa-6-fosfatase dan fruktosa-1,6-bisfosfatase adalah enzim glukoneogenesis, bukan glikolisis.  —  **Diskriminator:** penghambatan oleh produk langsung reaksi → heksokinase oleh G6P.",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide 9: glukosa-6-fosfat (−) pada **heksokinase**. Glukosa-6-fosfatase dan fruktosa-1,6-bisfosfatase adalah enzim glukoneogenesis, bukan glikolisis.",
  "diskriminator": "penghambatan oleh produk langsung reaksi → heksokinase oleh G6P.",
  "level": "easy"
 },
 {
  "n": 13,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Menurut bagan regulasi, aktivator alosterik fosfofruktokinase-1 adalah…",
  "opsi": [
   "ATP, sitrat, dan fruktosa-1,6-bisfosfat",
   "Asetil-KoA dan alanin",
   "Glukosa-6-fosfat dan ATP",
   "Sitrat dan asetil-KoA",
   "Fruktosa-2,6-bisfosfat dan AMP"
  ],
  "kunciIndex": 4,
  "kunci": "Fruktosa-2,6-bisfosfat dan AMP",
  "rationale": "Slide 9: PFK-1 diaktifkan (+) oleh **fruktosa-2,6-bisfosfat dan AMP**, dihambat (−) oleh ATP dan sitrat. Fruktosa-1,6-bisfosfat adalah produk PFK-1 yang mengaktifkan piruvat kinase; asetil-KoA dan alanin menghambat piruvat kinase, bukan PFK-1.  —  **Diskriminator:** sinyal energi rendah (AMP) → percepat glikolisis; sinyal energi cukup (ATP, sitrat) → hambat.",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide 9: PFK-1 diaktifkan (+) oleh **fruktosa-2,6-bisfosfat dan AMP**, dihambat (−) oleh ATP dan sitrat. Fruktosa-1,6-bisfosfat adalah produk PFK-1 yang mengaktifkan piruvat kinase; asetil-KoA dan alanin menghambat piruvat kinase, bukan PFK-1.",
  "diskriminator": "sinyal energi rendah (AMP) → percepat glikolisis; sinyal energi cukup (ATP, sitrat) → hambat.",
  "level": "medium"
 },
 {
  "n": 14,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Menurut bagan regulasi, piruvat kinase dihambat oleh…",
  "opsi": [
   "AMP, ADP, dan fruktosa-2,6-bisfosfat",
   "ATP, asetil-KoA, dan alanin",
   "Fruktosa-1,6-bisfosfat dan AMP",
   "Sitrat, ATP, dan glukosa-6-fosfat",
   "Glukosa-6-fosfat dan NADPH"
  ],
  "kunciIndex": 1,
  "kunci": "ATP, asetil-KoA, dan alanin",
  "rationale": "Slide 9: piruvat kinase (+) fruktosa-1,6-bisfosfat; (−) **ATP, asetil-KoA, alanin**. Sitrat menghambat PFK-1, glukosa-6-fosfat menghambat heksokinase.  —  **Diskriminator:** alanin dan asetil-KoA = sinyal 'piruvat/bahan bakar sudah banyak' → hambat piruvat kinase.",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide 9: piruvat kinase (+) fruktosa-1,6-bisfosfat; (−) **ATP, asetil-KoA, alanin**. Sitrat menghambat PFK-1, glukosa-6-fosfat menghambat heksokinase.",
  "diskriminator": "alanin dan asetil-KoA = sinyal 'piruvat/bahan bakar sudah banyak' → hambat piruvat kinase.",
  "level": "medium"
 },
 {
  "n": 15,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Enzim glukoneogenesis yang diaktifkan secara alosterik oleh asetil-KoA adalah…",
  "opsi": [
   "PEP karboksikinase",
   "Fruktosa-1,6-bisfosfatase",
   "Glukosa-6-fosfatase",
   "Piruvat karboksilase",
   "Piruvat dehidrogenase"
  ],
  "kunciIndex": 3,
  "kunci": "Piruvat karboksilase",
  "rationale": "Slide 9: **piruvat karboksilase (+) asetil-KoA**. Asetil-KoA yang menumpuk (mis. dari β-oksidasi saat puasa) menandakan oksaloasetat perlu ditambah, sekaligus menghambat piruvat kinase. Fruktosa-1,6-bisfosfatase diaktifkan sitrat.  —  **Diskriminator:** asetil-KoA: (+) piruvat karboksilase, (−) piruvat kinase → piruvat diarahkan ke glukoneogenesis.",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide 9: **piruvat karboksilase (+) asetil-KoA**. Asetil-KoA yang menumpuk (mis. dari β-oksidasi saat puasa) menandakan oksaloasetat perlu ditambah, sekaligus menghambat piruvat kinase. Fruktosa-1,6-bisfosfatase diaktifkan sitrat.",
  "diskriminator": "asetil-KoA: (+) piruvat karboksilase, (−) piruvat kinase → piruvat diarahkan ke glukoneogenesis.",
  "level": "medium"
 },
 {
  "n": 16,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Sitrat memberikan efek berlawanan pada dua enzim di langkah fruktosa-6-fosfat ⇄ fruktosa-1,6-bisfosfat, yaitu…",
  "opsi": [
   "Mengaktifkan PFK-1 dan menghambat fruktosa-1,6-bisfosfatase",
   "Menghambat piruvat kinase dan mengaktifkan piruvat karboksilase",
   "Mengaktifkan heksokinase dan menghambat glukosa-6-fosfatase",
   "Menghambat PFK-1 dan menghambat fruktosa-1,6-bisfosfatase",
   "Menghambat PFK-1 dan mengaktifkan fruktosa-1,6-bisfosfatase"
  ],
  "kunciIndex": 4,
  "kunci": "Menghambat PFK-1 dan mengaktifkan fruktosa-1,6-bisfosfatase",
  "rationale": "Slide 9: sitrat (−) PFK-1 di sisi glikolisis, sitrat (+) fruktosa-1,6-bisfosfatase di sisi glukoneogenesis. Sitrat menumpuk berarti siklus Krebs jenuh, jadi sel beralih dari memecah ke membuat glukosa. Pola timbal balik ini mencegah siklus sia-sia.  —  **Diskriminator:** satu efektor, dua enzim berlawanan arah → efeknya selalu berlawanan (resiprokal).",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide 9: sitrat (−) PFK-1 di sisi glikolisis, sitrat (+) fruktosa-1,6-bisfosfatase di sisi glukoneogenesis. Sitrat menumpuk berarti siklus Krebs jenuh, jadi sel beralih dari memecah ke membuat glukosa. Pola timbal balik ini mencegah siklus sia-sia.",
  "diskriminator": "satu efektor, dua enzim berlawanan arah → efeknya selalu berlawanan (resiprokal).",
  "level": "medium"
 },
 {
  "n": 17,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Saat puasa, glukagon (via PKA, literatur) menurunkan kadar fruktosa-2,6-bisfosfat di hepatosit. Akibatnya menurut bagan regulasi…",
  "opsi": [
   "Glikolisis hati meningkat dan glukoneogenesis melambat",
   "Glikolisis hati melambat dan glukoneogenesis meningkat",
   "Glikolisis dan glukoneogenesis hati sama-sama meningkat",
   "Glikolisis dan glukoneogenesis hati sama-sama melambat",
   "Glikogenesis hati meningkat dan glikolisis tidak berubah"
  ],
  "kunciIndex": 1,
  "kunci": "Glikolisis hati melambat dan glukoneogenesis meningkat",
  "rationale": "Slide 9: fruktosa-2,6-bisfosfat (+) PFK-1 dan (−) fruktosa-1,6-bisfosfatase. Kadarnya turun → PFK-1 kehilangan aktivator (glikolisis melambat) dan fruktosa-1,6-bisfosfatase lepas dari hambatan (glukoneogenesis naik). Penurunan F-2,6-BP oleh glukagon lewat fosforilasi enzim bifungsional PFK-2/FBPase-2 adalah contoh modifikasi kovalen (literatur: Harper).  —  **Diskriminator:** F-2,6-BP = sinyal 'kenyang' di hati: tinggi → glikolisis; rendah → glukoneogenesis.",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide 9: fruktosa-2,6-bisfosfat (+) PFK-1 dan (−) fruktosa-1,6-bisfosfatase. Kadarnya turun → PFK-1 kehilangan aktivator (glikolisis melambat) dan fruktosa-1,6-bisfosfatase lepas dari hambatan (glukoneogenesis naik). Penurunan F-2,6-BP oleh glukagon lewat fosforilasi enzim bifungsional PFK-2/FBPase-2 adalah contoh modifikasi kovalen (literatur: Harper).",
  "diskriminator": "F-2,6-BP = sinyal 'kenyang' di hati: tinggi → glikolisis; rendah → glukoneogenesis.",
  "level": "hard"
 },
 {
  "n": 18,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Langkah piruvat → fosfoenolpiruvat pada glukoneogenesis memintas piruvat kinase dengan dua enzim, yaitu…",
  "opsi": [
   "Piruvat kinase dan laktat dehidrogenase",
   "Piruvat dehidrogenase dan sitrat sintase mitokondria",
   "Heksokinase dan glukokinase hati",
   "Piruvat karboksilase dan PEP karboksikinase",
   "Fosfofruktokinase-1 dan aldolase"
  ],
  "kunciIndex": 3,
  "kunci": "Piruvat karboksilase dan PEP karboksikinase",
  "rationale": "Slide 9: piruvat → oksaloasetat (**piruvat karboksilase**) → fosfoenolpiruvat (**PEP karboksikinase**). Piruvat kinase hanya bekerja ke arah glikolisis; piruvat dehidrogenase membawa piruvat ke asetil-KoA.  —  **Diskriminator:** glukoneogenesis memutar lewat oksaloasetat: karboksilasi lalu dekarboksilasi.",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide 9: piruvat → oksaloasetat (**piruvat karboksilase**) → fosfoenolpiruvat (**PEP karboksikinase**). Piruvat kinase hanya bekerja ke arah glikolisis; piruvat dehidrogenase membawa piruvat ke asetil-KoA.",
  "diskriminator": "glukoneogenesis memutar lewat oksaloasetat: karboksilasi lalu dekarboksilasi.",
  "level": "easy"
 },
 {
  "n": 19,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Jika tubuh kelebihan ATP, proses apa yang terhambat?",
  "opsi": [
   "Piruvat menjadi fosfoenolpiruvat",
   "Piruvat menjadi oksaloasetat (karboksilasi)",
   "Glukosa menjadi piruvat (glikolisis)",
   "Asetil-KoA menjadi piruvat",
   "Asetil-KoA menjadi oksaloasetat"
  ],
  "kunciIndex": 2,
  "kunci": "Glukosa menjadi piruvat (glikolisis)",
  "rationale": "**[UB asli · UB 1.3 #32]** Slide 9 (PPT dr. Sri Wulandari, sumber yang dirujuk kating): ATP (−) PFK-1 dan (−) piruvat kinase, dua enzim kunci **glikolisis (glukosa → piruvat)**. Piruvat → oksaloasetat dan piruvat → PEP adalah langkah glukoneogenesis yang justru didukung saat energi berlebih (asetil-KoA mengaktifkan piruvat karboksilase). Asetil-KoA tidak dapat kembali menjadi piruvat karena piruvat dehidrogenase ireversibel, dan tidak langsung menjadi oksaloasetat. **Catatan:** pembahasan kating untuk pengecoh piruvat → oksaloasetat menulis 'ATP berlebih menghambat fosfoenolpiruvat menjadi piruvat' — itu benar, tetapi justru alasan kunci (piruvat kinase = glikolisis), bukan alasan menolak pengecoh. Kunci kating tetap benar.  —  **Diskriminator:** ATP berlebih → rem jalur penghasil ATP (glikolisis), dukung jalur pemakai ATP (glukoneogenesis).",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "**[UB asli · UB 1.3 #32]** Slide 9 (PPT dr. Sri Wulandari, sumber yang dirujuk kating): ATP (−) PFK-1 dan (−) piruvat kinase, dua enzim kunci **glikolisis (glukosa → piruvat)**. Piruvat → oksaloasetat dan piruvat → PEP adalah langkah glukoneogenesis yang justru didukung saat energi berlebih (asetil-KoA mengaktifkan piruvat karboksilase). Asetil-KoA tidak dapat kembali menjadi piruvat karena piruvat dehidrogenase ireversibel, dan tidak langsung menjadi oksaloasetat. **Catatan:** pembahasan kating untuk pengecoh piruvat → oksaloasetat menulis 'ATP berlebih menghambat fosfoenolpiruvat menjadi piruvat' — itu benar, tetapi justru alasan kunci (piruvat kinase = glikolisis), bukan alasan menolak pengecoh. Kunci kating tetap benar.",
  "diskriminator": "ATP berlebih → rem jalur penghasil ATP (glikolisis), dukung jalur pemakai ATP (glukoneogenesis).",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #32"
 },
 {
  "n": 20,
  "modul": "Biokimia · Prinsip & enzim kunci regulasi",
  "q": "Saat puasa, otot melepas alanin yang dibawa ke hati. Bagan regulasi menunjukkan alanin menghambat piruvat kinase. Makna fisiologis hambatan ini di hati adalah…",
  "opsi": [
   "PEP hasil glukoneogenesis tidak kembali menjadi piruvat",
   "Alanin langsung disimpan sebagai glikogen di otot rangka",
   "Glikolisis hati dipercepat untuk menyediakan ATP bagi otak",
   "Piruvat dialihkan menjadi asetil-KoA untuk lipogenesis",
   "Siklus urea dihambat sehingga amonia tertahan di hati"
  ],
  "kunciIndex": 0,
  "kunci": "PEP hasil glukoneogenesis tidak kembali menjadi piruvat",
  "rationale": "Slide 9: alanin (−) piruvat kinase. Alanin adalah substrat glukoneogenesis (alanin → piruvat, bagan Key Molecules). Bila piruvat kinase tetap aktif, PEP yang baru dibentuk lewat piruvat karboksilase + PEP karboksikinase akan kembali menjadi piruvat (siklus sia-sia). Hambatan ini mengarahkan karbon ke glukosa.  —  **Diskriminator:** efektor yang juga substrat glukoneogenesis (alanin, asetil-KoA) selalu menghambat sisi glikolisis.",
  "grup": "Prinsip & enzim kunci regulasi",
  "bahas": "Slide 9: alanin (−) piruvat kinase. Alanin adalah substrat glukoneogenesis (alanin → piruvat, bagan Key Molecules). Bila piruvat kinase tetap aktif, PEP yang baru dibentuk lewat piruvat karboksilase + PEP karboksikinase akan kembali menjadi piruvat (siklus sia-sia). Hambatan ini mengarahkan karbon ke glukosa.",
  "diskriminator": "efektor yang juga substrat glukoneogenesis (alanin, asetil-KoA) selalu menghambat sisi glikolisis.",
  "level": "hard"
 },
 {
  "n": 21,
  "modul": "Biokimia · Glikogen & glukoneogenesis",
  "q": "Menurut slide, glikogenesis di hepatosit dan otot rangka diatur terutama oleh…",
  "opsi": [
   "Glukagon",
   "Epinefrin",
   "Insulin",
   "Kortisol",
   "GH"
  ],
  "kunciIndex": 2,
  "kunci": "Insulin",
  "rationale": "Slide 10: glikogenesis (penyimpanan glukosa di hepatosit dan otot rangka) **diatur insulin**; glikogenolisis diatur glukagon dan epinefrin.  —  **Diskriminator:** -genesis (menyimpan) → insulin; -lisis (memecah) → glukagon/epinefrin.",
  "grup": "Glikogen & glukoneogenesis",
  "bahas": "Slide 10: glikogenesis (penyimpanan glukosa di hepatosit dan otot rangka) **diatur insulin**; glikogenolisis diatur glukagon dan epinefrin.",
  "diskriminator": "-genesis (menyimpan) → insulin; -lisis (memecah) → glukagon/epinefrin.",
  "level": "easy"
 },
 {
  "n": 22,
  "modul": "Biokimia · Glikogen & glukoneogenesis",
  "q": "Otot rangka tidak dapat melepaskan glukosa hasil glikogenolisis ke darah karena…",
  "opsi": [
   "Tidak memiliki glukosa-6-fosfatase",
   "Tidak memiliki glikogen fosforilase",
   "Tidak memiliki reseptor epinefrin",
   "Tidak memiliki transporter GLUT4",
   "Tidak memiliki enzim fosfoglukomutase"
  ],
  "kunciIndex": 0,
  "kunci": "Tidak memiliki glukosa-6-fosfatase",
  "rationale": "Slide 10: fosfatase hepatosit membantu melepas glukosa ke darah; **sel otot rangka tidak punya fosfatase**, sehingga glukosa-1-fosfat dari glikogen dikatabolisme menjadi ATP di otot itu sendiri. Fosfatase yang dimaksud adalah glukosa-6-fosfatase (bagan slide 10). **Catatan:** slide menulis 'Glucose 1-phosphatase was catabolized'; yang dimaksud glukosa 1-fosfat (substrat), bukan enzim 'glucose 1-phosphatase'.  —  **Diskriminator:** hanya organ yang punya glukosa-6-fosfatase (hati, ginjal) yang bisa 'mengekspor' glukosa.",
  "grup": "Glikogen & glukoneogenesis",
  "bahas": "Slide 10: fosfatase hepatosit membantu melepas glukosa ke darah; **sel otot rangka tidak punya fosfatase**, sehingga glukosa-1-fosfat dari glikogen dikatabolisme menjadi ATP di otot itu sendiri. Fosfatase yang dimaksud adalah glukosa-6-fosfatase (bagan slide 10). **Catatan:** slide menulis 'Glucose 1-phosphatase was catabolized'; yang dimaksud glukosa 1-fosfat (substrat), bukan enzim 'glucose 1-phosphatase'.",
  "diskriminator": "hanya organ yang punya glukosa-6-fosfatase (hati, ginjal) yang bisa 'mengekspor' glukosa.",
  "level": "medium"
 },
 {
  "n": 23,
  "modul": "Biokimia · Glikogen & glukoneogenesis",
  "q": "Bayi 6 bulan mengalami hipoglikemia berat setiap kali jarak menyusu lebih dari 3 jam, disertai hepatomegali karena glikogen menumpuk (literatur: penyakit von Gierke). Defek enzim yang paling sesuai dengan prinsip slide adalah…",
  "opsi": [
   "Glikogen fosforilase otot",
   "Glikogen sintase hati",
   "Heksokinase eritrosit",
   "Piruvat karboksilase otot",
   "Glukosa-6-fosfatase hati"
  ],
  "kunciIndex": 4,
  "kunci": "Glukosa-6-fosfatase hati",
  "rationale": "Slide 10: hepatosit melepas glukosa ke darah karena memiliki fosfatase (glukosa-6-fosfatase); otot tidak. Tanpa enzim ini, glikogen hati dapat dipecah sampai glukosa-6-fosfat tetapi tidak dapat keluar sebagai glukosa → hipoglikemia puasa + glikogen menumpuk. Defek fosforilase otot (McArdle, literatur) memberi kram saat olahraga, bukan hipoglikemia puasa.  —  **Diskriminator:** hipoglikemia puasa + hati besar → hati gagal MELEPAS glukosa; kram olahraga → otot gagal MEMAKAI glikogen.",
  "grup": "Glikogen & glukoneogenesis",
  "bahas": "Slide 10: hepatosit melepas glukosa ke darah karena memiliki fosfatase (glukosa-6-fosfatase); otot tidak. Tanpa enzim ini, glikogen hati dapat dipecah sampai glukosa-6-fosfat tetapi tidak dapat keluar sebagai glukosa → hipoglikemia puasa + glikogen menumpuk. Defek fosforilase otot (McArdle, literatur) memberi kram saat olahraga, bukan hipoglikemia puasa.",
  "diskriminator": "hipoglikemia puasa + hati besar → hati gagal MELEPAS glukosa; kram olahraga → otot gagal MEMAKAI glikogen.",
  "level": "hard"
 },
 {
  "n": 24,
  "modul": "Biokimia · Glikogen & glukoneogenesis",
  "q": "Glikogen otot dapat menjadi sumber glukosa darah secara TIDAK langsung melalui…",
  "opsi": [
   "Glukosa-6-fosfat otot yang dilepas lalu dihidrolisis di plasma",
   "Laktat hasil glikolisis otot yang diubah hati menjadi glukosa",
   "Glukosa-1-fosfat otot yang diangkut albumin menuju hati",
   "Alanin otot yang diubah ginjal menjadi glikogen hati",
   "Glikogen otot yang dipecah amilase plasma menjadi maltosa"
  ],
  "kunciIndex": 1,
  "kunci": "Laktat hasil glikolisis otot yang diubah hati menjadi glukosa",
  "rationale": "Notes slide 10: glikogen otot → glukosa-1-fosfat → glikolisis; **asam laktat dari otot dapat diubah menjadi glukosa di hati**, sehingga glikogen otot menjadi sumber tidak langsung glukosa darah (siklus Cori, literatur). Gugus fosfat membuat glukosa-6-fosfat tidak dapat keluar sel.  —  **Diskriminator:** otot mengekspor KARBON sebagai laktat/alanin, bukan sebagai glukosa.",
  "grup": "Glikogen & glukoneogenesis",
  "bahas": "Notes slide 10: glikogen otot → glukosa-1-fosfat → glikolisis; **asam laktat dari otot dapat diubah menjadi glukosa di hati**, sehingga glikogen otot menjadi sumber tidak langsung glukosa darah (siklus Cori, literatur). Gugus fosfat membuat glukosa-6-fosfat tidak dapat keluar sel.",
  "diskriminator": "otot mengekspor KARBON sebagai laktat/alanin, bukan sebagai glukosa.",
  "level": "medium"
 },
 {
  "n": 25,
  "modul": "Biokimia · Glikogen & glukoneogenesis",
  "q": "Enzim pemecah glikogen yang menurut slide diaktifkan oleh glukagon adalah…",
  "opsi": [
   "Enzim pencabang glikogen",
   "Heksokinase",
   "Glukosa-6-fosfatase",
   "Glikogen fosforilase",
   "Fosfoglukomutase"
  ],
  "kunciIndex": 3,
  "kunci": "Glikogen fosforilase",
  "rationale": "Notes slide 10 dan slide 13: glukagon meningkatkan glikogenolisis hati **dengan mengaktifkan glikogen fosforilase**. Enzim pencabang dan glikogen sintase bekerja pada glikogenesis (sintase dihambat saat glukagon tinggi).  —  **Diskriminator:** fosforilase memecah (fosforolisis); sintase menyusun.",
  "grup": "Glikogen & glukoneogenesis",
  "bahas": "Notes slide 10 dan slide 13: glukagon meningkatkan glikogenolisis hati **dengan mengaktifkan glikogen fosforilase**. Enzim pencabang dan glikogen sintase bekerja pada glikogenesis (sintase dihambat saat glukagon tinggi).",
  "diskriminator": "fosforilase memecah (fosforolisis); sintase menyusun.",
  "level": "easy"
 },
 {
  "n": 26,
  "modul": "Biokimia · Glikogen & glukoneogenesis",
  "q": "Glukagon meningkatkan cAMP dan mengaktifkan protein kinase A di hepatosit (literatur). Efek modifikasi kovalen (fosforilasi) ini pada dua enzim glikogen adalah…",
  "opsi": [
   "Fosforilase menjadi inaktif, glikogen sintase menjadi aktif",
   "Fosforilase dan glikogen sintase sama-sama menjadi aktif",
   "Fosforilase dan glikogen sintase sama-sama menjadi inaktif",
   "Hanya glukokinase yang terfosforilasi, glikogen tidak berubah",
   "Fosforilase menjadi aktif, glikogen sintase menjadi inaktif"
  ],
  "kunciIndex": 4,
  "kunci": "Fosforilase menjadi aktif, glikogen sintase menjadi inaktif",
  "rationale": "Slide 10 & 13: glukagon mengaktifkan fosforilase dan menurunkan glikogenesis hati. Mekanismenya (literatur: Harper) adalah fosforilasi oleh kaskade cAMP–PKA: bentuk terfosforilasi fosforilase aktif, bentuk terfosforilasi glikogen sintase inaktif. Insulin membalik keduanya lewat fosfatase. Satu sinyal mengatur dua enzim berlawanan agar tidak terjadi siklus sia-sia.  —  **Diskriminator:** fosforilasi = sinyal puasa: enzim pemecah ON, enzim penyimpan OFF.",
  "grup": "Glikogen & glukoneogenesis",
  "bahas": "Slide 10 & 13: glukagon mengaktifkan fosforilase dan menurunkan glikogenesis hati. Mekanismenya (literatur: Harper) adalah fosforilasi oleh kaskade cAMP–PKA: bentuk terfosforilasi fosforilase aktif, bentuk terfosforilasi glikogen sintase inaktif. Insulin membalik keduanya lewat fosfatase. Satu sinyal mengatur dua enzim berlawanan agar tidak terjadi siklus sia-sia.",
  "diskriminator": "fosforilasi = sinyal puasa: enzim pemecah ON, enzim penyimpan OFF.",
  "level": "hard"
 },
 {
  "n": 27,
  "modul": "Biokimia · Glikogen & glukoneogenesis",
  "q": "Substrat glukoneogenesis yang disebut di slide adalah…",
  "opsi": [
   "Asam lemak rantai genap dan asetil-KoA",
   "Laktat, asam amino, dan gliserol",
   "Badan keton, aseton, dan asetil-KoA",
   "Kolesterol, asam empedu, dan fosfolipid",
   "Urea, amonia, dan asam urat"
  ],
  "kunciIndex": 1,
  "kunci": "Laktat, asam amino, dan gliserol",
  "rationale": "Slide 11: glukoneogenesis = pembentukan glukosa dari protein dan lemak: **asam laktat dan asam amino → piruvat; gliserol → gliseraldehida-3-fosfat**. Asetil-KoA dan asam lemak rantai genap tidak menghasilkan glukosa netto.  —  **Diskriminator:** substrat glukoneogenik harus bisa menjadi piruvat/oksaloasetat/triosa fosfat, bukan hanya asetil-KoA.",
  "grup": "Glikogen & glukoneogenesis",
  "bahas": "Slide 11: glukoneogenesis = pembentukan glukosa dari protein dan lemak: **asam laktat dan asam amino → piruvat; gliserol → gliseraldehida-3-fosfat**. Asetil-KoA dan asam lemak rantai genap tidak menghasilkan glukosa netto.",
  "diskriminator": "substrat glukoneogenik harus bisa menjadi piruvat/oksaloasetat/triosa fosfat, bukan hanya asetil-KoA.",
  "level": "easy"
 },
 {
  "n": 28,
  "modul": "Biokimia · Glikogen & glukoneogenesis",
  "q": "Gliserol dari lipolisis masuk ke jalur glukoneogenesis dalam bentuk…",
  "opsi": [
   "Piruvat (lewat reaksi transaminasi alanin di sitosol)",
   "Oksaloasetat (lewat karboksilasi piruvat)",
   "Asetil-KoA (lewat reaksi β-oksidasi)",
   "Gliseraldehida-3-fosfat (lewat gliserol-3-fosfat)",
   "Laktat (lewat laktat dehidrogenase hati)"
  ],
  "kunciIndex": 3,
  "kunci": "Gliseraldehida-3-fosfat (lewat gliserol-3-fosfat)",
  "rationale": "Slide 11: gliserol → **gliseraldehida-3-fosfat**; slide 21: gliserol diubah enzim intrasel menjadi gliserol-3-fosfat yang memasuki jalur glikolisis. Laktat dan asam amino masuk lewat piruvat.  —  **Diskriminator:** gliserol (3C) masuk di tingkat triosa fosfat; laktat/alanin (3C) masuk di tingkat piruvat.",
  "grup": "Glikogen & glukoneogenesis",
  "bahas": "Slide 11: gliserol → **gliseraldehida-3-fosfat**; slide 21: gliserol diubah enzim intrasel menjadi gliserol-3-fosfat yang memasuki jalur glikolisis. Laktat dan asam amino masuk lewat piruvat.",
  "diskriminator": "gliserol (3C) masuk di tingkat triosa fosfat; laktat/alanin (3C) masuk di tingkat piruvat.",
  "level": "medium"
 },
 {
  "n": 29,
  "modul": "Biokimia · Glikogen & glukoneogenesis",
  "q": "Slide menyebut glukoneogenesis sebagai 'pembentukan glukosa dari protein dan lemak'. Mengapa asam lemak rantai genap TIDAK dapat menghasilkan glukosa netto?",
  "opsi": [
   "Asam lemak tidak dapat masuk ke mitokondria hepatosit sama sekali",
   "β-oksidasi hanya berlangsung di jaringan adiposa, bukan di hati",
   "PDH ireversibel; asetil-KoA tak bisa kembali ke piruvat",
   "Asetil-KoA langsung diubah menjadi urea di hepatosit",
   "Gliserol bersaing dengan asam lemak memakai enzim yang sama"
  ],
  "kunciIndex": 2,
  "kunci": "PDH ireversibel; asetil-KoA tak bisa kembali ke piruvat",
  "rationale": "Asam lemak rantai genap dipecah seluruhnya menjadi asetil-KoA (slide 21). Bagan slide 26 dan 34 menunjukkan piruvat → asetil-KoA searah: piruvat dehidrogenase ireversibel, dan dua karbon asetil-KoA hilang sebagai 2 CO2 di Krebs (literatur: Harper). **Catatan:** kalimat slide 11 'from protein and fats' benar hanya untuk bagian gliserol dari lemak, bukan asam lemaknya.  —  **Diskriminator:** dari lemak, hanya GLISEROL yang glukogenik; asam lemak → asetil-KoA → keton/energi.",
  "grup": "Glikogen & glukoneogenesis",
  "bahas": "Asam lemak rantai genap dipecah seluruhnya menjadi asetil-KoA (slide 21). Bagan slide 26 dan 34 menunjukkan piruvat → asetil-KoA searah: piruvat dehidrogenase ireversibel, dan dua karbon asetil-KoA hilang sebagai 2 CO2 di Krebs (literatur: Harper). **Catatan:** kalimat slide 11 'from protein and fats' benar hanya untuk bagian gliserol dari lemak, bukan asam lemaknya.",
  "diskriminator": "dari lemak, hanya GLISEROL yang glukogenik; asam lemak → asetil-KoA → keton/energi.",
  "level": "hard"
 },
 {
  "n": 30,
  "modul": "Biokimia · Glikogen & glukoneogenesis",
  "q": "Slide regulasi glukoneogenesis menggolongkan satu hormon sebagai pengatur TIDAK langsung, karena kerjanya memobilisasi protein dan trigliserida sehingga substrat tersedia. Hormon itu adalah…",
  "opsi": [
   "Hormon tiroid",
   "Glukagon",
   "Kortisol",
   "Insulin",
   "Hormon antidiuretik"
  ],
  "kunciIndex": 0,
  "kunci": "Hormon tiroid",
  "rationale": "Slide 11: glukoneogenesis diatur glukagon, kortisol (dirangsang ACTH), dan **indirect: thyroid hormones**. Notes: tiroksin dan triiodotironin memobilisasi protein dan trigliserida sehingga gliserol tersedia. Insulin justru menghambat glukoneogenesis.  —  **Diskriminator:** tiroid = penyedia substrat (tidak langsung); glukagon & kortisol = pengatur langsung.",
  "grup": "Glikogen & glukoneogenesis",
  "bahas": "Slide 11: glukoneogenesis diatur glukagon, kortisol (dirangsang ACTH), dan **indirect: thyroid hormones**. Notes: tiroksin dan triiodotironin memobilisasi protein dan trigliserida sehingga gliserol tersedia. Insulin justru menghambat glukoneogenesis.",
  "diskriminator": "tiroid = penyedia substrat (tidak langsung); glukagon & kortisol = pengatur langsung.",
  "level": "medium"
 },
 {
  "n": 31,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Insulin disekresi oleh…",
  "opsi": [
   "Sel α pulau Langerhans",
   "Sel δ pulau Langerhans",
   "Sel β pulau Langerhans",
   "Medula kelenjar adrenal",
   "Korteks kelenjar adrenal"
  ],
  "kunciIndex": 2,
  "kunci": "Sel β pulau Langerhans",
  "rationale": "Slide 12: insulin disekresi **sel B (β) pulau Langerhans**; slide 13: glukagon dari sel α, adrenalin dari medula adrenal; slide 14: glukokortikoid dari korteks adrenal.  —  **Diskriminator:** β → insulin (turunkan); α → glukagon (naikkan).",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 12: insulin disekresi **sel B (β) pulau Langerhans**; slide 13: glukagon dari sel α, adrenalin dari medula adrenal; slide 14: glukokortikoid dari korteks adrenal.",
  "diskriminator": "β → insulin (turunkan); α → glukagon (naikkan).",
  "level": "easy"
 },
 {
  "n": 32,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Berikut efek insulin menurut slide, KECUALI…",
  "opsi": [
   "Meningkatkan glikogenolisis hati",
   "Meningkatkan ambilan glukosa oleh otot dan adiposa",
   "Meningkatkan glikolisis di otot dan hati",
   "Menghambat glukoneogenesis dari asam amino",
   "Meningkatkan pemakaian glukosa untuk lipogenesis"
  ],
  "kunciIndex": 0,
  "kunci": "Meningkatkan glikogenolisis hati",
  "rationale": "Slide 12: insulin menurunkan glukosa darah, meningkatkan ambilan glukosa, glikolisis, lipogenesis, dan **menurunkan pembentukan glukosa dari glikogen** maupun nonkarbohidrat. Glikogenolisis hati justru kerja glukagon dan adrenalin.  —  **Diskriminator:** insulin = hormon menyimpan; semua yang memecah cadangan (-lisis, -neo-) dihambat.",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 12: insulin menurunkan glukosa darah, meningkatkan ambilan glukosa, glikolisis, lipogenesis, dan **menurunkan pembentukan glukosa dari glikogen** maupun nonkarbohidrat. Glikogenolisis hati justru kerja glukagon dan adrenalin.",
  "diskriminator": "insulin = hormon menyimpan; semua yang memecah cadangan (-lisis, -neo-) dihambat.",
  "level": "medium"
 },
 {
  "n": 33,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Ambilan glukosa yang ditingkatkan insulin terutama terjadi pada…",
  "opsi": [
   "Neuron otak dan eritrosit",
   "Hepatosit dan sel β pankreas",
   "Mukosa usus halus dan tubulus ginjal",
   "Eritrosit dan sel tubulus ginjal",
   "Otot rangka dan jaringan adiposa"
  ],
  "kunciIndex": 4,
  "kunci": "Otot rangka dan jaringan adiposa",
  "rationale": "Slide 12: insulin meningkatkan ambilan glukosa dari cairan ekstrasel oleh **otot, adiposit**, kelenjar mamma, lensa, dan jaringan ekstrahepatik lain; bagan slide 16 juga menggambar otot dan adiposa pada lengan insulin. Otak dan eritrosit mengambil glukosa tanpa bergantung insulin, hepatosit lewat GLUT2, usus/ginjal lewat SGLT (literatur).  —  **Diskriminator:** jaringan penyimpan yang ber-GLUT4 (otot, adiposa) → bergantung insulin.",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 12: insulin meningkatkan ambilan glukosa dari cairan ekstrasel oleh **otot, adiposit**, kelenjar mamma, lensa, dan jaringan ekstrahepatik lain; bagan slide 16 juga menggambar otot dan adiposa pada lengan insulin. Otak dan eritrosit mengambil glukosa tanpa bergantung insulin, hepatosit lewat GLUT2, usus/ginjal lewat SGLT (literatur).",
  "diskriminator": "jaringan penyimpan yang ber-GLUT4 (otot, adiposa) → bergantung insulin.",
  "level": "medium"
 },
 {
  "n": 34,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Sekresi glukagon dari sel α dirangsang oleh…",
  "opsi": [
   "Kenaikan kadar glukosa darah",
   "Penurunan kadar glukosa darah",
   "Kenaikan asam lemak bebas plasma",
   "Peregangan dinding lambung",
   "Kenaikan kadar insulin plasma"
  ],
  "kunciIndex": 1,
  "kunci": "Penurunan kadar glukosa darah",
  "rationale": "Slide 13: glukagon **dirangsang oleh turunnya gula darah**; antagonis insulin, menaikkan glukosa darah dan menurunkan glikogen hati. Bagan slide 16: hipoglikemia merangsang sel α.  —  **Diskriminator:** hormon pelawan selalu dirangsang oleh kondisi yang ingin dilawannya.",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 13: glukagon **dirangsang oleh turunnya gula darah**; antagonis insulin, menaikkan glukosa darah dan menurunkan glikogen hati. Bagan slide 16: hipoglikemia merangsang sel α.",
  "diskriminator": "hormon pelawan selalu dirangsang oleh kondisi yang ingin dilawannya.",
  "level": "easy"
 },
 {
  "n": 35,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Pada bagan regulasi glukosa darah: 'bila glukosa darah terus naik, hiperglikemia menghambat pelepasan glukagon; bila terus turun, hipoglikemia menghambat pelepasan insulin.' Mekanisme ini adalah…",
  "opsi": [
   "Umpan balik positif",
   "Regulasi umpan maju",
   "Kontrol alosterik enzim",
   "Umpan balik negatif",
   "Refleks saraf otonom"
  ],
  "kunciIndex": 3,
  "kunci": "Umpan balik negatif",
  "rationale": "Slide 16 (langkah 4 dan 8): hasil kerja hormon (glukosa berubah) menekan sekresi hormon itu sendiri → **umpan balik negatif** yang menjaga glukosa di sekitar 4–6 mM.  —  **Diskriminator:** hasil menekan penyebab → negatif; hasil memperkuat penyebab → positif.",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 16 (langkah 4 dan 8): hasil kerja hormon (glukosa berubah) menekan sekresi hormon itu sendiri → **umpan balik negatif** yang menjaga glukosa di sekitar 4–6 mM.",
  "diskriminator": "hasil menekan penyebab → negatif; hasil memperkuat penyebab → positif.",
  "level": "medium"
 },
 {
  "n": 36,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Kadar glukosa darah normal pada bagan regulasi glukosa darah adalah…",
  "opsi": [
   "1–2 mM",
   "8–10 mM",
   "12–15 mM",
   "0,4–0,6 mM",
   "4–6 mM"
  ],
  "kunciIndex": 4,
  "kunci": "4–6 mM",
  "rationale": "Slide 16: **normal blood glucose levels: 4–6 mM** (setara ±72–108 mg/dL). Angka ini konsisten dengan batas GDP 60–110 mg/dL pada kuliah Metabolisme Karbohidrat.  —  **Diskriminator:** 1 mM glukosa ≈ 18 mg/dL.",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 16: **normal blood glucose levels: 4–6 mM** (setara ±72–108 mg/dL). Angka ini konsisten dengan batas GDP 60–110 mg/dL pada kuliah Metabolisme Karbohidrat.",
  "diskriminator": "1 mM glukosa ≈ 18 mg/dL.",
  "level": "easy"
 },
 {
  "n": 37,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Adrenalin dari medula adrenal memengaruhi metabolisme karbohidrat dengan…",
  "opsi": [
   "Meningkatkan glikogenesis hati dan ambilan glukosa jaringan adiposa",
   "Meningkatkan glikogenolisis dan glukoneogenesis hati serta lipolisis",
   "Menurunkan glukosa darah dengan menambah translokasi GLUT4 di otot rangka",
   "Menghambat lipolisis adiposa dan merangsang lipogenesis hati",
   "Merangsang sintesis protein otot dan penyimpanan glikogen hati"
  ],
  "kunciIndex": 1,
  "kunci": "Meningkatkan glikogenolisis dan glukoneogenesis hati serta lipolisis",
  "rationale": "Slide 13: adrenalin meningkatkan glikogenolisis hati, meningkatkan glukoneogenesis hati, dan mengurangi pemakaian glukosa darah dengan meningkatkan **lipolisis jaringan adiposa** (asam lemak menggantikan glukosa sebagai bahan bakar).  —  **Diskriminator:** hormon stres (adrenalin, glukagon, kortisol) = menaikkan glukosa + memobilisasi lemak.",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 13: adrenalin meningkatkan glikogenolisis hati, meningkatkan glukoneogenesis hati, dan mengurangi pemakaian glukosa darah dengan meningkatkan **lipolisis jaringan adiposa** (asam lemak menggantikan glukosa sebagai bahan bakar).",
  "diskriminator": "hormon stres (adrenalin, glukagon, kortisol) = menaikkan glukosa + memobilisasi lemak.",
  "level": "medium"
 },
 {
  "n": 38,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Efek hormon pertumbuhan (GH) terhadap metabolisme karbohidrat menurut slide adalah…",
  "opsi": [
   "Meningkatkan sensitivitas insulin dan menyimpan asam lemak",
   "Menghambat glukoneogenesis hati dan menekan lipolisis jaringan adiposa",
   "Mempercepat glikolisis otot sehingga glikogen otot turun",
   "Menurunkan sensitivitas insulin dan memobilisasi asam lemak",
   "Menurunkan glukosa darah dengan menambah GLUT4 otot"
  ],
  "kunciIndex": 3,
  "kunci": "Menurunkan sensitivitas insulin dan memobilisasi asam lemak",
  "rationale": "Slide 14: GH meningkatkan glukoneogenesis hati, **memobilisasi asam lemak** dari adiposit, **menurunkan sensitivitas insulin**, dan menaikkan glikogen otot/jantung kemungkinan dengan **mengurangi** glikolisis.  —  **Diskriminator:** GH = anti-insulin terhadap glukosa, tetapi pro-anabolik terhadap protein.",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 14: GH meningkatkan glukoneogenesis hati, **memobilisasi asam lemak** dari adiposit, **menurunkan sensitivitas insulin**, dan menaikkan glikogen otot/jantung kemungkinan dengan **mengurangi** glikolisis.",
  "diskriminator": "GH = anti-insulin terhadap glukosa, tetapi pro-anabolik terhadap protein.",
  "level": "medium"
 },
 {
  "n": 39,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Pria 45 tahun dengan akromegali (GH berlebih) memiliki glukosa darah puasa tinggi. Mekanisme yang sesuai slide adalah…",
  "opsi": [
   "GH merangsang sel α pulau Langerhans melepas glukagon secara berlebih",
   "GH merusak sel β pankreas secara autoimun sehingga sekresi insulin hilang",
   "GH menurunkan sensitivitas insulin dan meningkatkan glukoneogenesis hati",
   "GH menghambat glikogenolisis otot sehingga glukosa menumpuk di plasma",
   "GH meningkatkan reabsorpsi glukosa ginjal melalui SGLT tubulus"
  ],
  "kunciIndex": 2,
  "kunci": "GH menurunkan sensitivitas insulin dan meningkatkan glukoneogenesis hati",
  "rationale": "Slide 14: GH meningkatkan glukoneogenesis hati dan menurunkan sensitivitas insulin sehingga efek hipoglikemik insulin berkurang → hiperglikemia (diabetogenik). Mekanisme lain dalam pengecoh tidak disebut di slide. (Akromegali: literatur.)  —  **Diskriminator:** hiperglikemia pada hormon pelawan = resistensi insulin + produksi glukosa hati naik.",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 14: GH meningkatkan glukoneogenesis hati dan menurunkan sensitivitas insulin sehingga efek hipoglikemik insulin berkurang → hiperglikemia (diabetogenik). Mekanisme lain dalam pengecoh tidak disebut di slide. (Akromegali: literatur.)",
  "diskriminator": "hiperglikemia pada hormon pelawan = resistensi insulin + produksi glukosa hati naik.",
  "level": "hard"
 },
 {
  "n": 40,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Perempuan 30 tahun dengan hipertiroid menjalani tes toleransi glukosa oral; kurvanya lebih tinggi dari normal. Penjelasan yang sesuai slide adalah hormon tiroid…",
  "opsi": [
   "Menurunkan toleransi glukosa dan meningkatkan glikogenolisis hati",
   "Meningkatkan toleransi glukosa dan meningkatkan glikogenesis hati",
   "Menghambat pemakaian glukosa dan menghambat glikogenolisis hati",
   "Meningkatkan sekresi insulin sehingga glukosa cepat turun",
   "Menghambat absorpsi glukosa usus sehingga kurva mendatar"
  ],
  "kunciIndex": 0,
  "kunci": "Menurunkan toleransi glukosa dan meningkatkan glikogenolisis hati",
  "rationale": "Slide 15: hormon tiroid **menurunkan toleransi glukosa**, meningkatkan pemakaian glukosa, dan **meningkatkan glikogenolisis hati**. Pemakaian glukosa naik, tetapi pelepasan glukosa hati juga naik, sehingga kurva TTGO lebih tinggi.  —  **Diskriminator:** tiroid: pemakaian ↑ DAN produksi ↑ → toleransi ↓.",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 15: hormon tiroid **menurunkan toleransi glukosa**, meningkatkan pemakaian glukosa, dan **meningkatkan glikogenolisis hati**. Pemakaian glukosa naik, tetapi pelepasan glukosa hati juga naik, sehingga kurva TTGO lebih tinggi.",
  "diskriminator": "tiroid: pemakaian ↑ DAN produksi ↑ → toleransi ↓.",
  "level": "hard"
 },
 {
  "n": 41,
  "modul": "Biokimia · Hormon & glukosa darah",
  "q": "Pasien sindrom Cushing (kortisol tinggi) mengeluh lengan dan tungkai mengecil dan lemah, serta glukosa darahnya tinggi. Mekanisme yang menghubungkan kedua temuan itu adalah…",
  "opsi": [
   "Glikogenolisis otot melepas glukosa bebas langsung ke dalam darah",
   "Lipogenesis di otot menggantikan serat kontraktil yang hilang",
   "Protein otot dipecah jadi asam amino untuk glukoneogenesis hati",
   "Insulin yang meningkat mendegradasi protein otot di lisosom",
   "Ketogenesis di otot memecah aktin dan miosin menjadi aseton"
  ],
  "kunciIndex": 2,
  "kunci": "Protein otot dipecah jadi asam amino untuk glukoneogenesis hati",
  "rationale": "Slide 14 dan 33: kortisol meningkatkan katabolisme protein ekstrahepatik (otot mengecil) dan menginduksi enzim glukoneogenesis hati; asam amino yang dilepas menjadi substrat glukosa (hiperglikemia). Otot tidak bisa melepas glukosa langsung (slide 10), dan insulin justru menghambat degradasi protein (slide 32).  —  **Diskriminator:** kortisol = otot → asam amino → hati → glukosa.",
  "grup": "Hormon & glukosa darah",
  "bahas": "Slide 14 dan 33: kortisol meningkatkan katabolisme protein ekstrahepatik (otot mengecil) dan menginduksi enzim glukoneogenesis hati; asam amino yang dilepas menjadi substrat glukosa (hiperglikemia). Otot tidak bisa melepas glukosa langsung (slide 10), dan insulin justru menghambat degradasi protein (slide 32).",
  "diskriminator": "kortisol = otot → asam amino → hati → glukosa.",
  "level": "hard"
 },
 {
  "n": 42,
  "modul": "Biokimia · Transpor lipid & lipoprotein",
  "q": "Lemak diet diangkut dari saluran cerna ke sirkulasi dalam bentuk…",
  "opsi": [
   "Kilomikron melalui limfe dan duktus torasikus",
   "VLDL melalui vena porta menuju hati",
   "LDL melalui kapiler darah vili usus",
   "Asam lemak bebas terikat albumin di vena porta hepatika",
   "HDL melalui sirkulasi enterohepatik"
  ],
  "kunciIndex": 0,
  "kunci": "Kilomikron melalui limfe dan duktus torasikus",
  "rationale": "Slide 18: lipid diangkut dari saluran cerna **lewat limfe dalam bentuk kilomikron**, naik melalui duktus torasikus dan masuk vena pada pertemuan v. jugularis dan v. subklavia. VLDL dibuat hati (jalur endogen).  —  **Diskriminator:** lemak diet (eksogen) → kilomikron → limfe; lemak buatan hati (endogen) → VLDL → darah.",
  "grup": "Transpor lipid & lipoprotein",
  "bahas": "Slide 18: lipid diangkut dari saluran cerna **lewat limfe dalam bentuk kilomikron**, naik melalui duktus torasikus dan masuk vena pada pertemuan v. jugularis dan v. subklavia. VLDL dibuat hati (jalur endogen).",
  "diskriminator": "lemak diet (eksogen) → kilomikron → limfe; lemak buatan hati (endogen) → VLDL → darah.",
  "level": "easy"
 },
 {
  "n": 43,
  "modul": "Biokimia · Transpor lipid & lipoprotein",
  "q": "Komponen utama kilomikron menurut slide adalah…",
  "opsi": [
   "Fosfolipid",
   "Kolesterol",
   "Apolipoprotein",
   "Asam empedu",
   "Trigliserida"
  ],
  "kunciIndex": 4,
  "kunci": "Trigliserida",
  "rationale": "Slide 18: kilomikron terutama tersusun dari **trigliserida**, dengan fosfolipid 9 %, kolesterol 3 %, dan apolipoprotein 1 %.  —  **Diskriminator:** kilomikron = lipoprotein paling besar, paling kaya TG, paling ringan.",
  "grup": "Transpor lipid & lipoprotein",
  "bahas": "Slide 18: kilomikron terutama tersusun dari **trigliserida**, dengan fosfolipid 9 %, kolesterol 3 %, dan apolipoprotein 1 %.",
  "diskriminator": "kilomikron = lipoprotein paling besar, paling kaya TG, paling ringan.",
  "level": "easy"
 },
 {
  "n": 44,
  "modul": "Biokimia · Transpor lipid & lipoprotein",
  "q": "Trigliserida kilomikron dihidrolisis di dinding kapiler adiposa, otot rangka, dan jantung oleh…",
  "opsi": [
   "Lipase sensitif hormon",
   "Lipoprotein lipase",
   "Lipase pankreas",
   "Lipase lingual",
   "Lesitin-kolesterol asiltransferase"
  ],
  "kunciIndex": 1,
  "kunci": "Lipoprotein lipase",
  "rationale": "Slide 18 dan bagan slide 20: TG kilomikron dihidrolisis oleh **lipoprotein lipase (LPL)** dari jaringan adiposa, otot rangka, dan jantung, melepas asam lemak dan gliserol. Lipase sensitif hormon bekerja di DALAM adiposit pada TG simpanan; lipase pankreas bekerja di lumen usus.  —  **Diskriminator:** lipase di kapiler (plasma) = LPL; lipase di dalam adiposit = HSL; lipase di lumen = pankreas.",
  "grup": "Transpor lipid & lipoprotein",
  "bahas": "Slide 18 dan bagan slide 20: TG kilomikron dihidrolisis oleh **lipoprotein lipase (LPL)** dari jaringan adiposa, otot rangka, dan jantung, melepas asam lemak dan gliserol. Lipase sensitif hormon bekerja di DALAM adiposit pada TG simpanan; lipase pankreas bekerja di lumen usus.",
  "diskriminator": "lipase di kapiler (plasma) = LPL; lipase di dalam adiposit = HSL; lipase di lumen = pankreas.",
  "level": "medium"
 },
 {
  "n": 45,
  "modul": "Biokimia · Transpor lipid & lipoprotein",
  "q": "Urutan jalur endogen lipoprotein menurut bagan adalah…",
  "opsi": [
   "Kilomikron → VLDL → LDL",
   "LDL → IDL → VLDL",
   "HDL → LDL → VLDL",
   "VLDL → IDL → LDL",
   "IDL → VLDL → HDL"
  ],
  "kunciIndex": 3,
  "kunci": "VLDL → IDL → LDL",
  "rationale": "Notes slide 20: hati menyekresi **VLDL**; LPL melepas asam lemak sehingga VLDL menjadi **IDL**, lalu IDL dipecah lebih lanjut menjadi **LDL**. Kilomikron milik jalur eksogen.  —  **Diskriminator:** makin banyak TG dilepas → makin padat: VLDL → IDL → LDL.",
  "grup": "Transpor lipid & lipoprotein",
  "bahas": "Notes slide 20: hati menyekresi **VLDL**; LPL melepas asam lemak sehingga VLDL menjadi **IDL**, lalu IDL dipecah lebih lanjut menjadi **LDL**. Kilomikron milik jalur eksogen.",
  "diskriminator": "makin banyak TG dilepas → makin padat: VLDL → IDL → LDL.",
  "level": "medium"
 },
 {
  "n": 46,
  "modul": "Biokimia · Transpor lipid & lipoprotein",
  "q": "Pasangan lipoprotein dan apolipoprotein yang memperantarai pengambilannya oleh reseptor hati menurut bagan adalah…",
  "opsi": [
   "IDL – apo B; LDL – apo E",
   "IDL – apo A; LDL – apo C",
   "Sisa kilomikron – apo B; LDL – apo A",
   "VLDL – apo E; HDL – apo B",
   "IDL – apo E; LDL – apo B"
  ],
  "kunciIndex": 4,
  "kunci": "IDL – apo E; LDL – apo B",
  "rationale": "Notes slide 20: IDL dapat diambil langsung reseptor hati **lewat apo E**; LDL berikatan dengan reseptor LDL hati **lewat apo B**; sisa kilomikron lewat apo E.  —  **Diskriminator:** apo E = 'kunci' partikel sisa (remnant, IDL); apo B = LDL.",
  "grup": "Transpor lipid & lipoprotein",
  "bahas": "Notes slide 20: IDL dapat diambil langsung reseptor hati **lewat apo E**; LDL berikatan dengan reseptor LDL hati **lewat apo B**; sisa kilomikron lewat apo E.",
  "diskriminator": "apo E = 'kunci' partikel sisa (remnant, IDL); apo B = LDL.",
  "level": "hard"
 },
 {
  "n": 47,
  "modul": "Biokimia · Transpor lipid & lipoprotein",
  "q": "Asam lemak bebas yang dilepas jaringan adiposa diangkut dalam darah dengan berikatan pada…",
  "opsi": [
   "Kilomikron",
   "Albumin",
   "Transferin",
   "Haptoglobin",
   "Apo B"
  ],
  "kunciIndex": 1,
  "kunci": "Albumin",
  "rationale": "Slide 18: asam lemak bebas dari adiposa **diangkut dalam darah bersama albumin** untuk dipakai sebagai energi di jaringan lain.  —  **Diskriminator:** FFA plasma = albumin; TG plasma = lipoprotein.",
  "grup": "Transpor lipid & lipoprotein",
  "bahas": "Slide 18: asam lemak bebas dari adiposa **diangkut dalam darah bersama albumin** untuk dipakai sebagai energi di jaringan lain.",
  "diskriminator": "FFA plasma = albumin; TG plasma = lipoprotein.",
  "level": "easy"
 },
 {
  "n": 48,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "β-oksidasi asam lemak menjadi asetil-KoA berlangsung di…",
  "opsi": [
   "Sitosol",
   "Retikulum endoplasma halus",
   "Aparatus Golgi",
   "Matriks mitokondria",
   "Lisosom"
  ],
  "kunciIndex": 3,
  "kunci": "Matriks mitokondria",
  "rationale": "Slide 21: asam lemak **didegradasi di mitokondria menjadi asetil-KoA (β-oksidasi)**. Sintesis asam lemak (lipogenesis) justru di sitosol (literatur).  —  **Diskriminator:** pemecahan asam lemak = mitokondria; sintesis asam lemak = sitosol.",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Slide 21: asam lemak **didegradasi di mitokondria menjadi asetil-KoA (β-oksidasi)**. Sintesis asam lemak (lipogenesis) justru di sitosol (literatur).",
  "diskriminator": "pemecahan asam lemak = mitokondria; sintesis asam lemak = sitosol.",
  "level": "easy"
 },
 {
  "n": 49,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Yang termasuk badan keton adalah…",
  "opsi": [
   "Asetoasetat, piruvat, dan laktat",
   "Aseton, asetil-KoA, dan sitrat",
   "Asetoasetat, β-hidroksibutirat, dan aseton",
   "β-hidroksibutirat, malonil-KoA, dan gliserol",
   "Oksaloasetat, asetoasetat, dan aseton"
  ],
  "kunciIndex": 2,
  "kunci": "Asetoasetat, β-hidroksibutirat, dan aseton",
  "rationale": "Slide 21 dan bagan slide 26: 2 asetil-KoA → **asam asetoasetat → asam β-hidroksibutirat atau aseton**. Piruvat, laktat, oksaloasetat bukan badan keton walaupun beberapa berupa asam keto.  —  **Diskriminator:** ",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Slide 21 dan bagan slide 26: 2 asetil-KoA → **asam asetoasetat → asam β-hidroksibutirat atau aseton**. Piruvat, laktat, oksaloasetat bukan badan keton walaupun beberapa berupa asam keto.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 50,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Menurut slide, badan keton dibentuk di … lalu dipakai di …",
  "opsi": [
   "Hati; jaringan perifer yang mengubahnya lagi menjadi asetil-KoA",
   "Otot rangka; hati yang mengubahnya kembali menjadi glukosa darah",
   "Jaringan adiposa; eritrosit yang mengoksidasinya di sitosol",
   "Ginjal; hati yang menyimpannya sebagai trigliserida",
   "Hati; hati sendiri sebagai bahan bakar utamanya"
  ],
  "kunciIndex": 0,
  "kunci": "Hati; jaringan perifer yang mengubahnya lagi menjadi asetil-KoA",
  "rationale": "Slide 21: ketogenesis **terjadi di hati**; badan keton diangkut darah ke jaringan perifer untuk **diubah kembali menjadi asetil-KoA**. Bagan slide 26: 'ketone breakdown in most body cells', 'ketogenesis in liver cells'. Hati sendiri tidak memakai badan keton (tidak punya enzim ketolisis, literatur), dan eritrosit tanpa mitokondria tidak dapat mengoksidasinya.  —  **Diskriminator:** hati = pabrik keton, bukan konsumen.",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Slide 21: ketogenesis **terjadi di hati**; badan keton diangkut darah ke jaringan perifer untuk **diubah kembali menjadi asetil-KoA**. Bagan slide 26: 'ketone breakdown in most body cells', 'ketogenesis in liver cells'. Hati sendiri tidak memakai badan keton (tidak punya enzim ketolisis, literatur), dan eritrosit tanpa mitokondria tidak dapat mengoksidasinya.",
  "diskriminator": "hati = pabrik keton, bukan konsumen.",
  "level": "medium"
 },
 {
  "n": 51,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Mekanisme dasar ketosis menurut slide adalah…",
  "opsi": [
   "Malonil-KoA menumpuk sehingga asetil-KoA dialihkan ke sintesis lemak",
   "Insulin berlebih mempercepat β-oksidasi asam lemak di hepatosit",
   "Oksaloasetat terbatas sehingga asetil-KoA tidak dapat masuk siklus Krebs",
   "Gliserol berlebih dari lipolisis diubah langsung menjadi asetoasetat",
   "Siklus urea macet sehingga amonia diubah menjadi aseton di hati"
  ],
  "kunciIndex": 2,
  "kunci": "Oksaloasetat terbatas sehingga asetil-KoA tidak dapat masuk siklus Krebs",
  "rationale": "Slide 21: metabolisme karbohidrat terbatas → **produk oksaloasetat terbatas**, padahal oksaloasetat diperlukan untuk mengikat asetil-KoA masuk siklus Krebs. Asetil-KoA yang menumpuk dialihkan menjadi badan keton.  —  **Diskriminator:** keton naik bila asetil-KoA BANYAK tetapi oksaloasetat SEDIKIT.",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Slide 21: metabolisme karbohidrat terbatas → **produk oksaloasetat terbatas**, padahal oksaloasetat diperlukan untuk mengikat asetil-KoA masuk siklus Krebs. Asetil-KoA yang menumpuk dialihkan menjadi badan keton.",
  "diskriminator": "keton naik bila asetil-KoA BANYAK tetapi oksaloasetat SEDIKIT.",
  "level": "medium"
 },
 {
  "n": 52,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Perempuan 16 tahun datang dengan poliuria, napas cepat dalam berbau buah, dan pH darah 7,1 (literatur: ketoasidosis diabetik). Menurut notes slide, mengapa ketosis terjadi pada diabetes?",
  "opsi": [
   "Insulin tidak tersedia sehingga glukosa tidak masuk sel dan lemak dipecah",
   "Asupan lemak berlebih menekan sekresi glukagon dari sel α pankreas",
   "Glikogen hati menumpuk dan menghambat lipolisis di jaringan adiposa",
   "Insulin berlebih mempercepat β-oksidasi dan ketogenesis di hati",
   "Laktat dari otot diubah hati menjadi aseton dan β-hidroksibutirat"
  ],
  "kunciIndex": 0,
  "kunci": "Insulin tidak tersedia sehingga glukosa tidak masuk sel dan lemak dipecah",
  "rationale": "Notes slide 21: ketosis terjadi pada kelaparan dan diet tinggi lemak karena karbohidrat tidak tersedia, dan **pada diabetes karena insulin tidak tersedia untuk memasukkan glukosa ke sel**. Sel 'kelaparan di tengah glukosa berlimpah' sehingga lemak dimobilisasi; oksaloasetat hati dipakai untuk glukoneogenesis sehingga asetil-KoA dialihkan menjadi keton.  —  **Diskriminator:** DM = kelaparan intrasel: glukosa darah tinggi, tetapi metabolisme seperti puasa.",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Notes slide 21: ketosis terjadi pada kelaparan dan diet tinggi lemak karena karbohidrat tidak tersedia, dan **pada diabetes karena insulin tidak tersedia untuk memasukkan glukosa ke sel**. Sel 'kelaparan di tengah glukosa berlimpah' sehingga lemak dimobilisasi; oksaloasetat hati dipakai untuk glukoneogenesis sehingga asetil-KoA dialihkan menjadi keton.",
  "diskriminator": "DM = kelaparan intrasel: glukosa darah tinggi, tetapi metabolisme seperti puasa.",
  "level": "hard"
 },
 {
  "n": 53,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Akibat penumpukan badan keton di darah dan cairan interstisial menurut slide adalah…",
  "opsi": [
   "Alkalosis yang memicu tetani dan kejang otot",
   "Hiperamonemia yang memicu ensefalopati dan koma hepatikum",
   "Hipoglikemia berat akibat sekresi insulin berlebih",
   "Alkalosis respiratorik akibat napas yang dangkal",
   "Asidosis yang menekan SSP hingga disorientasi dan koma"
  ],
  "kunciIndex": 4,
  "kunci": "Asidosis yang menekan SSP hingga disorientasi dan koma",
  "rationale": "Slide 21: kenaikan asetoasetat, β-hidroksibutirat, dan aseton → **asidosis → depresi SSP** → disorientasi, koma, bahkan kematian. Hiperamonemia/koma hepatikum adalah akibat gagal hati mengubah amonia (slide 29).  —  **Diskriminator:** keton = asam → asidosis; amonia = basa toksik → koma hepatikum.",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Slide 21: kenaikan asetoasetat, β-hidroksibutirat, dan aseton → **asidosis → depresi SSP** → disorientasi, koma, bahkan kematian. Hiperamonemia/koma hepatikum adalah akibat gagal hati mengubah amonia (slide 29).",
  "diskriminator": "keton = asam → asidosis; amonia = basa toksik → koma hepatikum.",
  "level": "medium"
 },
 {
  "n": 54,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Menurut slide, ketosis terjadi pada…",
  "opsi": [
   "Diet tinggi karbohidrat, obesitas, dan pascamakan",
   "Kelaparan, DM, dan diet tinggi lemak",
   "Pascamakan, diet tinggi protein, dan olahraga ringan",
   "Hiperinsulinemia, diet tinggi karbohidrat, dan kehamilan",
   "Insulinoma, pascamakan, dan diet tinggi serat"
  ],
  "kunciIndex": 1,
  "kunci": "Kelaparan, DM, dan diet tinggi lemak",
  "rationale": "Slide 21: ketosis terjadi pada **starvation, DM, and high-fat diets** — tiga keadaan saat glukosa tidak tersedia (atau tidak dapat masuk sel).  —  **Diskriminator:** keton naik setiap kali insulin efektif rendah.",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Slide 21: ketosis terjadi pada **starvation, DM, and high-fat diets** — tiga keadaan saat glukosa tidak tersedia (atau tidak dapat masuk sel).",
  "diskriminator": "keton naik setiap kali insulin efektif rendah.",
  "level": "easy"
 },
 {
  "n": 55,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Istilah 'fat-sparing' pada slide regulasi pelepasan energi dari lemak berarti…",
  "opsi": [
   "Protein dipakai lebih dulu sehingga trigliserida tidak dipecah",
   "Lemak dipakai lebih dulu sehingga glikogen hati dihemat",
   "Badan keton dipakai otak sehingga glukosa darah dihemat",
   "Karbohidrat dibakar lebih dulu sehingga trigliserida utuh",
   "Insulin menghambat lipogenesis saat karbohidrat berlebih"
  ],
  "kunciIndex": 3,
  "kunci": "Karbohidrat dibakar lebih dulu sehingga trigliserida utuh",
  "rationale": "Slide 23: **karbohidrat dipakai lebih dulu daripada trigliserida untuk energi bila tersedia berlebih** (fat-sparing). Insulin justru merangsang lipogenesis, bukan menghambatnya.  —  **Diskriminator:** yang 'disayang' (spared) adalah lemak → yang dibakar dulu karbohidrat.",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Slide 23: **karbohidrat dipakai lebih dulu daripada trigliserida untuk energi bila tersedia berlebih** (fat-sparing). Insulin justru merangsang lipogenesis, bukan menghambatnya.",
  "diskriminator": "yang 'disayang' (spared) adalah lemak → yang dibakar dulu karbohidrat.",
  "level": "medium"
 },
 {
  "n": 56,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Insulin meningkatkan penyimpanan lemak di adiposa dengan…",
  "opsi": [
   "Menghambat lipoprotein lipase kapiler dan mengaktifkan lipase intrasel",
   "Mengaktifkan kedua lipase sehingga perputaran asam lemak dipercepat",
   "Menghambat kedua lipase sehingga trigliserida plasma terus meningkat",
   "Mengaktifkan lipase pankreas dan menghambat lipase lingual",
   "Mengaktifkan lipoprotein lipase kapiler dan menghambat lipase intrasel"
  ],
  "kunciIndex": 4,
  "kunci": "Mengaktifkan lipoprotein lipase kapiler dan menghambat lipase intrasel",
  "rationale": "Slide 24: insulin **mengaktifkan lipoprotein lipase di dinding kapiler adiposa** (TG plasma dipecah, asam lemak masuk adiposit lalu diesterifikasi ulang) dan **menghambat lipase yang menghidrolisis TG simpanan** di adiposit; juga memasukkan glukosa sebagai bahan gliserol dan asam lemak.  —  **Diskriminator:** insulin: lipase 'pintu masuk' (LPL) ON, lipase 'pintu keluar' (intrasel/HSL) OFF.",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Slide 24: insulin **mengaktifkan lipoprotein lipase di dinding kapiler adiposa** (TG plasma dipecah, asam lemak masuk adiposit lalu diesterifikasi ulang) dan **menghambat lipase yang menghidrolisis TG simpanan** di adiposit; juga memasukkan glukosa sebagai bahan gliserol dan asam lemak.",
  "diskriminator": "insulin: lipase 'pintu masuk' (LPL) ON, lipase 'pintu keluar' (intrasel/HSL) OFF.",
  "level": "medium"
 },
 {
  "n": 57,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Pasien DM tipe 1 yang tidak terkontrol memiliki trigliserida plasma sangat tinggi dan serum keruh (literatur). Penjelasan yang paling sesuai dengan kerja insulin di slide adalah…",
  "opsi": [
   "Lipase intrasel adiposit terhambat sehingga asam lemak bebas plasma turun",
   "LPL kapiler adiposa kurang aktif sehingga TG lipoprotein tidak dibersihkan",
   "Sintesis kilomikron di usus berhenti karena glukosa darah tinggi",
   "Hati berhenti membuat VLDL karena oksaloasetat menumpuk",
   "Reseptor remnant hati menjadi terlalu aktif dan menyerap kilomikron"
  ],
  "kunciIndex": 1,
  "kunci": "LPL kapiler adiposa kurang aktif sehingga TG lipoprotein tidak dibersihkan",
  "rationale": "Slide 24: insulin mengaktifkan lipoprotein lipase kapiler adiposa. Tanpa insulin, LPL kurang aktif sehingga TG dalam kilomikron dan VLDL lambat dibersihkan, sementara lipase intrasel lepas dari hambatan dan banyak asam lemak dikirim ke hati menjadi VLDL. Hasilnya hipertrigliseridemia.  —  **Diskriminator:** insulin rendah: TG masuk adiposa ↓ (LPL), TG keluar adiposa ↑ (lipase intrasel).",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Slide 24: insulin mengaktifkan lipoprotein lipase kapiler adiposa. Tanpa insulin, LPL kurang aktif sehingga TG dalam kilomikron dan VLDL lambat dibersihkan, sementara lipase intrasel lepas dari hambatan dan banyak asam lemak dikirim ke hati menjadi VLDL. Hasilnya hipertrigliseridemia.",
  "diskriminator": "insulin rendah: TG masuk adiposa ↓ (LPL), TG keluar adiposa ↑ (lipase intrasel).",
  "level": "hard"
 },
 {
  "n": 58,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Hormon yang menghambat lipolisis adalah…",
  "opsi": [
   "Glukagon",
   "Epinefrin",
   "Norepinefrin",
   "Insulin",
   "Kortisol"
  ],
  "kunciIndex": 3,
  "kunci": "Insulin",
  "rationale": "**[UB asli · UB 1.3 #80]** Slide 24 (PPT dr. Sri Wulandari 'Metabolic Regulation', rujukan kating): insulin **menghambat kerja lipase yang menghidrolisis TG simpanan adiposit**. Glukagon, epinefrin, norepinefrin, dan kortisol justru lipolitik (bagan slide 26; tabel slide 38). **Catatan:** naskah kating memuat 'Epinefrin' dan 'Adrenalin' sebagai dua opsi terpisah padahal zat yang sama; 'Adrenalin' diganti 'Kortisol'. Kunci kating (insulin) benar.  —  **Diskriminator:** satu-satunya hormon antilipolitik utama = insulin; hormon stres semua lipolitik.",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "**[UB asli · UB 1.3 #80]** Slide 24 (PPT dr. Sri Wulandari 'Metabolic Regulation', rujukan kating): insulin **menghambat kerja lipase yang menghidrolisis TG simpanan adiposit**. Glukagon, epinefrin, norepinefrin, dan kortisol justru lipolitik (bagan slide 26; tabel slide 38). **Catatan:** naskah kating memuat 'Epinefrin' dan 'Adrenalin' sebagai dua opsi terpisah padahal zat yang sama; 'Adrenalin' diganti 'Kortisol'. Kunci kating (insulin) benar.",
  "diskriminator": "satu-satunya hormon antilipolitik utama = insulin; hormon stres semua lipolitik.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #80"
 },
 {
  "n": 59,
  "modul": "Biokimia · Lipolisis, ketogenesis & lipogenesis",
  "q": "Adiponektin menurut slide berperan…",
  "opsi": [
   "Menurunkan sensitivitas insulin dan menaikkan asam lemak bebas darah",
   "Merangsang rasa lapar sebagai sinyal dari mukosa lambung",
   "Meningkatkan sensitivitas insulin dan menurunkan asam lemak bebas darah",
   "Mengaktifkan lipase adiposit saat olahraga seperti katekolamin",
   "Merangsang pelepasan glukokortikoid dari korteks adrenal"
  ],
  "kunciIndex": 2,
  "kunci": "Meningkatkan sensitivitas insulin dan menurunkan asam lemak bebas darah",
  "rationale": "Slide 24: **adiponektin meningkatkan sensitivitas insulin dan menurunkan kadar asam lemak bebas darah**; leptin mengatur nafsu makan dan metabolisme energi. Sinyal lapar dari lambung adalah ghrelin (literatur); perangsang glukokortikoid adalah ACTH (slide 25).  —  **Diskriminator:** adiponektin = 'pro-insulin' dari adiposa; kadarnya turun pada obesitas (literatur).",
  "grup": "Lipolisis, ketogenesis & lipogenesis",
  "bahas": "Slide 24: **adiponektin meningkatkan sensitivitas insulin dan menurunkan kadar asam lemak bebas darah**; leptin mengatur nafsu makan dan metabolisme energi. Sinyal lapar dari lambung adalah ghrelin (literatur); perangsang glukokortikoid adalah ACTH (slide 25).",
  "diskriminator": "adiponektin = 'pro-insulin' dari adiposa; kadarnya turun pada obesitas (literatur).",
  "level": "medium"
 },
 {
  "n": 60,
  "modul": "Biokimia · Protein & regulasinya",
  "q": "Menurut slide, kelebihan asam amino dari makanan akan…",
  "opsi": [
   "Diubah menjadi glukosa atau trigliserida, tidak disimpan",
   "Disimpan sebagai protein cadangan khusus di hepatosit dan otot",
   "Disimpan utuh di jaringan adiposa sebagai asam amino",
   "Dibuang utuh melalui urin tanpa dimetabolisme",
   "Disimpan langsung sebagai glikogen di otot rangka"
  ],
  "kunciIndex": 0,
  "kunci": "Diubah menjadi glukosa atau trigliserida, tidak disimpan",
  "rationale": "Slide 28: asam amino dioksidasi untuk ATP atau dipakai menyintesis protein; **kelebihannya diubah menjadi glukosa (glukoneogenesis) atau trigliserida (lipogenesis), tidak disimpan**. Tubuh tidak punya gudang asam amino seperti glikogen atau TG.  —  **Diskriminator:** karbohidrat → glikogen; lemak → TG; protein → TIDAK ada bentuk simpanan.",
  "grup": "Protein & regulasinya",
  "bahas": "Slide 28: asam amino dioksidasi untuk ATP atau dipakai menyintesis protein; **kelebihannya diubah menjadi glukosa (glukoneogenesis) atau trigliserida (lipogenesis), tidak disimpan**. Tubuh tidak punya gudang asam amino seperti glikogen atau TG.",
  "diskriminator": "karbohidrat → glikogen; lemak → TG; protein → TIDAK ada bentuk simpanan.",
  "level": "easy"
 },
 {
  "n": 61,
  "modul": "Biokimia · Protein & regulasinya",
  "q": "Deaminasi asam amino terjadi terutama di … dan menghasilkan …",
  "opsi": [
   "Otot rangka; urea",
   "Ginjal; asam urat",
   "Hepatosit; amonia",
   "Enterosit; kreatinin",
   "Adiposit; badan keton"
  ],
  "kunciIndex": 2,
  "kunci": "Hepatosit; amonia",
  "rationale": "Slide 29: sebelum asam amino masuk siklus Krebs, gugus amino harus dilepas (**deaminasi**), yang **terjadi di hepatosit dan menghasilkan amonia (NH3)**; hati lalu mengubahnya menjadi urea.  —  **Diskriminator:** deaminasi → NH3 (toksik); siklus urea → urea (relatif aman).",
  "grup": "Protein & regulasinya",
  "bahas": "Slide 29: sebelum asam amino masuk siklus Krebs, gugus amino harus dilepas (**deaminasi**), yang **terjadi di hepatosit dan menghasilkan amonia (NH3)**; hati lalu mengubahnya menjadi urea.",
  "diskriminator": "deaminasi → NH3 (toksik); siklus urea → urea (relatif aman).",
  "level": "easy"
 },
 {
  "n": 62,
  "modul": "Biokimia · Protein & regulasinya",
  "q": "Laki-laki 55 tahun dengan sirosis hati datang dengan kesadaran menurun dan tremor kasar (literatur: ensefalopati hepatik). Mekanisme utamanya menurut slide adalah…",
  "opsi": [
   "Amonia menumpuk karena hati gagal mengubahnya menjadi urea",
   "Urea menumpuk karena ginjal gagal mengekskresikannya ke urin",
   "Badan keton menumpuk karena hati memproduksinya secara berlebih",
   "Glukosa otak turun karena neuron kehilangan transporter GLUT",
   "Asam urat menumpuk karena purin tidak dipecah oleh hati"
  ],
  "kunciIndex": 0,
  "kunci": "Amonia menumpuk karena hati gagal mengubahnya menjadi urea",
  "rationale": "Slide 29: sel hati mengubah amonia yang sangat toksik menjadi urea yang relatif tidak berbahaya untuk diekskresikan lewat urin; **bila hati gagal, amonia menumpuk → koma hepatikum**. Penumpukan urea adalah gambaran gagal ginjal, bukan gagal hati.  —  **Diskriminator:** gagal HATI → amonia naik (urea turun); gagal GINJAL → urea naik.",
  "grup": "Protein & regulasinya",
  "bahas": "Slide 29: sel hati mengubah amonia yang sangat toksik menjadi urea yang relatif tidak berbahaya untuk diekskresikan lewat urin; **bila hati gagal, amonia menumpuk → koma hepatikum**. Penumpukan urea adalah gambaran gagal ginjal, bukan gagal hati.",
  "diskriminator": "gagal HATI → amonia naik (urea turun); gagal GINJAL → urea naik.",
  "level": "hard"
 },
 {
  "n": 63,
  "modul": "Biokimia · Protein & regulasinya",
  "q": "Pada bagan nasib asam amino ke siklus Krebs, kelompok asam amino yang masuk sebagai α-ketoglutarat (melalui glutamat) adalah…",
  "opsi": [
   "Aspartat dan asparagin",
   "Tirosin dan fenilalanin",
   "Alanin, serin, dan sistein",
   "Leusin, lisin, dan triptofan",
   "Histidin, glutamin, arginin"
  ],
  "kunciIndex": 4,
  "kunci": "Histidin, glutamin, arginin",
  "rationale": "Bagan slide 31: histidin, glutamin, arginin (dan valin pada bagan) → **glutamat → α-ketoglutarat**. Aspartat/asparagin → oksaloasetat; tirosin/fenilalanin → fumarat; alanin, serin, sistein → piruvat; leusin, lisin → asetoasetil-KoA/asetil-KoA.  —  **Diskriminator:** 'glu-' (glutamin, glutamat) dan kerabat 5C → α-ketoglutarat.",
  "grup": "Protein & regulasinya",
  "bahas": "Bagan slide 31: histidin, glutamin, arginin (dan valin pada bagan) → **glutamat → α-ketoglutarat**. Aspartat/asparagin → oksaloasetat; tirosin/fenilalanin → fumarat; alanin, serin, sistein → piruvat; leusin, lisin → asetoasetil-KoA/asetil-KoA.",
  "diskriminator": "'glu-' (glutamin, glutamat) dan kerabat 5C → α-ketoglutarat.",
  "level": "medium"
 },
 {
  "n": 64,
  "modul": "Biokimia · Protein & regulasinya",
  "q": "Menurut bagan nasib asam amino, asam amino berikut yang kerangka karbonnya masuk sebagai piruvat sehingga dapat menjadi glukosa adalah…",
  "opsi": [
   "Leusin",
   "Alanin",
   "Lisin",
   "Aspartat",
   "Glutamin"
  ],
  "kunciIndex": 1,
  "kunci": "Alanin",
  "rationale": "Bagan slide 31: alanin, serin, tirosin, triptofan, treonin, sistein → **piruvat**. Leusin dan lisin masuk lewat asetil-KoA/asetoasetil-KoA (ketogenik), aspartat lewat oksaloasetat, glutamin lewat α-ketoglutarat. Bagan Key Molecules (slide 34) juga menggambar alanin ⇄ piruvat.  —  **Diskriminator:** masuk lewat piruvat/zat antara Krebs → glukogenik; lewat asetil-KoA saja → ketogenik.",
  "grup": "Protein & regulasinya",
  "bahas": "Bagan slide 31: alanin, serin, tirosin, triptofan, treonin, sistein → **piruvat**. Leusin dan lisin masuk lewat asetil-KoA/asetoasetil-KoA (ketogenik), aspartat lewat oksaloasetat, glutamin lewat α-ketoglutarat. Bagan Key Molecules (slide 34) juga menggambar alanin ⇄ piruvat.",
  "diskriminator": "masuk lewat piruvat/zat antara Krebs → glukogenik; lewat asetil-KoA saja → ketogenik.",
  "level": "medium"
 },
 {
  "n": 65,
  "modul": "Biokimia · Protein & regulasinya",
  "q": "Menurut slide, hormon yang bekerja bersama insulin meningkatkan transpor asam amino serta transkripsi dan translasi untuk sintesis protein adalah…",
  "opsi": [
   "Glukagon",
   "Kortisol",
   "Epinefrin",
   "Hormon pertumbuhan (GH)",
   "Hormon antidiuretik"
  ],
  "kunciIndex": 3,
  "kunci": "Hormon pertumbuhan (GH)",
  "rationale": "Slide 32: insulin merangsang transpor asam amino ke sel **bersama Growth Hormone**; GH meningkatkan transpor asam amino, transkripsi-translasi, dan mengurangi oksidasi protein jaringan. IGF-1 merangsang sintesis protein di otot, tulang, dan jaringan ikat. **Catatan:** slide menulis 'Insulin-like Growth Hormone Factor-1'; nama bakunya insulin-like growth factor-1 (IGF-1).  —  **Diskriminator:** anabolik protein: insulin, GH, IGF-1, testosteron; katabolik: glukagon, kortisol.",
  "grup": "Protein & regulasinya",
  "bahas": "Slide 32: insulin merangsang transpor asam amino ke sel **bersama Growth Hormone**; GH meningkatkan transpor asam amino, transkripsi-translasi, dan mengurangi oksidasi protein jaringan. IGF-1 merangsang sintesis protein di otot, tulang, dan jaringan ikat. **Catatan:** slide menulis 'Insulin-like Growth Hormone Factor-1'; nama bakunya insulin-like growth factor-1 (IGF-1).",
  "diskriminator": "anabolik protein: insulin, GH, IGF-1, testosteron; katabolik: glukagon, kortisol.",
  "level": "medium"
 },
 {
  "n": 66,
  "modul": "Biokimia · Protein & regulasinya",
  "q": "Pasien mendapat terapi kortikosteroid dosis tinggi jangka panjang. Perubahan protein yang sesuai slide adalah…",
  "opsi": [
   "Protein otot dan protein hati sama-sama menurun karena katabolisme",
   "Protein otot meningkat, sedangkan sintesis protein hati menurun",
   "Protein otot dan protein plasma sama-sama meningkat karena anabolik",
   "Protein tidak berubah karena kortisol hanya mengatur glukosa darah",
   "Protein otot turun, sintesis protein hati dan plasma naik"
  ],
  "kunciIndex": 4,
  "kunci": "Protein otot turun, sintesis protein hati dan plasma naik",
  "rationale": "Slide 33: kortisol **meningkatkan pemecahan protein ekstrahepatik** sehingga asam amino cairan tubuh bertambah; mekanisme ini **meningkatkan sintesis protein di sel hati dan plasma**. Jadi efeknya berlawanan antara otot dan hati.  —  **Diskriminator:** kortisol memindahkan protein: dari otot (ekstrahepatik) ke hati.",
  "grup": "Protein & regulasinya",
  "bahas": "Slide 33: kortisol **meningkatkan pemecahan protein ekstrahepatik** sehingga asam amino cairan tubuh bertambah; mekanisme ini **meningkatkan sintesis protein di sel hati dan plasma**. Jadi efeknya berlawanan antara otot dan hati.",
  "diskriminator": "kortisol memindahkan protein: dari otot (ekstrahepatik) ke hati.",
  "level": "hard"
 },
 {
  "n": 67,
  "modul": "Biokimia · Protein & regulasinya",
  "q": "Pasien hipertiroid dengan asupan karbohidrat dan lemak yang kurang. Efek tiroksin terhadap proteinnya menurut slide adalah…",
  "opsi": [
   "Meningkatkan sintesis protein karena asam amino berlebih",
   "Meningkatkan degradasi protein untuk dipakai sebagai energi",
   "Tidak berpengaruh karena tiroksin hanya mengatur lipid",
   "Menghambat degradasi protein di lisosom secara langsung",
   "Meningkatkan deposisi protein kontraktil di otot rangka"
  ],
  "kunciIndex": 1,
  "kunci": "Meningkatkan degradasi protein untuk dipakai sebagai energi",
  "rationale": "Slide 33: tiroksin memengaruhi protein secara tidak langsung lewat peningkatan metabolisme sel. **Bila karbohidrat dan lemak tidak cukup, tiroksin meningkatkan degradasi protein untuk energi**; bila karbohidrat dan lemak cukup serta asam amino berlebih, tiroksin meningkatkan sintesis protein.  —  **Diskriminator:** efek tiroksin pada protein bergantung status gizi: kurang bahan bakar → katabolik; cukup → anabolik.",
  "grup": "Protein & regulasinya",
  "bahas": "Slide 33: tiroksin memengaruhi protein secara tidak langsung lewat peningkatan metabolisme sel. **Bila karbohidrat dan lemak tidak cukup, tiroksin meningkatkan degradasi protein untuk energi**; bila karbohidrat dan lemak cukup serta asam amino berlebih, tiroksin meningkatkan sintesis protein.",
  "diskriminator": "efek tiroksin pada protein bergantung status gizi: kurang bahan bakar → katabolik; cukup → anabolik.",
  "level": "hard"
 },
 {
  "n": 68,
  "modul": "Biokimia · Protein & regulasinya",
  "q": "Menurut slide, testosteron dan estrogen memengaruhi metabolisme protein dengan…",
  "opsi": [
   "Meningkatkan hidrolisis protein terutama di hati",
   "Meningkatkan pemecahan protein ekstrahepatik",
   "Menghambat transpor asam amino ke dalam sel",
   "Meningkatkan deposisi protein kontraktil di jaringan",
   "Mengubah asam amino menjadi badan keton di hati"
  ],
  "kunciIndex": 3,
  "kunci": "Meningkatkan deposisi protein kontraktil di jaringan",
  "rationale": "Slide 33: testosteron dan estrogen **meningkatkan deposisi protein kontraktil** di jaringan. Hidrolisis protein di hati adalah kerja glukagon; pemecahan protein ekstrahepatik kerja kortisol.  —  **Diskriminator:** ",
  "grup": "Protein & regulasinya",
  "bahas": "Slide 33: testosteron dan estrogen **meningkatkan deposisi protein kontraktil** di jaringan. Hidrolisis protein di hati adalah kerja glukagon; pemecahan protein ekstrahepatik kerja kortisol.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 69,
  "modul": "Biokimia · Keadaan absorptif",
  "q": "Mekanisme yang dominan terjadi setelah makan adalah…",
  "opsi": [
   "Lipolisis",
   "Proteolisis",
   "Glikolisis",
   "Glikogenolisis",
   "Glukoneogenesis"
  ],
  "kunciIndex": 2,
  "kunci": "Glikolisis",
  "rationale": "**[UB asli · UB 1.3 #85]** Slide 35: ciri keadaan absorptif adalah **oksidasi glukosa untuk ATP** di sebagian besar sel dan penyimpanan kelebihan bahan bakar. Oksidasi glukosa dimulai dengan glikolisis. Lipolisis, proteolisis, glikogenolisis, dan glukoneogenesis adalah mekanisme pascaabsorptif (slide 38). Kunci kating (glikolisis) benar.  —  **Diskriminator:** setelah makan: -lisis glukosa & -genesis simpanan; saat puasa: -lisis simpanan & -neo-genesis.",
  "grup": "Keadaan absorptif",
  "bahas": "**[UB asli · UB 1.3 #85]** Slide 35: ciri keadaan absorptif adalah **oksidasi glukosa untuk ATP** di sebagian besar sel dan penyimpanan kelebihan bahan bakar. Oksidasi glukosa dimulai dengan glikolisis. Lipolisis, proteolisis, glikogenolisis, dan glukoneogenesis adalah mekanisme pascaabsorptif (slide 38). Kunci kating (glikolisis) benar.",
  "diskriminator": "setelah makan: -lisis glukosa & -genesis simpanan; saat puasa: -lisis simpanan & -neo-genesis.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #85"
 },
 {
  "n": 70,
  "modul": "Biokimia · Keadaan absorptif",
  "q": "Dua ciri metabolik utama keadaan absorptif menurut slide adalah…",
  "opsi": [
   "Oksidasi glukosa untuk ATP dan penyimpanan bahan bakar",
   "Glukoneogenesis hati dan pembentukan badan keton oleh hepatosit",
   "Glikogenolisis hati dan lipolisis jaringan adiposa",
   "Proteolisis otot dan deaminasi asam amino di hati",
   "Oksidasi asam lemak dan pemakaian keton oleh otak"
  ],
  "kunciIndex": 0,
  "kunci": "Oksidasi glukosa untuk ATP dan penyimpanan bahan bakar",
  "rationale": "Slide 35: dua ciri keadaan absorptif: **oksidasi glukosa untuk ATP** (di sebagian besar sel) dan **penyimpanan kelebihan molekul bahan bakar** untuk dipakai di antara waktu makan (hepatosit, adiposit, serat otot rangka).  —  **Diskriminator:** ",
  "grup": "Keadaan absorptif",
  "bahas": "Slide 35: dua ciri keadaan absorptif: **oksidasi glukosa untuk ATP** (di sebagian besar sel) dan **penyimpanan kelebihan molekul bahan bakar** untuk dipakai di antara waktu makan (hepatosit, adiposit, serat otot rangka).",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 71,
  "modul": "Biokimia · Keadaan absorptif",
  "q": "Menurut slide keadaan absorptif, berapa bagian glukosa yang diabsorpsi langsung dioksidasi sel tubuh untuk menghasilkan ATP?",
  "opsi": [
   "Sekitar 10 %",
   "Sekitar 25 %",
   "Sekitar 50 %",
   "Sekitar 75 %",
   "Hampir 100 %"
  ],
  "kunciIndex": 2,
  "kunci": "Sekitar 50 %",
  "rationale": "Slide 36: **50 % glukosa yang diabsorpsi dioksidasi** sel di seluruh tubuh untuk ATP; sisanya disimpan (glikogen hati/otot, trigliserida hati/adiposa).  —  **Diskriminator:** ",
  "grup": "Keadaan absorptif",
  "bahas": "Slide 36: **50 % glukosa yang diabsorpsi dioksidasi** sel di seluruh tubuh untuk ATP; sisanya disimpan (glikogen hati/otot, trigliserida hati/adiposa).",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 72,
  "modul": "Biokimia · Keadaan absorptif",
  "q": "Pada keadaan absorptif, glukosa yang masuk hepatosit diubah menjadi…",
  "opsi": [
   "Glikogen, asam lemak, dan gliseraldehida-3-fosfat",
   "Laktat, badan keton, dan urea",
   "Asam amino esensial dan protein plasma",
   "Glukosa bebas yang segera dilepas kembali ke darah",
   "Kolesterol dan asam empedu saja"
  ],
  "kunciIndex": 0,
  "kunci": "Glikogen, asam lemak, dan gliseraldehida-3-fosfat",
  "rationale": "Slide 36 dan bagan slide 37: glukosa di hepatosit diubah menjadi **glikogen, asam lemak, dan gliseraldehida-3-fosfat**; asam lemak + gliseraldehida-3-fosfat menjadi trigliserida yang dikirim sebagai VLDL. Asam amino esensial tidak dapat dibuat dari glukosa.  —  **Diskriminator:** ",
  "grup": "Keadaan absorptif",
  "bahas": "Slide 36 dan bagan slide 37: glukosa di hepatosit diubah menjadi **glikogen, asam lemak, dan gliseraldehida-3-fosfat**; asam lemak + gliseraldehida-3-fosfat menjadi trigliserida yang dikirim sebagai VLDL. Asam amino esensial tidak dapat dibuat dari glukosa.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 73,
  "modul": "Biokimia · Keadaan absorptif",
  "q": "Trigliserida yang disintesis hati pada keadaan absorptif dikirim ke jaringan adiposa dalam bentuk…",
  "opsi": [
   "Kilomikron",
   "LDL",
   "HDL",
   "Asam lemak bebas–albumin",
   "VLDL"
  ],
  "kunciIndex": 4,
  "kunci": "VLDL",
  "rationale": "Slide 36 dan bagan slide 37 (nomor 3): asam lemak dan gliserol di hati sebagian tetap di hati, **sebagian diubah menjadi VLDL** yang membawa TG ke adiposa. Kilomikron membawa TG dari usus, bukan dari hati.  —  **Diskriminator:** TG dari usus → kilomikron; TG dari hati → VLDL.",
  "grup": "Keadaan absorptif",
  "bahas": "Slide 36 dan bagan slide 37 (nomor 3): asam lemak dan gliserol di hati sebagian tetap di hati, **sebagian diubah menjadi VLDL** yang membawa TG ke adiposa. Kilomikron membawa TG dari usus, bukan dari hati.",
  "diskriminator": "TG dari usus → kilomikron; TG dari hati → VLDL.",
  "level": "medium"
 },
 {
  "n": 74,
  "modul": "Biokimia · Keadaan absorptif",
  "q": "Mahasiswa makan nasi dalam jumlah besar padahal glikogen hati dan ototnya sudah penuh. Nasib kelebihan glukosa itu menurut slide adalah…",
  "opsi": [
   "Disimpan sebagai glikogen tanpa batas di hati",
   "Diubah menjadi trigliserida di hati dan adiposa",
   "Dibuang lewat urin walau glukosa darah normal",
   "Diubah menjadi asam amino esensial di otot",
   "Diubah menjadi badan keton untuk bahan bakar otak"
  ],
  "kunciIndex": 1,
  "kunci": "Diubah menjadi trigliserida di hati dan adiposa",
  "rationale": "Slide 22: kelebihan karbohidrat diubah menjadi trigliserida (glukosa → gliseraldehida-3-fosfat → gliserol; → asetil-KoA → asam lemak). Bagan slide 37: hati dan adiposa mengubah glukosa menjadi asam lemak dan gliseraldehida-3-fosfat lalu trigliserida. Kapasitas glikogen terbatas; glukosuria baru muncul bila ambang ginjal terlampaui (literatur); keton dibentuk saat puasa, bukan setelah makan.  —  **Diskriminator:** simpanan glikogen terbatas; simpanan trigliserida praktis tak terbatas.",
  "grup": "Keadaan absorptif",
  "bahas": "Slide 22: kelebihan karbohidrat diubah menjadi trigliserida (glukosa → gliseraldehida-3-fosfat → gliserol; → asetil-KoA → asam lemak). Bagan slide 37: hati dan adiposa mengubah glukosa menjadi asam lemak dan gliseraldehida-3-fosfat lalu trigliserida. Kapasitas glikogen terbatas; glukosuria baru muncul bila ambang ginjal terlampaui (literatur); keton dibentuk saat puasa, bukan setelah makan.",
  "diskriminator": "simpanan glikogen terbatas; simpanan trigliserida praktis tak terbatas.",
  "level": "hard"
 },
 {
  "n": 75,
  "modul": "Biokimia · Keadaan absorptif",
  "q": "Menurut bagan Key Molecules, asetil-KoA merupakan persimpangan yang dapat diubah menjadi berikut, KECUALI…",
  "opsi": [
   "Asam lemak",
   "Kolesterol",
   "Badan keton",
   "Piruvat",
   "Sitrat (masuk Krebs)"
  ],
  "kunciIndex": 3,
  "kunci": "Piruvat",
  "rationale": "Bagan slide 34: piruvat → asetil-KoA digambar searah (reaksi aerob, mitokondria), sedangkan asetil-KoA ⇄ asam lemak, → kolesterol, ⇄ badan keton, dan masuk siklus Krebs menjadi sitrat. Piruvat dehidrogenase ireversibel, sehingga asetil-KoA tidak dapat kembali menjadi piruvat.  —  **Diskriminator:** panah searah piruvat → asetil-KoA = titik tanpa jalan kembali.",
  "grup": "Keadaan absorptif",
  "bahas": "Bagan slide 34: piruvat → asetil-KoA digambar searah (reaksi aerob, mitokondria), sedangkan asetil-KoA ⇄ asam lemak, → kolesterol, ⇄ badan keton, dan masuk siklus Krebs menjadi sitrat. Piruvat dehidrogenase ireversibel, sehingga asetil-KoA tidak dapat kembali menjadi piruvat.",
  "diskriminator": "panah searah piruvat → asetil-KoA = titik tanpa jalan kembali.",
  "level": "hard"
 },
 {
  "n": 76,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Tantangan utama metabolisme pada keadaan pascaabsorptif adalah…",
  "opsi": [
   "Menyimpan kelebihan glukosa sebagai glikogen dan trigliserida",
   "Membuang kelebihan asam amino sebagai urea secepatnya",
   "Meningkatkan sintesis protein otot setelah makan",
   "Membersihkan kilomikron dari plasma secepatnya",
   "Mempertahankan glukosa darah tanpa asupan dari saluran cerna"
  ],
  "kunciIndex": 4,
  "kunci": "Mempertahankan glukosa darah tanpa asupan dari saluran cerna",
  "rationale": "Slide 38: **main challenge: to maintain blood glucose level while none is being absorbed from the GI tract**. Penyimpanan kelebihan bahan bakar adalah ciri keadaan absorptif.  —  **Diskriminator:** ",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "Slide 38: **main challenge: to maintain blood glucose level while none is being absorbed from the GI tract**. Penyimpanan kelebihan bahan bakar adalah ciri keadaan absorptif.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 77,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Homeostasis glukosa darah pada keadaan pascaabsorptif terutama penting untuk…",
  "opsi": [
   "Otot jantung dan otot rangka",
   "Jaringan saraf dan eritrosit",
   "Jaringan adiposa dan hati",
   "Korteks ginjal dan hati",
   "Otot rangka dan jaringan adiposa"
  ],
  "kunciIndex": 1,
  "kunci": "Jaringan saraf dan eritrosit",
  "rationale": "Slide 38: homeostasis glukosa darah **terutama penting untuk sistem saraf dan sel darah merah**; slide 40: jaringan saraf dan eritrosit terus memakai glukosa untuk ATP selama puasa. Jantung dan otot dapat beralih ke asam lemak dan keton (slide 39).  —  **Diskriminator:** eritrosit (tanpa mitokondria) dan otak (asam lemak sulit melewati sawar darah–otak, literatur) = pemakai glukosa wajib.",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "Slide 38: homeostasis glukosa darah **terutama penting untuk sistem saraf dan sel darah merah**; slide 40: jaringan saraf dan eritrosit terus memakai glukosa untuk ATP selama puasa. Jantung dan otot dapat beralih ke asam lemak dan keton (slide 39).",
  "diskriminator": "eritrosit (tanpa mitokondria) dan otak (asam lemak sulit melewati sawar darah–otak, literatur) = pemakai glukosa wajib.",
  "level": "medium"
 },
 {
  "n": 78,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Menurut tabel regulasi hormonal pascaabsorptif, glukoneogenesis berlangsung di…",
  "opsi": [
   "Hepatosit dan serat otot rangka",
   "Adiposit dan sel tubulus korteks ginjal",
   "Neuron dan eritrosit",
   "Hepatosit dan sel korteks ginjal",
   "Enterosit dan hepatosit"
  ],
  "kunciIndex": 3,
  "kunci": "Hepatosit dan sel korteks ginjal",
  "rationale": "Tabel slide 38: gluconeogenesis — lokasi **hepatocytes and kidney cortex cells**; hormon perangsang glukagon dan kortisol. Otot rangka tidak melepas glukosa (tanpa glukosa-6-fosfatase).  —  **Diskriminator:** ",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "Tabel slide 38: gluconeogenesis — lokasi **hepatocytes and kidney cortex cells**; hormon perangsang glukagon dan kortisol. Otot rangka tidak melepas glukosa (tanpa glukosa-6-fosfatase).",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 79,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Menurut bagan pascaabsorptif, jantung memperoleh ATP terutama dari…",
  "opsi": [
   "Glukosa darah saja",
   "Glikogen hati yang diangkut ke jantung",
   "Asam lemak, laktat, dan badan keton",
   "Asam amino dari pemecahan protein jantung",
   "Gliserol dan kolesterol"
  ],
  "kunciIndex": 2,
  "kunci": "Asam lemak, laktat, dan badan keton",
  "rationale": "Bagan slide 39: jantung memakai **asam lemak (5), laktat (6), dan badan keton (8)** untuk ATP. Dengan memakai bahan bakar non-glukosa, jaringan ini menghemat glukosa bagi otak dan eritrosit.  —  **Diskriminator:** ",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "Bagan slide 39: jantung memakai **asam lemak (5), laktat (6), dan badan keton (8)** untuk ATP. Dengan memakai bahan bakar non-glukosa, jaringan ini menghemat glukosa bagi otak dan eritrosit.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 80,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Seorang lelaki ditemukan pingsan dan mengaku tidak makan selama 3 hari. Bagaimana tubuhnya menyediakan glukosa dalam kondisi ini?",
  "opsi": [
   "Glukoneogenesis",
   "Glikogenesis",
   "Glikolisis",
   "Glikogenolisis",
   "Lipogenesis"
  ],
  "kunciIndex": 0,
  "kunci": "Glukoneogenesis",
  "rationale": "**[UB asli · UB 1.3 #7]** Slide 38–40: tanpa asupan, tubuh mula-mula memecah glikogen hati, tetapi cadangan ini tidak cukup untuk 3 hari (literatur: habis dalam ±1 hari). Selanjutnya glukosa dibentuk dari asam amino (katabolisme protein diinduksi kortisol), laktat, dan gliserol hasil lipolisis → **glukoneogenesis**. Glikogenesis, glikolisis, dan lipogenesis adalah proses keadaan absorptif. **Catatan:** opsi 'Proteogenesis' pada naskah kating bukan istilah baku; diganti 'Lipogenesis'. Kunci kating benar.  —  **Diskriminator:** puasa singkat (jam) → glikogenolisis; puasa berhari-hari → glukoneogenesis + ketogenesis.",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "**[UB asli · UB 1.3 #7]** Slide 38–40: tanpa asupan, tubuh mula-mula memecah glikogen hati, tetapi cadangan ini tidak cukup untuk 3 hari (literatur: habis dalam ±1 hari). Selanjutnya glukosa dibentuk dari asam amino (katabolisme protein diinduksi kortisol), laktat, dan gliserol hasil lipolisis → **glukoneogenesis**. Glikogenesis, glikolisis, dan lipogenesis adalah proses keadaan absorptif. **Catatan:** opsi 'Proteogenesis' pada naskah kating bukan istilah baku; diganti 'Lipogenesis'. Kunci kating benar.",
  "diskriminator": "puasa singkat (jam) → glikogenolisis; puasa berhari-hari → glukoneogenesis + ketogenesis.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #7"
 },
 {
  "n": 81,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Pada lelaki yang tidak makan selama 3 hari, hormon yang kadarnya menurun adalah…",
  "opsi": [
   "Glukagon",
   "Norepinefrin",
   "Insulin",
   "Kortisol",
   "Hormon pertumbuhan"
  ],
  "kunciIndex": 2,
  "kunci": "Insulin",
  "rationale": "**[UB asli · UB 1.3 #8]** Insulin adalah hormon keadaan makan (slide 12, 24, 32): merangsang glikolisis, glikogenesis, lipogenesis, dan sintesis protein. Saat puasa, glukosa darah turun sehingga sekresi insulin dihambat (bagan slide 16), sedangkan glukagon, norepinefrin, dan kortisol meningkat untuk memobilisasi cadangan (tabel slide 38). Opsi 'Hormon pertumbuhan' ditambahkan untuk melengkapi lima opsi; GH juga hormon pelawan insulin (slide 14). Kunci kating benar.  —  **Diskriminator:** puasa: insulin ↓, semua hormon pelawan ↑.",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "**[UB asli · UB 1.3 #8]** Insulin adalah hormon keadaan makan (slide 12, 24, 32): merangsang glikolisis, glikogenesis, lipogenesis, dan sintesis protein. Saat puasa, glukosa darah turun sehingga sekresi insulin dihambat (bagan slide 16), sedangkan glukagon, norepinefrin, dan kortisol meningkat untuk memobilisasi cadangan (tabel slide 38). Opsi 'Hormon pertumbuhan' ditambahkan untuk melengkapi lima opsi; GH juga hormon pelawan insulin (slide 14). Kunci kating benar.",
  "diskriminator": "puasa: insulin ↓, semua hormon pelawan ↑.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #8"
 },
 {
  "n": 82,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Menurut bagan pascaabsorptif, pada kelaparan yang berkepanjangan jaringan saraf memperoleh ATP dari…",
  "opsi": [
   "Glukosa dan badan keton",
   "Glukosa dan asam lemak bebas",
   "Asam lemak bebas dan gliserol",
   "Laktat dan asam amino",
   "Badan keton dan trigliserida"
  ],
  "kunciIndex": 0,
  "kunci": "Glukosa dan badan keton",
  "rationale": "Bagan slide 39: jaringan saraf memakai glukosa, dan **badan keton pada kelaparan** (starvation). Slide 40: hepatosit meningkatkan pembentukan badan keton. Asam lemak tidak digambar sebagai bahan bakar otak.  —  **Diskriminator:** otak: glukosa selalu + keton saat kelaparan; tidak memakai asam lemak.",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "Bagan slide 39: jaringan saraf memakai glukosa, dan **badan keton pada kelaparan** (starvation). Slide 40: hepatosit meningkatkan pembentukan badan keton. Asam lemak tidak digambar sebagai bahan bakar otak.",
  "diskriminator": "otak: glukosa selalu + keton saat kelaparan; tidak memakai asam lemak.",
  "level": "medium"
 },
 {
  "n": 83,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Seseorang berpuasa ±14 jam (sejak sahur hingga menjelang berbuka). Sumber glukosa darah yang paling dominan pada saat itu adalah…",
  "opsi": [
   "Pemecahan glikogen otot rangka",
   "Glukoneogenesis dari protein otot",
   "Oksidasi badan keton di otak",
   "Glukosa yang masih diabsorpsi usus",
   "Pemecahan glikogen hati"
  ],
  "kunciIndex": 4,
  "kunci": "Pemecahan glikogen hati",
  "rationale": "Slide 38: mekanisme pascaabsorptif diawali **pemecahan glikogen hati**; glukoneogenesis dan ketogenesis makin dominan bila puasa berlanjut berhari-hari (slide 40). Glikogen otot tidak dapat dilepas sebagai glukosa (slide 10). Absorpsi usus sudah selesai ±4 jam setelah makan (literatur).  —  **Diskriminator:** hitungan jam → glikogen hati; hitungan hari → glukoneogenesis + keton.",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "Slide 38: mekanisme pascaabsorptif diawali **pemecahan glikogen hati**; glukoneogenesis dan ketogenesis makin dominan bila puasa berlanjut berhari-hari (slide 40). Glikogen otot tidak dapat dilepas sebagai glukosa (slide 10). Absorpsi usus sudah selesai ±4 jam setelah makan (literatur).",
  "diskriminator": "hitungan jam → glikogen hati; hitungan hari → glukoneogenesis + keton.",
  "level": "hard"
 },
 {
  "n": 84,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Menurut slide kelaparan, sumber gliserol untuk glukoneogenesis hati dan sumber asam amino untuk glukoneogenesis masing-masing berasal dari…",
  "opsi": [
   "Glikogenolisis hati; katabolisme protein yang diinduksi insulin",
   "Lipolisis adiposa; katabolisme protein yang diinduksi kortisol",
   "Lipogenesis hati; deaminasi asam amino di jaringan adiposa",
   "Ketogenesis hati; sintesis protein yang diinduksi GH",
   "Lipolisis adiposa; sintesis protein otot yang diinduksi IGF-1"
  ],
  "kunciIndex": 1,
  "kunci": "Lipolisis adiposa; katabolisme protein yang diinduksi kortisol",
  "rationale": "Slide 40: **katabolisme protein melepaskan asam amino untuk glukoneogenesis, diinduksi kortisol**; **lipolisis di jaringan adiposa melepaskan gliserol** (untuk glukoneogenesis) dan asam lemak; hepatosit meningkatkan pembentukan badan keton.  —  **Diskriminator:** ",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "Slide 40: **katabolisme protein melepaskan asam amino untuk glukoneogenesis, diinduksi kortisol**; **lipolisis di jaringan adiposa melepaskan gliserol** (untuk glukoneogenesis) dan asam lemak; hepatosit meningkatkan pembentukan badan keton.",
  "diskriminator": "",
  "level": "hard"
 },
 {
  "n": 85,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Menurut slide metabolisme saat olahraga, kreatin fosfat menyediakan energi selama sekitar…",
  "opsi": [
   "2 menit",
   "30 menit",
   "Beberapa jam",
   "15 detik",
   "1 detik"
  ],
  "kunciIndex": 3,
  "kunci": "15 detik",
  "rationale": "Slide 41: ATP dari **kreatin fosfat: ±15 detik**; glikolisis anaerob: ±2 menit; respirasi aerob: beberapa menit hingga berjam-jam.  —  **Diskriminator:** detik → kreatin fosfat; menit → glikolisis anaerob; jam → aerob.",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "Slide 41: ATP dari **kreatin fosfat: ±15 detik**; glikolisis anaerob: ±2 menit; respirasi aerob: beberapa menit hingga berjam-jam.",
  "diskriminator": "detik → kreatin fosfat; menit → glikolisis anaerob; jam → aerob.",
  "level": "easy"
 },
 {
  "n": 86,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Glikolisis anaerob pada otot yang berolahraga menghasilkan…",
  "opsi": [
   "30–32 ATP per glukosa dan CO2 dari siklus Krebs",
   "2 ATP per glukosa dan CO2 dari dekarboksilasi piruvat",
   "Kreatin fosfat dan ADP dari glikogen otot",
   "36 ATP per glukosa dan H2O dari rantai transpor elektron",
   "2 ATP per glukosa dan laktat yang dilepas ke darah"
  ],
  "kunciIndex": 4,
  "kunci": "2 ATP per glukosa dan laktat yang dilepas ke darah",
  "rationale": "Slide 41 (b): glikogen otot/glukosa darah → glikolisis → **2 ATP**, 2 asam piruvat → **2 asam laktat → masuk darah**; durasi ±2 menit. CO2 dan 30–32 ATP adalah hasil respirasi aerob.  —  **Diskriminator:** ",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "Slide 41 (b): glikogen otot/glukosa darah → glikolisis → **2 ATP**, 2 asam piruvat → **2 asam laktat → masuk darah**; durasi ±2 menit. CO2 dan 30–32 ATP adalah hasil respirasi aerob.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 87,
  "modul": "Biokimia · Pascaabsorptif, puasa, kelaparan & olahraga",
  "q": "Pelari maraton memasuki jam kedua lomba. Sumber ATP yang paling dominan saat itu adalah…",
  "opsi": [
   "Kreatin fosfat yang tersimpan di otot",
   "Respirasi aerob dengan asam lemak dari adiposa",
   "Glikolisis anaerob yang menghasilkan asam laktat otot",
   "ATP bebas yang tersimpan di serat otot",
   "Proteolisis otot sebagai bahan bakar utama"
  ],
  "kunciIndex": 1,
  "kunci": "Respirasi aerob dengan asam lemak dari adiposa",
  "rationale": "Slide 41 (c): respirasi aerob menyediakan energi **beberapa menit hingga berjam-jam**, memakai asam lemak dari adiposit, piruvat dari glikolisis, dan asam amino, dengan O2 dari hemoglobin/mioglobin. Kreatin fosfat hanya ±15 detik dan glikolisis anaerob ±2 menit. Slide 25: katekolamin mengaktifkan lipase saat olahraga. Asam amino hanya penyumbang kecil.  —  **Diskriminator:** durasi panjang = aerob; makin lama, makin besar porsi asam lemak.",
  "grup": "Pascaabsorptif, puasa, kelaparan & olahraga",
  "bahas": "Slide 41 (c): respirasi aerob menyediakan energi **beberapa menit hingga berjam-jam**, memakai asam lemak dari adiposit, piruvat dari glikolisis, dan asam amino, dengan O2 dari hemoglobin/mioglobin. Kreatin fosfat hanya ±15 detik dan glikolisis anaerob ±2 menit. Slide 25: katekolamin mengaktifkan lipase saat olahraga. Asam amino hanya penyumbang kecil.",
  "diskriminator": "durasi panjang = aerob; makin lama, makin besar porsi asam lemak.",
  "level": "hard"
 }
];
