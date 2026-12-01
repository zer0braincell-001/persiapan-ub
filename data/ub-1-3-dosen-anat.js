/* Bank soal Blok 1.3 — MATERI DOSEN: Anatomi Tractus Digestivus (Siti Munawaroh, Dept. Anatomi FK UNS).
   n 1–97: disusun dari versi PDF 47 halaman. n 98–112: ditambahkan dari versi PPTX 47 slide (isi sama) + butir UB asli.
   Bukan naskah asli; kunci dari analisis berkas. Butir UB asli ditandai [UB asli · UB 1.3 #n] (#2, #5, #46, #71, #92).
   Bank aslab ub-1-3-responsi-anat (n 95–121) juga memakai "PDF dosen"; tidak ada catatan md5 berkas lama, jadi tidak bisa dipastikan sama.
   Ditandai **Catatan:** UB #46 kunci kating "sulcus terminalis" dikoreksi (oropharynx sampai tepi atas epiglottis);
   UB #92 batang kating "bronchus dexter" dikoreksi jadi sinister; UB #71 batang rancu dirapikan.
   Field level (easy/medium/hard) ditambahkan ke semua soal; n/q/opsi/kunci soal lama tidak diubah, kecuali satu teks
   pengecoh #87 ("Skuamosa berlapis" → "Skuamosa berlapis tanpa keratin") karena prefiks opsi lain; kunci & posisinya tetap.
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }.
   Markup **tebal** saja (bukan HTML). Nomor n jangan diubah: progres localStorage dikunci per n. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-anat"] = [
 {
  "n": 1,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Panjang oesophagus menurut peta segmen kuliah adalah sekitar…",
  "opsi": [
   "25 cm",
   "6–7 m",
   "3–4 cm",
   "12–15 cm",
   "40 cm"
  ],
  "kunciIndex": 0,
  "kunci": "25 cm",
  "rationale": "Peta segmen: pharynx ±12–15 cm, oesophagus ±25 cm, duodenum ±25 cm, rectum ±12–15 cm, canalis analis ±3–4 cm.  —  **Diskriminator:** oesophagus dan duodenum sama-sama ±25 cm.",
  "grup": "Kerangka Umum",
  "bahas": "Peta segmen: pharynx ±12–15 cm, oesophagus ±25 cm, duodenum ±25 cm, rectum ±12–15 cm, canalis analis ±3–4 cm.",
  "diskriminator": "oesophagus dan duodenum sama-sama ±25 cm.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Panjang total intestinum tenue dan intestinum crassum berturut-turut adalah sekitar…",
  "opsi": [
   "1,5 m dan 6–7 m (usus besar lebih panjang)",
   "3 m dan 3 m",
   "6–7 m dan 1,5 m",
   "25 cm dan 1,5 m",
   "9 m dan 25 cm"
  ],
  "kunciIndex": 2,
  "kunci": "6–7 m dan 1,5 m",
  "rationale": "Peta segmen: intestinum tenue total ±6–7 m; intestinum crassum total ±1,5 m.  —  **Diskriminator:** usus halus panjang tapi sempit; usus besar pendek tapi lebar.",
  "grup": "Kerangka Umum",
  "bahas": "Peta segmen: intestinum tenue total ±6–7 m; intestinum crassum total ±1,5 m.",
  "diskriminator": "usus halus panjang tapi sempit; usus besar pendek tapi lebar.",
  "level": "easy"
 },
 {
  "n": 3,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Batas foregut–midgut terletak di…",
  "opsi": [
   "Papilla duodeni major (duodenum pars descendens)",
   "Flexura duodenojejunalis (lig. Treitz)",
   "Pylorus (peralihan gaster–duodenum)",
   "Valva ileocaecalis (ileum–caecum)",
   "Papilla duodeni minor (duodenum pars superior)"
  ],
  "kunciIndex": 0,
  "kunci": "Papilla duodeni major (duodenum pars descendens)",
  "rationale": "Kuliah: batas foregut–midgut ada di duodenum pars descendens (papilla duodeni major); batas midgut–hindgut di 2/3 proksimal–1/3 distal colon transversum.  —  **Diskriminator:** muara empedu = turunan foregut (hepar) → papilla major = batasnya.",
  "grup": "Kerangka Umum",
  "bahas": "Kuliah: batas foregut–midgut ada di duodenum pars descendens (papilla duodeni major); batas midgut–hindgut di 2/3 proksimal–1/3 distal colon transversum.",
  "diskriminator": "muara empedu = turunan foregut (hepar) → papilla major = batasnya.",
  "level": "medium"
 },
 {
  "n": 4,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Batas midgut–hindgut terletak di…",
  "opsi": [
   "Antara 1/3 proksimal dan 2/3 distal colon transversum",
   "Peralihan colon sigmoideum ke rectum",
   "Flexura coli dextra di bawah hepar",
   "Antara 2/3 proksimal dan 1/3 distal colon transversum",
   "Flexura coli sinistra di bawah lien"
  ],
  "kunciIndex": 3,
  "kunci": "Antara 2/3 proksimal dan 1/3 distal colon transversum",
  "rationale": "Kuliah: batas midgut–hindgut di 2/3 proksimal–1/3 distal colon transversum.  —  **Diskriminator:** batasnya di TENGAH-kiri colon transversum, bukan di flexura.",
  "grup": "Kerangka Umum",
  "bahas": "Kuliah: batas midgut–hindgut di 2/3 proksimal–1/3 distal colon transversum.",
  "diskriminator": "batasnya di TENGAH-kiri colon transversum, bukan di flexura.",
  "level": "medium"
 },
 {
  "n": 5,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Arteri foregut adalah…",
  "opsi": [
   "A. renalis",
   "Truncus coeliacus (setinggi T12)",
   "A. iliaca interna",
   "A. mesenterica inferior (L3)",
   "A. mesenterica superior (setinggi L1)"
  ],
  "kunciIndex": 1,
  "kunci": "Truncus coeliacus (setinggi T12)",
  "rationale": "Tabel foregut–midgut–hindgut: truncus coeliacus (T12), a. mesenterica superior (L1), a. mesenterica inferior (L3).  —  **Diskriminator:** urutan turun: T12 → L1 → L3 = fore → mid → hind.",
  "grup": "Kerangka Umum",
  "bahas": "Tabel foregut–midgut–hindgut: truncus coeliacus (T12), a. mesenterica superior (L1), a. mesenterica inferior (L3).",
  "diskriminator": "urutan turun: T12 → L1 → L3 = fore → mid → hind.",
  "level": "easy"
 },
 {
  "n": 6,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Arteri hindgut keluar dari aorta setinggi…",
  "opsi": [
   "L1 (a. mesenterica superior, cabang ventral kedua)",
   "L5",
   "L3 (a. mesenterica inferior)",
   "T12 (truncus coeliacus)",
   "T10"
  ],
  "kunciIndex": 2,
  "kunci": "L3 (a. mesenterica inferior)",
  "rationale": "A. mesenterica inferior setinggi L3 memperdarahi hindgut.  —  **Diskriminator:** hindgut = cabang paling bawah.",
  "grup": "Kerangka Umum",
  "bahas": "A. mesenterica inferior setinggi L3 memperdarahi hindgut.",
  "diskriminator": "hindgut = cabang paling bawah.",
  "level": "medium"
 },
 {
  "n": 7,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Persarafan parasimpatis hindgut berasal dari…",
  "opsi": [
   "N. splanchnicus major (T5–T9)",
   "Nn. splanchnici pelvici (S2–S4)",
   "N. pudendus (S2–S4)",
   "Nn. splanchnici lumbales (L1–L2)",
   "N. vagus (truncus vagalis posterior)"
  ],
  "kunciIndex": 1,
  "kunci": "Nn. splanchnici pelvici (S2–S4)",
  "rationale": "Tabel: parasimpatis foregut dan midgut = n. vagus; hindgut = nn. splanchnici pelvici (S2–S4).  —  **Diskriminator:** vagus berhenti di batas midgut–hindgut; sisanya sakral.",
  "grup": "Kerangka Umum",
  "bahas": "Tabel: parasimpatis foregut dan midgut = n. vagus; hindgut = nn. splanchnici pelvici (S2–S4).",
  "diskriminator": "vagus berhenti di batas midgut–hindgut; sisanya sakral.",
  "level": "easy"
 },
 {
  "n": 8,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Nyeri alih viseral dari organ midgut dirasakan di…",
  "opsi": [
   "Regio inguinalis dextra",
   "Epigastrium",
   "Regio umbilicalis",
   "Punggung bawah",
   "Hypogastrium"
  ],
  "kunciIndex": 2,
  "kunci": "Regio umbilicalis",
  "rationale": "Tabel: nyeri alih foregut → epigastrium, midgut → regio umbilicalis, hindgut → hypogastrium (suprapubik).  —  **Diskriminator:** fore-mid-hind = atas-tengah-bawah garis tengah perut.",
  "grup": "Kerangka Umum",
  "bahas": "Tabel: nyeri alih foregut → epigastrium, midgut → regio umbilicalis, hindgut → hypogastrium (suprapubik).",
  "diskriminator": "fore-mid-hind = atas-tengah-bawah garis tengah perut.",
  "level": "easy"
 },
 {
  "n": 9,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Organ yang berasal dari foregut adalah…",
  "opsi": [
   "Jejunum dan ileum",
   "Hepar, pancreas, dan vesica biliaris",
   "Caecum dan appendix",
   "Canalis analis di bawah linea pectinata",
   "Colon descendens"
  ],
  "kunciIndex": 1,
  "kunci": "Hepar, pancreas, dan vesica biliaris",
  "rationale": "Tabel turunan foregut: pharynx, oesophagus, gaster, duodenum proksimal papilla; hepar, pancreas, vesica biliaris.  —  **Diskriminator:** kelenjar aksesori bermuara di duodenum proksimal → foregut.",
  "grup": "Kerangka Umum",
  "bahas": "Tabel turunan foregut: pharynx, oesophagus, gaster, duodenum proksimal papilla; hepar, pancreas, vesica biliaris.",
  "diskriminator": "kelenjar aksesori bermuara di duodenum proksimal → foregut.",
  "level": "medium"
 },
 {
  "n": 10,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Appendix vermiformis berasal dari…",
  "opsi": [
   "Ektoderm",
   "Hindgut",
   "Proctodeum",
   "Midgut",
   "Foregut"
  ],
  "kunciIndex": 3,
  "kunci": "Midgut",
  "rationale": "Tabel midgut: duodenum distal papilla, jejunum, ileum, caecum, appendix, colon ascendens, 2/3 proksimal colon transversum.  —  **Diskriminator:** caecum–appendix–ascendens = midgut → nyeri awal appendicitis periumbilikal.",
  "grup": "Kerangka Umum",
  "bahas": "Tabel midgut: duodenum distal papilla, jejunum, ileum, caecum, appendix, colon ascendens, 2/3 proksimal colon transversum.",
  "diskriminator": "caecum–appendix–ascendens = midgut → nyeri awal appendicitis periumbilikal.",
  "level": "easy"
 },
 {
  "n": 11,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Lapisan dinding saluran cerna yang memuat plexus myentericus Auerbach adalah…",
  "opsi": [
   "Tunica mucosa, di dalam lamina propria",
   "Tela submucosa, di antara mucosa dan tunica muscularis",
   "Tunica muscularis, di sebelah dalam stratum circulare",
   "Tunica muscularis, di antara stratum circulare dan longitudinale",
   "Serosa, di bawah lapisan mesotel"
  ],
  "kunciIndex": 3,
  "kunci": "Tunica muscularis, di antara stratum circulare dan longitudinale",
  "rationale": "Kuliah: tela submucosa berisi plexus submucosus (Meissner); tunica muscularis (circulare dalam, longitudinale luar) dengan plexus myentericus (Auerbach) di antaranya.  —  **Diskriminator:** **M**eissner = sub**m**ucosa; **A**uerbach = di **a**ntara otot.",
  "grup": "Kerangka Umum",
  "bahas": "Kuliah: tela submucosa berisi plexus submucosus (Meissner); tunica muscularis (circulare dalam, longitudinale luar) dengan plexus myentericus (Auerbach) di antaranya.",
  "diskriminator": "**M**eissner = sub**m**ucosa; **A**uerbach = di **a**ntara otot.",
  "level": "medium"
 },
 {
  "n": 12,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Lapisan terluar saluran cerna disebut adventitia bila…",
  "opsi": [
   "Dilapisi peritoneum viscerale, misalnya gaster",
   "Tidak dilapisi peritoneum, misalnya oesophagus thoracalis",
   "Dilapisi mesotel, misalnya colon transversum",
   "Intraperitoneal, misalnya colon sigmoideum",
   "Bermesenterium, misalnya jejunum"
  ],
  "kunciIndex": 1,
  "kunci": "Tidak dilapisi peritoneum, misalnya oesophagus thoracalis",
  "rationale": "Kuliah: serosa bila dilapisi peritoneum; adventitia bila tidak (mis. oesophagus thoracalis).  —  **Diskriminator:** serosa = ada mesotel peritoneum; adventitia = jaringan ikat menyatu dengan sekitar.",
  "grup": "Kerangka Umum",
  "bahas": "Kuliah: serosa bila dilapisi peritoneum; adventitia bila tidak (mis. oesophagus thoracalis).",
  "diskriminator": "serosa = ada mesotel peritoneum; adventitia = jaringan ikat menyatu dengan sekitar.",
  "level": "easy"
 },
 {
  "n": 13,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Pada penyakit Hirschsprung, kelainan dasarnya adalah…",
  "opsi": [
   "Vili usus halus atrofi akibat reaksi gliadin",
   "Otot sphincter pyloricus mengalami hipertrofi",
   "Taeniae coli tidak terbentuk di colon ascendens",
   "Sel ganglion plexus myentericus tidak terbentuk di colon distal",
   "Sel ganglion plexus submucosus berlebih di ileum"
  ],
  "kunciIndex": 3,
  "kunci": "Sel ganglion plexus myentericus tidak terbentuk di colon distal",
  "rationale": "Korelasi klinis kuliah: Hirschsprung = sel ganglion plexus myentericus tidak terbentuk di colon distal → segmen aganglionik tidak berperistaltik.  —  **Diskriminator:** peristaltik butuh plexus myentericus; tanpa ganglion = segmen kaku menyempit.",
  "grup": "Kerangka Umum",
  "bahas": "Korelasi klinis kuliah: Hirschsprung = sel ganglion plexus myentericus tidak terbentuk di colon distal → segmen aganglionik tidak berperistaltik.",
  "diskriminator": "peristaltik butuh plexus myentericus; tanpa ganglion = segmen kaku menyempit.",
  "level": "hard"
 },
 {
  "n": 14,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Organ berikut yang intraperitoneal adalah…",
  "opsi": [
   "2/3 bawah rectum",
   "Duodenum pars descendens",
   "Colon ascendens",
   "Colon transversum",
   "Colon descendens"
  ],
  "kunciIndex": 3,
  "kunci": "Colon transversum",
  "rationale": "Kuliah: intraperitoneal = gaster, duodenum pars superior ±2 cm awal, jejunum-ileum, caecum dan appendix, colon transversum, colon sigmoideum, 1/3 atas rectum (sebagian). Retroperitoneal sekunder = duodenum lainnya, colon ascendens, descendens, 2/3 bawah rectum.  —  **Diskriminator:** bermesenterium/mesokolon (transversum, sigmoideum) = intraperitoneal; ascendens & descendens menempel dinding = retroperitoneal.",
  "grup": "Kerangka Umum",
  "bahas": "Kuliah: intraperitoneal = gaster, duodenum pars superior ±2 cm awal, jejunum-ileum, caecum dan appendix, colon transversum, colon sigmoideum, 1/3 atas rectum (sebagian). Retroperitoneal sekunder = duodenum lainnya, colon ascendens, descendens, 2/3 bawah rectum.",
  "diskriminator": "bermesenterium/mesokolon (transversum, sigmoideum) = intraperitoneal; ascendens & descendens menempel dinding = retroperitoneal.",
  "level": "easy"
 },
 {
  "n": 15,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Organ retroperitoneal sekunder adalah organ yang…",
  "opsi": [
   "Terletak di pelvis di bawah peritoneum",
   "Sejak embrio tidak pernah memiliki mesenterium",
   "Awalnya bermesenterium lalu melekat ke dinding posterior",
   "Sejak embrio berada di belakang peritoneum tanpa pernah bermesenterium",
   "Tetap memiliki mesenterium panjang sampai dewasa"
  ],
  "kunciIndex": 2,
  "kunci": "Awalnya bermesenterium lalu melekat ke dinding posterior",
  "rationale": "Kuliah: retroperitoneal sekunder = awalnya bermesenterium, lalu melekat ke dinding posterior.  —  **Diskriminator:** 'sekunder' = menjadi retroperitoneal belakangan, setelah mesenteriumnya berfusi.",
  "grup": "Kerangka Umum",
  "bahas": "Kuliah: retroperitoneal sekunder = awalnya bermesenterium, lalu melekat ke dinding posterior.",
  "diskriminator": "'sekunder' = menjadi retroperitoneal belakangan, setelah mesenteriumnya berfusi.",
  "level": "medium"
 },
 {
  "n": 16,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Volvulus paling mudah terjadi pada organ yang…",
  "opsi": [
   "Dilapisi adventitia, mis. oesophagus thoracalis",
   "Bermesenterium sehingga mobile, mis. colon sigmoideum",
   "Retroperitoneal sekunder, mis. duodenum pars descendens",
   "Tanpa mesenterium, mis. colon ascendens",
   "Retroperitoneal sehingga terfiksasi, mis. colon descendens"
  ],
  "kunciIndex": 1,
  "kunci": "Bermesenterium sehingga mobile, mis. colon sigmoideum",
  "rationale": "Kuliah 'mengapa penting': organ bermesenterium dapat terpuntir (volvulus), misalnya colon sigmoideum pada lansia.  —  **Diskriminator:** bisa berputar hanya bila punya tangkai (mesenterium).",
  "grup": "Kerangka Umum",
  "bahas": "Kuliah 'mengapa penting': organ bermesenterium dapat terpuntir (volvulus), misalnya colon sigmoideum pada lansia.",
  "diskriminator": "bisa berputar hanya bila punya tangkai (mesenterium).",
  "level": "hard"
 },
 {
  "n": 17,
  "modul": "Anatomi · Kerangka Umum",
  "q": "Perforasi duodenum pars descendens akibat trauma sering tidak memberi tanda peritonitis awal karena…",
  "opsi": [
   "Bagian itu tidak berpembuluh darah",
   "Bagian itu retroperitoneal",
   "Bagian itu dilapisi epitel berlapis",
   "Bagian itu intraperitoneal",
   "Bagian itu tidak berisi cairan"
  ],
  "kunciIndex": 1,
  "kunci": "Bagian itu retroperitoneal",
  "rationale": "Kuliah: perforasi organ retroperitoneal (mis. duodenum pars descendens akibat trauma) sering tidak memberi tanda peritonitis awal.  —  **Diskriminator:** isi bocor ke retroperitoneum, bukan ke cavum peritonei.",
  "grup": "Kerangka Umum",
  "bahas": "Kuliah: perforasi organ retroperitoneal (mis. duodenum pars descendens akibat trauma) sering tidak memberi tanda peritonitis awal.",
  "diskriminator": "isi bocor ke retroperitoneum, bukan ke cavum peritonei.",
  "level": "hard"
 },
 {
  "n": 18,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Ductus parotideus bermuara di…",
  "opsi": [
   "Oropharynx",
   "Palatum durum",
   "Cavum oris proprium dekat frenulum linguae",
   "Vestibulum oris, setinggi molar II atas",
   "Dasar mulut di caruncula sublingualis"
  ],
  "kunciIndex": 3,
  "kunci": "Vestibulum oris, setinggi molar II atas",
  "rationale": "Kuliah: ductus parotideus bermuara di vestibulum, setinggi molar II atas.  —  **Diskriminator:** parotis → vestibulum (celah pipi–gigi); submandibularis & sublingualis → dasar mulut.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Kuliah: ductus parotideus bermuara di vestibulum, setinggi molar II atas.",
  "diskriminator": "parotis → vestibulum (celah pipi–gigi); submandibularis & sublingualis → dasar mulut.",
  "level": "easy"
 },
 {
  "n": 19,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Batas posterior cavum oris proprium menuju oropharynx adalah…",
  "opsi": [
   "Aditus laryngis (menuju larynx)",
   "Arcus palatopharyngeus (dinding oropharynx)",
   "Isthmus faucium (arcus palatoglossus)",
   "Sulcus terminalis (batas 2/3 lidah)",
   "Choanae (menuju cavum nasi)"
  ],
  "kunciIndex": 2,
  "kunci": "Isthmus faucium (arcus palatoglossus)",
  "rationale": "Kuliah: batas posterior cavum oris = isthmus faucium (arcus palatoglossus) menuju oropharynx.  —  **Diskriminator:** choanae = pintu hidung, aditus laryngis = pintu larynx.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Kuliah: batas posterior cavum oris = isthmus faucium (arcus palatoglossus) menuju oropharynx.",
  "diskriminator": "choanae = pintu hidung, aditus laryngis = pintu larynx.",
  "level": "medium"
 },
 {
  "n": 20,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Pada parese n. facialis, makanan terkumpul di vestibulum sisi lesi karena…",
  "opsi": [
   "M. masseter lumpuh",
   "M. mylohyoideus lumpuh",
   "M. buccinator lumpuh",
   "M. genioglossus lumpuh",
   "Glandula parotis tidak bersekresi"
  ],
  "kunciIndex": 2,
  "kunci": "M. buccinator lumpuh",
  "rationale": "Kuliah: m. buccinator (n. facialis) menjaga makanan tetap di antara gigi; pada parese n. VII makanan terkumpul di vestibulum sisi lesi.  —  **Diskriminator:** buccinator = otot pipi, saraf VII (bukan V meski di area kunyah).",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Kuliah: m. buccinator (n. facialis) menjaga makanan tetap di antara gigi; pada parese n. VII makanan terkumpul di vestibulum sisi lesi.",
  "diskriminator": "buccinator = otot pipi, saraf VII (bukan V meski di area kunyah).",
  "level": "hard"
 },
 {
  "n": 21,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Palatum durum tersusun dari…",
  "opsi": [
   "2/3 anterior processus palatinus maxillae, 1/3 posterior lamina horizontalis ossis palatini",
   "Seluruhnya processus palatinus maxillae tanpa os palatinum",
   "2/3 anterior lamina horizontalis ossis palatini, 1/3 posterior processus palatinus maxillae",
   "1/3 anterior processus palatinus maxillae, 2/3 posterior lamina horizontalis ossis palatini",
   "2/3 anterior processus palatinus maxillae, 1/3 posterior vomer"
  ],
  "kunciIndex": 0,
  "kunci": "2/3 anterior processus palatinus maxillae, 1/3 posterior lamina horizontalis ossis palatini",
  "rationale": "Kuliah: palatum durum: 2/3 anterior processus palatinus maxillae, 1/3 posterior lamina horizontalis ossis palatini.  —  **Diskriminator:** maxilla di depan (lebih besar), os palatinum di belakang.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Kuliah: palatum durum: 2/3 anterior processus palatinus maxillae, 1/3 posterior lamina horizontalis ossis palatini.",
  "diskriminator": "maxilla di depan (lebih besar), os palatinum di belakang.",
  "level": "medium"
 },
 {
  "n": 22,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Otot palatum molle yang dipersarafi n. mandibularis (V3) adalah…",
  "opsi": [
   "M. levator veli palatini",
   "M. tensor veli palatini",
   "M. palatopharyngeus",
   "M. uvulae",
   "M. palatoglossus"
  ],
  "kunciIndex": 1,
  "kunci": "M. tensor veli palatini",
  "rationale": "Tabel: tensor veli palatini → n. mandibularis (V3); levator veli palatini, uvulae, palatoglossus, palatopharyngeus → plexus pharyngeus (X).  —  **Diskriminator:** satu-satunya otot palatum bukan dari X = **tensor** (V3), sama seperti tensor tympani.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Tabel: tensor veli palatini → n. mandibularis (V3); levator veli palatini, uvulae, palatoglossus, palatopharyngeus → plexus pharyngeus (X).",
  "diskriminator": "satu-satunya otot palatum bukan dari X = **tensor** (V3), sama seperti tensor tympani.",
  "level": "easy"
 },
 {
  "n": 23,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Fungsi m. tensor veli palatini adalah…",
  "opsi": [
   "Menegangkan palatum dan membuka tuba auditiva",
   "Mengangkat palatum molle saat menelan",
   "Memendekkan uvula dan menariknya ke atas",
   "Mengangkat pharynx dan larynx saat menelan",
   "Menutup isthmus faucium saat menelan"
  ],
  "kunciIndex": 0,
  "kunci": "Menegangkan palatum dan membuka tuba auditiva",
  "rationale": "Tabel: tensor veli palatini menegangkan palatum, membuka tuba auditiva; levator mengangkat palatum; uvulae memendekkan uvula; palatoglossus menutup isthmus faucium; palatopharyngeus mengangkat pharynx-larynx.  —  **Diskriminator:** nama otot = kerjanya (tensor = tegang, levator = angkat).",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Tabel: tensor veli palatini menegangkan palatum, membuka tuba auditiva; levator mengangkat palatum; uvulae memendekkan uvula; palatoglossus menutup isthmus faucium; palatopharyngeus mengangkat pharynx-larynx.",
  "diskriminator": "nama otot = kerjanya (tensor = tegang, levator = angkat).",
  "level": "medium"
 },
 {
  "n": 24,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Pada lesi n. vagus satu sisi, saat pasien mengucap 'aaa' uvula…",
  "opsi": [
   "Terangkat simetris",
   "Tertarik ke sisi yang sehat",
   "Jatuh ke sisi lesi dan bergetar",
   "Tertarik ke sisi lesi",
   "Tetap di tengah tanpa gerak"
  ],
  "kunciIndex": 1,
  "kunci": "Tertarik ke sisi yang sehat",
  "rationale": "Korelasi klinis kuliah: lesi n. vagus satu sisi → uvula tertarik ke sisi sehat saat mengucap 'aaa'.  —  **Diskriminator:** otot palatum yang masih bekerja (sisi sehat) menarik uvula ke arahnya — kebalikan lidah.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Korelasi klinis kuliah: lesi n. vagus satu sisi → uvula tertarik ke sisi sehat saat mengucap 'aaa'.",
  "diskriminator": "otot palatum yang masih bekerja (sisi sehat) menarik uvula ke arahnya — kebalikan lidah.",
  "level": "hard"
 },
 {
  "n": 25,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Sulcus terminalis lidah membagi…",
  "opsi": [
   "2/3 anterior (postsulcalis) dan 1/3 posterior (presulcalis)",
   "Separuh kanan dan separuh kiri lidah",
   "2/3 anterior (presulcalis) dan 1/3 posterior (postsulcalis)",
   "Facies dorsalis dan facies inferior lidah",
   "1/3 anterior (presulcalis) di cavum oris dan 2/3 posterior (postsulcalis) di oropharynx"
  ],
  "kunciIndex": 2,
  "kunci": "2/3 anterior (presulcalis) dan 1/3 posterior (postsulcalis)",
  "rationale": "Kuliah: sulcus terminalis membagi pars presulcalis (2/3 anterior) dan pars postsulcalis (1/3 posterior).  —  **Diskriminator:** 2/3 depan di mulut, 1/3 belakang menghadap oropharynx.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Kuliah: sulcus terminalis membagi pars presulcalis (2/3 anterior) dan pars postsulcalis (1/3 posterior).",
  "diskriminator": "2/3 depan di mulut, 1/3 belakang menghadap oropharynx.",
  "level": "easy"
 },
 {
  "n": 26,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Foramen caecum di apex sulcus terminalis merupakan…",
  "opsi": [
   "Asal papilla vallatae",
   "Muara ductus submandibularis di dasar mulut",
   "Muara ductus parotideus",
   "Asal turunnya glandula thyroidea",
   "Letak tonsilla lingualis"
  ],
  "kunciIndex": 3,
  "kunci": "Asal turunnya glandula thyroidea",
  "rationale": "Kuliah: foramen caecum di apex sulcus terminalis, asal turunnya glandula thyroidea.  —  **Diskriminator:** jejak embrio ductus thyroglossus.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Kuliah: foramen caecum di apex sulcus terminalis, asal turunnya glandula thyroidea.",
  "diskriminator": "jejak embrio ductus thyroglossus.",
  "level": "medium"
 },
 {
  "n": 27,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Papilla lidah yang terbanyak dan tidak memiliki kuncup kecap adalah…",
  "opsi": [
   "Papillae foliatae",
   "Papillae fungiformes",
   "Papillae vallatae",
   "Tonsilla lingualis",
   "Papillae filiformes"
  ],
  "kunciIndex": 4,
  "kunci": "Papillae filiformes",
  "rationale": "Kuliah: papillae filiformes (terbanyak, tanpa kuncup kecap), fungiformes, vallatae (8–12, depan sulcus terminalis), foliatae.  —  **Diskriminator:** filiform = benang, fungsi mekanis; kecap ada di fungiform, vallata, foliata.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Kuliah: papillae filiformes (terbanyak, tanpa kuncup kecap), fungiformes, vallatae (8–12, depan sulcus terminalis), foliatae.",
  "diskriminator": "filiform = benang, fungsi mekanis; kecap ada di fungiform, vallata, foliata.",
  "level": "easy"
 },
 {
  "n": 28,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Papillae vallatae berjumlah sekitar 8–12 dan terletak…",
  "opsi": [
   "Di permukaan inferior lidah",
   "Di 1/3 posterior bersama tonsilla lingualis",
   "Di ujung lidah",
   "Di tepi lateral belakang lidah",
   "Berderet di depan sulcus terminalis"
  ],
  "kunciIndex": 4,
  "kunci": "Berderet di depan sulcus terminalis",
  "rationale": "Kuliah: vallatae (8–12, depan sulcus terminalis). Foliatae di tepi lateral; tonsilla lingualis di 1/3 posterior.  —  **Diskriminator:** vallatae = papilla terbesar, garis V di depan sulcus.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Kuliah: vallatae (8–12, depan sulcus terminalis). Foliatae di tepi lateral; tonsilla lingualis di 1/3 posterior.",
  "diskriminator": "vallatae = papilla terbesar, garis V di depan sulcus.",
  "level": "medium"
 },
 {
  "n": 29,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Otot ekstrinsik lidah yang menjulurkan lidah (protrusi) adalah…",
  "opsi": [
   "M. hyoglossus",
   "M. styloglossus",
   "M. genioglossus",
   "M. longitudinalis superior",
   "M. palatoglossus"
  ],
  "kunciIndex": 2,
  "kunci": "M. genioglossus",
  "rationale": "Tabel: genioglossus menjulurkan (protrusi); hyoglossus depresi; styloglossus menarik ke atas–belakang; palatoglossus mengangkat pangkal lidah.  —  **Diskriminator:** genio- (dagu) di depan → menarik lidah maju.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Tabel: genioglossus menjulurkan (protrusi); hyoglossus depresi; styloglossus menarik ke atas–belakang; palatoglossus mengangkat pangkal lidah.",
  "diskriminator": "genio- (dagu) di depan → menarik lidah maju.",
  "level": "easy"
 },
 {
  "n": 30,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Satu-satunya otot lidah yang TIDAK dipersarafi n. hypoglossus adalah…",
  "opsi": [
   "M. genioglossus (n. glossopharyngeus)",
   "M. transversus linguae",
   "M. styloglossus",
   "M. hyoglossus",
   "M. palatoglossus (n. X)"
  ],
  "kunciIndex": 4,
  "kunci": "M. palatoglossus (n. X)",
  "rationale": "Kuliah: inervasi motorik semua oleh n. hypoglossus (XII), kecuali m. palatoglossus (n. X).  —  **Diskriminator:** palatoglossus secara fungsi otot palatum → ikut plexus pharyngeus (X).",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Kuliah: inervasi motorik semua oleh n. hypoglossus (XII), kecuali m. palatoglossus (n. X).",
  "diskriminator": "palatoglossus secara fungsi otot palatum → ikut plexus pharyngeus (X).",
  "level": "medium"
 },
 {
  "n": 31,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Pada lesi n. XII perifer, saat dijulurkan lidah…",
  "opsi": [
   "Tidak bisa dijulurkan sama sekali",
   "Bergetar tanpa menyimpang",
   "Menyimpang ke sisi sehat",
   "Menyimpang ke sisi lesi",
   "Tetap lurus"
  ],
  "kunciIndex": 3,
  "kunci": "Menyimpang ke sisi lesi",
  "rationale": "Korelasi klinis: lesi n. XII perifer → lidah menyimpang ke sisi lesi saat dijulurkan (genioglossus sisi sehat mendorong tanpa lawan).  —  **Diskriminator:** lidah 'menjilat lesi'; uvula menjauhi lesi.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Korelasi klinis: lesi n. XII perifer → lidah menyimpang ke sisi lesi saat dijulurkan (genioglossus sisi sehat mendorong tanpa lawan).",
  "diskriminator": "lidah 'menjilat lesi'; uvula menjauhi lesi.",
  "level": "hard"
 },
 {
  "n": 32,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Pasien menjulurkan lidah dan lidah menyimpang ke kiri. Kesimpulan yang tepat adalah…",
  "opsi": [
   "Lesi n. hypoglossus kanan",
   "Lesi n. facialis kiri",
   "Lesi n. hypoglossus kiri",
   "Lesi n. vagus kiri",
   "Lesi n. lingualis kiri"
  ],
  "kunciIndex": 2,
  "kunci": "Lesi n. hypoglossus kiri",
  "rationale": "Soal uji diri kuliah. Lesi n. XII perifer → lidah menyimpang ke sisi lesi; menyimpang ke kiri = n. XII kiri.  —  **Diskriminator:** deviasi lidah = sisi lesi.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Soal uji diri kuliah. Lesi n. XII perifer → lidah menyimpang ke sisi lesi; menyimpang ke kiri = n. XII kiri.",
  "diskriminator": "deviasi lidah = sisi lesi.",
  "level": "hard"
 },
 {
  "n": 33,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Sensibilitas umum 2/3 anterior lidah dihantarkan oleh…",
  "opsi": [
   "N. hypoglossus (XII)",
   "Chorda tympani (VII)",
   "N. glossopharyngeus (IX)",
   "N. lingualis (V3)",
   "N. laryngeus internus (X)"
  ],
  "kunciIndex": 3,
  "kunci": "N. lingualis (V3)",
  "rationale": "Tabel inervasi lingua: 2/3 anterior: sensibilitas umum n. lingualis (V3), pengecapan chorda tympani (VII) via n. lingualis, motorik n. XII.  —  **Diskriminator:** raba = V3; kecap 2/3 depan = VII; motor = XII.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Tabel inervasi lingua: 2/3 anterior: sensibilitas umum n. lingualis (V3), pengecapan chorda tympani (VII) via n. lingualis, motorik n. XII.",
  "diskriminator": "raba = V3; kecap 2/3 depan = VII; motor = XII.",
  "level": "easy"
 },
 {
  "n": 34,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Pengecapan 2/3 anterior lidah dihantarkan oleh…",
  "opsi": [
   "Chorda tympani (VII) melalui n. hypoglossus",
   "N. lingualis (V3) tanpa serabut lain",
   "Chorda tympani (VII) melalui n. lingualis",
   "N. glossopharyngeus (IX) langsung",
   "N. laryngeus internus (X)"
  ],
  "kunciIndex": 2,
  "kunci": "Chorda tympani (VII) melalui n. lingualis",
  "rationale": "Tabel: pengecapan 2/3 anterior = chorda tympani (VII) melalui n. lingualis.  —  **Diskriminator:** chorda tympani menumpang pada n. lingualis.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Tabel: pengecapan 2/3 anterior = chorda tympani (VII) melalui n. lingualis.",
  "diskriminator": "chorda tympani menumpang pada n. lingualis.",
  "level": "medium"
 },
 {
  "n": 35,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Sensibilitas umum sekaligus pengecapan 1/3 posterior lidah dihantarkan oleh…",
  "opsi": [
   "N. hypoglossus (XII)",
   "N. lingualis (V3)",
   "Chorda tympani (VII) melalui n. lingualis",
   "N. glossopharyngeus (IX)",
   "N. facialis (VII)"
  ],
  "kunciIndex": 3,
  "kunci": "N. glossopharyngeus (IX)",
  "rationale": "Tabel: 1/3 posterior → sensibilitas umum dan pengecapan n. glossopharyngeus (IX); pangkal dekat epiglottis → n. laryngeus internus (X).  —  **Diskriminator:** 1/3 belakang: satu saraf (IX) untuk raba dan kecap.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Tabel: 1/3 posterior → sensibilitas umum dan pengecapan n. glossopharyngeus (IX); pangkal dekat epiglottis → n. laryngeus internus (X).",
  "diskriminator": "1/3 belakang: satu saraf (IX) untuk raba dan kecap.",
  "level": "medium"
 },
 {
  "n": 36,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Pencabutan molar III bawah dapat menyebabkan mati rasa dan gangguan kecap 2/3 anterior lidah sisi itu karena mencederai…",
  "opsi": [
   "N. alveolaris superior",
   "N. glossopharyngeus",
   "N. lingualis",
   "N. facialis di wajah",
   "N. hypoglossus"
  ],
  "kunciIndex": 2,
  "kunci": "N. lingualis",
  "rationale": "Korelasi klinis: pencabutan molar III bawah atau blok n. alveolaris inferior dapat mencederai n. lingualis → mati rasa dan gangguan kecap 2/3 anterior.  —  **Diskriminator:** n. lingualis membawa raba (V3) dan serabut kecap chorda tympani → keduanya hilang.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Korelasi klinis: pencabutan molar III bawah atau blok n. alveolaris inferior dapat mencederai n. lingualis → mati rasa dan gangguan kecap 2/3 anterior.",
  "diskriminator": "n. lingualis membawa raba (V3) dan serabut kecap chorda tympani → keduanya hilang.",
  "level": "hard"
 },
 {
  "n": 37,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Rumus gigi permanen per kuadran adalah…",
  "opsi": [
   "I2 C1 P1 M3 per kuadran (total 28)",
   "I2 C1 P1 M3 (total 28)",
   "I2 C1 M2 (total 20)",
   "I1 C1 P2 M3 (total 28)",
   "I2 C1 P2 M3 (total 32)"
  ],
  "kunciIndex": 4,
  "kunci": "I2 C1 P2 M3 (total 32)",
  "rationale": "Kuliah: dentes decidui 20, rumus per kuadran I2 C1 M2; dentes permanentes 32, I2 C1 P2 M3.  —  **Diskriminator:** gigi susu tidak punya premolar.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "Kuliah: dentes decidui 20, rumus per kuadran I2 C1 M2; dentes permanentes 32, I2 C1 P2 M3.",
  "diskriminator": "gigi susu tidak punya premolar.",
  "level": "easy"
 },
 {
  "n": 38,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Batas caudal pharynx adalah setinggi…",
  "opsi": [
   "C4 (tepi atas cartilago thyroidea)",
   "C2 (setinggi axis)",
   "C3 (setinggi os hyoideum)",
   "C6 (tepi bawah cartilago cricoidea)",
   "T4 (setinggi angulus sterni)"
  ],
  "kunciIndex": 3,
  "kunci": "C6 (tepi bawah cartilago cricoidea)",
  "rationale": "Tabel batas pharynx: cranial corpus ossis sphenoidalis & pars basilaris ossis occipitalis; caudal C6 (tepi bawah cartilago cricoidea), lanjut ke oesophagus.  —  **Diskriminator:** C6 = awal oesophagus = penyempitan pertama.",
  "grup": "Pharynx & Menelan",
  "bahas": "Tabel batas pharynx: cranial corpus ossis sphenoidalis & pars basilaris ossis occipitalis; caudal C6 (tepi bawah cartilago cricoidea), lanjut ke oesophagus.",
  "diskriminator": "C6 = awal oesophagus = penyempitan pertama.",
  "level": "easy"
 },
 {
  "n": 39,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Lokasi tersering karsinoma nasopharynx adalah…",
  "opsi": [
   "Recessus pharyngeus (fossa Rosenmüller)",
   "Fossa tonsillaris (oropharynx)",
   "Vallecula epiglottica (oropharynx)",
   "Torus tubarius (nasopharynx)",
   "Recessus piriformis (laryngopharynx)"
  ],
  "kunciIndex": 0,
  "kunci": "Recessus pharyngeus (fossa Rosenmüller)",
  "rationale": "Kuliah: recessus pharyngeus (fossa Rosenmüller) di nasopharynx = lokasi tersering karsinoma nasopharynx.  —  **Diskriminator:** nasopharynx → Rosenmüller; laryngopharynx → piriformis.",
  "grup": "Pharynx & Menelan",
  "bahas": "Kuliah: recessus pharyngeus (fossa Rosenmüller) di nasopharynx = lokasi tersering karsinoma nasopharynx.",
  "diskriminator": "nasopharynx → Rosenmüller; laryngopharynx → piriformis.",
  "level": "medium"
 },
 {
  "n": 40,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Tempat duri ikan sering tersangkut dan ekstraksinya berisiko mencederai n. laryngeus internus adalah…",
  "opsi": [
   "Recessus pharyngeus",
   "Isthmus faucium",
   "Recessus piriformis",
   "Torus tubarius",
   "Vallecula epiglottica"
  ],
  "kunciIndex": 2,
  "kunci": "Recessus piriformis",
  "rationale": "Kuliah: recessus piriformis (laryngopharynx), n. laryngeus internus di bawah mukosanya; tempat duri ikan tersangkut.  —  **Diskriminator:** piriformis berdampingan dengan larynx → saraf sensorik larynx tepat di bawah mukosa.",
  "grup": "Pharynx & Menelan",
  "bahas": "Kuliah: recessus piriformis (laryngopharynx), n. laryngeus internus di bawah mukosanya; tempat duri ikan tersangkut.",
  "diskriminator": "piriformis berdampingan dengan larynx → saraf sensorik larynx tepat di bawah mukosa.",
  "level": "medium"
 },
 {
  "n": 41,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Vallecula epiglottica di oropharynx penting secara klinis sebagai…",
  "opsi": [
   "Tempat ujung laringoskop saat intubasi",
   "Lokasi adenoid",
   "Tempat duri ikan dengan risiko cedera n. laryngeus internus",
   "Lokasi tersering karsinoma nasopharynx",
   "Muara tuba auditiva"
  ],
  "kunciIndex": 0,
  "kunci": "Tempat ujung laringoskop saat intubasi",
  "rationale": "Kuliah: vallecula = tempat ujung laringoskop saat intubasi.  —  **Diskriminator:** vallecula = lekukan di depan epiglottis → bilah laringoskop menekannya untuk mengangkat epiglottis.",
  "grup": "Pharynx & Menelan",
  "bahas": "Kuliah: vallecula = tempat ujung laringoskop saat intubasi.",
  "diskriminator": "vallecula = lekukan di depan epiglottis → bilah laringoskop menekannya untuk mengangkat epiglottis.",
  "level": "medium"
 },
 {
  "n": 42,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Tonsilla palatina terletak di antara…",
  "opsi": [
   "Arcus palatoglossus dan arcus palatopharyngeus",
   "Epiglottis dan aditus laryngis",
   "Choanae dan torus tubarius",
   "Arcus palatoglossus dan sulcus terminalis",
   "Torus tubarius dan recessus pharyngeus"
  ],
  "kunciIndex": 0,
  "kunci": "Arcus palatoglossus dan arcus palatopharyngeus",
  "rationale": "Kuliah: tonsilla palatina di antara arcus palatoglossus dan palatopharyngeus (fossa tonsillaris, oropharynx).  —  **Diskriminator:** dua lengkung (pilar) depan dan belakang mengapit tonsil.",
  "grup": "Pharynx & Menelan",
  "bahas": "Kuliah: tonsilla palatina di antara arcus palatoglossus dan palatopharyngeus (fossa tonsillaris, oropharynx).",
  "diskriminator": "dua lengkung (pilar) depan dan belakang mengapit tonsil.",
  "level": "medium"
 },
 {
  "n": 43,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Urutan cincin limfatik Waldeyer dari superior ke inferior adalah…",
  "opsi": [
   "Lingualis – palatina – tubaria – pharyngea",
   "Palatina – pharyngea – lingualis – tubaria",
   "Tonsilla lingualis – palatina – tubaria – pharyngea (dari atas)",
   "Tonsilla pharyngea – tubaria – palatina – lingualis",
   "Tubaria – lingualis – pharyngea – palatina"
  ],
  "kunciIndex": 3,
  "kunci": "Tonsilla pharyngea – tubaria – palatina – lingualis",
  "rationale": "Kuliah: 1 tonsilla pharyngea (adenoid, dinding posterior nasopharynx), 2 tubaria (sekitar ostium tuba), 3 palatina (fossa tonsillaris), 4 lingualis (1/3 posterior lidah).  —  **Diskriminator:** ikuti tingkat: nasopharynx (pharyngea, tubaria) → oropharynx (palatina) → pangkal lidah.",
  "grup": "Pharynx & Menelan",
  "bahas": "Kuliah: 1 tonsilla pharyngea (adenoid, dinding posterior nasopharynx), 2 tubaria (sekitar ostium tuba), 3 palatina (fossa tonsillaris), 4 lingualis (1/3 posterior lidah).",
  "diskriminator": "ikuti tingkat: nasopharynx (pharyngea, tubaria) → oropharynx (palatina) → pangkal lidah.",
  "level": "easy"
 },
 {
  "n": 44,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Anak dengan hipertrofi adenoid mengalami otitis media efusi karena…",
  "opsi": [
   "Recessus piriformis tersumbat",
   "Tuba auditiva tersumbat",
   "Tonsilla lingualis membesar",
   "Vallecula terisi lendir",
   "N. facialis tertekan"
  ],
  "kunciIndex": 1,
  "kunci": "Tuba auditiva tersumbat",
  "rationale": "Korelasi klinis: hipertrofi adenoid → napas lewat mulut, mendengkur, otitis media efusi karena tuba auditiva tersumbat.  —  **Diskriminator:** adenoid di dinding nasopharynx dekat ostium tuba.",
  "grup": "Pharynx & Menelan",
  "bahas": "Korelasi klinis: hipertrofi adenoid → napas lewat mulut, mendengkur, otitis media efusi karena tuba auditiva tersumbat.",
  "diskriminator": "adenoid di dinding nasopharynx dekat ostium tuba.",
  "level": "hard"
 },
 {
  "n": 45,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Otot pharynx yang TIDAK dipersarafi plexus pharyngeus (X) adalah…",
  "opsi": [
   "M. salpingopharyngeus",
   "M. constrictor pharyngis inferior",
   "M. stylopharyngeus (n. IX)",
   "M. constrictor pharyngis superior",
   "M. palatopharyngeus"
  ],
  "kunciIndex": 2,
  "kunci": "M. stylopharyngeus (n. IX)",
  "rationale": "Kuliah: inervasi otot pharynx = plexus pharyngeus (X), kecuali m. stylopharyngeus (IX).  —  **Diskriminator:** satu-satunya otot yang dipersarafi IX = stylopharyngeus.",
  "grup": "Pharynx & Menelan",
  "bahas": "Kuliah: inervasi otot pharynx = plexus pharyngeus (X), kecuali m. stylopharyngeus (IX).",
  "diskriminator": "satu-satunya otot yang dipersarafi IX = stylopharyngeus.",
  "level": "medium"
 },
 {
  "n": 46,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Pada fase pharyngeal menelan terjadi…",
  "opsi": [
   "Volunter: lidah mendorong bolus dari cavum oris ke oropharynx",
   "Refleks: palatum molle menutup nasopharynx, larynx naik, epiglottis menutup aditus",
   "Refleks: sfingter bawah oesophagus berkontraksi menahan bolus",
   "Refleks: peristaltik oesophagus membawa bolus ke gaster",
   "Volunter: palatum molle menutup nasopharynx sebelum bolus tiba"
  ],
  "kunciIndex": 1,
  "kunci": "Refleks: palatum molle menutup nasopharynx, larynx naik, epiglottis menutup aditus",
  "rationale": "Kuliah: oral (volunter, lidah mendorong bolus), pharyngeal (refleks: palatum menutup nasopharynx, larynx naik, epiglottis menutup aditus), oesophageal (peristaltik).  —  **Diskriminator:** pharyngeal = refleks menutup dua jalan napas (hidung & larynx).",
  "grup": "Pharynx & Menelan",
  "bahas": "Kuliah: oral (volunter, lidah mendorong bolus), pharyngeal (refleks: palatum menutup nasopharynx, larynx naik, epiglottis menutup aditus), oesophageal (peristaltik).",
  "diskriminator": "pharyngeal = refleks menutup dua jalan napas (hidung & larynx).",
  "level": "medium"
 },
 {
  "n": 47,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Divertikel Zenker menonjol melalui titik lemah Killian, yaitu di antara…",
  "opsi": [
   "M. stylopharyngeus dan m. palatopharyngeus",
   "Pars thyropharyngea dan pars cricopharyngea m. constrictor inferior",
   "Pars superior dan pars medius m. constrictor pharyngis",
   "M. cricopharyngeus dan otot longitudinal oesophagus",
   "M. constrictor medius dan m. constrictor inferior"
  ],
  "kunciIndex": 1,
  "kunci": "Pars thyropharyngea dan pars cricopharyngea m. constrictor inferior",
  "rationale": "Korelasi klinis: divertikel Zenker melalui titik lemah Killian, di antara pars thyropharyngea dan pars cricopharyngea m. constrictor inferior, biasanya lansia.  —  **Diskriminator:** Killian = di constrictor INFERIOR, dua pars-nya.",
  "grup": "Pharynx & Menelan",
  "bahas": "Korelasi klinis: divertikel Zenker melalui titik lemah Killian, di antara pars thyropharyngea dan pars cricopharyngea m. constrictor inferior, biasanya lansia.",
  "diskriminator": "Killian = di constrictor INFERIOR, dua pars-nya.",
  "level": "medium"
 },
 {
  "n": 48,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Oesophagus menembus diaphragma melalui hiatus oesophageus setinggi…",
  "opsi": [
   "L1",
   "T10",
   "T8 (bersama v. cava inferior)",
   "T12",
   "C6"
  ],
  "kunciIndex": 1,
  "kunci": "T10",
  "rationale": "Kuliah: oesophagus ±25 cm dari C6 sampai cardia (T11); menembus diaphragma di hiatus oesophageus setinggi T10.  —  **Diskriminator:** T8 vena cava, T10 oesophagus, T12 aorta.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Kuliah: oesophagus ±25 cm dari C6 sampai cardia (T11); menembus diaphragma di hiatus oesophageus setinggi T10.",
  "diskriminator": "T8 vena cava, T10 oesophagus, T12 aorta.",
  "level": "easy"
 },
 {
  "n": 49,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Susunan otot oesophagus adalah…",
  "opsi": [
   "Seluruhnya polos dengan lapisan oblik",
   "1/3 atas lurik, 2/3 bawah campuran",
   "2/3 atas lurik, 1/3 bawah polos",
   "1/3 atas lurik, 1/3 tengah campuran, 1/3 bawah polos",
   "1/3 atas polos, 1/3 tengah campuran, 1/3 bawah lurik"
  ],
  "kunciIndex": 3,
  "kunci": "1/3 atas lurik, 1/3 tengah campuran, 1/3 bawah polos",
  "rationale": "Kuliah: otot oesophagus 1/3 atas lurik, 1/3 tengah campuran, 1/3 bawah polos.  —  **Diskriminator:** dekat pharynx = lurik (lanjutan otot pharynx), dekat gaster = polos.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Kuliah: otot oesophagus 1/3 atas lurik, 1/3 tengah campuran, 1/3 bawah polos.",
  "diskriminator": "dekat pharynx = lurik (lanjutan otot pharynx), dekat gaster = polos.",
  "level": "easy"
 },
 {
  "n": 50,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Sfingter atas oesophagus secara anatomis dibentuk oleh…",
  "opsi": [
   "M. cricopharyngeus",
   "M. constrictor superior",
   "Sudut His",
   "M. sphincter pyloricus",
   "Crus dextrum diaphragma"
  ],
  "kunciIndex": 0,
  "kunci": "M. cricopharyngeus",
  "rationale": "Kuliah: sfingter atas = m. cricopharyngeus (anatomis); sfingter bawah fisiologis: crus dextrum diaphragma, sudut His, segmen intra-abdominal, lipatan mukosa.  —  **Diskriminator:** atas = anatomis (ada ototnya); bawah = fisiologis (gabungan mekanisme).",
  "grup": "Oesophagus & Gaster",
  "bahas": "Kuliah: sfingter atas = m. cricopharyngeus (anatomis); sfingter bawah fisiologis: crus dextrum diaphragma, sudut His, segmen intra-abdominal, lipatan mukosa.",
  "diskriminator": "atas = anatomis (ada ototnya); bawah = fisiologis (gabungan mekanisme).",
  "level": "easy"
 },
 {
  "n": 51,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Penyempitan oesophagus akibat persilangan arcus aortae terletak sekitar…",
  "opsi": [
   "27 cm dari gigi seri, setinggi T5",
   "22 cm dari gigi seri, setinggi T4",
   "40 cm dari gigi seri, setinggi T10",
   "30 cm dari gigi seri, setinggi T8",
   "15 cm dari gigi seri, setinggi C6"
  ],
  "kunciIndex": 1,
  "kunci": "22 cm dari gigi seri, setinggi T4",
  "rationale": "Kuliah empat penyempitan: 15 cm C6 (peralihan pharynx-oesophagus); 22 cm T4 (arcus aortae); 27 cm T5 (bronchus principalis sinister); 40 cm T10 (hiatus).  —  **Diskriminator:** 15–22–27–40 cm; aorta dulu baru bronchus.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Kuliah empat penyempitan: 15 cm C6 (peralihan pharynx-oesophagus); 22 cm T4 (arcus aortae); 27 cm T5 (bronchus principalis sinister); 40 cm T10 (hiatus).",
  "diskriminator": "15–22–27–40 cm; aorta dulu baru bronchus.",
  "level": "medium"
 },
 {
  "n": 52,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Penyempitan oesophagus setinggi T5 (±27 cm dari gigi seri) disebabkan persilangan…",
  "opsi": [
   "Bronchus principalis dexter yang menyilang dari kanan",
   "Cartilago cricoidea",
   "Hiatus oesophageus",
   "Bronchus principalis sinister",
   "Arcus aortae"
  ],
  "kunciIndex": 3,
  "kunci": "Bronchus principalis sinister",
  "rationale": "Kuliah: ±27 cm · T5 disilang bronchus principalis sinister. (Aslab Naufal sempat menulis 'dexter' — sudah ditandai keliru di bank aslab.)  —  **Diskriminator:** aorta dan bronchus kiri sama-sama di sisi KIRI oesophagus.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Kuliah: ±27 cm · T5 disilang bronchus principalis sinister. (Aslab Naufal sempat menulis 'dexter' — sudah ditandai keliru di bank aslab.)",
  "diskriminator": "aorta dan bronchus kiri sama-sama di sisi KIRI oesophagus.",
  "level": "medium"
 },
 {
  "n": 53,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Seorang anak menelan koin. Lokasi yang paling mungkin koin tersangkut adalah…",
  "opsi": [
   "Valva ileocaecalis di fossa iliaca dextra",
   "Fundus gastricus di bawah diaphragma kiri",
   "Duodenum pars horizontalis (L3)",
   "Recessus pharyngeus di nasopharynx",
   "Peralihan pharynx–oesophagus (±15 cm, C6)"
  ],
  "kunciIndex": 4,
  "kunci": "Peralihan pharynx–oesophagus (±15 cm, C6)",
  "rationale": "Soal uji diri kuliah. Benda asing tersangkut di penyempitan oesophagus; yang paling atas dan tersempit adalah peralihan pharynx–oesophagus (C6, m. cricopharyngeus).  —  **Diskriminator:** benda bulat lewat duluan → tersangkut di lubang tersempit pertama.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Soal uji diri kuliah. Benda asing tersangkut di penyempitan oesophagus; yang paling atas dan tersempit adalah peralihan pharynx–oesophagus (C6, m. cricopharyngeus).",
  "diskriminator": "benda bulat lewat duluan → tersangkut di lubang tersempit pertama.",
  "level": "hard"
 },
 {
  "n": 54,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Arteri untuk oesophagus pars abdominalis adalah…",
  "opsi": [
   "A. gastroduodenalis dan a. gastrica dextra",
   "A. thyroidea inferior dan aa. bronchiales",
   "Aa. oesophageae langsung dari aorta thoracica",
   "A. splenica dan aa. gastricae breves",
   "A. gastrica sinistra dan a. phrenica inferior"
  ],
  "kunciIndex": 4,
  "kunci": "A. gastrica sinistra dan a. phrenica inferior",
  "rationale": "Tabel vaskularisasi: cervicalis a. thyroidea inferior; thoracica aa. oesophageae (aorta), aa. bronchiales; abdominalis a. gastrica sinistra, a. phrenica inferior.  —  **Diskriminator:** pars abdominalis dekat gaster → ikut cabang gaster (gastrica sinistra).",
  "grup": "Oesophagus & Gaster",
  "bahas": "Tabel vaskularisasi: cervicalis a. thyroidea inferior; thoracica aa. oesophageae (aorta), aa. bronchiales; abdominalis a. gastrica sinistra, a. phrenica inferior.",
  "diskriminator": "pars abdominalis dekat gaster → ikut cabang gaster (gastrica sinistra).",
  "level": "medium"
 },
 {
  "n": 55,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Varises oesophagus pada hipertensi porta terjadi karena anastomosis antara…",
  "opsi": [
   "V. rectalis superior (porta) dengan v. rectalis inferior",
   "V. gastrica dextra (porta) dengan v. thyroidea inferior",
   "V. gastrica sinistra (porta) dengan vv. oesophageae ke v. azygos",
   "V. splenica (porta) dengan v. renalis sinistra",
   "Vv. paraumbilicales (porta) dengan vv. epigastricae"
  ],
  "kunciIndex": 2,
  "kunci": "V. gastrica sinistra (porta) dengan vv. oesophageae ke v. azygos",
  "rationale": "Kuliah: di oesophagus bawah, cabang v. gastrica sinistra (sistem porta) bertemu vv. oesophageae ke v. azygos (sistemik); pada hipertensi porta aliran berbalik → varises, dapat pecah → hematemesis masif.  —  **Diskriminator:** oesophagus bawah = pertemuan v. gastrica sinistra (porta) ↔ azygos (sistemik).",
  "grup": "Oesophagus & Gaster",
  "bahas": "Kuliah: di oesophagus bawah, cabang v. gastrica sinistra (sistem porta) bertemu vv. oesophageae ke v. azygos (sistemik); pada hipertensi porta aliran berbalik → varises, dapat pecah → hematemesis masif.",
  "diskriminator": "oesophagus bawah = pertemuan v. gastrica sinistra (porta) ↔ azygos (sistemik).",
  "level": "medium"
 },
 {
  "n": 56,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Pasien sirosis dapat muntah darah masif karena…",
  "opsi": [
   "Hipertensi porta menimbulkan varises oesophagus yang pecah",
   "Divertikel Meckel",
   "Hemoroid interna berdarah",
   "Karsinoma nasopharynx",
   "Ulkus di bulbus duodeni mengerosi a. gastroduodenalis tanpa kaitan dengan porta"
  ],
  "kunciIndex": 0,
  "kunci": "Hipertensi porta menimbulkan varises oesophagus yang pecah",
  "rationale": "Soal uji diri kuliah; jawabannya di halaman vaskularisasi oesophagus: sirosis → hipertensi porta → aliran berbalik ke anastomosis oesophagus bawah → varises pecah → hematemesis masif.  —  **Diskriminator:** sirosis + hematemesis = varises oesophagus.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Soal uji diri kuliah; jawabannya di halaman vaskularisasi oesophagus: sirosis → hipertensi porta → aliran berbalik ke anastomosis oesophagus bawah → varises pecah → hematemesis masif.",
  "diskriminator": "sirosis + hematemesis = varises oesophagus.",
  "level": "hard"
 },
 {
  "n": 57,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Bagian gaster yang di bawah kubah diaphragma kiri dan berisi udara pada foto tegak adalah…",
  "opsi": [
   "Pars cardiaca",
   "Canalis pyloricus",
   "Corpus",
   "Antrum pyloricum",
   "Fundus"
  ],
  "kunciIndex": 4,
  "kunci": "Fundus",
  "rationale": "Tabel gaster: fundus menonjol ke atas kiri, di bawah kubah diaphragma kiri; berisi udara pada foto tegak.  —  **Diskriminator:** udara naik ke bagian tertinggi = fundus.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Tabel gaster: fundus menonjol ke atas kiri, di bawah kubah diaphragma kiri; berisi udara pada foto tegak.",
  "diskriminator": "udara naik ke bagian tertinggi = fundus.",
  "level": "easy"
 },
 {
  "n": 58,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "M. sphincter pyloricus terletak setinggi…",
  "opsi": [
   "L3",
   "T10",
   "T11",
   "T12",
   "L1"
  ],
  "kunciIndex": 4,
  "kunci": "L1",
  "rationale": "Tabel gaster: pars cardiaca sekitar ostium cardiacum (T11); pars pylorica dengan m. sphincter pyloricus setinggi L1.  —  **Diskriminator:** pylorus = bidang transpylorica = L1.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Tabel gaster: pars cardiaca sekitar ostium cardiacum (T11); pars pylorica dengan m. sphincter pyloricus setinggi L1.",
  "diskriminator": "pylorus = bidang transpylorica = L1.",
  "level": "easy"
 },
 {
  "n": 59,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Bayi dengan muntah proyektil dan teraba massa seperti 'olive' di epigastrium kemungkinan mengalami…",
  "opsi": [
   "Penyakit Hirschsprung",
   "Divertikel Meckel",
   "Divertikel Zenker",
   "Hernia hiatus paraoesophageal",
   "Stenosis pylorus hipertrofik"
  ],
  "kunciIndex": 4,
  "kunci": "Stenosis pylorus hipertrofik",
  "rationale": "Korelasi klinis: stenosis pylorus hipertrofik pada bayi → muntah proyektil dan teraba massa 'olive'.  —  **Diskriminator:** olive = otot sphincter pyloricus yang menebal.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Korelasi klinis: stenosis pylorus hipertrofik pada bayi → muntah proyektil dan teraba massa 'olive'.",
  "diskriminator": "olive = otot sphincter pyloricus yang menebal.",
  "level": "hard"
 },
 {
  "n": 60,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Curvatura minor gaster menjadi tempat melekatnya…",
  "opsi": [
   "Lig. gastrosplenicum",
   "Omentum majus",
   "Mesocolon transversum",
   "Omentum minus",
   "Lig. Treitz"
  ],
  "kunciIndex": 3,
  "kunci": "Omentum minus",
  "rationale": "Kuliah: curvatura minor (omentum minus) dengan incisura angularis; curvatura major (omentum majus, lig. gastrosplenicum).  —  **Diskriminator:** minor ↔ minus; major ↔ majus.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Kuliah: curvatura minor (omentum minus) dengan incisura angularis; curvatura major (omentum majus, lig. gastrosplenicum).",
  "diskriminator": "minor ↔ minus; major ↔ majus.",
  "level": "easy"
 },
 {
  "n": 61,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "A. gastroomentalis dextra merupakan cabang dari…",
  "opsi": [
   "A. mesenterica superior",
   "A. gastrica dextra",
   "A. gastroduodenalis",
   "A. splenica",
   "A. gastrica sinistra"
  ],
  "kunciIndex": 2,
  "kunci": "A. gastroduodenalis",
  "rationale": "Bagan kuliah: a. hepatica communis → a. gastrica dextra dan a. gastroduodenalis → a. gastroomentalis dextra. A. splenica → aa. gastricae breves dan a. gastroomentalis sinistra.  —  **Diskriminator:** dextra-dextra dari sisi hepar; sinistra dari splenica.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Bagan kuliah: a. hepatica communis → a. gastrica dextra dan a. gastroduodenalis → a. gastroomentalis dextra. A. splenica → aa. gastricae breves dan a. gastroomentalis sinistra.",
  "diskriminator": "dextra-dextra dari sisi hepar; sinistra dari splenica.",
  "level": "medium"
 },
 {
  "n": 62,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Fundus gaster diperdarahi oleh…",
  "opsi": [
   "A. gastrica dextra (a. hepatica communis)",
   "A. gastrica sinistra (truncus coeliacus)",
   "A. pancreaticoduodenalis (a. gastroduodenalis)",
   "A. gastroomentalis dextra (a. gastroduodenalis)",
   "Aa. gastricae breves (a. splenica)"
  ],
  "kunciIndex": 4,
  "kunci": "Aa. gastricae breves (a. splenica)",
  "rationale": "Bagan: a. splenica → aa. gastricae breves (fundus) → a. gastroomentalis sinistra.  —  **Diskriminator:** fundus di sisi kiri dekat lien → cabang pendek a. splenica.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Bagan: a. splenica → aa. gastricae breves (fundus) → a. gastroomentalis sinistra.",
  "diskriminator": "fundus di sisi kiri dekat lien → cabang pendek a. splenica.",
  "level": "easy"
 },
 {
  "n": 63,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Ulkus di dinding posterior bulbus duodeni dapat menyebabkan perdarahan saluran cerna atas yang berat karena mengerosi…",
  "opsi": [
   "V. portae",
   "A. mesenterica superior",
   "A. gastroduodenalis",
   "A. gastrica sinistra",
   "A. splenica"
  ],
  "kunciIndex": 2,
  "kunci": "A. gastroduodenalis",
  "rationale": "Korelasi klinis: ulkus di dinding posterior bulbus duodeni dapat mengerosi a. gastroduodenalis. Tabel duodenum juga menaruh a. gastroduodenalis di posterior pars superior.  —  **Diskriminator:** posterior bulbus = a. gastroduodenalis.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Korelasi klinis: ulkus di dinding posterior bulbus duodeni dapat mengerosi a. gastroduodenalis. Tabel duodenum juga menaruh a. gastroduodenalis di posterior pars superior.",
  "diskriminator": "posterior bulbus = a. gastroduodenalis.",
  "level": "hard"
 },
 {
  "n": 64,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Persarafan simpatis gaster berasal dari…",
  "opsi": [
   "T6–T9 via n. splanchnicus major dan ganglion coeliacum",
   "S2–S4 via nn. splanchnici pelvici",
   "T12–L2 via nn. splanchnici lumbales",
   "T10–T11 via n. splanchnicus minor",
   "Truncus vagalis anterior dan posterior"
  ],
  "kunciIndex": 0,
  "kunci": "T6–T9 via n. splanchnicus major dan ganglion coeliacum",
  "rationale": "Kuliah: parasimpatis truncus vagalis anterior/posterior (sekresi asam, motilitas); simpatis T6–T9 via n. splanchnicus major dan ganglion coeliacum; nyeri viseral di epigastrium.  —  **Diskriminator:** foregut = T6–T9 = splanchnicus major = epigastrium.",
  "grup": "Oesophagus & Gaster",
  "bahas": "Kuliah: parasimpatis truncus vagalis anterior/posterior (sekresi asam, motilitas); simpatis T6–T9 via n. splanchnicus major dan ganglion coeliacum; nyeri viseral di epigastrium.",
  "diskriminator": "foregut = T6–T9 = splanchnicus major = epigastrium.",
  "level": "medium"
 },
 {
  "n": 65,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "Pars duodeni yang paling sering terkena ulkus peptikum adalah…",
  "opsi": [
   "Flexura duodenojejunalis",
   "Pars descendens di sekitar papilla duodeni major",
   "Pars superior (bulbus/ampulla)",
   "Pars horizontalis",
   "Pars ascendens"
  ],
  "kunciIndex": 2,
  "kunci": "Pars superior (bulbus/ampulla)",
  "rationale": "Korelasi klinis: pars superior paling sering terkena ulkus peptikum.  —  **Diskriminator:** bagian pertama yang menerima kimus asam = bulbus.",
  "grup": "Intestinum Tenue",
  "bahas": "Korelasi klinis: pars superior paling sering terkena ulkus peptikum.",
  "diskriminator": "bagian pertama yang menerima kimus asam = bulbus.",
  "level": "easy"
 },
 {
  "n": 66,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "Papilla duodeni major terletak di pars…",
  "opsi": [
   "Descendens",
   "Ascendens",
   "Superior",
   "Horizontalis",
   "Pylorica"
  ],
  "kunciIndex": 0,
  "kunci": "Descendens",
  "rationale": "Tabel duodenum: pars descendens (±8 cm, L1–L3) berisi papilla duodeni major dan minor; posterior hilum ren dexter.  —  **Diskriminator:** muara empedu-pankreas di bagian yang turun.",
  "grup": "Intestinum Tenue",
  "bahas": "Tabel duodenum: pars descendens (±8 cm, L1–L3) berisi papilla duodeni major dan minor; posterior hilum ren dexter.",
  "diskriminator": "muara empedu-pankreas di bagian yang turun.",
  "level": "easy"
 },
 {
  "n": 67,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "Pars duodeni yang disilang anterior oleh a. & v. mesenterica superior adalah…",
  "opsi": [
   "Pars inferior/horizontalis (L3)",
   "Pars ascendens (L3–L2)",
   "Pars descendens (L1–L3)",
   "Pars superior (L1)",
   "Flexura duodeni superior (L1)"
  ],
  "kunciIndex": 0,
  "kunci": "Pars inferior/horizontalis (L3)",
  "rationale": "Tabel: pars inferior/horizontalis (±7 cm, L3) disilang anterior oleh a. & v. mesenterica superior; dapat terjepit antara a. mesenterica superior dan aorta.  —  **Diskriminator:** pars horizontalis berada di antara AMS (depan) dan aorta (belakang) → bisa terjepit.",
  "grup": "Intestinum Tenue",
  "bahas": "Tabel: pars inferior/horizontalis (±7 cm, L3) disilang anterior oleh a. & v. mesenterica superior; dapat terjepit antara a. mesenterica superior dan aorta.",
  "diskriminator": "pars horizontalis berada di antara AMS (depan) dan aorta (belakang) → bisa terjepit.",
  "level": "medium"
 },
 {
  "n": 68,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "Lig. suspensorium duodeni (Treitz) penting secara klinis sebagai…",
  "opsi": [
   "Batas perdarahan saluran cerna atas dan bawah",
   "Lokasi tersering ulkus peptikum",
   "Batas embriologis foregut–midgut di flexura duodenojejunalis",
   "Batas embriologis midgut–hindgut",
   "Tempat bermuaranya ductus pancreaticus"
  ],
  "kunciIndex": 0,
  "kunci": "Batas perdarahan saluran cerna atas dan bawah",
  "rationale": "Kuliah: lig. Treitz (flexura duodenojejunalis, pars ascendens) menjadi batas perdarahan saluran cerna atas (hematemesis/melena) dan bawah (hematochezia).  —  **Diskriminator:** Treitz = batas klinis perdarahan; papilla major = batas embriologis fore–mid.",
  "grup": "Intestinum Tenue",
  "bahas": "Kuliah: lig. Treitz (flexura duodenojejunalis, pars ascendens) menjadi batas perdarahan saluran cerna atas (hematemesis/melena) dan bawah (hematochezia).",
  "diskriminator": "Treitz = batas klinis perdarahan; papilla major = batas embriologis fore–mid.",
  "level": "medium"
 },
 {
  "n": 69,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "Ductus choledochus dan ductus pancreaticus (Wirsung) bersatu membentuk…",
  "opsi": [
   "Ampulla hepatopancreatica (Vater), bermuara di papilla minor",
   "Ampulla hepatopancreatica (Vater), bermuara di papilla major",
   "Ductus hepaticus communis, bermuara di papilla major",
   "Ductus cysticus, bermuara di bulbus duodeni",
   "Ductus pancreaticus accessorius, bermuara di papilla minor"
  ],
  "kunciIndex": 1,
  "kunci": "Ampulla hepatopancreatica (Vater), bermuara di papilla major",
  "rationale": "Kuliah: ductus choledochus + ductus pancreaticus (Wirsung) → ampulla hepatopancreatica (Vater) → papilla duodeni major di pars descendens; diatur m. sphincter ampullae (Oddi).  —  **Diskriminator:** Wirsung → major (Vater); Santorini → minor.",
  "grup": "Intestinum Tenue",
  "bahas": "Kuliah: ductus choledochus + ductus pancreaticus (Wirsung) → ampulla hepatopancreatica (Vater) → papilla duodeni major di pars descendens; diatur m. sphincter ampullae (Oddi).",
  "diskriminator": "Wirsung → major (Vater); Santorini → minor.",
  "level": "medium"
 },
 {
  "n": 70,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "Ductus pancreaticus accessorius (Santorini) bermuara di…",
  "opsi": [
   "Bulbus duodeni, di dinding posterior",
   "Papilla duodeni major, bersama ductus choledochus",
   "Papilla duodeni minor, sedikit di bawah papilla major",
   "Papilla duodeni minor, sedikit di atas papilla major",
   "Flexura duodenojejunalis, dekat lig. Treitz"
  ],
  "kunciIndex": 3,
  "kunci": "Papilla duodeni minor, sedikit di atas papilla major",
  "rationale": "Kuliah: ductus pancreaticus accessorius (Santorini) → papilla duodeni minor, sedikit di atas papilla major.  —  **Diskriminator:** accessorius → minor.",
  "grup": "Intestinum Tenue",
  "bahas": "Kuliah: ductus pancreaticus accessorius (Santorini) → papilla duodeni minor, sedikit di atas papilla major.",
  "diskriminator": "accessorius → minor.",
  "level": "medium"
 },
 {
  "n": 71,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "Batu empedu yang tersangkut di ampulla Vater dapat menimbulkan ikterus obstruktif sekaligus pankreatitis bilier karena…",
  "opsi": [
   "Menyumbat aliran empedu dan getah pankreas sekaligus",
   "Mengerosi a. gastroduodenalis di belakang duodenum",
   "Menyumbat ductus cysticus sehingga vesica fellea membesar",
   "Menyumbat papilla minor tempat ductus Santorini",
   "Menekan v. portae di belakang collum pancreatis"
  ],
  "kunciIndex": 0,
  "kunci": "Menyumbat aliran empedu dan getah pankreas sekaligus",
  "rationale": "Korelasi klinis: batu di ampulla menyumbat dua saluran sekaligus → ikterus obstruktif dan pankreatitis bilier.  —  **Diskriminator:** ampulla = saluran bersama.",
  "grup": "Intestinum Tenue",
  "bahas": "Korelasi klinis: batu di ampulla menyumbat dua saluran sekaligus → ikterus obstruktif dan pankreatitis bilier.",
  "diskriminator": "ampulla = saluran bersama.",
  "level": "hard"
 },
 {
  "n": 72,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "Ciri yang membedakan ileum dari jejunum adalah ileum memiliki…",
  "opsi": [
   "Diameter lebar dengan lemak mesenterium sedikit",
   "Arkade arteri 3–5 lengkung dengan vasa recta pendek",
   "Arkade arteri 1–2 lengkung dengan vasa recta panjang",
   "Plicae circulares tinggi dan rapat dengan dinding tebal",
   "Arkade arteri 3–5 lengkung dengan vasa recta panjang"
  ],
  "kunciIndex": 1,
  "kunci": "Arkade arteri 3–5 lengkung dengan vasa recta pendek",
  "rationale": "Tabel: jejunum = kiri atas, lebar & tebal, plicae tinggi rapat, arkade 1–2, vasa recta panjang, lemak sedikit, limfoid sedikit. Ileum = kanan bawah, sempit tipis, plicae rendah jarang, arkade 3–5, vasa recta pendek, lemak banyak, plak Peyer menonjol.  —  **Diskriminator:** ileum: semua 'lebih banyak' (arkade, lemak, limfoid) kecuali ukuran dan vasa recta.",
  "grup": "Intestinum Tenue",
  "bahas": "Tabel: jejunum = kiri atas, lebar & tebal, plicae tinggi rapat, arkade 1–2, vasa recta panjang, lemak sedikit, limfoid sedikit. Ileum = kanan bawah, sempit tipis, plicae rendah jarang, arkade 3–5, vasa recta pendek, lemak banyak, plak Peyer menonjol.",
  "diskriminator": "ileum: semua 'lebih banyak' (arkade, lemak, limfoid) kecuali ukuran dan vasa recta.",
  "level": "medium"
 },
 {
  "n": 73,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "'Aturan 2' divertikel Meckel menurut kuliah adalah…",
  "opsi": [
   "±2 % populasi, ±60 cm dari valva ileocaecalis, ±5 cm",
   "±12 % populasi, ±60 cm dari pylorus, ±2 cm",
   "±20 % populasi, ±2 m dari pylorus, ±2 cm",
   "±2 % populasi, ±60 cm dari flexura duodenojejunalis, ±5 cm",
   "±2 % populasi, ±60 cm dari valva ileocaecalis, di colon"
  ],
  "kunciIndex": 0,
  "kunci": "±2 % populasi, ±60 cm dari valva ileocaecalis, ±5 cm",
  "rationale": "Korelasi klinis: divertikel Meckel di ileum: ±2 % populasi, ±60 cm dari valva ileocaecalis, ±5 cm panjangnya.  —  **Diskriminator:** Meckel ada di ILEUM, dekat valva ileocaecalis.",
  "grup": "Intestinum Tenue",
  "bahas": "Korelasi klinis: divertikel Meckel di ileum: ±2 % populasi, ±60 cm dari valva ileocaecalis, ±5 cm panjangnya.",
  "diskriminator": "Meckel ada di ILEUM, dekat valva ileocaecalis.",
  "level": "medium"
 },
 {
  "n": 74,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Ciri khas intestinum crassum yang membedakannya dari usus halus adalah…",
  "opsi": [
   "Plicae circulares, vili, dan kripte",
   "Kelenjar Brunner dan plicae circulares",
   "Taeniae coli, haustra, dan appendices omentales",
   "Arkade arteri banyak dan lemak mesenterium",
   "Plak Peyer menonjol dan vasa recta pendek"
  ],
  "kunciIndex": 2,
  "kunci": "Taeniae coli, haustra, dan appendices omentales",
  "rationale": "Kuliah: taeniae coli (3 pita otot longitudinal, menyatu di pangkal appendix), haustra, appendices omentales, diameter lebih besar, tanpa vili dan plicae circulares.  —  **Diskriminator:** tiga ciri luar usus besar = taeniae, haustra, appendices omentales.",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah: taeniae coli (3 pita otot longitudinal, menyatu di pangkal appendix), haustra, appendices omentales, diameter lebih besar, tanpa vili dan plicae circulares.",
  "diskriminator": "tiga ciri luar usus besar = taeniae, haustra, appendices omentales.",
  "level": "easy"
 },
 {
  "n": 75,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Haustra terbentuk karena…",
  "opsi": [
   "Taeniae coli lebih panjang daripada dinding colon sehingga berkerut",
   "Tumpukan lemak appendices omentales",
   "Adanya plicae circulares",
   "Taeniae coli lebih pendek dari dindingnya",
   "Kontraksi m. sphincter ani"
  ],
  "kunciIndex": 3,
  "kunci": "Taeniae coli lebih pendek dari dindingnya",
  "rationale": "Kuliah: haustra = kantong-kantong akibat taeniae lebih pendek dari dindingnya.  —  **Diskriminator:** pita pendek menarik dinding yang lebih panjang → berkerut jadi kantong.",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah: haustra = kantong-kantong akibat taeniae lebih pendek dari dindingnya.",
  "diskriminator": "pita pendek menarik dinding yang lebih panjang → berkerut jadi kantong.",
  "level": "medium"
 },
 {
  "n": 76,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Flexura coli sinistra dibanding flexura coli dextra terletak…",
  "opsi": [
   "Lebih tinggi, di bawah lien",
   "Lebih rendah, di bawah hepar",
   "Di fossa iliaca sinistra",
   "Setinggi sama",
   "Di pelvis"
  ],
  "kunciIndex": 0,
  "kunci": "Lebih tinggi, di bawah lien",
  "rationale": "Kuliah: flexura coli dextra di bawah hepar (flexura hepatica); flexura coli sinistra di bawah lien, lebih tinggi dari flexura dextra.  —  **Diskriminator:** hepar mendorong flexura kanan turun; kiri lebih tinggi.",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah: flexura coli dextra di bawah hepar (flexura hepatica); flexura coli sinistra di bawah lien, lebih tinggi dari flexura dextra.",
  "diskriminator": "hepar mendorong flexura kanan turun; kiri lebih tinggi.",
  "level": "medium"
 },
 {
  "n": 77,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Posisi appendix yang paling sering adalah…",
  "opsi": [
   "Postileal",
   "Subcaecal",
   "Preileal",
   "Retrocaecal",
   "Pelvik (menggantung ke pelvis minor)"
  ],
  "kunciIndex": 3,
  "kunci": "Retrocaecal",
  "rationale": "Kuliah: posisi bervariasi: retrocaecal (paling sering), pelvik, subcaecal, preileal, postileal.  —  **Diskriminator:** posisi menentukan tanda klinis: retrocaecal → psoas sign; pelvik → nyeri berkemih/colok dubur.",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah: posisi bervariasi: retrocaecal (paling sering), pelvik, subcaecal, preileal, postileal.",
  "diskriminator": "posisi menentukan tanda klinis: retrocaecal → psoas sign; pelvik → nyeri berkemih/colok dubur.",
  "level": "easy"
 },
 {
  "n": 78,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Appendicitis pada posisi retrocaecal memberi tanda…",
  "opsi": [
   "Muntah proyektil",
   "Psoas sign positif",
   "Murphy sign positif",
   "Nyeri saat berkemih dan nyeri colok dubur",
   "Caput medusae"
  ],
  "kunciIndex": 1,
  "kunci": "Psoas sign positif",
  "rationale": "Korelasi klinis: retrocaecal → psoas sign positif; pelvik → nyeri saat berkemih atau nyeri pada colok dubur.  —  **Diskriminator:** retrocaecal menempel m. psoas di belakang; pelvik dekat vesica & rectum.",
  "grup": "Intestinum Crassum",
  "bahas": "Korelasi klinis: retrocaecal → psoas sign positif; pelvik → nyeri saat berkemih atau nyeri pada colok dubur.",
  "diskriminator": "retrocaecal menempel m. psoas di belakang; pelvik dekat vesica & rectum.",
  "level": "hard"
 },
 {
  "n": 79,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Titik McBurney adalah…",
  "opsi": [
   "Titik potong linea medioclavicularis dan arcus costae",
   "1/3 medial garis dari SIAS dextra ke umbilicus",
   "1/3 lateral garis antar-SIAS",
   "1/3 lateral garis dari SIAS dextra ke umbilicus",
   "Pertengahan garis SIAS–umbilicus"
  ],
  "kunciIndex": 3,
  "kunci": "1/3 lateral garis dari SIAS dextra ke umbilicus",
  "rationale": "Kuliah: titik McBurney = 1/3 lateral garis dari SIAS dextra ke umbilicus, proyeksi pangkal appendix.  —  **Diskriminator:** lateral = dekat SIAS.",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah: titik McBurney = 1/3 lateral garis dari SIAS dextra ke umbilicus, proyeksi pangkal appendix.",
  "diskriminator": "lateral = dekat SIAS.",
  "level": "easy"
 },
 {
  "n": 80,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "A. appendicularis merupakan cabang dari…",
  "opsi": [
   "A. rectalis superior",
   "A. colica dextra",
   "A. colica media",
   "A. mesenterica inferior",
   "A. ileocolica"
  ],
  "kunciIndex": 4,
  "kunci": "A. ileocolica",
  "rationale": "Kuliah: a. appendicularis (cabang a. ileocolica) di mesoappendix adalah end artery.  —  **Diskriminator:** ileocolica = arteri regio ileocaecal.",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah: a. appendicularis (cabang a. ileocolica) di mesoappendix adalah end artery.",
  "diskriminator": "ileocolica = arteri regio ileocaecal.",
  "level": "medium"
 },
 {
  "n": 81,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Appendix mudah perforasi pada appendicitis karena…",
  "opsi": [
   "A. appendicularis end artery, sehingga sumbatan menimbulkan iskemia",
   "Appendix tidak memiliki tunica muscularis yang utuh",
   "Appendix retroperitoneal sehingga tekanan lumen tinggi",
   "Appendix berasal dari hindgut yang berdinding tipis",
   "Appendix diperdarahi dua arteri yang saling berebut aliran"
  ],
  "kunciIndex": 0,
  "kunci": "A. appendicularis end artery, sehingga sumbatan menimbulkan iskemia",
  "rationale": "Kasus kuliah: a. appendicularis end artery; sumbatan dan edema → iskemia, gangren, perforasi.  —  **Diskriminator:** end artery = tanpa kolateral.",
  "grup": "Intestinum Crassum",
  "bahas": "Kasus kuliah: a. appendicularis end artery; sumbatan dan edema → iskemia, gangren, perforasi.",
  "diskriminator": "end artery = tanpa kolateral.",
  "level": "hard"
 },
 {
  "n": 82,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Nyeri appendicitis awalnya di sekitar pusar karena…",
  "opsi": [
   "Foregut: aferen viseral masuk T6–T9, terasa periumbilikal",
   "Somatik: n. pudendus menghantarkan nyeri ke umbilicus",
   "Hindgut: aferen viseral masuk L1, terasa periumbilikal",
   "Midgut: aferen viseral masuk medula spinalis T10, terasa periumbilikal",
   "Midgut: peritoneum parietale periumbilikal teriritasi langsung"
  ],
  "kunciIndex": 3,
  "kunci": "Midgut: aferen viseral masuk medula spinalis T10, terasa periumbilikal",
  "rationale": "Kasus kuliah: appendix dari midgut; aferen viseral masuk medula spinalis T10 → dirasakan periumbilikal. Kemudian radang mencapai peritoneum parietale (somatik) → nyeri tajam terlokalisasi di kanan bawah.  —  **Diskriminator:** awal = viseral (dermatom midgut T10); lanjut = somatik (lokal).",
  "grup": "Intestinum Crassum",
  "bahas": "Kasus kuliah: appendix dari midgut; aferen viseral masuk medula spinalis T10 → dirasakan periumbilikal. Kemudian radang mencapai peritoneum parietale (somatik) → nyeri tajam terlokalisasi di kanan bawah.",
  "diskriminator": "awal = viseral (dermatom midgut T10); lanjut = somatik (lokal).",
  "level": "hard"
 },
 {
  "n": 83,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Nyeri appendicitis kemudian pindah ke kanan bawah, tajam, dan bertambah saat batuk karena…",
  "opsi": [
   "Radang mencapai peritoneum viscerale bersaraf otonom",
   "Nyeri alih berpindah ke dermatom T6–T9",
   "Radang mencapai plexus myentericus appendix",
   "Radang mencapai peritoneum parietale bersaraf somatik",
   "A. appendicularis pecah ke cavum peritonei"
  ],
  "kunciIndex": 3,
  "kunci": "Radang mencapai peritoneum parietale bersaraf somatik",
  "rationale": "Kasus kuliah: radang mencapai peritoneum parietale (somatik) → nyeri tajam, terlokalisasi, bertambah saat batuk/berjalan.  —  **Diskriminator:** somatik = tajam, lokal, dipengaruhi gerak.",
  "grup": "Intestinum Crassum",
  "bahas": "Kasus kuliah: radang mencapai peritoneum parietale (somatik) → nyeri tajam, terlokalisasi, bertambah saat batuk/berjalan.",
  "diskriminator": "somatik = tajam, lokal, dipengaruhi gerak.",
  "level": "hard"
 },
 {
  "n": 84,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Rectum berbeda dari colon karena rectum…",
  "opsi": [
   "Memiliki plicae circulares dan vili seperti usus halus",
   "Memiliki taeniae, haustra, tetapi tanpa appendices omentales",
   "Tidak memiliki taeniae, haustra, dan appendices omentales",
   "Memiliki plak Peyer dan kelenjar Brunner",
   "Memiliki mesokolon panjang sehingga sangat mobile"
  ],
  "kunciIndex": 2,
  "kunci": "Tidak memiliki taeniae, haustra, dan appendices omentales",
  "rationale": "Kuliah: rectum (±12–15 cm) mulai setinggi S3, tanpa taeniae, haustra, dan appendices omentales; plicae transversae recti ±3; ampulla recti menampung feses.  —  **Diskriminator:** taeniae menyebar menjadi lapisan longitudinal penuh di rectum.",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah: rectum (±12–15 cm) mulai setinggi S3, tanpa taeniae, haustra, dan appendices omentales; plicae transversae recti ±3; ampulla recti menampung feses.",
  "diskriminator": "taeniae menyebar menjadi lapisan longitudinal penuh di rectum.",
  "level": "easy"
 },
 {
  "n": 85,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "M. sphincter ani externus bersifat…",
  "opsi": [
   "Otot lurik, dipersarafi n. pudendus",
   "Lanjutan m. puborectalis yang polos",
   "Otot polos, involunter",
   "Otot lurik, dipersarafi n. splanchnicus pelvicus",
   "Otot polos, dipersarafi vagus"
  ],
  "kunciIndex": 0,
  "kunci": "Otot lurik, dipersarafi n. pudendus",
  "rationale": "Kuliah: sphincter ani internus polos, involunter; externus lurik, n. pudendus; m. puborectalis membentuk sudut anorektal.  —  **Diskriminator:** internus = otot polos dinding; externus = lurik somatik.",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah: sphincter ani internus polos, involunter; externus lurik, n. pudendus; m. puborectalis membentuk sudut anorektal.",
  "diskriminator": "internus = otot polos dinding; externus = lurik somatik.",
  "level": "easy"
 },
 {
  "n": 86,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Persalinan yang mencederai sfingter atau n. pudendus dapat menimbulkan…",
  "opsi": [
   "Hemoroid interna akibat cedera n. splanchnicus pelvicus",
   "Inkontinensia feses",
   "Hirschsprung",
   "Divertikel Meckel",
   "Volvulus sigmoid"
  ],
  "kunciIndex": 1,
  "kunci": "Inkontinensia feses",
  "rationale": "Korelasi klinis: cedera sfingter atau n. pudendus saat persalinan → inkontinensia feses.  —  **Diskriminator:** n. pudendus = saraf sfingter externus (kontrol sadar).",
  "grup": "Intestinum Crassum",
  "bahas": "Korelasi klinis: cedera sfingter atau n. pudendus saat persalinan → inkontinensia feses.",
  "diskriminator": "n. pudendus = saraf sfingter externus (kontrol sadar).",
  "level": "hard"
 },
 {
  "n": 87,
  "modul": "Anatomi · Linea Pectinata",
  "q": "Epitel canalis analis di atas linea pectinata adalah…",
  "opsi": [
   "Silindris",
   "Transisional",
   "Skuamosa berlapis tanpa keratin",
   "Skuamosa berlapis berkeratin dengan rambut",
   "Kuboid berlapis"
  ],
  "kunciIndex": 0,
  "kunci": "Silindris",
  "rationale": "Tabel linea pectinata: di atas = endoderm (hindgut), epitel silindris; di bawah = ektoderm (proctodeum), skuamosa berlapis.  —  **Diskriminator:** atas = usus (endoderm); bawah = kulit (ektoderm).",
  "grup": "Linea Pectinata",
  "bahas": "Tabel linea pectinata: di atas = endoderm (hindgut), epitel silindris; di bawah = ektoderm (proctodeum), skuamosa berlapis.",
  "diskriminator": "atas = usus (endoderm); bawah = kulit (ektoderm).",
  "level": "easy"
 },
 {
  "n": 88,
  "modul": "Anatomi · Linea Pectinata",
  "q": "Vena di bawah linea pectinata mengalir ke…",
  "opsi": [
   "V. rectalis superior → v. mesenterica inferior → v. portae",
   "V. azygos",
   "V. splenica",
   "V. rectalis inferior → v. pudenda interna → v. cava inferior",
   "V. rectalis media → v. mesenterica inferior → v. portae hepatis"
  ],
  "kunciIndex": 3,
  "kunci": "V. rectalis inferior → v. pudenda interna → v. cava inferior",
  "rationale": "Tabel: di atas: v. rectalis superior → v. mesenterica inferior → v. portae; di bawah: v. rectalis inferior → v. pudenda interna → v. cava inferior.  —  **Diskriminator:** atas = porta; bawah = sistemik → anastomosis portosistemik.",
  "grup": "Linea Pectinata",
  "bahas": "Tabel: di atas: v. rectalis superior → v. mesenterica inferior → v. portae; di bawah: v. rectalis inferior → v. pudenda interna → v. cava inferior.",
  "diskriminator": "atas = porta; bawah = sistemik → anastomosis portosistemik.",
  "level": "medium"
 },
 {
  "n": 89,
  "modul": "Anatomi · Linea Pectinata",
  "q": "Aliran limfe dari canalis analis di bawah linea pectinata menuju…",
  "opsi": [
   "Nll. inguinales superficiales",
   "Nll. mediastinales posteriores",
   "Nll. coeliaci",
   "Nll. iliaci interni",
   "Nll. mesenterici inferiores"
  ],
  "kunciIndex": 0,
  "kunci": "Nll. inguinales superficiales",
  "rationale": "Tabel: limfe di atas → nll. iliaci interni, mesenterici inferiores; di bawah → nll. inguinales superficiales.  —  **Diskriminator:** bagian kulit → kelenjar kulit (inguinal superfisial).",
  "grup": "Linea Pectinata",
  "bahas": "Tabel: limfe di atas → nll. iliaci interni, mesenterici inferiores; di bawah → nll. inguinales superficiales.",
  "diskriminator": "bagian kulit → kelenjar kulit (inguinal superfisial).",
  "level": "medium"
 },
 {
  "n": 90,
  "modul": "Anatomi · Linea Pectinata",
  "q": "Arteri di atas linea pectinata adalah…",
  "opsi": [
   "A. rectalis inferior (dari a. pudenda interna)",
   "A. rectalis superior (dari a. mesenterica inferior)",
   "A. ileocolica",
   "A. gastroduodenalis",
   "A. rectalis media (dari a. iliaca interna) sebagai sumber utama"
  ],
  "kunciIndex": 1,
  "kunci": "A. rectalis superior (dari a. mesenterica inferior)",
  "rationale": "Tabel: di atas a. rectalis superior (a. mesenterica inferior); di bawah a. rectalis inferior (a. pudenda interna).  —  **Diskriminator:** hindgut = AMI.",
  "grup": "Linea Pectinata",
  "bahas": "Tabel: di atas a. rectalis superior (a. mesenterica inferior); di bawah a. rectalis inferior (a. pudenda interna).",
  "diskriminator": "hindgut = AMI.",
  "level": "easy"
 },
 {
  "n": 91,
  "modul": "Anatomi · Linea Pectinata",
  "q": "Hemoroid yang berdarah tanpa nyeri berada…",
  "opsi": [
   "Di rectum di atas S3",
   "Di atas linea pectinata (hemoroid interna)",
   "Di colon sigmoideum",
   "Tepat di linea pectinata",
   "Di bawah linea pectinata (hemoroid eksterna)"
  ],
  "kunciIndex": 1,
  "kunci": "Di atas linea pectinata (hemoroid interna)",
  "rationale": "Soal uji diri; tabel: di atas = saraf viseral, tidak nyeri tajam → hemoroid interna berdarah tanpa nyeri; di bawah = somatik (n. pudendus), sangat nyeri → hemoroid eksterna nyeri, trombosis.  —  **Diskriminator:** tidak nyeri = viseral = atas linea.",
  "grup": "Linea Pectinata",
  "bahas": "Soal uji diri; tabel: di atas = saraf viseral, tidak nyeri tajam → hemoroid interna berdarah tanpa nyeri; di bawah = somatik (n. pudendus), sangat nyeri → hemoroid eksterna nyeri, trombosis.",
  "diskriminator": "tidak nyeri = viseral = atas linea.",
  "level": "hard"
 },
 {
  "n": 92,
  "modul": "Anatomi · Integrasi Klinis",
  "q": "Cabang a. mesenterica superior adalah…",
  "opsi": [
   "A. gastrica sinistra, a. splenica, a. hepatica communis",
   "A. ileocolica, a. colica dextra, a. colica sinistra",
   "A. colica sinistra, aa. sigmoideae, a. rectalis superior",
   "A. colica media, a. colica sinistra, aa. sigmoideae",
   "A. ileocolica, a. colica dextra, a. colica media"
  ],
  "kunciIndex": 4,
  "kunci": "A. ileocolica, a. colica dextra, a. colica media",
  "rationale": "Kuliah: AMS (L1) → a. pancreaticoduodenalis inferior, aa. jejunales et ileales, a. ileocolica, a. colica dextra, a. colica media. AMI (L3) → a. colica sinistra, aa. sigmoideae, a. rectalis superior.  —  **Diskriminator:** colica media masih midgut (AMS); colica sinistra sudah hindgut (AMI).",
  "grup": "Integrasi Klinis",
  "bahas": "Kuliah: AMS (L1) → a. pancreaticoduodenalis inferior, aa. jejunales et ileales, a. ileocolica, a. colica dextra, a. colica media. AMI (L3) → a. colica sinistra, aa. sigmoideae, a. rectalis superior.",
  "diskriminator": "colica media masih midgut (AMS); colica sinistra sudah hindgut (AMI).",
  "level": "easy"
 },
 {
  "n": 93,
  "modul": "Anatomi · Integrasi Klinis",
  "q": "Lansia dengan fibrilasi atrium mengeluh nyeri perut hebat yang tidak sebanding dengan temuan fisik. Kemungkinan kelainannya adalah…",
  "opsi": [
   "Iskemia mesenterika akut (emboli a. mesenterica superior)",
   "Appendicitis akut posisi retrocaecal",
   "Pankreatitis bilier akibat batu di ampulla",
   "Ulkus peptikum perforasi di bulbus duodeni",
   "Volvulus colon sigmoideum"
  ],
  "kunciIndex": 0,
  "kunci": "Iskemia mesenterika akut (emboli a. mesenterica superior)",
  "rationale": "Korelasi klinis: iskemia mesenterika akut (mis. emboli ke AMS pada lansia dengan fibrilasi atrium): nyeri perut hebat yang tidak sebanding dengan pemeriksaan fisik.  —  **Diskriminator:** AF = sumber emboli; AMS keluar dengan sudut tajam → emboli mudah masuk.",
  "grup": "Integrasi Klinis",
  "bahas": "Korelasi klinis: iskemia mesenterika akut (mis. emboli ke AMS pada lansia dengan fibrilasi atrium): nyeri perut hebat yang tidak sebanding dengan pemeriksaan fisik.",
  "diskriminator": "AF = sumber emboli; AMS keluar dengan sudut tajam → emboli mudah masuk.",
  "level": "hard"
 },
 {
  "n": 94,
  "modul": "Anatomi · Integrasi Klinis",
  "q": "V. portae hepatis dibentuk di belakang collum pancreatis oleh…",
  "opsi": [
   "V. gastrica sinistra dan v. azygos",
   "V. splenica dan v. cava inferior",
   "V. hepatica dan v. mesenterica superior",
   "V. mesenterica inferior dan v. renalis sinistra di depan aorta",
   "V. mesenterica superior dan v. splenica"
  ],
  "kunciIndex": 4,
  "kunci": "V. mesenterica superior dan v. splenica",
  "rationale": "Kuliah: v. portae dibentuk di belakang collum pancreatis oleh v. mesenterica superior dan v. splenica; v. mesenterica inferior umumnya bermuara ke v. splenica.  —  **Diskriminator:** VMI biasanya tidak langsung ke porta, tapi ke v. splenica.",
  "grup": "Integrasi Klinis",
  "bahas": "Kuliah: v. portae dibentuk di belakang collum pancreatis oleh v. mesenterica superior dan v. splenica; v. mesenterica inferior umumnya bermuara ke v. splenica.",
  "diskriminator": "VMI biasanya tidak langsung ke porta, tapi ke v. splenica.",
  "level": "medium"
 },
 {
  "n": 95,
  "modul": "Anatomi · Integrasi Klinis",
  "q": "Caput medusae pada hipertensi porta terjadi di lokasi anastomosis…",
  "opsi": [
   "Oesophagus bawah (v. gastrica sinistra)",
   "Retroperitoneal (vena dinding posterior)",
   "Oesophagus bawah melalui v. gastrica sinistra dan v. azygos",
   "Periumbilikal melalui vv. paraumbilicales",
   "Rectum–canalis analis (vv. rectales)"
  ],
  "kunciIndex": 3,
  "kunci": "Periumbilikal melalui vv. paraumbilicales",
  "rationale": "Kuliah empat lokasi anastomosis: oesophagus bawah (varises oesophagus), rectum-canalis analis (varises anorektal), periumbilikal/vv. paraumbilicales (caput medusae), retroperitoneal (kolateral dinding posterior).  —  **Diskriminator:** medusa = ular di sekeliling kepala → vena melebar di sekeliling pusar.",
  "grup": "Integrasi Klinis",
  "bahas": "Kuliah empat lokasi anastomosis: oesophagus bawah (varises oesophagus), rectum-canalis analis (varises anorektal), periumbilikal/vv. paraumbilicales (caput medusae), retroperitoneal (kolateral dinding posterior).",
  "diskriminator": "medusa = ular di sekeliling kepala → vena melebar di sekeliling pusar.",
  "level": "hard"
 },
 {
  "n": 96,
  "modul": "Anatomi · Integrasi Klinis",
  "q": "Nyeri viseral dari organ hindgut (mis. kolitis, divertikulitis sigmoid) dirasakan di…",
  "opsi": [
   "Regio umbilicalis, aferen T10–T11 (n. splanchnicus minor)",
   "Hypogastrium, aferen T12–L2 (nn. splanchnici lumbales)",
   "Hypogastrium, aferen T6–T9 (n. splanchnicus major)",
   "Epigastrium, aferen T6–T9 (n. splanchnicus major)",
   "Perineum, aferen S2–S4 (n. pudendus)"
  ],
  "kunciIndex": 1,
  "kunci": "Hypogastrium, aferen T12–L2 (nn. splanchnici lumbales)",
  "rationale": "Kuliah: epigastrium = foregut T6–T9 (splanchnicus major); umbilicalis = midgut T10–T11 (splanchnicus minor); hypogastrium = hindgut T12–L2 (splanchnici lumbales).  —  **Diskriminator:** major–minor–lumbales mengikuti fore–mid–hind.",
  "grup": "Integrasi Klinis",
  "bahas": "Kuliah: epigastrium = foregut T6–T9 (splanchnicus major); umbilicalis = midgut T10–T11 (splanchnicus minor); hypogastrium = hindgut T12–L2 (splanchnici lumbales).",
  "diskriminator": "major–minor–lumbales mengikuti fore–mid–hind.",
  "level": "medium"
 },
 {
  "n": 97,
  "modul": "Anatomi · Integrasi Klinis",
  "q": "Ciri nyeri viseral dibanding nyeri somatik adalah…",
  "opsi": [
   "Menjalar, terlokalisasi, dihantarkan n. pudendus",
   "Tumpul, sulit dilokalisasi, di garis tengah, disertai mual",
   "Tajam, di garis tengah, tanpa mual",
   "Tajam, terlokalisasi, bertambah saat batuk",
   "Tumpul, terlokalisasi di atas organ, bertambah saat bergerak"
  ],
  "kunciIndex": 1,
  "kunci": "Tumpul, sulit dilokalisasi, di garis tengah, disertai mual",
  "rationale": "Kuliah: viseral = tumpul, sulit dilokalisasi, garis tengah, disertai mual; somatik (peritoneum parietale) = tajam, terlokalisasi, bertambah saat bergerak/batuk.  —  **Diskriminator:** viseral = organ berpasangan saraf bilateral → terasa di tengah.",
  "grup": "Integrasi Klinis",
  "bahas": "Kuliah: viseral = tumpul, sulit dilokalisasi, garis tengah, disertai mual; somatik (peritoneum parietale) = tajam, terlokalisasi, bertambah saat bergerak/batuk.",
  "diskriminator": "viseral = organ berpasangan saraf bilateral → terasa di tengah.",
  "level": "medium"
 },
 {
  "n": 98,
  "modul": "Anatomi · Cavum Oris & Lingua",
  "q": "Processus palatinus ossis maxillae membentuk bagian palatum durum sebelah mana?",
  "opsi": [
   "Sepertiga anterior",
   "Sepertiga lateral",
   "Duapertiga anterior",
   "Seluruh permukaan superficial",
   "Sepertiga posterior"
  ],
  "kunciIndex": 2,
  "kunci": "Duapertiga anterior",
  "rationale": "**[UB asli · UB 1.3 #2]** Kuliah (slide Palatum durum dan palatum molle): palatum durum = 2/3 anterior processus palatinus maxillae, 1/3 posterior lamina horizontalis ossis palatini. Sepertiga posterior milik os palatinum, bukan maxilla. Kunci kating (duapertiga anterior) sesuai; satu opsi ditambahkan agar lima.  —  **Diskriminator:** Maxilla (tulang besar) = 2/3 depan; os palatinum = 1/3 belakang.",
  "grup": "Cavum Oris & Lingua",
  "bahas": "**[UB asli · UB 1.3 #2]** Kuliah (slide Palatum durum dan palatum molle): palatum durum = 2/3 anterior processus palatinus maxillae, 1/3 posterior lamina horizontalis ossis palatini. Sepertiga posterior milik os palatinum, bukan maxilla. Kunci kating (duapertiga anterior) sesuai; satu opsi ditambahkan agar lima.",
  "diskriminator": "Maxilla (tulang besar) = 2/3 depan; os palatinum = 1/3 belakang.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #2"
 },
 {
  "n": 99,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Batas inferior oropharynx adalah…",
  "opsi": [
   "Palatum molle",
   "Sulcus terminalis",
   "Arcus palatoglossus",
   "Tepi bawah cartilago cricoidea (C6)",
   "Tepi atas epiglottis"
  ],
  "kunciIndex": 4,
  "kunci": "Tepi atas epiglottis",
  "rationale": "**[UB asli · UB 1.3 #46]** Kuliah (slide Tiga bagian pharynx): oropharynx terbentang dari palatum molle sampai tepi atas epiglottis; laryngopharynx dari epiglottis sampai C6. Palatum molle = batas superior; arcus palatoglossus (isthmus faucium) = pintu anterior ke cavum oris; tepi bawah cartilago cricoidea = batas bawah seluruh pharynx. **Catatan:** kunci kating 'sulcus terminalis' dikoreksi, karena sulcus terminalis hanya membagi lidah 2/3 anterior dan 1/3 posterior; bagian postsulcalis lidah membentuk dinding DEPAN oropharynx, bukan batas bawahnya. Opsi kating 'aditus larynx' diganti 'tepi atas epiglottis' karena tepi atas epiglottis sekaligus tepi atas aditus laryngis, sehingga keduanya akan sama-sama benar.  —  **Diskriminator:** Lantai tengah 'rumah tiga lantai': dari palatum molle sampai tepi atas epiglottis.",
  "grup": "Pharynx & Menelan",
  "bahas": "**[UB asli · UB 1.3 #46]** Kuliah (slide Tiga bagian pharynx): oropharynx terbentang dari palatum molle sampai tepi atas epiglottis; laryngopharynx dari epiglottis sampai C6. Palatum molle = batas superior; arcus palatoglossus (isthmus faucium) = pintu anterior ke cavum oris; tepi bawah cartilago cricoidea = batas bawah seluruh pharynx. **Catatan:** kunci kating 'sulcus terminalis' dikoreksi, karena sulcus terminalis hanya membagi lidah 2/3 anterior dan 1/3 posterior; bagian postsulcalis lidah membentuk dinding DEPAN oropharynx, bukan batas bawahnya. Opsi kating 'aditus larynx' diganti 'tepi atas epiglottis' karena tepi atas epiglottis sekaligus tepi atas aditus laryngis, sehingga keduanya akan sama-sama benar.",
  "diskriminator": "Lantai tengah 'rumah tiga lantai': dari palatum molle sampai tepi atas epiglottis.",
  "level": "hard",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #46"
 },
 {
  "n": 100,
  "modul": "Anatomi · Pharynx & Menelan",
  "q": "Perdarahan pascatonsilektomi menurut kuliah sering berasal dari…",
  "opsi": [
   "A. lingualis profunda",
   "V. jugularis interna",
   "A. carotis interna",
   "V. palatina externa",
   "V. lingualis dorsalis"
  ],
  "kunciIndex": 3,
  "kunci": "V. palatina externa",
  "rationale": "Kuliah (slide Cincin limfatik Waldeyer): perdarahan pascatonsilektomi sering berasal dari v. palatina externa (paratonsillaris), yang berjalan di dinding lateral fossa tonsillaris. Tonsilla palatina berada di oropharynx, di antara arcus palatoglossus dan palatopharyngeus.  —  **Diskriminator:** Perdarahan tonsilektomi = vena di dasar fossa tonsillaris (v. palatina externa).",
  "grup": "Pharynx & Menelan",
  "bahas": "Kuliah (slide Cincin limfatik Waldeyer): perdarahan pascatonsilektomi sering berasal dari v. palatina externa (paratonsillaris), yang berjalan di dinding lateral fossa tonsillaris. Tonsilla palatina berada di oropharynx, di antara arcus palatoglossus dan palatopharyngeus.",
  "diskriminator": "Perdarahan tonsilektomi = vena di dasar fossa tonsillaris (v. palatina externa).",
  "level": "medium"
 },
 {
  "n": 101,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Penyempitan oesophagus yang disebabkan desakan bronchus principalis SINISTER disebut…",
  "opsi": [
   "Angustia media",
   "Angustia superior",
   "Angustia inferior",
   "Hiatus oesophageus",
   "Ostium cardiacum"
  ],
  "kunciIndex": 0,
  "kunci": "Angustia media",
  "rationale": "**[UB asli · UB 1.3 #92]** Penyempitan oesophagus klasik: angustia superior (cricoidea, C6), angustia media (bronchoaortica: arcus aortae dan bronchus principalis sinister, T4–T5), angustia inferior (diaphragmatica, T10). Kuliah memecah angustia media menjadi dua titik: ±22 cm arcus aortae (T4) dan ±27 cm bronchus principalis sinister (T5). **Catatan:** batang soal kating menulis 'bronchus primarius dexter'; dikoreksi menjadi sinister, sesuai kuliah dan literatur — oesophagus berada di kiri-belakang trachea sehingga yang menyilangnya bronchus kiri. Kekeliruan 'dexter' berasal dari PPT asistensi aslab (Naufal), yang sudah ditandai di bank aslab. Kunci kating (angustia media) tetap benar.  —  **Diskriminator:** Penekan oesophagus di thorax ada di KIRI: arcus aortae dan bronchus sinister.",
  "grup": "Oesophagus & Gaster",
  "bahas": "**[UB asli · UB 1.3 #92]** Penyempitan oesophagus klasik: angustia superior (cricoidea, C6), angustia media (bronchoaortica: arcus aortae dan bronchus principalis sinister, T4–T5), angustia inferior (diaphragmatica, T10). Kuliah memecah angustia media menjadi dua titik: ±22 cm arcus aortae (T4) dan ±27 cm bronchus principalis sinister (T5). **Catatan:** batang soal kating menulis 'bronchus primarius dexter'; dikoreksi menjadi sinister, sesuai kuliah dan literatur — oesophagus berada di kiri-belakang trachea sehingga yang menyilangnya bronchus kiri. Kekeliruan 'dexter' berasal dari PPT asistensi aslab (Naufal), yang sudah ditandai di bank aslab. Kunci kating (angustia media) tetap benar.",
  "diskriminator": "Penekan oesophagus di thorax ada di KIRI: arcus aortae dan bronchus sinister.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #92"
 },
 {
  "n": 102,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Mekanisme sfingter bawah oesophagus menurut kuliah bersifat fisiologis dan dibentuk oleh…",
  "opsi": [
   "M. cricopharyngeus, sudut His, dan cincin cartilago cricoidea",
   "Crus dextrum diaphragma, sudut His, segmen intra-abdominal, dan lipatan mukosa",
   "M. sphincter pyloricus dan lipatan mukosa di sekitar cardia",
   "Cincin otot lurik tebal yang dipersarafi n. phrenicus kiri-kanan",
   "Arcus aortae dan bronchus principalis sinister yang menekan dari luar"
  ],
  "kunciIndex": 1,
  "kunci": "Crus dextrum diaphragma, sudut His, segmen intra-abdominal, dan lipatan mukosa",
  "rationale": "Kuliah: sfingter atas = m. cricopharyngeus (anatomis); sfingter bawah fisiologis = crus dextrum diaphragma, sudut His, segmen intra-abdominal, lipatan mukosa. Kelemahannya menimbulkan GERD. Arcus aortae dan bronchus sinister hanya menimbulkan penyempitan, bukan sfingter.  —  **Diskriminator:** Atas = anatomis (cricopharyngeus); bawah = fisiologis (gabungan beberapa mekanisme).",
  "grup": "Oesophagus & Gaster",
  "bahas": "Kuliah: sfingter atas = m. cricopharyngeus (anatomis); sfingter bawah fisiologis = crus dextrum diaphragma, sudut His, segmen intra-abdominal, lipatan mukosa. Kelemahannya menimbulkan GERD. Arcus aortae dan bronchus sinister hanya menimbulkan penyempitan, bukan sfingter.",
  "diskriminator": "Atas = anatomis (cricopharyngeus); bawah = fisiologis (gabungan beberapa mekanisme).",
  "level": "medium"
 },
 {
  "n": 103,
  "modul": "Anatomi · Oesophagus & Gaster",
  "q": "Tipe hernia hiatus yang paling sering menurut kuliah adalah…",
  "opsi": [
   "Tipe sliding",
   "Tipe paraoesophageal",
   "Tipe inguinal direk",
   "Tipe umbilikal",
   "Tipe femoral"
  ],
  "kunciIndex": 0,
  "kunci": "Tipe sliding",
  "rationale": "Kuliah: hernia hiatus = gaster naik melalui hiatus oesophageus, tipe sliding (tersering) atau paraoesophageal. Hernia inguinal, umbilikal, dan femoral adalah hernia dinding abdomen, bukan hernia hiatus.  —  **Diskriminator:** Hernia hiatus: sliding (tersering) vs paraoesophageal (fundus menggulung di samping oesophagus).",
  "grup": "Oesophagus & Gaster",
  "bahas": "Kuliah: hernia hiatus = gaster naik melalui hiatus oesophageus, tipe sliding (tersering) atau paraoesophageal. Hernia inguinal, umbilikal, dan femoral adalah hernia dinding abdomen, bukan hernia hiatus.",
  "diskriminator": "Hernia hiatus: sliding (tersering) vs paraoesophageal (fundus menggulung di samping oesophagus).",
  "level": "easy"
 },
 {
  "n": 104,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "Seorang perempuan 20 tahun yang berat badannya turun drastis mengeluh muntah berulang setelah makan. Pemeriksaan menunjukkan duodenum terjepit di antara dua pembuluh besar. Bagian duodenum dan pembuluhnya adalah…",
  "opsi": [
   "Pars superior, di antara a. gastroduodenalis dan v. portae",
   "Pars descendens, di antara hilum ren dexter dan v. cava inferior",
   "Pars ascendens, di antara a. mesenterica inferior dan aorta",
   "Pars horizontalis, di antara a. mesenterica inferior dan v. cava inferior",
   "Pars horizontalis, di antara a. mesenterica superior dan aorta"
  ],
  "kunciIndex": 4,
  "kunci": "Pars horizontalis, di antara a. mesenterica superior dan aorta",
  "rationale": "Kuliah (tabel duodenum): pars inferior/horizontalis (L3) disilang di anterior oleh a. & v. mesenterica superior dan dapat terjepit antara a. mesenterica superior dan aorta. Penurunan berat badan menghilangkan bantalan lemak di sudut a. mesenterica superior–aorta sehingga sudutnya menyempit (literatur). A. mesenterica inferior keluar lebih rendah dan tidak menyilang duodenum.  —  **Diskriminator:** Duodenum L3 lewat di 'gunting' a. mesenterica superior (depan) dan aorta (belakang).",
  "grup": "Intestinum Tenue",
  "bahas": "Kuliah (tabel duodenum): pars inferior/horizontalis (L3) disilang di anterior oleh a. & v. mesenterica superior dan dapat terjepit antara a. mesenterica superior dan aorta. Penurunan berat badan menghilangkan bantalan lemak di sudut a. mesenterica superior–aorta sehingga sudutnya menyempit (literatur). A. mesenterica inferior keluar lebih rendah dan tidak menyilang duodenum.",
  "diskriminator": "Duodenum L3 lewat di 'gunting' a. mesenterica superior (depan) dan aorta (belakang).",
  "level": "hard"
 },
 {
  "n": 105,
  "modul": "Anatomi · Intestinum Tenue",
  "q": "Seorang anak 2 tahun buang air besar berdarah merah tanpa nyeri. Ditemukan kantong buntu di ileum ±60 cm dari valva ileocaecalis yang berisi mukosa gaster ektopik. Kelainan ini merupakan sisa…",
  "opsi": [
   "Urachus (allantois)",
   "Ductus vitellinus (omphaloentericus)",
   "Ductus thyroglossus",
   "Ductus venosus",
   "Ductus arteriosus"
  ],
  "kunciIndex": 1,
  "kunci": "Ductus vitellinus (omphaloentericus)",
  "rationale": "Kuliah (slide jejunum–ileum): divertikel Meckel di ileum, 'aturan 2' (±2 % populasi, ±60 cm dari valva ileocaecalis, ±5 cm), sisa ductus vitellinus; dapat menyerupai appendicitis atau berdarah pada anak bila berisi mukosa gaster ektopik. Urachus adalah sisa allantois di dinding vesica urinaria, bukan di ileum.  —  **Diskriminator:** Kantong di ileum dengan mukosa gaster = Meckel = sisa ductus vitellinus.",
  "grup": "Intestinum Tenue",
  "bahas": "Kuliah (slide jejunum–ileum): divertikel Meckel di ileum, 'aturan 2' (±2 % populasi, ±60 cm dari valva ileocaecalis, ±5 cm), sisa ductus vitellinus; dapat menyerupai appendicitis atau berdarah pada anak bila berisi mukosa gaster ektopik. Urachus adalah sisa allantois di dinding vesica urinaria, bukan di ileum.",
  "diskriminator": "Kantong di ileum dengan mukosa gaster = Meckel = sisa ductus vitellinus.",
  "level": "hard"
 },
 {
  "n": 106,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Taeniae coli di bagian distal menyebar dan berlanjut menjadi lapisan otot polos longitudinal yang utuh pada…",
  "opsi": [
   "Caecum",
   "Colon ascendens",
   "Canalis analis",
   "Rectum",
   "Colon descendens"
  ],
  "kunciIndex": 3,
  "kunci": "Rectum",
  "rationale": "**[UB asli · UB 1.3 #5]** Kuliah: taeniae coli adalah tiga pita otot longitudinal, ciri khas intestinum crassum; rectum TIDAK memiliki taeniae, haustra, dan appendices omentales. Taeniae menghilang karena menyebar menjadi lapisan longitudinal yang utuh mulai peralihan rectosigmoid (literatur). Caecum dan colon masih memiliki taeniae sebagai pita terpisah; di proksimal, taeniae menyatu di pangkal appendix. Kunci kating (rektum) sesuai; batang soal dirapikan.  —  **Diskriminator:** Taeniae ada = colon/caecum; taeniae menyatu jadi lapisan utuh = rectum (dan appendix).",
  "grup": "Intestinum Crassum",
  "bahas": "**[UB asli · UB 1.3 #5]** Kuliah: taeniae coli adalah tiga pita otot longitudinal, ciri khas intestinum crassum; rectum TIDAK memiliki taeniae, haustra, dan appendices omentales. Taeniae menghilang karena menyebar menjadi lapisan longitudinal yang utuh mulai peralihan rectosigmoid (literatur). Caecum dan colon masih memiliki taeniae sebagai pita terpisah; di proksimal, taeniae menyatu di pangkal appendix. Kunci kating (rektum) sesuai; batang soal dirapikan.",
  "diskriminator": "Taeniae ada = colon/caecum; taeniae menyatu jadi lapisan utuh = rectum (dan appendix).",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #5"
 },
 {
  "n": 107,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Pada foto polos abdomen, usus halus yang distensi dibedakan dari colon karena…",
  "opsi": [
   "Haustra melintasi seluruh lebar lumen, sedangkan plicae circulares tidak",
   "Usus halus tampak memiliki tiga pita taeniae coli di dindingnya",
   "Plicae circulares melintasi seluruh lebar lumen, sedangkan haustra tidak",
   "Usus halus tampak bergelembung karena appendices omentales",
   "Plicae circulares hanya tampak di colon, tidak di usus halus"
  ],
  "kunciIndex": 2,
  "kunci": "Plicae circulares melintasi seluruh lebar lumen, sedangkan haustra tidak",
  "rationale": "Kuliah (notes slide ciri intestinum crassum): pada foto polos, haustra tidak melintasi seluruh lebar lumen, sedangkan plicae circulares usus halus melintasi seluruh lumen (gambaran tumpukan koin). Taeniae, haustra, dan appendices omentales adalah ciri colon, bukan usus halus.  —  **Diskriminator:** Garis melintang PENUH = usus halus (plicae); garis TIDAK penuh = colon (haustra).",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah (notes slide ciri intestinum crassum): pada foto polos, haustra tidak melintasi seluruh lebar lumen, sedangkan plicae circulares usus halus melintasi seluruh lumen (gambaran tumpukan koin). Taeniae, haustra, dan appendices omentales adalah ciri colon, bukan usus halus.",
  "diskriminator": "Garis melintang PENUH = usus halus (plicae); garis TIDAK penuh = colon (haustra).",
  "level": "hard"
 },
 {
  "n": 108,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Flexura coli sinistra rentan mengalami kolitis iskemik karena…",
  "opsi": [
   "Merupakan watershed area perdarahan arteri midgut dan hindgut",
   "Merupakan flexura terendah sehingga darah mudah tertahan",
   "Hanya diperdarahi a. colica dextra yang berupa end artery",
   "Terletak intraperitoneal sehingga mudah terpuntir",
   "Diperdarahi langsung truncus coeliacus yang sering tersumbat"
  ],
  "kunciIndex": 0,
  "kunci": "Merupakan watershed area perdarahan arteri midgut dan hindgut",
  "rationale": "Kuliah (notes slide perjalanan colon): flexura coli sinistra adalah watershed area perdarahan arteri sehingga rentan kolitis iskemik — daerah perbatasan cabang a. mesenterica superior (a. colica media) dan a. mesenterica inferior (a. colica sinistra). Flexura sinistra justru LEBIH TINGGI dari flexura dextra, di bawah lien.  —  **Diskriminator:** Iskemia suka daerah perbatasan dua arteri (watershed).",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah (notes slide perjalanan colon): flexura coli sinistra adalah watershed area perdarahan arteri sehingga rentan kolitis iskemik — daerah perbatasan cabang a. mesenterica superior (a. colica media) dan a. mesenterica inferior (a. colica sinistra). Flexura sinistra justru LEBIH TINGGI dari flexura dextra, di bawah lien.",
  "diskriminator": "Iskemia suka daerah perbatasan dua arteri (watershed).",
  "level": "medium"
 },
 {
  "n": 109,
  "modul": "Anatomi · Intestinum Crassum",
  "q": "Menurut kuliah, kontinensia feses dijaga terutama oleh kedua sfingter ani dan…",
  "opsi": [
   "Plicae transversae recti di ampulla recti",
   "Taeniae coli yang berlanjut ke canalis analis",
   "Lig. suspensorium duodeni (Treitz)",
   "Valva ileocaecalis di ujung ileum",
   "Sudut anorektal yang dibentuk m. puborectalis"
  ],
  "kunciIndex": 4,
  "kunci": "Sudut anorektal yang dibentuk m. puborectalis",
  "rationale": "Kuliah (slide rectum dan canalis analis): m. puborectalis membentuk sudut anorektal; notes: kontinensia feses dijaga terutama oleh sudut anorektal dan kedua sfingter. Plicae transversae recti (±3) ada di rectum, tetapi tidak disebut sebagai mekanisme kontinensia.  —  **Diskriminator:** Puborectalis = 'tali gendongan' yang menekuk rectum menjadi sudut anorektal.",
  "grup": "Intestinum Crassum",
  "bahas": "Kuliah (slide rectum dan canalis analis): m. puborectalis membentuk sudut anorektal; notes: kontinensia feses dijaga terutama oleh sudut anorektal dan kedua sfingter. Plicae transversae recti (±3) ada di rectum, tetapi tidak disebut sebagai mekanisme kontinensia.",
  "diskriminator": "Puborectalis = 'tali gendongan' yang menekuk rectum menjadi sudut anorektal.",
  "level": "medium"
 },
 {
  "n": 110,
  "modul": "Anatomi · Integrasi Klinis",
  "q": "Cabang a. mesenterica inferior menurut kuliah adalah…",
  "opsi": [
   "A. colica dextra, a. colica media, dan a. ileocolica",
   "A. colica sinistra, aa. sigmoideae, dan a. rectalis superior",
   "A. gastrica sinistra, a. splenica, dan a. hepatica communis",
   "A. colica sinistra, a. colica media, dan a. rectalis inferior",
   "Aa. jejunales, aa. ileales, dan a. pancreaticoduodenalis inferior"
  ],
  "kunciIndex": 1,
  "kunci": "A. colica sinistra, aa. sigmoideae, dan a. rectalis superior",
  "rationale": "Kuliah (slide tiga cabang ventral aorta abdominalis): truncus coeliacus (T12) → a. gastrica sinistra, a. splenica, a. hepatica communis; a. mesenterica superior (L1) → a. pancreaticoduodenalis inferior, aa. jejunales et ileales, a. ileocolica, a. colica dextra, a. colica media; a. mesenterica inferior (L3) → a. colica sinistra, aa. sigmoideae, a. rectalis superior. A. rectalis inferior berasal dari a. pudenda interna.  —  **Diskriminator:** Colica media = SMA (midgut); colica sinistra = IMA (hindgut).",
  "grup": "Integrasi Klinis",
  "bahas": "Kuliah (slide tiga cabang ventral aorta abdominalis): truncus coeliacus (T12) → a. gastrica sinistra, a. splenica, a. hepatica communis; a. mesenterica superior (L1) → a. pancreaticoduodenalis inferior, aa. jejunales et ileales, a. ileocolica, a. colica dextra, a. colica media; a. mesenterica inferior (L3) → a. colica sinistra, aa. sigmoideae, a. rectalis superior. A. rectalis inferior berasal dari a. pudenda interna.",
  "diskriminator": "Colica media = SMA (midgut); colica sinistra = IMA (hindgut).",
  "level": "easy"
 },
 {
  "n": 111,
  "modul": "Anatomi · Integrasi Klinis",
  "q": "V. mesenterica inferior menurut kuliah umumnya bermuara ke…",
  "opsi": [
   "V. cava inferior",
   "V. renalis sinistra",
   "V. splenica",
   "V. mesenterica superior di depan duodenum",
   "V. iliaca communis sinistra"
  ],
  "kunciIndex": 2,
  "kunci": "V. splenica",
  "rationale": "Kuliah (slide sistem vena porta): v. portae hepatis dibentuk di belakang collum pancreatis oleh v. mesenterica superior dan v. splenica; v. mesenterica inferior umumnya bermuara ke v. splenica. Variasi muara ke v. mesenterica superior ada, tetapi bukan pola umum menurut kuliah. V. cava inferior adalah sistem sistemik, bukan porta.  —  **Diskriminator:** Semua vena usus mengalir ke sistem porta; IMV menumpang v. splenica.",
  "grup": "Integrasi Klinis",
  "bahas": "Kuliah (slide sistem vena porta): v. portae hepatis dibentuk di belakang collum pancreatis oleh v. mesenterica superior dan v. splenica; v. mesenterica inferior umumnya bermuara ke v. splenica. Variasi muara ke v. mesenterica superior ada, tetapi bukan pola umum menurut kuliah. V. cava inferior adalah sistem sistemik, bukan porta.",
  "diskriminator": "Semua vena usus mengalir ke sistem porta; IMV menumpang v. splenica.",
  "level": "medium"
 },
 {
  "n": 112,
  "modul": "Anatomi · Integrasi Klinis",
  "q": "Pernyataan yang BENAR tentang aorta abdominalis adalah…",
  "opsi": [
   "Terletak di lateral corpus vertebrae, sejajar processus transversus",
   "Terletak di kanan garis tengah, di sisi kanan v. cava inferior",
   "Masuk abdomen melalui hiatus oesophageus setinggi T10",
   "Terletak di anterior corpus vertebrae, sedikit di kiri garis tengah",
   "Mempercabangkan a. mesenterica inferior setinggi L1"
  ],
  "kunciIndex": 3,
  "kunci": "Terletak di anterior corpus vertebrae, sedikit di kiri garis tengah",
  "rationale": "**[UB asli · UB 1.3 #71]** Aorta abdominalis masuk melalui hiatus aorticus setinggi T12, berjalan di depan corpus vertebrae lumbales sedikit di kiri garis tengah, dengan v. cava inferior di sebelah kanannya, lalu bercabang menjadi aa. iliacae communes setinggi L4 (literatur). Kuliah: cabang ventralnya truncus coeliacus (T12), a. mesenterica superior (L1), a. mesenterica inferior (L3). Ruptur aneurismanya menimbulkan syok hipovolemik (literatur). **Catatan:** batang soal kating rancu ('Arteri abdominalis, fakta yang salah?') dan hanya memuat dua opsi; kuncinya 'terletak di lateralis vertebrae' sebagai pernyataan salah. Soal dirapikan menjadi pertanyaan pernyataan benar dengan pokok yang sama: aorta di ANTERIOR, bukan lateral, corpus vertebrae.  —  **Diskriminator:** Aorta di depan-kiri corpus vertebrae; VCI di depan-kanan.",
  "grup": "Integrasi Klinis",
  "bahas": "**[UB asli · UB 1.3 #71]** Aorta abdominalis masuk melalui hiatus aorticus setinggi T12, berjalan di depan corpus vertebrae lumbales sedikit di kiri garis tengah, dengan v. cava inferior di sebelah kanannya, lalu bercabang menjadi aa. iliacae communes setinggi L4 (literatur). Kuliah: cabang ventralnya truncus coeliacus (T12), a. mesenterica superior (L1), a. mesenterica inferior (L3). Ruptur aneurismanya menimbulkan syok hipovolemik (literatur). **Catatan:** batang soal kating rancu ('Arteri abdominalis, fakta yang salah?') dan hanya memuat dua opsi; kuncinya 'terletak di lateralis vertebrae' sebagai pernyataan salah. Soal dirapikan menjadi pertanyaan pernyataan benar dengan pokok yang sama: aorta di ANTERIOR, bukan lateral, corpus vertebrae.",
  "diskriminator": "Aorta di depan-kiri corpus vertebrae; VCI di depan-kanan.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #71"
 }
];
