/* Bank soal Blok 1.3 — MATERI DOSEN: Histology of Digestive Tract (Suyatmi, Bagian Histologi FK UNS), PDF 62 hlm (lecture note).
   83 soal (n 1–63 versi awal; n berikutnya tambahan Des 2026, termasuk 9 butir UB asli). Field `level` (easy/medium/hard) di semua soal.
   Disusun sendiri dari teks + render halaman (preparat hlm 49–60 dibaca, gambarnya TIDAK disalin ke repo). Bukan naskah asli;
   kunci dari analisis berkas. Butir UB asli ditandai [UB asli · UB 1.3 #n] (#3, 6, 11, 49, 51, 52, 53, 77, 102).
   Ditandai **Catatan:**: serosa bermesotel pada esofagus (anatomi dosen: adventitia); plak Peyer di usus besar;
   GRP "dari saraf simpatis"; daftar papila hanya 3 jenis; epitel dorsal lidah "tidak berkeratin" (Junqueira: filiformis berkeratin tipis);
   UB #52 kunci kating submukosa DIKOREKSI ke mukosa (erosi = di atas muscularis mucosae, menembusnya = ulkus);
   UB #49 kopi: kopi tidak ada di kuliah, kating ragu, kunci dipertahankan, opsi LES tidak dipakai; UB #6 opsi "mensarafi tunika
   muskularis" (juga benar) dan "memasak" diganti.
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }.
   Markup **tebal** saja (bukan HTML). Nomor n jangan diubah: progres localStorage dikunci per n. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-histo-git"] = [
 {
  "n": 1,
  "modul": "Histologi · Rongga Mulut & Gigi",
  "q": "Epitel tunica mucosa rongga mulut yang berkeratin terdapat pada…",
  "opsi": [
   "Mukosa pipi dan dasar mulut yang paling sering bergesekan",
   "Dasar mulut",
   "Permukaan inferior lidah",
   "Gingiva dan palatum durum",
   "Pipi bagian dalam"
  ],
  "kunciIndex": 3,
  "kunci": "Gingiva dan palatum durum",
  "rationale": "Kuliah: mukosa rongga mulut epitel skuamosa berlapis tidak berkeratin, kecuali gingiva dan palatum durum yang berkeratin.  —  **Diskriminator:** yang berkeratin = mukosa yang menahan gesekan kunyah (mukosa mastikatori).",
  "grup": "Rongga Mulut & Gigi",
  "bahas": "Kuliah: mukosa rongga mulut epitel skuamosa berlapis tidak berkeratin, kecuali gingiva dan palatum durum yang berkeratin.",
  "diskriminator": "yang berkeratin = mukosa yang menahan gesekan kunyah (mukosa mastikatori).",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Histologi · Rongga Mulut & Gigi",
  "q": "Enamel gigi tersusun atas sekitar…",
  "opsi": [
   "±70 % hidroksiapatit; organik amelogenin dan enamelin",
   "±70 % hidroksiapatit; organik kolagen tipe I",
   "±50 % hidroksiapatit; organik kolagen tipe II",
   "±96 % hidroksiapatit; organik kolagen tipe I",
   "±96 % hidroksiapatit; organik amelogenin dan enamelin"
  ],
  "kunciIndex": 4,
  "kunci": "±96 % hidroksiapatit; organik amelogenin dan enamelin",
  "rationale": "Kuliah: enamel sangat termineralisasi (96 % hidroksiapatit), organik amelogenin dan enamelin; dentin 70 % hidroksiapatit, organik kolagen tipe I, GAG, fosfoprotein, fosfolipid.  —  **Diskriminator:** enamel 96 % (tanpa kolagen); dentin 70 % (dengan kolagen tipe I).",
  "grup": "Rongga Mulut & Gigi",
  "bahas": "Kuliah: enamel sangat termineralisasi (96 % hidroksiapatit), organik amelogenin dan enamelin; dentin 70 % hidroksiapatit, organik kolagen tipe I, GAG, fosfoprotein, fosfolipid.",
  "diskriminator": "enamel 96 % (tanpa kolagen); dentin 70 % (dengan kolagen tipe I).",
  "level": "medium"
 },
 {
  "n": 3,
  "modul": "Histologi · Rongga Mulut & Gigi",
  "q": "Enamel tidak dapat beregenerasi setelah erupsi gigi karena…",
  "opsi": [
   "Pulpa tidak lagi berpembuluh darah setelah erupsi",
   "Ameloblas pembentuknya hilang saat gigi erupsi",
   "Sementum menutup enamel setelah gigi erupsi",
   "Odontoblas pembentuknya mati saat gigi erupsi",
   "Dentin menyerap kembali enamel setelah erupsi"
  ],
  "kunciIndex": 1,
  "kunci": "Ameloblas pembentuknya hilang saat gigi erupsi",
  "rationale": "Kuliah menulis 'enamel died during tooth eruption' — maksudnya sel pembentuk enamel (ameloblas) tidak ada lagi setelah gigi erupsi, sehingga enamel tidak diperbarui. Karena itu karies enamel tidak sembuh sendiri.  —  **Diskriminator:** dentin masih bisa ditambah odontoblas (yang tetap hidup di dinding pulpa); enamel tidak.",
  "grup": "Rongga Mulut & Gigi",
  "bahas": "Kuliah menulis 'enamel died during tooth eruption' — maksudnya sel pembentuk enamel (ameloblas) tidak ada lagi setelah gigi erupsi, sehingga enamel tidak diperbarui. Karena itu karies enamel tidak sembuh sendiri.",
  "diskriminator": "dentin masih bisa ditambah odontoblas (yang tetap hidup di dinding pulpa); enamel tidak.",
  "level": "medium"
 },
 {
  "n": 4,
  "modul": "Histologi · Rongga Mulut & Gigi",
  "q": "Odontoblas meninggalkan prosesusnya (serabut Tomes) di dalam…",
  "opsi": [
   "Enamel",
   "Sementum",
   "Tubulus dentin",
   "Ligamentum periodontal",
   "Tulang alveolar"
  ],
  "kunciIndex": 2,
  "kunci": "Tubulus dentin",
  "rationale": "Kuliah: odontoblas meninggalkan prosesus (Tom's fibers) membentuk tubulus dentin selama perkembangan dentin; badan odontoblas di permukaan dalam ruang pulpa.  —  **Diskriminator:** odonto-blas = pembentuk dentin.",
  "grup": "Rongga Mulut & Gigi",
  "bahas": "Kuliah: odontoblas meninggalkan prosesus (Tom's fibers) membentuk tubulus dentin selama perkembangan dentin; badan odontoblas di permukaan dalam ruang pulpa.",
  "diskriminator": "odonto-blas = pembentuk dentin.",
  "level": "easy"
 },
 {
  "n": 5,
  "modul": "Histologi · Rongga Mulut & Gigi",
  "q": "Struktur yang mengikat akar gigi ke tulang alveolar adalah…",
  "opsi": [
   "Dentin akar",
   "Gingiva",
   "Lamina dura",
   "Ligamentum periodontal",
   "Sementum yang langsung menyatu dengan tulang alveolar"
  ],
  "kunciIndex": 3,
  "kunci": "Ligamentum periodontal",
  "rationale": "Kuliah: sementum = struktur termineralisasi yang menutup akar dentin; ligamentum periodontal mengikat akar gigi ke tulang alveolar.  —  **Diskriminator:** sementum = 'lem' di permukaan akar; ligamen = tali ke tulang.",
  "grup": "Rongga Mulut & Gigi",
  "bahas": "Kuliah: sementum = struktur termineralisasi yang menutup akar dentin; ligamentum periodontal mengikat akar gigi ke tulang alveolar.",
  "diskriminator": "sementum = 'lem' di permukaan akar; ligamen = tali ke tulang.",
  "level": "easy"
 },
 {
  "n": 6,
  "modul": "Histologi · Rongga Mulut & Gigi",
  "q": "Isi rongga pulpa gigi menurut kuliah adalah…",
  "opsi": [
   "Pembuluh darah, limfe, dan akson tak bermielin",
   "Sementum dan serabut Sharpey",
   "Ameloblas, kristal hidroksiapatit, dan serabut kolagen tipe I",
   "Badan ameloblas dan enamelin",
   "Kristal hidroksiapatit dan amelogenin"
  ],
  "kunciIndex": 0,
  "kunci": "Pembuluh darah, limfe, dan akson tak bermielin",
  "rationale": "Kuliah: pulp cavity: pembuluh darah & limfe, akson tak bermielin.",
  "grup": "Rongga Mulut & Gigi",
  "bahas": "Kuliah: pulp cavity: pembuluh darah & limfe, akson tak bermielin.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 7,
  "modul": "Histologi · Rongga Mulut & Gigi",
  "q": "Periodontitis adalah radang pada…",
  "opsi": [
   "Sementum, ligamentum periodontal, dan gingiva",
   "Pulpa gigi beserta saraf dan pembuluhnya",
   "Kelenjar ludah minor di sekitar gigi",
   "Enamel dan dentin akibat karies",
   "Gingiva saja tanpa jaringan penyangga"
  ],
  "kunciIndex": 0,
  "kunci": "Sementum, ligamentum periodontal, dan gingiva",
  "rationale": "Kuliah: karies = kerusakan enamel–dentin; pulpitis = radang pulpa; gingivitis = radang gingiva; periodontitis = radang struktur periodontal (sementum, lig. periodontal, gingiva).  —  **Diskriminator:** gingivitis hanya gusi; periodontitis sampai penyangga gigi.",
  "grup": "Rongga Mulut & Gigi",
  "bahas": "Kuliah: karies = kerusakan enamel–dentin; pulpitis = radang pulpa; gingivitis = radang gingiva; periodontitis = radang struktur periodontal (sementum, lig. periodontal, gingiva).",
  "diskriminator": "gingivitis hanya gusi; periodontitis sampai penyangga gigi.",
  "level": "medium"
 },
 {
  "n": 8,
  "modul": "Histologi · Lidah",
  "q": "Permukaan dorsal 1/3 posterior lidah ditandai oleh…",
  "opsi": [
   "Papila fungiformis",
   "Papila sirkumvalata",
   "Papila filiformis",
   "Tonsila lingualis",
   "Epitel berkeratin tebal"
  ],
  "kunciIndex": 3,
  "kunci": "Tonsila lingualis",
  "rationale": "Kuliah: 2/3 anterior epitel skuamosa berlapis tidak berkeratin membentuk papila; 1/3 posterior tonsila lingualis.  —  **Diskriminator:** papila di depan sulcus terminalis; limfoid di belakangnya.",
  "grup": "Lidah",
  "bahas": "Kuliah: 2/3 anterior epitel skuamosa berlapis tidak berkeratin membentuk papila; 1/3 posterior tonsila lingualis.",
  "diskriminator": "papila di depan sulcus terminalis; limfoid di belakangnya.",
  "level": "easy"
 },
 {
  "n": 9,
  "modul": "Histologi · Lidah",
  "q": "Papila sirkumvalata terletak…",
  "opsi": [
   "Di ujung lidah",
   "Di 1/3 posterior bersama tonsila",
   "Berderet di depan sulcus terminalis",
   "Di dasar mulut",
   "Di 1/3 posterior lidah bersama tonsila lingualis"
  ],
  "kunciIndex": 2,
  "kunci": "Berderet di depan sulcus terminalis",
  "rationale": "Kuliah: papila circumvallata berderet di depan sulcus terminalis.",
  "grup": "Lidah",
  "bahas": "Kuliah: papila circumvallata berderet di depan sulcus terminalis.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 10,
  "modul": "Histologi · Lidah",
  "q": "Kelenjar von Ebner pada lidah bersifat…",
  "opsi": [
   "Mukous",
   "Seromukous",
   "Sebasea",
   "Serous",
   "Endokrin"
  ],
  "kunciIndex": 3,
  "kunci": "Serous",
  "rationale": "Kuliah: kelenjar serous (von Ebner), kelenjar mukous (Weber), kelenjar seromukous (Blandin-Nuhn) di dalam lidah, menghasilkan mukus dan enzim amilase.  —  **Diskriminator:** von Ebner = serous, bermuara di parit papila sirkumvalata (membilas kuncup kecap).",
  "grup": "Lidah",
  "bahas": "Kuliah: kelenjar serous (von Ebner), kelenjar mukous (Weber), kelenjar seromukous (Blandin-Nuhn) di dalam lidah, menghasilkan mukus dan enzim amilase.",
  "diskriminator": "von Ebner = serous, bermuara di parit papila sirkumvalata (membilas kuncup kecap).",
  "level": "easy"
 },
 {
  "n": 11,
  "modul": "Histologi · Lidah",
  "q": "Kelenjar Weber pada lidah bersifat…",
  "opsi": [
   "Apokrin",
   "Seromukous",
   "Serous",
   "Endokrin",
   "Mukous"
  ],
  "kunciIndex": 4,
  "kunci": "Mukous",
  "rationale": "Kuliah: von Ebner serous, Weber mukous, Blandin-Nuhn seromukous.  —  **Diskriminator:** Ebner–Weber–Blandin = serous–mukous–campuran.",
  "grup": "Lidah",
  "bahas": "Kuliah: von Ebner serous, Weber mukous, Blandin-Nuhn seromukous.",
  "diskriminator": "Ebner–Weber–Blandin = serous–mukous–campuran.",
  "level": "easy"
 },
 {
  "n": 12,
  "modul": "Histologi · Lidah",
  "q": "Otot lidah tersusun dari…",
  "opsi": [
   "Tiga lapis otot rangka yang bersilangan tegak lurus",
   "Satu lapis otot rangka longitudinal",
   "Tiga lapis otot polos oblik, sirkuler, longitudinal",
   "Otot jantung bercabang dengan diskus interkalaris",
   "Dua lapis otot polos sirkuler dan longitudinal"
  ],
  "kunciIndex": 0,
  "kunci": "Tiga lapis otot rangka yang bersilangan tegak lurus",
  "rationale": "Kuliah: 3 lapisan otot lurik yang bersilangan tegak lurus terhadap mukosa membentuk struktur motorik lidah.  —  **Diskriminator:** otot lurik berkas bersilangan = penanda preparat lidah.",
  "grup": "Lidah",
  "bahas": "Kuliah: 3 lapisan otot lurik yang bersilangan tegak lurus terhadap mukosa membentuk struktur motorik lidah.",
  "diskriminator": "otot lurik berkas bersilangan = penanda preparat lidah.",
  "level": "medium"
 },
 {
  "n": 13,
  "modul": "Histologi · Lidah",
  "q": "Kuliah histologi menyebut tiga jenis papila lidah, yaitu…",
  "opsi": [
   "Fungiformis, foliata, dan sirkumvalata",
   "Filiformis dan fungiformis saja",
   "Sirkumvalata saja",
   "Filiformis, foliata, dan sirkumvalata (fungiformis tidak termasuk)",
   "Filiformis, fungiformis, dan sirkumvalata"
  ],
  "kunciIndex": 4,
  "kunci": "Filiformis, fungiformis, dan sirkumvalata",
  "rationale": "Kuliah histologi: 3 tipe papila: filiformis, fungiformis, sirkumvalata. **Catatan:** kuliah anatomi dosen (dan slide aslab) menyebut 4 jenis, menambahkan papila foliata; foliata rudimenter pada manusia dewasa.  —  **Diskriminator:** bila soal menanyakan 'menurut histologi dosen' → 3; bila menanyakan jumlah jenis pada manusia → 4 termasuk foliata.",
  "grup": "Lidah",
  "bahas": "Kuliah histologi: 3 tipe papila: filiformis, fungiformis, sirkumvalata. **Catatan:** kuliah anatomi dosen (dan slide aslab) menyebut 4 jenis, menambahkan papila foliata; foliata rudimenter pada manusia dewasa.",
  "diskriminator": "bila soal menanyakan 'menurut histologi dosen' → 3; bila menanyakan jumlah jenis pada manusia → 4 termasuk foliata.",
  "level": "easy"
 },
 {
  "n": 14,
  "modul": "Histologi · Lidah",
  "q": "Papila lidah yang TIDAK memiliki kuncup kecap adalah…",
  "opsi": [
   "Papila foliata",
   "Semua papila punya kuncup kecap",
   "Papila filiformis",
   "Papila sirkumvalata",
   "Papila fungiformis"
  ],
  "kunciIndex": 2,
  "kunci": "Papila filiformis",
  "rationale": "Kuliah histologi menyebut kuncup kecap pada dinding papila sirkumvalata atau fungiformis; kuliah anatomi menegaskan filiformis tanpa kuncup kecap.  —  **Diskriminator:** filiform = fungsi mekanis (terbanyak, berkeratin ujungnya).",
  "grup": "Lidah",
  "bahas": "Kuliah histologi menyebut kuncup kecap pada dinding papila sirkumvalata atau fungiformis; kuliah anatomi menegaskan filiformis tanpa kuncup kecap.",
  "diskriminator": "filiform = fungsi mekanis (terbanyak, berkeratin ujungnya).",
  "level": "medium"
 },
 {
  "n": 15,
  "modul": "Histologi · Lidah",
  "q": "Kuncup kecap (organon gustus) tersusun atas…",
  "opsi": [
   "Limfosit, makrofag, dan sel M",
   "Sel pengecap, sel penyokong, dan serabut saraf aferen",
   "Sel serous, sel mukous, dan sel mioepitel",
   "Sel pengecap, sel goblet, dan serabut motorik",
   "Sel pengecap, odontoblas, dan serabut eferen"
  ],
  "kunciIndex": 1,
  "kunci": "Sel pengecap, sel penyokong, dan serabut saraf aferen",
  "rationale": "Kuliah: kuncup kecap tersusun sel pengecap (gustus) dan sel penyokong (sustentakuler) serta berhubungan dengan serabut saraf aferen.",
  "grup": "Lidah",
  "bahas": "Kuliah: kuncup kecap tersusun sel pengecap (gustus) dan sel penyokong (sustentakuler) serta berhubungan dengan serabut saraf aferen.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 16,
  "modul": "Histologi · Lidah",
  "q": "Cincin Waldeyer tersusun atas tonsila lingualis, tonsila palatina, dan adenoid, dan secara umum termasuk…",
  "opsi": [
   "GALT ileum (plak Peyer)",
   "MALT",
   "Kelenjar ludah minor",
   "Sistem saraf enterik",
   "Kelenjar endokrin difus"
  ],
  "kunciIndex": 1,
  "kunci": "MALT",
  "rationale": "Kuliah: tonsila lingualis bersama tonsila palatina dan adenoid membentuk cincin Waldeyer, pertahanan imun saluran cerna dan napas; secara umum termasuk MALT.",
  "grup": "Lidah",
  "bahas": "Kuliah: tonsila lingualis bersama tonsila palatina dan adenoid membentuk cincin Waldeyer, pertahanan imun saluran cerna dan napas; secara umum termasuk MALT.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 17,
  "modul": "Histologi · Lidah",
  "q": "Pada preparat tonsila lingualis tampak…",
  "opsi": [
   "Epitel transisional, kripta, dan sinusoid",
   "Epitel skuamosa berkeratin, papila filiformis, dan otot rangka",
   "Epitel kolumner bervili, kripte Lieberkühn, dan plak Peyer",
   "Epitel kolumner bersilia, kelenjar seromukous, dan tulang rawan",
   "Epitel skuamosa berlapis, kripta, dan folikel limfoid bercentrum germinativum"
  ],
  "kunciIndex": 4,
  "kunci": "Epitel skuamosa berlapis, kripta, dan folikel limfoid bercentrum germinativum",
  "rationale": "Kuliah: epitel skuamosa berlapis tidak berkeratin menutup tonsila lingualis; jaringan limfoid (L), kripta tonsil (C), folikel limfoid dengan centrum germinativum (F).",
  "grup": "Lidah",
  "bahas": "Kuliah: epitel skuamosa berlapis tidak berkeratin menutup tonsila lingualis; jaringan limfoid (L), kripta tonsil (C), folikel limfoid dengan centrum germinativum (F).",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 18,
  "modul": "Histologi · Lidah",
  "q": "Geographic tongue ditandai oleh…",
  "opsi": [
   "Tumor kelenjar von Ebner pada lidah",
   "Atrofi papila lidah, penyebab belum jelas",
   "Peradangan tonsila lingualis karena bakteri",
   "Hiperkeratosis papila filiformis karena rokok",
   "Hipertrofi papila sirkumvalata akibat infeksi"
  ],
  "kunciIndex": 1,
  "kunci": "Atrofi papila lidah, penyebab belum jelas",
  "rationale": "Kuliah clinical finding: geographic tongue = atrofi papila lidah; penyebab belum jelas; berhubungan dengan psoriasis, masalah hormonal, diabetes, alergi, defisiensi nutrisi.",
  "grup": "Lidah",
  "bahas": "Kuliah clinical finding: geographic tongue = atrofi papila lidah; penyebab belum jelas; berhubungan dengan psoriasis, masalah hormonal, diabetes, alergi, defisiensi nutrisi.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 19,
  "modul": "Histologi · Struktur Umum Tractus",
  "q": "Lamina propria tunica mucosa saluran cerna tersusun atas…",
  "opsi": [
   "Jaringan ikat longgar",
   "Otot polos dua lapis",
   "Jaringan ikat padat ireguler",
   "Tulang rawan",
   "Jaringan lemak saja"
  ],
  "kunciIndex": 0,
  "kunci": "Jaringan ikat longgar",
  "rationale": "Kuliah: tunica mucosa = epitel, lamina propria (jaringan ikat longgar), muskularis mukosa; submukosa = jaringan ikat padat ireguler tipis kaya pembuluh darah, limfe, saraf (plexus Meissner).  —  **Diskriminator:** lamina propria longgar; submukosa lebih padat.",
  "grup": "Struktur Umum Tractus",
  "bahas": "Kuliah: tunica mucosa = epitel, lamina propria (jaringan ikat longgar), muskularis mukosa; submukosa = jaringan ikat padat ireguler tipis kaya pembuluh darah, limfe, saraf (plexus Meissner).",
  "diskriminator": "lamina propria longgar; submukosa lebih padat.",
  "level": "easy"
 },
 {
  "n": 20,
  "modul": "Histologi · Struktur Umum Tractus",
  "q": "Plexus Meissner terletak di…",
  "opsi": [
   "Tunica muscularis",
   "Epitel",
   "Lamina propria",
   "Tunica submucosa",
   "Tunica serosa"
  ],
  "kunciIndex": 3,
  "kunci": "Tunica submucosa",
  "rationale": "Kuliah: plexus Meissner di tunica submucosa; plexus myentericus Auerbach di tunica muscularis.",
  "grup": "Struktur Umum Tractus",
  "bahas": "Kuliah: plexus Meissner di tunica submucosa; plexus myentericus Auerbach di tunica muscularis.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 21,
  "modul": "Histologi · Struktur Umum Tractus",
  "q": "Pasangan epitel dan organ yang benar menurut kuliah adalah…",
  "opsi": [
   "Intestinum tenue – kolumner dengan sel sekretorik kelenjar lambung",
   "Esofagus – skuamosa berlapis tidak berkeratin",
   "Intestinum crassum – skuamosa berlapis",
   "Esofagus – kolumner kaya sel goblet",
   "Gaster – kolumner dengan mikrovili absorptif"
  ],
  "kunciIndex": 1,
  "kunci": "Esofagus – skuamosa berlapis tidak berkeratin",
  "rationale": "Kuliah empat tipe epitel: esofagus skuamosa berlapis tidak berkeratin; gaster kolumner dengan sel sekretorik; usus halus kolumner bermikrovili (absorptif); usus besar kolumner kaya sel goblet.",
  "grup": "Struktur Umum Tractus",
  "bahas": "Kuliah empat tipe epitel: esofagus skuamosa berlapis tidak berkeratin; gaster kolumner dengan sel sekretorik; usus halus kolumner bermikrovili (absorptif); usus besar kolumner kaya sel goblet.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 22,
  "modul": "Histologi · Struktur Umum Tractus",
  "q": "Epitel usus besar dicirikan oleh…",
  "opsi": [
   "Kolumner simpleks dengan vili tinggi dan sel Paneth",
   "Kuboid berlapis dengan sedikit sel goblet",
   "Kolumner dengan sel parietal dan chief",
   "Skuamosa berlapis tidak berkeratin",
   "Kolumner simpleks dengan sel goblet sangat banyak"
  ],
  "kunciIndex": 4,
  "kunci": "Kolumner simpleks dengan sel goblet sangat banyak",
  "rationale": "Kuliah: intestinum crassum — simple columnar >> goblet cells; kelenjar tubular simpleks tanpa cabang dengan banyak sel goblet.",
  "grup": "Struktur Umum Tractus",
  "bahas": "Kuliah: intestinum crassum — simple columnar >> goblet cells; kelenjar tubular simpleks tanpa cabang dengan banyak sel goblet.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 23,
  "modul": "Histologi · Struktur Umum Tractus",
  "q": "Menurut kuliah histologi, tunica serosa/adventitia tersusun atas jaringan ikat longgar yang dilapisi sel mesotel. Pernyataan yang lebih tepat adalah…",
  "opsi": [
   "Adventitia dan serosa sama-sama dilapisi mesotel",
   "Keduanya tidak berjaringan ikat",
   "Adventitia dilapisi epitel kolumner",
   "Hanya serosa yang dilapisi mesotel; adventitia tidak",
   "Serosa tidak memiliki mesotel"
  ],
  "kunciIndex": 3,
  "kunci": "Hanya serosa yang dilapisi mesotel; adventitia tidak",
  "rationale": "**Catatan:** slide 'general structure' menulis serosa/adventitia sama-sama tertutup mesotel. Mesotel adalah ciri serosa (peritoneum viscerale). Adventitia = jaringan ikat yang menyatu dengan sekitarnya, tanpa mesotel (kuliah anatomi dosen: adventitia bila tidak dilapisi peritoneum, mis. esofagus torakalis). Kesalahan yang sama ada di PPT aslab Afif.  —  **Diskriminator:** mesotel = peritoneum = serosa.",
  "grup": "Struktur Umum Tractus",
  "bahas": "**Catatan:** slide 'general structure' menulis serosa/adventitia sama-sama tertutup mesotel. Mesotel adalah ciri serosa (peritoneum viscerale). Adventitia = jaringan ikat yang menyatu dengan sekitarnya, tanpa mesotel (kuliah anatomi dosen: adventitia bila tidak dilapisi peritoneum, mis. esofagus torakalis). Kesalahan yang sama ada di PPT aslab Afif.",
  "diskriminator": "mesotel = peritoneum = serosa.",
  "level": "hard"
 },
 {
  "n": 24,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Kelenjar esofagus terdapat di…",
  "opsi": [
   "Epitel permukaan",
   "Lamina propria dan menghasilkan HCl serta pepsinogen",
   "Serosa",
   "Tunica submucosa dan menghasilkan mukus",
   "Tunica muscularis"
  ],
  "kunciIndex": 3,
  "kunci": "Tunica submucosa dan menghasilkan mukus",
  "rationale": "Kuliah: esofagus T. submukosa jaringan ikat padat ireguler dengan kelenjar esofagus penghasil mukus. Preparat 'esofagus – kelenjar esofagus'.  —  **Diskriminator:** kelenjar di submukosa = ciri esofagus (dan duodenum lewat Brunner).",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: esofagus T. submukosa jaringan ikat padat ireguler dengan kelenjar esofagus penghasil mukus. Preparat 'esofagus – kelenjar esofagus'.",
  "diskriminator": "kelenjar di submukosa = ciri esofagus (dan duodenum lewat Brunner).",
  "level": "medium"
 },
 {
  "n": 25,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Susunan otot tunica muscularis esofagus menurut kuliah adalah…",
  "opsi": [
   "Seluruhnya polos dengan lapisan oblik di dalam",
   "Seluruhnya rangka sampai kardia",
   "2/3 proksimal rangka, 1/3 distal polos",
   "1/3 proksimal polos, 1/3 tengah campuran, 1/3 distal rangka",
   "1/3 proksimal rangka, 1/3 tengah campuran, 1/3 distal polos"
  ],
  "kunciIndex": 4,
  "kunci": "1/3 proksimal rangka, 1/3 tengah campuran, 1/3 distal polos",
  "rationale": "Kuliah: 1/3 proksimal otot rangka volunter; 1/3 tengah rangka dan polos; 1/3 distal otot polos. Tiga lapis oblik–sirkuler–longitudinal adalah milik gaster.",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: 1/3 proksimal otot rangka volunter; 1/3 tengah rangka dan polos; 1/3 distal otot polos. Tiga lapis oblik–sirkuler–longitudinal adalah milik gaster.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 26,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Kuliah histologi menulis lapisan terluar esofagus sebagai 'serosa: jaringan ikat longgar dengan mesotel'. Untuk esofagus torakalis, sebutan yang benar adalah…",
  "opsi": [
   "Lamina propria",
   "Muskularis mukosa",
   "Submukosa",
   "Adventitia",
   "Serosa"
  ],
  "kunciIndex": 3,
  "kunci": "Adventitia",
  "rationale": "**Catatan:** kuliah histologi menulis T. serosa untuk esofagus. Kuliah anatomi dosen menegaskan adventitia bila tidak dilapisi peritoneum, misalnya esofagus torakalis; hanya segmen abdominal yang pendek berserosa. Dua kuliah dosen bertentangan; yang sesuai anatomi adalah adventitia. PPT aslab Afif juga menulis adventitia untuk esofagus toraks.  —  **Diskriminator:** esofagus di mediastinum tidak berperitoneum → adventitia.",
  "grup": "Esofagus & Gaster",
  "bahas": "**Catatan:** kuliah histologi menulis T. serosa untuk esofagus. Kuliah anatomi dosen menegaskan adventitia bila tidak dilapisi peritoneum, misalnya esofagus torakalis; hanya segmen abdominal yang pendek berserosa. Dua kuliah dosen bertentangan; yang sesuai anatomi adalah adventitia. PPT aslab Afif juga menulis adventitia untuk esofagus toraks.",
  "diskriminator": "esofagus di mediastinum tidak berperitoneum → adventitia.",
  "level": "hard"
 },
 {
  "n": 27,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Tunica muscularis gaster tersusun atas…",
  "opsi": [
   "Dua lapis dengan tiga pita taenia di luar",
   "Tiga lapis: longitudinal dalam, sirkuler tengah, oblik luar",
   "Dua lapis: sirkuler dalam, longitudinal luar",
   "Tiga lapis: sirkuler dalam, oblik tengah, longitudinal luar",
   "Tiga lapis: oblik dalam, sirkuler tengah, longitudinal luar"
  ],
  "kunciIndex": 4,
  "kunci": "Tiga lapis: oblik dalam, sirkuler tengah, longitudinal luar",
  "rationale": "Kuliah: tunica muskularis gaster 3 lapis: oblik (dalam), sirkuler (tengah), longitudinal (luar); lapisan sirkuler menebal membentuk sfingter pilorus.  —  **Diskriminator:** lapisan oblik ekstra = khas lambung (mengaduk).",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: tunica muskularis gaster 3 lapis: oblik (dalam), sirkuler (tengah), longitudinal (luar); lapisan sirkuler menebal membentuk sfingter pilorus.",
  "diskriminator": "lapisan oblik ekstra = khas lambung (mengaduk).",
  "level": "medium"
 },
 {
  "n": 28,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Sfingter pilorus terbentuk dari penebalan lapisan…",
  "opsi": [
   "Longitudinal tunica muscularis",
   "Sirkuler tunica muscularis",
   "Oblik tunica muscularis",
   "Muskularis mukosa",
   "Submukosa"
  ],
  "kunciIndex": 1,
  "kunci": "Sirkuler tunica muscularis",
  "rationale": "Kuliah: lapisan sirkuler menebal membentuk sfingter pilorus di ujung pilorus.  —  **Diskriminator:** sfingter = cincin = otot sirkuler.",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: lapisan sirkuler menebal membentuk sfingter pilorus di ujung pilorus.",
  "diskriminator": "sfingter = cincin = otot sirkuler.",
  "level": "medium"
 },
 {
  "n": 29,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Sel mukosa permukaan kelenjar lambung menghasilkan…",
  "opsi": [
   "Gastrin",
   "Histamin",
   "HCl dan faktor intrinsik",
   "Mukus dan ion bikarbonat",
   "Pepsinogen dan lipase lambung"
  ],
  "kunciIndex": 3,
  "kunci": "Mukus dan ion bikarbonat",
  "rationale": "Kuliah: sel mukus permukaan (bermikrovili) → mukus dan HCO3−; sel mukus leher → mukus; sel parietal → HCl dan faktor intrinsik; chief → pepsinogen, lipase lambung.  —  **Diskriminator:** lapisan mukus + bikarbonat = barier mukosa.",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: sel mukus permukaan (bermikrovili) → mukus dan HCO3−; sel mukus leher → mukus; sel parietal → HCl dan faktor intrinsik; chief → pepsinogen, lipase lambung.",
  "diskriminator": "lapisan mukus + bikarbonat = barier mukosa.",
  "level": "easy"
 },
 {
  "n": 30,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Chief cell (sel zimogenik) menghasilkan…",
  "opsi": [
   "Serotonin",
   "Pepsinogen dan lipase lambung",
   "Gastrin",
   "Mukus dan bikarbonat",
   "HCl dan faktor intrinsik (sel oksintik pucat)"
  ],
  "kunciIndex": 1,
  "kunci": "Pepsinogen dan lipase lambung",
  "rationale": "Kuliah: chief cells/peptic/zymogenic cells → pepsinogen, gastric lipase.",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: chief cells/peptic/zymogenic cells → pepsinogen, gastric lipase.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 31,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Sel punca kelenjar lambung yang menjadi reservoir regenerasi terletak di…",
  "opsi": [
   "Leher (isthmus) kelenjar lambung",
   "Muskularis mukosa",
   "Dasar kelenjar lambung",
   "Permukaan foveola",
   "Lamina propria di antara kelenjar"
  ],
  "kunciIndex": 0,
  "kunci": "Leher (isthmus) kelenjar lambung",
  "rationale": "Kuliah: stem cells sebagai reservoir regeneratif terletak di leher kelenjar lambung (berbeda dengan usus halus, di kripte bagian bawah).  —  **Diskriminator:** lambung: leher (sel bermigrasi dua arah); usus: dasar kripte.",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: stem cells sebagai reservoir regeneratif terletak di leher kelenjar lambung (berbeda dengan usus halus, di kripte bagian bawah).",
  "diskriminator": "lambung: leher (sel bermigrasi dua arah); usus: dasar kripte.",
  "level": "medium"
 },
 {
  "n": 32,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Pada kelenjar fundus, sel parietal (pucat) dan chief cell (ungu gelap) tersebar dengan pola…",
  "opsi": [
   "Chief dominan atas, mukus dominan bawah",
   "Chief dominan atas–tengah, parietal dominan bawah",
   "Parietal dan chief tersebar merata",
   "Parietal dominan bawah, mukus dominan atas",
   "Parietal dominan atas–tengah, chief dominan bawah"
  ],
  "kunciIndex": 4,
  "kunci": "Parietal dominan atas–tengah, chief dominan bawah",
  "rationale": "Kuliah: sel parietal (oksintik, terpulas terang) mendominasi bagian atas dan tengah kelenjar fundus; chief (zimogenik, ungu gelap) mendominasi bagian bawah.  —  **Diskriminator:** preparat fundus: atas pink pucat (parietal), dasar ungu (chief).",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: sel parietal (oksintik, terpulas terang) mendominasi bagian atas dan tengah kelenjar fundus; chief (zimogenik, ungu gelap) mendominasi bagian bawah.",
  "diskriminator": "preparat fundus: atas pink pucat (parietal), dasar ungu (chief).",
  "level": "medium"
 },
 {
  "n": 33,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Kelenjar pilorus berbeda dari kelenjar fundus karena kelenjar pilorus…",
  "opsi": [
   "Tanpa pit, kelenjar di submukosa seperti Brunner",
   "Pit lebih dangkal, kelenjar bercabang dengan sel Paneth",
   "Pit lebih dalam, kelenjar bercabang penghasil mukus, gastrin, somatostatin",
   "Pit lebih dangkal, kelenjar lurus kaya sel parietal dan chief",
   "Pit lebih dalam, kelenjar lurus kaya sel parietal"
  ],
  "kunciIndex": 2,
  "kunci": "Pit lebih dalam, kelenjar bercabang penghasil mukus, gastrin, somatostatin",
  "rationale": "Kuliah: kelenjar pilorus tubular bercabang dengan gastric pit lebih dalam; selnya menghasilkan mukus, lisozim, gastrin, somatostatin. Gambar Netter: tidak ada chief atau sel parietal di mukosa antrum.  —  **Diskriminator:** pilorus: pit dalam, kelenjar pendek, mukus; fundus: pit dangkal, kelenjar panjang, parietal/chief.",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: kelenjar pilorus tubular bercabang dengan gastric pit lebih dalam; selnya menghasilkan mukus, lisozim, gastrin, somatostatin. Gambar Netter: tidak ada chief atau sel parietal di mukosa antrum.",
  "diskriminator": "pilorus: pit dalam, kelenjar pendek, mukus; fundus: pit dangkal, kelenjar panjang, parietal/chief.",
  "level": "hard"
 },
 {
  "n": 34,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Pembentukan HCl di sel parietal diawali oleh enzim…",
  "opsi": [
   "Pepsin yang mengaktifkan pompa proton",
   "Lisozim",
   "Karbonik anhidrase",
   "H+/K+-ATPase",
   "Na+/K+-ATPase"
  ],
  "kunciIndex": 2,
  "kunci": "Karbonik anhidrase",
  "rationale": "Kuliah sintesis HCl: karbonik anhidrase CO2 → H2CO3 → HCO3− + H+; H+ dipompa aktif ke lumen lewat H+/K+ pump ditukar K+ masuk sel; dirangsang gastrin dan histamin (reseptor H2).",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah sintesis HCl: karbonik anhidrase CO2 → H2CO3 → HCO3− + H+; H+ dipompa aktif ke lumen lewat H+/K+ pump ditukar K+ masuk sel; dirangsang gastrin dan histamin (reseptor H2).",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 35,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Omeprazol menurunkan sekresi asam dengan cara…",
  "opsi": [
   "Menetralkan asam lumen",
   "Memblok reseptor gastrin",
   "Menghambat karbonik anhidrase",
   "Menghambat pompa H+/K+",
   "Memblok reseptor H2"
  ],
  "kunciIndex": 3,
  "kunci": "Menghambat pompa H+/K+",
  "rationale": "Kuliah: proton pump inhibitor (omeprazol) menghambat pompa H+/K+; H2 blocker (simetidin, ranitidin) memblok reseptor H2.",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: proton pump inhibitor (omeprazol) menghambat pompa H+/K+; H2 blocker (simetidin, ranitidin) memblok reseptor H2.",
  "diskriminator": "",
  "level": "hard"
 },
 {
  "n": 36,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Sel G mensekresi gastrin sebagai respons terhadap…",
  "opsi": [
   "Distensi lambung, protein, dan GRP saat stimulasi vagus",
   "Puasa dan siklus interdigestif",
   "Asam lambung yang masuk duodenum",
   "Lemak, asam lemak, dan monogliserida di duodenum",
   "Glukosa darah rendah dan stres"
  ],
  "kunciIndex": 0,
  "kunci": "Distensi lambung, protein, dan GRP saat stimulasi vagus",
  "rationale": "Kuliah: sel G mensekresi gastrin saat distensi lambung, makanan berprotein, pelepasan gastrin releasing peptide (GRP) saat stimulasi n. vagus. **Catatan:** slide menulis GRP dilepas 'saraf simpatis'; GRP berasal dari serabut vagal (parasimpatis), sesuai frasa 'during vagus nerve stimulation' pada slide yang sama.",
  "grup": "Sel Enteroendokrin",
  "bahas": "Kuliah: sel G mensekresi gastrin saat distensi lambung, makanan berprotein, pelepasan gastrin releasing peptide (GRP) saat stimulasi n. vagus. **Catatan:** slide menulis GRP dilepas 'saraf simpatis'; GRP berasal dari serabut vagal (parasimpatis), sesuai frasa 'during vagus nerve stimulation' pada slide yang sama.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 37,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Efek utama gastrin menurut kuliah histologi adalah…",
  "opsi": [
   "Mengontraksikan kandung empedu dan menghambat lambung",
   "Menghambat asam lambung dan pengosongan",
   "Merangsang asam lambung dan pertumbuhan mukosa",
   "Merangsang bikarbonat pankreas dan menghambat motilitas",
   "Memicu MMC dan motilitas saat puasa"
  ],
  "kunciIndex": 2,
  "kunci": "Merangsang asam lambung dan pertumbuhan mukosa",
  "rationale": "Kuliah: efek utama gastrin = stimulasi sekresi asam lambung dan pertumbuhan mukosa lambung.",
  "grup": "Sel Enteroendokrin",
  "bahas": "Kuliah: efek utama gastrin = stimulasi sekresi asam lambung dan pertumbuhan mukosa lambung.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 38,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Sel S mensekresi sekretin sebagai respons terhadap…",
  "opsi": [
   "Puasa dan siklus interdigestif",
   "Distensi lambung oleh bolus",
   "Getah lambung asam masuk duodenum",
   "Lemak dan asam lemak di jejunum",
   "Lemak, asam lemak, dan monogliserida di jejunum"
  ],
  "kunciIndex": 2,
  "kunci": "Getah lambung asam masuk duodenum",
  "rationale": "Kuliah: sel S di mukosa duodenum mensekresi sekretin saat getah lambung masuk duodenum; sekretin terutama meningkatkan bikarbonat pankreas untuk menaikkan pH; efeknya pada motilitas lemah.  —  **Diskriminator:** asam → S → sekretin → bikarbonat.",
  "grup": "Sel Enteroendokrin",
  "bahas": "Kuliah: sel S di mukosa duodenum mensekresi sekretin saat getah lambung masuk duodenum; sekretin terutama meningkatkan bikarbonat pankreas untuk menaikkan pH; efeknya pada motilitas lemah.",
  "diskriminator": "asam → S → sekretin → bikarbonat.",
  "level": "medium"
 },
 {
  "n": 39,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Sel K mensekresi…",
  "opsi": [
   "Kolesistokinin",
   "Gastrin",
   "Sekretin",
   "Motilin",
   "GIP"
  ],
  "kunciIndex": 4,
  "kunci": "GIP",
  "rationale": "Kuliah: GIP disekresi sel K mukosa usus atas sebagai respons asam lemak dan asam amino (sedikit karbohidrat); menurunkan peristaltik lambung sehingga pengosongan melambat.",
  "grup": "Sel Enteroendokrin",
  "bahas": "Kuliah: GIP disekresi sel K mukosa usus atas sebagai respons asam lemak dan asam amino (sedikit karbohidrat); menurunkan peristaltik lambung sehingga pengosongan melambat.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 40,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Motilin disekresi sel Mo duodenum atas…",
  "opsi": [
   "Saat ada asam; merangsang bikarbonat pankreas",
   "Saat ada lemak; mengontraksikan kandung empedu",
   "Saat makan; mencampur makanan setiap ±90 menit",
   "Saat makan; merangsang sekresi asam lambung",
   "Saat puasa; memicu kompleks mioelektrik interdigestif tiap ±90 menit"
  ],
  "kunciIndex": 4,
  "kunci": "Saat puasa; memicu kompleks mioelektrik interdigestif tiap ±90 menit",
  "rationale": "Kuliah: sel Mo di duodenum atas mensekresi motilin saat puasa; meningkatkan motilitas; disekresi siklik memicu gelombang interdigestive myoelectric complex sepanjang lambung dan usus halus tiap 90 menit; dihambat saat makan.  —  **Diskriminator:** motilin = puasa = MMC.",
  "grup": "Sel Enteroendokrin",
  "bahas": "Kuliah: sel Mo di duodenum atas mensekresi motilin saat puasa; meningkatkan motilitas; disekresi siklik memicu gelombang interdigestive myoelectric complex sepanjang lambung dan usus halus tiap 90 menit; dihambat saat makan.",
  "diskriminator": "motilin = puasa = MMC.",
  "level": "medium"
 },
 {
  "n": 41,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Sel I mensekresi kolesistokinin sebagai respons terhadap…",
  "opsi": [
   "Puasa dan siklus interdigestif",
   "Distensi lambung dan protein",
   "Glukosa di duodenum",
   "Lemak, asam lemak, monogliserida di duodenum–jejunum",
   "Asam lambung yang masuk duodenum dari pilorus saat makan"
  ],
  "kunciIndex": 3,
  "kunci": "Lemak, asam lemak, monogliserida di duodenum–jejunum",
  "rationale": "Kuliah: sel I di mukosa duodenum dan jejunum mensekresi CCK sebagai respons lemak, asam lemak, monogliserida; CCK mengontraksikan kandung empedu dan menghambat kontraksi lambung untuk mengoptimalkan pencernaan lemak.  —  **Diskriminator:** lemak → I → CCK → empedu keluar.",
  "grup": "Sel Enteroendokrin",
  "bahas": "Kuliah: sel I di mukosa duodenum dan jejunum mensekresi CCK sebagai respons lemak, asam lemak, monogliserida; CCK mengontraksikan kandung empedu dan menghambat kontraksi lambung untuk mengoptimalkan pencernaan lemak.",
  "diskriminator": "lemak → I → CCK → empedu keluar.",
  "level": "medium"
 },
 {
  "n": 42,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Sel enterokromafin (EC) di lambung menghasilkan…",
  "opsi": [
   "Gastrin",
   "Serotonin",
   "Pepsinogen",
   "Histamin",
   "HCl"
  ],
  "kunciIndex": 1,
  "kunci": "Serotonin",
  "rationale": "Kuliah: neuroendokrin lambung: enterochromaffin cells → serotonin; enterochromaffin-like cells → histamin; gastrin cells → gastrin.  —  **Diskriminator:** EC = serotonin; ECL = histamin.",
  "grup": "Sel Enteroendokrin",
  "bahas": "Kuliah: neuroendokrin lambung: enterochromaffin cells → serotonin; enterochromaffin-like cells → histamin; gastrin cells → gastrin.",
  "diskriminator": "EC = serotonin; ECL = histamin.",
  "level": "medium"
 },
 {
  "n": 43,
  "modul": "Histologi · Usus Halus",
  "q": "Plika sirkularis (katup Kerckring) dibentuk oleh…",
  "opsi": [
   "Submukosa dan serosa",
   "Tunica mucosa saja, tanpa ikut sertanya submukosa",
   "Mukosa dan muskularis",
   "Tunica muscularis",
   "Tunica mucosa dan submucosa"
  ],
  "kunciIndex": 4,
  "kunci": "Tunica mucosa dan submucosa",
  "rationale": "Kuliah: di jejunum tunica mucosa dan submucosa membentuk lipatan semilunar/sirkuler/spiral = plika sirkularis (Kerckring); vili dibentuk mukosa dan lamina propria.  —  **Diskriminator:** plika = mukosa + submukosa; vili = mukosa saja (berinti lamina propria).",
  "grup": "Usus Halus",
  "bahas": "Kuliah: di jejunum tunica mucosa dan submucosa membentuk lipatan semilunar/sirkuler/spiral = plika sirkularis (Kerckring); vili dibentuk mukosa dan lamina propria.",
  "diskriminator": "plika = mukosa + submukosa; vili = mukosa saja (berinti lamina propria).",
  "level": "medium"
 },
 {
  "n": 44,
  "modul": "Histologi · Usus Halus",
  "q": "Vili intestinalis dibentuk oleh…",
  "opsi": [
   "Submukosa dan muskularis",
   "Epitel saja tanpa jaringan ikat",
   "Mukosa dan submukosa (seperti plika sirkularis)",
   "Muskularis mukosa saja",
   "Epitel mukosa dan lamina propria"
  ],
  "kunciIndex": 4,
  "kunci": "Epitel mukosa dan lamina propria",
  "rationale": "Kuliah: tunica mucosa dan lamina propria membentuk tonjolan ke lumen = vili intestinalis untuk absorpsi.",
  "grup": "Usus Halus",
  "bahas": "Kuliah: tunica mucosa dan lamina propria membentuk tonjolan ke lumen = vili intestinalis untuk absorpsi.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 45,
  "modul": "Histologi · Usus Halus",
  "q": "Pembaruan epitel mukosa usus halus terjadi dengan cara…",
  "opsi": [
   "Tidak ada pembaruan; sel epitel bertahan seumur hidup",
   "Mitosis di dasar kripte, sel bermigrasi ke puncak vili",
   "Mitosis di puncak vili, sel bermigrasi ke dasar kripte",
   "Mitosis di submukosa, sel bermigrasi ke epitel",
   "Mitosis di leher kelenjar, sel bermigrasi dua arah"
  ],
  "kunciIndex": 1,
  "kunci": "Mitosis di dasar kripte, sel bermigrasi ke puncak vili",
  "rationale": "Kuliah: sel epitel mukosa diganti terus-menerus oleh mitosis di ujung terminal kelenjar dan migrasi sel baru ke atas.",
  "grup": "Usus Halus",
  "bahas": "Kuliah: sel epitel mukosa diganti terus-menerus oleh mitosis di ujung terminal kelenjar dan migrasi sel baru ke atas.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 46,
  "modul": "Histologi · Usus Halus",
  "q": "Kelenjar Brunner bermuara ke…",
  "opsi": [
   "Kripte Lieberkühn",
   "Lumen langsung melalui vili",
   "Ductus choledochus",
   "Kelenjar lambung",
   "Ductus pancreaticus"
  ],
  "kunciIndex": 0,
  "kunci": "Kripte Lieberkühn",
  "rationale": "Kuliah duodenum: epitel kolumner membentuk vili dan kripte Lieberkühn; kelenjar Brunner bermuara ke kripte Lieberkühn.",
  "grup": "Usus Halus",
  "bahas": "Kuliah duodenum: epitel kolumner membentuk vili dan kripte Lieberkühn; kelenjar Brunner bermuara ke kripte Lieberkühn.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 47,
  "modul": "Histologi · Usus Halus",
  "q": "Tabel perbandingan kuliah: duodenum, jejunum, ileum dibedakan oleh…",
  "opsi": [
   "Duodenum Brunner−/Peyer+; jejunum −/−; ileum Brunner+/Peyer−",
   "Duodenum Brunner+/Peyer−; jejunum −/+; ileum Brunner−/Peyer+",
   "Duodenum Brunner+/Peyer−; jejunum −/−; ileum Brunner−/Peyer+",
   "Duodenum Brunner+/Peyer+; jejunum −/−; ileum Brunner−/Peyer+",
   "Duodenum Brunner+/Peyer−; jejunum +/−; ileum Brunner−/Peyer+"
  ],
  "kunciIndex": 2,
  "kunci": "Duodenum Brunner+/Peyer−; jejunum −/−; ileum Brunner−/Peyer+",
  "rationale": "Kuliah structure comparation: duodenum Brunner +, Peyer −; jejunum Brunner −, Peyer −; ileum Brunner −, Peyer +.  —  **Diskriminator:** jejunum = 'yang tidak punya apa-apa' → identifikasi dengan menyingkirkan.",
  "grup": "Usus Halus",
  "bahas": "Kuliah structure comparation: duodenum Brunner +, Peyer −; jejunum Brunner −, Peyer −; ileum Brunner −, Peyer +.",
  "diskriminator": "jejunum = 'yang tidak punya apa-apa' → identifikasi dengan menyingkirkan.",
  "level": "hard"
 },
 {
  "n": 48,
  "modul": "Histologi · Usus Halus",
  "q": "Preparat usus dengan vili, tanpa kelenjar di submukosa, dan tanpa plak Peyer paling mungkin adalah…",
  "opsi": [
   "Appendix",
   "Ileum",
   "Kolon",
   "Jejunum",
   "Duodenum"
  ],
  "kunciIndex": 3,
  "kunci": "Jejunum",
  "rationale": "Tabel kuliah: jejunum Brunner (−) dan plak Peyer (−). Ada vili → usus halus; tanpa Brunner → bukan duodenum; tanpa Peyer → bukan ileum.  —  **Diskriminator:** eliminasi tiga ciri.",
  "grup": "Usus Halus",
  "bahas": "Tabel kuliah: jejunum Brunner (−) dan plak Peyer (−). Ada vili → usus halus; tanpa Brunner → bukan duodenum; tanpa Peyer → bukan ileum.",
  "diskriminator": "eliminasi tiga ciri.",
  "level": "hard"
 },
 {
  "n": 49,
  "modul": "Histologi · Usus Halus",
  "q": "Sel epitel yang menyusun vili jejunum dan ileum menurut kuliah adalah…",
  "opsi": [
   "Sel skuamosa, sel goblet, sel M",
   "Enterosit, sel parietal, sel chief, dan sel G seperti kelenjar lambung",
   "Enterosit bermikrovili, sel goblet, sel Paneth",
   "Enterosit, sel serous, sel mioepitel",
   "Sel mukus permukaan, sel G, sel D"
  ],
  "kunciIndex": 2,
  "kunci": "Enterosit bermikrovili, sel goblet, sel Paneth",
  "rationale": "Kuliah: epitel jejunum dan ileum = enterosit bermikrovili, sel goblet, sel Paneth.",
  "grup": "Usus Halus",
  "bahas": "Kuliah: epitel jejunum dan ileum = enterosit bermikrovili, sel goblet, sel Paneth.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 50,
  "modul": "Histologi · Usus Halus",
  "q": "Pada jejunum, limfosit menurut kuliah terletak…",
  "opsi": [
   "Di bawah sel M dalam folikel besar bercentrum germinativum",
   "Di tunica serosa bersama mesotel",
   "Di antara sel epitel di bawah tight junction, dengan sel plasma IgA",
   "Berkelompok membentuk plak Peyer di submukosa",
   "Di dalam kelenjar Brunner submukosa"
  ],
  "kunciIndex": 2,
  "kunci": "Di antara sel epitel di bawah tight junction, dengan sel plasma IgA",
  "rationale": "Kuliah GALT: jejunum — limfosit di antara sel epitel di bawah tight junction, ada makrofag dan sel plasma penghasil IgA; ileum — limfosit berkelompok di bawah sel M.  —  **Diskriminator:** jejunum: limfosit intraepitel tersebar; ileum: agregat (Peyer) di bawah sel M.",
  "grup": "Usus Halus",
  "bahas": "Kuliah GALT: jejunum — limfosit di antara sel epitel di bawah tight junction, ada makrofag dan sel plasma penghasil IgA; ileum — limfosit berkelompok di bawah sel M.",
  "diskriminator": "jejunum: limfosit intraepitel tersebar; ileum: agregat (Peyer) di bawah sel M.",
  "level": "hard"
 },
 {
  "n": 51,
  "modul": "Histologi · Usus Halus",
  "q": "Sel M (microfold) pada ileum berfungsi…",
  "opsi": [
   "Menyerap lemak dan membentuk kilomikron",
   "Menyajikan bahan asing kepada limfosit di bawahnya",
   "Menghasilkan IgA dan menyekresikannya langsung ke lumen ileum",
   "Mensekresi mukus pelindung",
   "Menghasilkan IgA yang disekresi ke lumen"
  ],
  "kunciIndex": 1,
  "kunci": "Menyajikan bahan asing kepada limfosit di bawahnya",
  "rationale": "Kuliah: ileum — limfosit berkelompok di bawah sel M; sel M mempresentasikan substansi asing kepada limfosit di bawahnya.",
  "grup": "Usus Halus",
  "bahas": "Kuliah: ileum — limfosit berkelompok di bawah sel M; sel M mempresentasikan substansi asing kepada limfosit di bawahnya.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 52,
  "modul": "Histologi · Usus Halus",
  "q": "Plak Peyer menurut struktur baku merupakan ciri khas…",
  "opsi": [
   "Ileum",
   "Duodenum",
   "Esofagus",
   "Kolon",
   "Jejunum"
  ],
  "kunciIndex": 0,
  "kunci": "Ileum",
  "rationale": "Tabel kuliah: ileum plak Peyer (+). **Catatan:** bagian lain kuliah menulis plak Peyer makin dominan 'especially in the large intestine' dan menyebut agregasi limfoid di lamina propria kolon sebagai plak Peyer (bahkan preparat 'INTESTINUM CRASSUM – PLAQUE PEYER'S'). Kolon memiliki nodulus limfoid soliter, bukan plak Peyer; untuk soal identifikasi, plak Peyer = ileum.  —  **Diskriminator:** plak Peyer = ileum (tabel dosen sendiri).",
  "grup": "Usus Halus",
  "bahas": "Tabel kuliah: ileum plak Peyer (+). **Catatan:** bagian lain kuliah menulis plak Peyer makin dominan 'especially in the large intestine' dan menyebut agregasi limfoid di lamina propria kolon sebagai plak Peyer (bahkan preparat 'INTESTINUM CRASSUM – PLAQUE PEYER'S'). Kolon memiliki nodulus limfoid soliter, bukan plak Peyer; untuk soal identifikasi, plak Peyer = ileum.",
  "diskriminator": "plak Peyer = ileum (tabel dosen sendiri).",
  "level": "hard"
 },
 {
  "n": 53,
  "modul": "Histologi · Appendix, Kolon, Anus",
  "q": "Struktur appendix secara mikroskopis menyerupai…",
  "opsi": [
   "Ileum, dengan vili dan plak Peyer di lamina propria",
   "Kolon, dengan folikel limfoid di mukosa–submukosa",
   "Lambung, dengan kelenjar pilorus",
   "Duodenum, dengan kelenjar Brunner",
   "Jejunum, dengan vili tinggi dan sel Paneth"
  ],
  "kunciIndex": 1,
  "kunci": "Kolon, dengan folikel limfoid di mukosa–submukosa",
  "rationale": "Kuliah: appendix menyerupai kolon; mukosa dan submukosa dicirikan jaringan limfoid dengan folikel bercentrum germinativum; komponen GALT.  —  **Diskriminator:** kolon kecil penuh folikel limfoid = appendix.",
  "grup": "Appendix, Kolon, Anus",
  "bahas": "Kuliah: appendix menyerupai kolon; mukosa dan submukosa dicirikan jaringan limfoid dengan folikel bercentrum germinativum; komponen GALT.",
  "diskriminator": "kolon kecil penuh folikel limfoid = appendix.",
  "level": "medium"
 },
 {
  "n": 54,
  "modul": "Histologi · Appendix, Kolon, Anus",
  "q": "Struktur yang TIDAK ditemukan pada intestinum crassum adalah…",
  "opsi": [
   "Plika sirkularis dan vili",
   "Kripte Lieberkühn lurus",
   "Sel goblet dan kripte",
   "Taenia coli",
   "Sel absorptif bermikrovili"
  ],
  "kunciIndex": 0,
  "kunci": "Plika sirkularis dan vili",
  "rationale": "Kuliah: struktur plika sirkularis dan vili intestinalis tidak ditemukan di usus besar; mukosa kolumner absorptif, sel goblet, sedikit sel enteroendokrin; muskularis luar membentuk 3 berkas taenia coli.  —  **Diskriminator:** permukaan kolon rata, kripte lurus tanpa cabang.",
  "grup": "Appendix, Kolon, Anus",
  "bahas": "Kuliah: struktur plika sirkularis dan vili intestinalis tidak ditemukan di usus besar; mukosa kolumner absorptif, sel goblet, sedikit sel enteroendokrin; muskularis luar membentuk 3 berkas taenia coli.",
  "diskriminator": "permukaan kolon rata, kripte lurus tanpa cabang.",
  "level": "medium"
 },
 {
  "n": 55,
  "modul": "Histologi · Appendix, Kolon, Anus",
  "q": "Taenia coli adalah…",
  "opsi": [
   "Tiga agregat limfoid di lamina propria kolon",
   "Tiga berkas otot longitudinal lapisan luar tunica muscularis kolon",
   "Tiga berkas otot sirkuler lapisan dalam tunica muscularis kolon yang menebal",
   "Tiga lipatan mukosa memanjang di rektum",
   "Penebalan muskularis mukosa di sepanjang kolon"
  ],
  "kunciIndex": 1,
  "kunci": "Tiga berkas otot longitudinal lapisan luar tunica muscularis kolon",
  "rationale": "Kuliah: tunica muscularis kolon dua lapis, lapisan luar membentuk 3 berkas otot longitudinal = taenia coli.",
  "grup": "Appendix, Kolon, Anus",
  "bahas": "Kuliah: tunica muscularis kolon dua lapis, lapisan luar membentuk 3 berkas otot longitudinal = taenia coli.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 56,
  "modul": "Histologi · Appendix, Kolon, Anus",
  "q": "Lipatan mukosa rektum di atas anus disebut…",
  "opsi": [
   "Haustra rektum",
   "Rugae rektum",
   "Plika sirkularis Kerckring",
   "Plika transversa Houston",
   "Kolumna rektal Morgagni"
  ],
  "kunciIndex": 4,
  "kunci": "Kolumna rektal Morgagni",
  "rationale": "Kuliah: di area rektal tepat di atas anus mukosa membentuk lipatan = rectal columns of Morgagni.",
  "grup": "Appendix, Kolon, Anus",
  "bahas": "Kuliah: di area rektal tepat di atas anus mukosa membentuk lipatan = rectal columns of Morgagni.",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 57,
  "modul": "Histologi · Appendix, Kolon, Anus",
  "q": "Perubahan epitel pada anus menurut kuliah adalah…",
  "opsi": [
   "Kolumner kaya goblet → skuamosa berlapis tidak berkeratin saja",
   "Kuboid berlapis → kolumner bervili",
   "Skuamosa berlapis tidak berkeratin → kulit berkeratin berkelenjar",
   "Skuamosa berkeratin → kolumner kaya goblet",
   "Transisional → skuamosa berkeratin tanpa kelenjar"
  ],
  "kunciIndex": 2,
  "kunci": "Skuamosa berlapis tidak berkeratin → kulit berkeratin berkelenjar",
  "rationale": "Kuliah: mukosa anal skuamosa berlapis tidak berkeratin, kemudian beralih ke kulit dengan epitel skuamosa berlapis berkeratin dengan kelenjar sudorifera dan sebasea.",
  "grup": "Appendix, Kolon, Anus",
  "bahas": "Kuliah: mukosa anal skuamosa berlapis tidak berkeratin, kemudian beralih ke kulit dengan epitel skuamosa berlapis berkeratin dengan kelenjar sudorifera dan sebasea.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 58,
  "modul": "Histologi · Appendix, Kolon, Anus",
  "q": "Kelenjar sirkumanal pada lamina propria bermuara ke…",
  "opsi": [
   "Kulit perianal berkeratin",
   "Kolon sigmoid",
   "Appendix",
   "Recto-anal junction",
   "Kolumna Morgagni bagian atas"
  ],
  "kunciIndex": 3,
  "kunci": "Recto-anal junction",
  "rationale": "Kuliah: kelenjar sirkumanal lamina propria (sel absorptif dan goblet) bermuara ke regio recto-anal junction.",
  "grup": "Appendix, Kolon, Anus",
  "bahas": "Kuliah: kelenjar sirkumanal lamina propria (sel absorptif dan goblet) bermuara ke regio recto-anal junction.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 59,
  "modul": "Histologi · Inervasi, Kontraksi, GALT",
  "q": "Plexus myentericus Auerbach mengatur kontraksi sepanjang saluran cerna dengan…",
  "opsi": [
   "Inhibisi serentak seluruh segmen",
   "Inhibisi di proksimal dan eksitasi di distal",
   "Eksitasi di segmen proksimal dan inhibisi di segmen distal",
   "Eksitasi serentak seluruh segmen",
   "Inhibisi di segmen proksimal dan eksitasi di segmen distal bolus"
  ],
  "kunciIndex": 2,
  "kunci": "Eksitasi di segmen proksimal dan inhibisi di segmen distal",
  "rationale": "Kuliah: Meissner mengatur sekresi dan absorpsi di segmen lokal; Auerbach mengatur kontraksi sepanjang saluran melalui eksitasi di segmen proksimal dan inhibisi di segmen distal (dasar peristaltik).  —  **Diskriminator:** kontraksi di belakang bolus, relaksasi di depan.",
  "grup": "Inervasi, Kontraksi, GALT",
  "bahas": "Kuliah: Meissner mengatur sekresi dan absorpsi di segmen lokal; Auerbach mengatur kontraksi sepanjang saluran melalui eksitasi di segmen proksimal dan inhibisi di segmen distal (dasar peristaltik).",
  "diskriminator": "kontraksi di belakang bolus, relaksasi di depan.",
  "level": "medium"
 },
 {
  "n": 60,
  "modul": "Histologi · Inervasi, Kontraksi, GALT",
  "q": "Sel yang terus-menerus membangkitkan 'slow waves' pada otot polos saluran cerna adalah…",
  "opsi": [
   "Sel enterokromafin penghasil serotonin",
   "Sel M",
   "Sel chief",
   "Sel Paneth",
   "Sel interstisial Cajal"
  ],
  "kunciIndex": 4,
  "kunci": "Sel interstisial Cajal",
  "rationale": "Kuliah: Cajal cell interstitial generates slow waves continuously; frekuensi kontraksi normal 3–12 kali/menit.  —  **Diskriminator:** Cajal = pacemaker GIT.",
  "grup": "Inervasi, Kontraksi, GALT",
  "bahas": "Kuliah: Cajal cell interstitial generates slow waves continuously; frekuensi kontraksi normal 3–12 kali/menit.",
  "diskriminator": "Cajal = pacemaker GIT.",
  "level": "easy"
 },
 {
  "n": 61,
  "modul": "Histologi · Inervasi, Kontraksi, GALT",
  "q": "Faktor yang menyebabkan hiperpolarisasi otot polos GIT sehingga frekuensi peristaltik turun adalah…",
  "opsi": [
   "Norepinefrin dan epinefrin simpatis",
   "Hormon GI perangsang",
   "Asetilkolin dari ujung saraf parasimpatis vagus",
   "Regangan otot oleh bolus",
   "Asetilkolin parasimpatis"
  ],
  "kunciIndex": 0,
  "kunci": "Norepinefrin dan epinefrin simpatis",
  "rationale": "Kuliah: depolarisasi oleh regangan bolus, ACh parasimpatis, hormon GI; hiperpolarisasi oleh norepinefrin dan epinefrin dari ujung saraf simpatis → peristaltik menurun.  —  **Diskriminator:** simpatis = hiperpolarisasi = otot sulit tereksitasi.",
  "grup": "Inervasi, Kontraksi, GALT",
  "bahas": "Kuliah: depolarisasi oleh regangan bolus, ACh parasimpatis, hormon GI; hiperpolarisasi oleh norepinefrin dan epinefrin dari ujung saraf simpatis → peristaltik menurun.",
  "diskriminator": "simpatis = hiperpolarisasi = otot sulit tereksitasi.",
  "level": "hard"
 },
 {
  "n": 62,
  "modul": "Histologi · Inervasi, Kontraksi, GALT",
  "q": "Frekuensi kontraksi saluran cerna pada keadaan normal menurut kuliah histologi adalah…",
  "opsi": [
   "1 kali per jam",
   "3–12 kali per menit",
   "25 kali per detik",
   "0,1 kali per menit",
   "60–100 kali per menit"
  ],
  "kunciIndex": 1,
  "kunci": "3–12 kali per menit",
  "rationale": "Kuliah: dalam keadaan normal frekuensi kontraksi 3–12 kali/menit (lambung ±3/menit, duodenum lebih cepat).",
  "grup": "Inervasi, Kontraksi, GALT",
  "bahas": "Kuliah: dalam keadaan normal frekuensi kontraksi 3–12 kali/menit (lambung ±3/menit, duodenum lebih cepat).",
  "diskriminator": "",
  "level": "easy"
 },
 {
  "n": 63,
  "modul": "Histologi · Inervasi, Kontraksi, GALT",
  "q": "GALT (Gut Associated Lymphoid Tissue) pada kuliah diwakili oleh…",
  "opsi": [
   "Sel parietal dan chief",
   "Plak Peyer dan appendix",
   "Kelenjar Brunner dan kelenjar fundus",
   "Kelenjar von Ebner dan Weber",
   "Taenia coli dan haustra"
  ],
  "kunciIndex": 1,
  "kunci": "Plak Peyer dan appendix",
  "rationale": "Kuliah GALT: agregasi limfosit pada mukosa saluran cerna — plak Peyer, appendix; berperan imunosurveilans.",
  "grup": "Inervasi, Kontraksi, GALT",
  "bahas": "Kuliah GALT: agregasi limfosit pada mukosa saluran cerna — plak Peyer, appendix; berperan imunosurveilans.",
  "diskriminator": "",
  "level": "medium"
 },
 {
  "n": 64,
  "modul": "Histologi · Lidah",
  "q": "Pernyataan yang benar mengenai gambaran histologis lingua adalah…",
  "opsi": [
   "Permukaan dorsal dilapisi epitel skuamosa berlapis tanpa keratin",
   "Dua pertiga posterior permukaan dorsalnya dipenuhi papila pengecap",
   "Tersusun atas tiga lapis otot polos yang bersilangan tegak lurus",
   "Sepertiga anterior mengandung limfonodus berupa tonsila lingualis",
   "Tunica mucosa terutama tersusun atas jaringan lemak subkutan"
  ],
  "kunciIndex": 0,
  "kunci": "Permukaan dorsal dilapisi epitel skuamosa berlapis tanpa keratin",
  "rationale": "**[UB asli · UB 1.3 #3]** Kuliah: permukaan dorsal lidah 2/3 anterior dilapisi epitel skuamosa berlapis tidak berkeratin yang bersama lamina propria membentuk papila; 1/3 posterior berisi tonsila lingualis (jaringan limfoid). Otot lidah = tiga lapis otot RANGKA yang bersilangan tegak lurus, bukan otot polos. Pengecoh tentang papila dan limfoid membalik letaknya (papila di anterior, limfoid di posterior). **Catatan:** Junqueira menyebut epitel papila filiformis berkeratin tipis; kuliah dan kunci kating menulis tidak berkeratin, dipakai versi kuliah.  —  **Diskriminator:** lidah: papila = 2/3 anterior, tonsila = 1/3 posterior; ototnya rangka.",
  "grup": "Lidah",
  "bahas": "**[UB asli · UB 1.3 #3]** Kuliah: permukaan dorsal lidah 2/3 anterior dilapisi epitel skuamosa berlapis tidak berkeratin yang bersama lamina propria membentuk papila; 1/3 posterior berisi tonsila lingualis (jaringan limfoid). Otot lidah = tiga lapis otot RANGKA yang bersilangan tegak lurus, bukan otot polos. Pengecoh tentang papila dan limfoid membalik letaknya (papila di anterior, limfoid di posterior). **Catatan:** Junqueira menyebut epitel papila filiformis berkeratin tipis; kuliah dan kunci kating menulis tidak berkeratin, dipakai versi kuliah.",
  "diskriminator": "lidah: papila = 2/3 anterior, tonsila = 1/3 posterior; ototnya rangka.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #3"
 },
 {
  "n": 65,
  "modul": "Histologi · Lidah",
  "q": "Seorang pria 35 tahun dengan kelumpuhan n. facialis perifer (Bell's palsy) mengeluh rasa makanan di ujung lidah berkurang. Kuncup kecap yang kehilangan persarafan aferennya terutama terletak pada…",
  "opsi": [
   "Papila fungiformis di 2/3 anterior lidah",
   "Papila sirkumvalata di depan sulcus terminalis",
   "Papila filiformis di seluruh 2/3 anterior lidah",
   "Kripte tonsila lingualis di 1/3 posterior lidah",
   "Kelenjar von Ebner di dasar papila sirkumvalata"
  ],
  "kunciIndex": 0,
  "kunci": "Papila fungiformis di 2/3 anterior lidah",
  "rationale": "Kuliah: kuncup kecap terletak pada papila fungiformis (2/3 anterior) dan dinding papila sirkumvalata, berhubungan dengan serabut saraf aferen; papila filiformis tidak mempunyai kuncup kecap. Bagan slide taste bud: aferen kecap berjalan lewat n. VII, IX, dan X ke nucleus tractus solitarius. Literatur: kecap 2/3 anterior dibawa chorda tympani (n. VII), papila sirkumvalata dan 1/3 posterior oleh n. IX. Lesi n. VII menghilangkan kecap papila fungiformis. Kelenjar von Ebner menghasilkan sekret serous, bukan reseptor.  —  **Diskriminator:** kecap 2/3 anterior = n. VII (fungiformis); sirkumvalata = n. IX; filiformis = mekanis tanpa kecap.",
  "grup": "Lidah",
  "bahas": "Kuliah: kuncup kecap terletak pada papila fungiformis (2/3 anterior) dan dinding papila sirkumvalata, berhubungan dengan serabut saraf aferen; papila filiformis tidak mempunyai kuncup kecap. Bagan slide taste bud: aferen kecap berjalan lewat n. VII, IX, dan X ke nucleus tractus solitarius. Literatur: kecap 2/3 anterior dibawa chorda tympani (n. VII), papila sirkumvalata dan 1/3 posterior oleh n. IX. Lesi n. VII menghilangkan kecap papila fungiformis. Kelenjar von Ebner menghasilkan sekret serous, bukan reseptor.",
  "diskriminator": "kecap 2/3 anterior = n. VII (fungiformis); sirkumvalata = n. IX; filiformis = mekanis tanpa kecap.",
  "level": "hard"
 },
 {
  "n": 66,
  "modul": "Histologi · Struktur Umum Tractus",
  "q": "Pada gangguan lambung dengan sel epitel permukaan yang hilang dan produksi mukus yang berkurang, lapisan yang bermasalah adalah…",
  "opsi": [
   "Tunica mucosa",
   "Tunica adventitia",
   "Tunica muscularis",
   "Tunica submucosa",
   "Tunica serosa"
  ],
  "kunciIndex": 0,
  "kunci": "Tunica mucosa",
  "rationale": "**[UB asli · UB 1.3 #53]** Kuliah: sel mukosa permukaan (penghasil mukus dan HCO3-) dan sel leher mukus adalah bagian epitel kelenjar lambung di tunica mucosa, bersama lamina propria dan muscularis mucosae. Submukosa hanya jaringan ikat dengan pembuluh dan plexus Meissner; muskularis berisi otot polos tiga lapis; serosa pembungkus luar.  —  **Diskriminator:** epitel + kelenjar + lamina propria + muscularis mucosae = satu tunica: mucosa.",
  "grup": "Struktur Umum Tractus",
  "bahas": "**[UB asli · UB 1.3 #53]** Kuliah: sel mukosa permukaan (penghasil mukus dan HCO3-) dan sel leher mukus adalah bagian epitel kelenjar lambung di tunica mucosa, bersama lamina propria dan muscularis mucosae. Submukosa hanya jaringan ikat dengan pembuluh dan plexus Meissner; muskularis berisi otot polos tiga lapis; serosa pembungkus luar.",
  "diskriminator": "epitel + kelenjar + lamina propria + muscularis mucosae = satu tunica: mucosa.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #53"
 },
 {
  "n": 67,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Seorang wanita mengeluh nyeri ulu hati dan BAB berwarna hitam (melena). Setelah diperiksa ternyata gastritis erosif. Sampai tunika mana lesi tersebut?",
  "opsi": [
   "Tunika submukosa yang kaya pembuluh darah dan limfe",
   "Tunika muskularis eksterna tiga lapis otot polos",
   "Tunika mukosa, belum menembus muscularis mucosae",
   "Tunika serosa hingga terjadi perforasi dinding",
   "Tunika adventitia yang menyatu dengan sekitarnya"
  ],
  "kunciIndex": 2,
  "kunci": "Tunika mukosa, belum menembus muscularis mucosae",
  "rationale": "**[UB asli · UB 1.3 #52]** Erosi = defek yang terbatas pada mukosa dan TIDAK menembus muscularis mucosae; bila defek menembus muscularis mucosae hingga submukosa atau lebih dalam, namanya ulkus (literatur: Robbins). Perdarahan tetap mungkin karena lamina propria berisi kapiler, dan gastritis erosif hemoragik memang sering tampil sebagai melena. **Catatan:** kunci kating submukosa (alasan kating: darah terlihat berarti sudah sampai submukosa yang kaya pembuluh; kating sendiri menyebutnya hasil diskusi dan mungkin salah); dikoreksi menjadi mukosa karena lesi yang mencapai submukosa sudah memenuhi definisi ulkus, bukan erosi.  —  **Diskriminator:** erosi = di atas muscularis mucosae; ulkus = menembusnya.",
  "grup": "Esofagus & Gaster",
  "bahas": "**[UB asli · UB 1.3 #52]** Erosi = defek yang terbatas pada mukosa dan TIDAK menembus muscularis mucosae; bila defek menembus muscularis mucosae hingga submukosa atau lebih dalam, namanya ulkus (literatur: Robbins). Perdarahan tetap mungkin karena lamina propria berisi kapiler, dan gastritis erosif hemoragik memang sering tampil sebagai melena. **Catatan:** kunci kating submukosa (alasan kating: darah terlihat berarti sudah sampai submukosa yang kaya pembuluh; kating sendiri menyebutnya hasil diskusi dan mungkin salah); dikoreksi menjadi mukosa karena lesi yang mencapai submukosa sudah memenuhi definisi ulkus, bukan erosi.",
  "diskriminator": "erosi = di atas muscularis mucosae; ulkus = menembusnya.",
  "level": "hard",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #52"
 },
 {
  "n": 68,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Perubahan epitel pada peralihan esofagus ke gaster adalah…",
  "opsi": [
   "Skuamosa berlapis (kompleks) menjadi kolumner selapis (simpleks)",
   "Kolumner berlapis (kompleks) menjadi kolumner berlapis (kompleks)",
   "Skuamosa selapis (simpleks) menjadi kolumner berlapis (kompleks)",
   "Kolumner selapis (simpleks) menjadi epitel transisional",
   "Epitel transisional menjadi kolumner selapis (simpleks)"
  ],
  "kunciIndex": 0,
  "kunci": "Skuamosa berlapis (kompleks) menjadi kolumner selapis (simpleks)",
  "rationale": "**[UB asli · UB 1.3 #102]** Kuliah (empat jenis epitel saluran cerna): esofagus skuamosa berlapis tidak berkeratin (tahan gesekan bolus); gaster kolumner simpleks dengan sel sekretorik. Epitel transisional adalah ciri saluran kemih, bukan saluran cerna.  —  **Diskriminator:** gesekan → skuamosa berlapis; sekresi/absorpsi → kolumner selapis.",
  "grup": "Esofagus & Gaster",
  "bahas": "**[UB asli · UB 1.3 #102]** Kuliah (empat jenis epitel saluran cerna): esofagus skuamosa berlapis tidak berkeratin (tahan gesekan bolus); gaster kolumner simpleks dengan sel sekretorik. Epitel transisional adalah ciri saluran kemih, bukan saluran cerna.",
  "diskriminator": "gesekan → skuamosa berlapis; sekresi/absorpsi → kolumner selapis.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #102"
 },
 {
  "n": 69,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Preparat saluran cerna: epitel skuamosa berlapis tidak berkeratin, kelenjar mukus di submukosa, dan tunica muscularis berisi campuran serat otot rangka dan otot polos. Potongan ini paling mungkin berasal dari…",
  "opsi": [
   "Esofagus sepertiga proksimal",
   "Esofagus sepertiga distal dekat kardia",
   "Esofagus sepertiga tengah",
   "Palatum durum rongga mulut",
   "Kanalis analis dekat recto-anal junction"
  ],
  "kunciIndex": 2,
  "kunci": "Esofagus sepertiga tengah",
  "rationale": "Kuliah esofagus: submukosa berisi kelenjar esofagus penghasil mukus; muskularis 1/3 proksimal otot rangka, 1/3 tengah campuran rangka dan polos, 1/3 distal otot polos. Campuran dua jenis otot = sepertiga tengah. Palatum durum berkeratin dan tidak punya tunica muscularis dua lapis; kanalis analis juga berepitel skuamosa, tetapi kelenjarnya kelenjar sirkumanal di lamina propria dan ototnya membentuk sfingter.  —  **Diskriminator:** jenis otot esofagus = penanda tinggi potongan: rangka → campuran → polos.",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah esofagus: submukosa berisi kelenjar esofagus penghasil mukus; muskularis 1/3 proksimal otot rangka, 1/3 tengah campuran rangka dan polos, 1/3 distal otot polos. Campuran dua jenis otot = sepertiga tengah. Palatum durum berkeratin dan tidak punya tunica muscularis dua lapis; kanalis analis juga berepitel skuamosa, tetapi kelenjarnya kelenjar sirkumanal di lamina propria dan ototnya membentuk sfingter.",
  "diskriminator": "jenis otot esofagus = penanda tinggi potongan: rangka → campuran → polos.",
  "level": "hard"
 },
 {
  "n": 70,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Seorang mahasiswa kedokteran begadang belajar sambil terus-menerus minum kopi, lalu mengeluh sakit perut di ulu hati. Mekanisme yang paling mungkin adalah…",
  "opsi": [
   "Penurunan sekresi gastrin oleh sel G di antrum pilorus",
   "Hambatan pompa H+/K+ sehingga pH lambung meningkat",
   "Hipersekresi bikarbonat oleh sel mukosa permukaan lambung",
   "Peningkatan sekresi asam lambung oleh sel parietal",
   "Peningkatan sekresi motilin oleh sel Mo saat berpuasa"
  ],
  "kunciIndex": 3,
  "kunci": "Peningkatan sekresi asam lambung oleh sel parietal",
  "rationale": "**[UB asli · UB 1.3 #49]** Kuliah HCl: sintesis H+ di sel parietal dirangsang gastrin dan histamin, lalu dipompa lewat pompa H+/K+. Kopi (kafein) merangsang sekresi asam lambung (literatur). Pengecoh lain justru menurunkan keasaman (gastrin turun, pompa dihambat, bikarbonat naik) atau tidak berkaitan (motilin = motilitas saat puasa). **Catatan:** kopi tidak dibahas di kuliah histologi dan kating sendiri ragu (menurut PPT faal, kopi lebih ke melemahkan LES). Opsi LES sengaja tidak dipakai agar tidak ada dua jawaban; kunci kating dipertahankan. Opsi naskah asli selain kunci tidak tercatat, jadi pengecoh disusun ulang.  —  **Diskriminator:** nyeri karena asam = faktor yang MENAIKKAN sekresi H+.",
  "grup": "Esofagus & Gaster",
  "bahas": "**[UB asli · UB 1.3 #49]** Kuliah HCl: sintesis H+ di sel parietal dirangsang gastrin dan histamin, lalu dipompa lewat pompa H+/K+. Kopi (kafein) merangsang sekresi asam lambung (literatur). Pengecoh lain justru menurunkan keasaman (gastrin turun, pompa dihambat, bikarbonat naik) atau tidak berkaitan (motilin = motilitas saat puasa). **Catatan:** kopi tidak dibahas di kuliah histologi dan kating sendiri ragu (menurut PPT faal, kopi lebih ke melemahkan LES). Opsi LES sengaja tidak dipakai agar tidak ada dua jawaban; kunci kating dipertahankan. Opsi naskah asli selain kunci tidak tercatat, jadi pengecoh disusun ulang.",
  "diskriminator": "nyeri karena asam = faktor yang MENAIKKAN sekresi H+.",
  "level": "hard",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #49"
 },
 {
  "n": 71,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Pasien dispepsia A mendapat omeprazol, pasien B mendapat ranitidin. Pernyataan yang tepat tentang kedua obat menurut kuliah adalah…",
  "opsi": [
   "A menghambat pompa H+/K+; B memblok reseptor H2 sel parietal",
   "A memblok reseptor H2 sel parietal; B menghambat pompa H+/K+",
   "A menghambat karbonik anhidrase; B memblok reseptor gastrin",
   "A menetralkan HCl di lumen; B menghambat sel ECL melepas histamin",
   "Keduanya menghambat pompa H+/K+ dengan kekuatan berbeda"
  ],
  "kunciIndex": 0,
  "kunci": "A menghambat pompa H+/K+; B memblok reseptor H2 sel parietal",
  "rationale": "Kuliah sintesis HCl: karbonik anhidrase mengubah CO2 menjadi H2CO3, lalu terurai menjadi HCO3- dan H+; H+ dipompa ke lumen lewat pompa H+/K+. Proton pump inhibitor (omeprazol) menghambat pompa itu; H2 blocker (simetidin, ranitidin) memblok reseptor H2 histamin di sel parietal. Histamin berasal dari sel ECL. Pengecoh pertama menukar dua mekanisme.  —  **Diskriminator:** -prazol = pompa (langkah akhir); -tidin = reseptor H2.",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah sintesis HCl: karbonik anhidrase mengubah CO2 menjadi H2CO3, lalu terurai menjadi HCO3- dan H+; H+ dipompa ke lumen lewat pompa H+/K+. Proton pump inhibitor (omeprazol) menghambat pompa itu; H2 blocker (simetidin, ranitidin) memblok reseptor H2 histamin di sel parietal. Histamin berasal dari sel ECL. Pengecoh pertama menukar dua mekanisme.",
  "diskriminator": "-prazol = pompa (langkah akhir); -tidin = reseptor H2.",
  "level": "hard"
 },
 {
  "n": 72,
  "modul": "Histologi · Esofagus & Gaster",
  "q": "Seorang pria menjalani gastrektomi total karena kanker lambung. Beberapa tahun kemudian timbul anemia megaloblastik. Sel lambung yang hilang dan paling bertanggung jawab atas keadaan ini adalah…",
  "opsi": [
   "Chief cell, penghasil pepsinogen dan lipase lambung",
   "Sel parietal, penghasil faktor intrinsik",
   "Sel mukosa permukaan, penghasil mukus dan bikarbonat",
   "Sel G pilorus, penghasil gastrin",
   "Sel enterokromafin, penghasil serotonin"
  ],
  "kunciIndex": 1,
  "kunci": "Sel parietal, penghasil faktor intrinsik",
  "rationale": "Kuliah: sel parietal menghasilkan HCl dan faktor intrinsik. Faktor intrinsik diperlukan untuk absorpsi vitamin B12 di ileum (literatur); tanpa lambung, B12 tidak terserap dan anemia megaloblastik muncul setelah cadangan hati habis (bertahun-tahun). Chief cell menghasilkan pepsinogen; hilangnya pepsin tidak menimbulkan anemia megaloblastik.  —  **Diskriminator:** faktor intrinsik + HCl = sel parietal; enzim = chief cell.",
  "grup": "Esofagus & Gaster",
  "bahas": "Kuliah: sel parietal menghasilkan HCl dan faktor intrinsik. Faktor intrinsik diperlukan untuk absorpsi vitamin B12 di ileum (literatur); tanpa lambung, B12 tidak terserap dan anemia megaloblastik muncul setelah cadangan hati habis (bertahun-tahun). Chief cell menghasilkan pepsinogen; hilangnya pepsin tidak menimbulkan anemia megaloblastik.",
  "diskriminator": "faktor intrinsik + HCl = sel parietal; enzim = chief cell.",
  "level": "hard"
 },
 {
  "n": 73,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Sel yang mengeluarkan gastrin dan merangsang sel parietal untuk memproduksi serta mensekresi asam lambung adalah…",
  "opsi": [
   "Sel M",
   "Sel I",
   "Sel G",
   "Sel K",
   "Sel T"
  ],
  "kunciIndex": 2,
  "kunci": "Sel G",
  "rationale": "**[UB asli · UB 1.3 #51]** Kuliah: sel G (tabel enteroendokrin: G – pilorus) mensekresi gastrin; efek utamanya merangsang sekresi asam lambung dan pertumbuhan mukosa. Sel M = microfold di ileum; sel I = kolesistokinin; sel K = GIP. Sel T bukan sel enteroendokrin di kuliah ini (kuliah faal menulis CCK dari sel T; yang baku sel I).  —  **Diskriminator:** huruf sel = huruf hormon: G-gastrin, S-sekretin, K-GIP, I-CCK, Mo-motilin.",
  "grup": "Sel Enteroendokrin",
  "bahas": "**[UB asli · UB 1.3 #51]** Kuliah: sel G (tabel enteroendokrin: G – pilorus) mensekresi gastrin; efek utamanya merangsang sekresi asam lambung dan pertumbuhan mukosa. Sel M = microfold di ileum; sel I = kolesistokinin; sel K = GIP. Sel T bukan sel enteroendokrin di kuliah ini (kuliah faal menulis CCK dari sel T; yang baku sel I).",
  "diskriminator": "huruf sel = huruf hormon: G-gastrin, S-sekretin, K-GIP, I-CCK, Mo-motilin.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #51"
 },
 {
  "n": 74,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Seorang pria dengan ulkus peptikum berulang hingga duodenum distal dan jejunum ternyata memiliki tumor penghasil gastrin (literatur: sindrom Zollinger-Ellison). Temuan histologis lambung yang paling sesuai dengan efek gastrin menurut kuliah adalah…",
  "opsi": [
   "Mukosa atrofi dengan sel parietal yang berkurang drastis",
   "Sel G pilorus hiperplastik karena umpan balik positif asam",
   "Kelenjar fundus berubah menjadi kelenjar pilorus bermukus",
   "Mukosa menebal dengan sel parietal yang bertambah banyak",
   "Tunica muscularis menebal sehingga pilorus menyempit"
  ],
  "kunciIndex": 3,
  "kunci": "Mukosa menebal dengan sel parietal yang bertambah banyak",
  "rationale": "Kuliah: efek utama gastrin = merangsang sekresi asam lambung DAN pertumbuhan mukosa lambung. Gastrin berlebih kronis membuat mukosa hipertrofi dengan massa sel parietal bertambah, sehingga asam berlebihan sampai mengulserasi usus halus. Asam tinggi justru menekan sel G lambung (umpan balik negatif, literatur); sumber gastrinnya tumor.  —  **Diskriminator:** gastrin = trofik mukosa + asam.",
  "grup": "Sel Enteroendokrin",
  "bahas": "Kuliah: efek utama gastrin = merangsang sekresi asam lambung DAN pertumbuhan mukosa lambung. Gastrin berlebih kronis membuat mukosa hipertrofi dengan massa sel parietal bertambah, sehingga asam berlebihan sampai mengulserasi usus halus. Asam tinggi justru menekan sel G lambung (umpan balik negatif, literatur); sumber gastrinnya tumor.",
  "diskriminator": "gastrin = trofik mukosa + asam.",
  "level": "hard"
 },
 {
  "n": 75,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Menurut tabel sel enteroendokrin pada kuliah, sel L usus halus mensekresi glucagon-like peptide 1 (GLP-1) yang berefek…",
  "opsi": [
   "Merangsang sekresi bikarbonat dan air dari pankreas dan empedu",
   "Merangsang sekresi enzim pankreas dan kontraksi kandung empedu",
   "Menghambat sekresi endokrin, eksokrin, dan neurotransmiter",
   "Merangsang sekresi ion dan air serta meningkatkan motilitas usus",
   "Menghambat sekresi asam lambung dan merangsang pelepasan insulin"
  ],
  "kunciIndex": 4,
  "kunci": "Menghambat sekresi asam lambung dan merangsang pelepasan insulin",
  "rationale": "Tabel kuliah: S – sekretin (bikarbonat & air pankreas-bilier); K – GIP (hambat asam, rangsang insulin); L – GLP-1 (hambat asam, rangsang insulin); I – CCK (enzim pankreas, kontraksi kandung empedu); D – somatostatin (hambat sekresi endokrin, eksokrin, neurotransmiter); Mo – motilin (motilitas); EC – serotonin, substansi P; D1 – VIP (sekresi ion & air, motilitas). GIP dan GLP-1 sama-sama inkretin.  —  **Diskriminator:** inkretin (K-GIP, L-GLP-1) = hambat asam + insulin naik.",
  "grup": "Sel Enteroendokrin",
  "bahas": "Tabel kuliah: S – sekretin (bikarbonat & air pankreas-bilier); K – GIP (hambat asam, rangsang insulin); L – GLP-1 (hambat asam, rangsang insulin); I – CCK (enzim pankreas, kontraksi kandung empedu); D – somatostatin (hambat sekresi endokrin, eksokrin, neurotransmiter); Mo – motilin (motilitas); EC – serotonin, substansi P; D1 – VIP (sekresi ion & air, motilitas). GIP dan GLP-1 sama-sama inkretin.",
  "diskriminator": "inkretin (K-GIP, L-GLP-1) = hambat asam + insulin naik.",
  "level": "medium"
 },
 {
  "n": 76,
  "modul": "Histologi · Sel Enteroendokrin",
  "q": "Pasca reseksi duodenum dan jejunum proksimal, seorang pasien mengalami steatore; USG menunjukkan kandung empedu tetap besar setelah makan berlemak. Hilangnya sel enteroendokrin yang paling menjelaskan temuan ini adalah…",
  "opsi": [
   "Sel I penghasil kolesistokinin",
   "Sel S penghasil sekretin di duodenum",
   "Sel K penghasil GIP di usus atas",
   "Sel G penghasil gastrin di pilorus",
   "Sel Mo penghasil motilin"
  ],
  "kunciIndex": 0,
  "kunci": "Sel I penghasil kolesistokinin",
  "rationale": "Kuliah: sel I di mukosa duodenum dan jejunum mensekresi CCK sebagai respons lemak, asam lemak, monogliserida; CCK meningkatkan kontraksi kandung empedu untuk mengeluarkan empedu ke duodenum dan memperlambat pengosongan lambung. Tanpa CCK, empedu tertahan, emulsi lemak buruk, timbul steatore. Sekretin terutama menaikkan bikarbonat pankreas; GIP menekan peristaltik lambung; motilin bekerja saat puasa.  —  **Diskriminator:** kandung empedu berkontraksi = CCK (sel I).",
  "grup": "Sel Enteroendokrin",
  "bahas": "Kuliah: sel I di mukosa duodenum dan jejunum mensekresi CCK sebagai respons lemak, asam lemak, monogliserida; CCK meningkatkan kontraksi kandung empedu untuk mengeluarkan empedu ke duodenum dan memperlambat pengosongan lambung. Tanpa CCK, empedu tertahan, emulsi lemak buruk, timbul steatore. Sekretin terutama menaikkan bikarbonat pankreas; GIP menekan peristaltik lambung; motilin bekerja saat puasa.",
  "diskriminator": "kandung empedu berkontraksi = CCK (sel I).",
  "level": "hard"
 },
 {
  "n": 77,
  "modul": "Histologi · Usus Halus",
  "q": "Plika sirkularis paling banyak ditemukan pada…",
  "opsi": [
   "Ileum",
   "Jejunum",
   "Intestinum crassum",
   "Duodenum",
   "Appendix"
  ],
  "kunciIndex": 1,
  "kunci": "Jejunum",
  "rationale": "**[UB asli · UB 1.3 #11]** Kuliah: pada jejunum tunica mucosa dan submucosa membentuk lipatan semilunar, sirkuler, atau spiral = plika sirkularis (katup Kerckring). Literatur: plika mulai di duodenum distal, paling tinggi dan rapat di jejunum, makin jarang di ileum distal. Intestinum crassum dan appendix tidak mempunyai plika sirkularis maupun vili.  —  **Diskriminator:** plika = mukosa + submukosa, puncaknya di jejunum; vili = mukosa saja.",
  "grup": "Usus Halus",
  "bahas": "**[UB asli · UB 1.3 #11]** Kuliah: pada jejunum tunica mucosa dan submucosa membentuk lipatan semilunar, sirkuler, atau spiral = plika sirkularis (katup Kerckring). Literatur: plika mulai di duodenum distal, paling tinggi dan rapat di jejunum, makin jarang di ileum distal. Intestinum crassum dan appendix tidak mempunyai plika sirkularis maupun vili.",
  "diskriminator": "plika = mukosa + submukosa, puncaknya di jejunum; vili = mukosa saja.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #11"
 },
 {
  "n": 78,
  "modul": "Histologi · Usus Halus",
  "q": "Pasien kemoterapi sitotoksik mengalami diare dan atrofi vili dalam beberapa hari, jauh lebih cepat daripada kerusakan organ lain. Dasar histologisnya menurut bagan regenerasi pada kuliah adalah…",
  "opsi": [
   "Epitel usus halus diperbarui tiap beberapa minggu dari puncak vili",
   "Sel Paneth di dasar kripte membelah cepat menggantikan enterosit",
   "Epitel usus halus diperbarui tiap 3–6 hari dari sel punca di kripte",
   "Epitel usus diperbarui dua arah dari isthmus seperti kelenjar lambung",
   "Enterosit diganti oleh limfosit intraepitel di bawah tight junction"
  ],
  "kunciIndex": 2,
  "kunci": "Epitel usus halus diperbarui tiap 3–6 hari dari sel punca di kripte",
  "rationale": "Bagan kuliah: lambung – aliran sel dua arah dari leher kelenjar, sel permukaan diperbarui 4–7 hari, sel kelenjar lambat (minggu); usus halus – aliran sel satu arah, mitosis di kripte lalu sel bermigrasi ke puncak vili dan terlepas, pembaruan 3–6 hari. Sel yang membelah cepat paling rentan terhadap obat sitotoksik (literatur). Sel Paneth di dasar kripte adalah sel pertahanan, bukan sumber pembaruan.  —  **Diskriminator:** usus: satu arah kripte → vili; lambung: dua arah dari isthmus.",
  "grup": "Usus Halus",
  "bahas": "Bagan kuliah: lambung – aliran sel dua arah dari leher kelenjar, sel permukaan diperbarui 4–7 hari, sel kelenjar lambat (minggu); usus halus – aliran sel satu arah, mitosis di kripte lalu sel bermigrasi ke puncak vili dan terlepas, pembaruan 3–6 hari. Sel yang membelah cepat paling rentan terhadap obat sitotoksik (literatur). Sel Paneth di dasar kripte adalah sel pertahanan, bukan sumber pembaruan.",
  "diskriminator": "usus: satu arah kripte → vili; lambung: dua arah dari isthmus.",
  "level": "hard"
 },
 {
  "n": 79,
  "modul": "Histologi · Appendix, Kolon, Anus",
  "q": "Preparat dengan ciri: sel epitel bermikrovili tanpa agregasi limfosit, tidak memiliki vili, dan terdapat sangat banyak sel goblet. Preparat ini adalah…",
  "opsi": [
   "Duodenum",
   "Jejunum",
   "Ileum",
   "Intestinum crassum",
   "Appendix"
  ],
  "kunciIndex": 3,
  "kunci": "Intestinum crassum",
  "rationale": "**[UB asli · UB 1.3 #77]** Kuliah: intestinum crassum tersusun sel absorptif kolumner bermikrovili tidak teratur dan sel goblet sangat banyak, tanpa plika sirkularis dan tanpa vili. Duodenum, jejunum, ileum mempunyai vili; ileum mempunyai plak Peyer; appendix menyerupai kolon tetapi penuh folikel limfoid di mukosa–submukosa. Kuliah memang menyebut agregasi limfoid di lamina propria kolon, tetapi tidak sepadat appendix.  —  **Diskriminator:** tanpa vili: crassum vs appendix → pembedanya kepadatan folikel limfoid.",
  "grup": "Appendix, Kolon, Anus",
  "bahas": "**[UB asli · UB 1.3 #77]** Kuliah: intestinum crassum tersusun sel absorptif kolumner bermikrovili tidak teratur dan sel goblet sangat banyak, tanpa plika sirkularis dan tanpa vili. Duodenum, jejunum, ileum mempunyai vili; ileum mempunyai plak Peyer; appendix menyerupai kolon tetapi penuh folikel limfoid di mukosa–submukosa. Kuliah memang menyebut agregasi limfoid di lamina propria kolon, tetapi tidak sepadat appendix.",
  "diskriminator": "tanpa vili: crassum vs appendix → pembedanya kepadatan folikel limfoid.",
  "level": "hard",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #77"
 },
 {
  "n": 80,
  "modul": "Histologi · Inervasi, Kontraksi, GALT",
  "q": "Fungsi plexus myentericus Auerbach adalah…",
  "opsi": [
   "Mengatur sekresi dan absorpsi pada segmen lokal",
   "Meningkatkan sekresi mukus oleh sel goblet usus",
   "Membantu menurunkan pH asam lambung di fundus",
   "Membangkitkan slow waves pacemaker secara terus-menerus",
   "Mengatur kontraksi sepanjang tractus gastrointestinal"
  ],
  "kunciIndex": 4,
  "kunci": "Mengatur kontraksi sepanjang tractus gastrointestinal",
  "rationale": "**[UB asli · UB 1.3 #6]** Kuliah inervasi intrinsik: plexus submukosa Meissner mengatur sekresi dan absorpsi segmen lokal; plexus myentericus Auerbach (di tunica muscularis) mengatur kontraksi sepanjang saluran cerna lewat eksitasi segmen proksimal dan inhibisi segmen distal. Slow waves dibangkitkan sel interstisial Cajal. **Catatan:** naskah asli memuat opsi \"mensarafi tunika muskularis\" (benar secara letak) dan opsi bercanda \"memasak\"; keduanya diganti pengecoh tetangga agar hanya ada satu jawaban.  —  **Diskriminator:** Meissner (submukosa) = sekresi; Auerbach (muskularis) = gerak.",
  "grup": "Inervasi, Kontraksi, GALT",
  "bahas": "**[UB asli · UB 1.3 #6]** Kuliah inervasi intrinsik: plexus submukosa Meissner mengatur sekresi dan absorpsi segmen lokal; plexus myentericus Auerbach (di tunica muscularis) mengatur kontraksi sepanjang saluran cerna lewat eksitasi segmen proksimal dan inhibisi segmen distal. Slow waves dibangkitkan sel interstisial Cajal. **Catatan:** naskah asli memuat opsi \"mensarafi tunika muskularis\" (benar secara letak) dan opsi bercanda \"memasak\"; keduanya diganti pengecoh tetangga agar hanya ada satu jawaban.",
  "diskriminator": "Meissner (submukosa) = sekresi; Auerbach (muskularis) = gerak.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #6"
 },
 {
  "n": 81,
  "modul": "Histologi · Inervasi, Kontraksi, GALT",
  "q": "Bayi dengan konstipasi berat sejak lahir; biopsi rektum menunjukkan tidak ada sel ganglion di plexus submukosa maupun myentericus (literatur: penyakit Hirschsprung). Segmen aganglionik itu tetap menyempit karena hilangnya…",
  "opsi": [
   "Inhibisi distal oleh plexus Auerbach sehingga segmen tidak dapat relaksasi",
   "Eksitasi proksimal oleh plexus Meissner sehingga sekresi mukus berhenti",
   "Slow waves pacemaker dari sel interstisial Cajal sehingga otot lumpuh melebar",
   "Persarafan simpatis yang menghiperpolarisasi otot polos usus",
   "Lapisan longitudinal tunica muscularis yang membentuk taenia coli"
  ],
  "kunciIndex": 0,
  "kunci": "Inhibisi distal oleh plexus Auerbach sehingga segmen tidak dapat relaksasi",
  "rationale": "Kuliah: plexus Auerbach mengatur kontraksi lewat eksitasi segmen proksimal dan inhibisi (relaksasi) segmen distal, sehingga bolus dapat didorong ke bagian yang mengendur. Tanpa ganglion, segmen distal tidak pernah relaksasi dan tetap menyempit, sementara usus proksimalnya melebar (megakolon, literatur). Bila yang hilang slow waves, otot justru tidak berkontraksi; simpatis malah menghiperpolarisasi (mengendurkan).  —  **Diskriminator:** peristaltik = kontraksi di belakang bolus + relaksasi di depannya; relaksasi butuh neuron inhibitorik enterik.",
  "grup": "Inervasi, Kontraksi, GALT",
  "bahas": "Kuliah: plexus Auerbach mengatur kontraksi lewat eksitasi segmen proksimal dan inhibisi (relaksasi) segmen distal, sehingga bolus dapat didorong ke bagian yang mengendur. Tanpa ganglion, segmen distal tidak pernah relaksasi dan tetap menyempit, sementara usus proksimalnya melebar (megakolon, literatur). Bila yang hilang slow waves, otot justru tidak berkontraksi; simpatis malah menghiperpolarisasi (mengendurkan).",
  "diskriminator": "peristaltik = kontraksi di belakang bolus + relaksasi di depannya; relaksasi butuh neuron inhibitorik enterik.",
  "level": "hard"
 },
 {
  "n": 82,
  "modul": "Histologi · Inervasi, Kontraksi, GALT",
  "q": "Pasien mendapat atropin (antagonis reseptor muskarinik asetilkolin) dosis tinggi lalu mengalami konstipasi. Berdasarkan faktor depolarisasi otot polos pada kuliah, mekanismenya adalah…",
  "opsi": [
   "Hiperpolarisasi oleh norepinefrin simpatis yang meningkat akibat pemberian atropin",
   "Hilangnya depolarisasi oleh asetilkolin parasimpatis sehingga kontraksi berkurang",
   "Sel interstisial Cajal berhenti membangkitkan slow waves sama sekali",
   "Regangan otot oleh bolus makanan menjadi terlalu kuat dan terus-menerus",
   "Hormon saluran cerna seperti motilin meningkat sehingga frekuensi turun"
  ],
  "kunciIndex": 1,
  "kunci": "Hilangnya depolarisasi oleh asetilkolin parasimpatis sehingga kontraksi berkurang",
  "rationale": "Kuliah: depolarisasi membran otot polos (memicu kontraksi, normal 3–12 kali/menit) dipicu regangan bolus, stimulasi parasimpatis yang mensekresi asetilkolin, dan hormon saluran cerna; hiperpolarisasi dipicu norepinefrin/epinefrin simpatis. Atropin memblok efek asetilkolin sehingga salah satu pemicu depolarisasi hilang, kontraksi dan peristaltik turun. Slow waves Cajal tetap ada; atropin tidak menaikkan pelepasan norepinefrin.  —  **Diskriminator:** ACh = depolarisasi (gerak naik); NE/epinefrin = hiperpolarisasi (gerak turun).",
  "grup": "Inervasi, Kontraksi, GALT",
  "bahas": "Kuliah: depolarisasi membran otot polos (memicu kontraksi, normal 3–12 kali/menit) dipicu regangan bolus, stimulasi parasimpatis yang mensekresi asetilkolin, dan hormon saluran cerna; hiperpolarisasi dipicu norepinefrin/epinefrin simpatis. Atropin memblok efek asetilkolin sehingga salah satu pemicu depolarisasi hilang, kontraksi dan peristaltik turun. Slow waves Cajal tetap ada; atropin tidak menaikkan pelepasan norepinefrin.",
  "diskriminator": "ACh = depolarisasi (gerak naik); NE/epinefrin = hiperpolarisasi (gerak turun).",
  "level": "hard"
 },
 {
  "n": 83,
  "modul": "Histologi · Inervasi, Kontraksi, GALT",
  "q": "Pada bagan persarafan saluran cerna di kuliah, serabut otonom yang mencapai plexus enterik digambarkan sebagai…",
  "opsi": [
   "Simpatis praganglionik, parasimpatis terutama pascaganglionik",
   "Simpatis dan parasimpatis sama-sama pascaganglionik",
   "Simpatis terutama pascaganglionik, parasimpatis praganglionik",
   "Simpatis dan parasimpatis sama-sama praganglionik",
   "Hanya parasimpatis; simpatis tidak mencapai dinding usus"
  ],
  "kunciIndex": 2,
  "kunci": "Simpatis terutama pascaganglionik, parasimpatis praganglionik",
  "rationale": "Bagan kuliah: simpatis (mainly postganglionic) dan parasimpatis (preganglionic) masuk ke plexus myentericus dan submukosa; neuron sensorik mengirim informasi ke ganglia prevertebra, medula spinalis, dan batang otak. Ganglion simpatis berada di prevertebra (di luar dinding), jadi serabut yang tiba sudah pascaganglionik; ganglion parasimpatis justru berada di dalam dinding usus (neuron plexus enterik), jadi serabut vagus/sakral yang tiba masih praganglionik.  —  **Diskriminator:** parasimpatis = ganglion di dalam organ → serabut datang praganglionik.",
  "grup": "Inervasi, Kontraksi, GALT",
  "bahas": "Bagan kuliah: simpatis (mainly postganglionic) dan parasimpatis (preganglionic) masuk ke plexus myentericus dan submukosa; neuron sensorik mengirim informasi ke ganglia prevertebra, medula spinalis, dan batang otak. Ganglion simpatis berada di prevertebra (di luar dinding), jadi serabut yang tiba sudah pascaganglionik; ganglion parasimpatis justru berada di dalam dinding usus (neuron plexus enterik), jadi serabut vagus/sakral yang tiba masih praganglionik.",
  "diskriminator": "parasimpatis = ganglion di dalam organ → serabut datang praganglionik.",
  "level": "medium"
 }
];
