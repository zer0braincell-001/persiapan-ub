/* Bank soal Blok 1.3 — MATERI DOSEN: Metabolisme Xenobiotik & Antioksidan (Prof. Ida Nurwati), PPT 52 slide.
   Disusun sendiri dari teks slide + render tiap slide (slide 11, 21, 29, 40, 51 hanya gambar/tabel). Bukan naskah
   asli; kunci dari analisis berkas. Butir UB asli ditandai [UB asli · UB 1.3 #n] (#13, 19, 20, 27, 28, 57, 65, 84).
   Ditandai **Catatan:** UB #19 batang kating rancu ("fungsi xenobiotik") dirapikan; UB #13 asam merkapturat juga
   nontoksik di bagan yang sama sehingga batang dipertegas "konjugasi langsung"; UB #27 pilihan a dan c identik di
   naskah, satu diganti reaksi superoksida dismutase; UB #28 dismutasi menghasilkan dua produk sehingga batang
   dipertegas "selain oksigen"; UB #65 (likopen pada tomat) tidak ada di slide mana pun, sumber kating artikel PubMed.
   Skema engine: { n, modul, q, opsi[], kunciIndex, kunci, rationale } + { grup, bahas, diskriminator, level }.
   Markup **tebal** saja (bukan HTML). Nomor n jangan diubah: progres localStorage dikunci per n. */
window.QUIZ_BANK = window.QUIZ_BANK || {};
window.QUIZ_BANK["ub-1-3-dosen-xenobiotik"] = [
 {
  "n": 1,
  "modul": "Biokimia · Pengantar & Dua Fase",
  "q": "Istilah xenobiotik berasal dari kata Yunani xenos, yang berarti…",
  "opsi": [
   "Asing, yaitu senyawa yang bukan berasal dari dalam tubuh",
   "Racun, yaitu senyawa yang merusak sel pada dosis kecil",
   "Larut, yaitu senyawa yang langsung dibuang lewat ginjal",
   "Obat, yaitu senyawa yang mengubah fungsi suatu organ tubuh",
   "Oksidan, yaitu senyawa yang menarik elektron dari sel"
  ],
  "kunciIndex": 0,
  "kunci": "Asing, yaitu senyawa yang bukan berasal dari dalam tubuh",
  "rationale": "Slide: xenobiotik berasal dari xenos (Yunani) = asing, yaitu senyawa asing yang masuk ke dalam tubuh (obat, zat adiktif, polutan, dan lain-lain). Jadi acuannya adalah ASAL senyawa, bukan sifat racun atau sifat kelarutannya.  —  **Diskriminator:** xenobiotik ditentukan oleh asal (dari luar tubuh), bukan oleh daya racunnya.",
  "grup": "Pengantar & Dua Fase",
  "bahas": "Slide: xenobiotik berasal dari xenos (Yunani) = asing, yaitu senyawa asing yang masuk ke dalam tubuh (obat, zat adiktif, polutan, dan lain-lain). Jadi acuannya adalah ASAL senyawa, bukan sifat racun atau sifat kelarutannya.",
  "diskriminator": "xenobiotik ditentukan oleh asal (dari luar tubuh), bukan oleh daya racunnya.",
  "level": "easy"
 },
 {
  "n": 2,
  "modul": "Biokimia · Pengantar & Dua Fase",
  "q": "Menurut kuliah, jalur masuk xenobiotik ke dalam tubuh adalah…",
  "opsi": [
   "Saluran cerna dan inhalasi saja, karena keduanya berbatas udara",
   "Kulit dan intravena saja, karena melewati sawar pembuluh",
   "Inhalasi, kulit, dan sekresi empedu dari hepatosit",
   "Saluran cerna, inhalasi, kulit, dan intravena",
   "Saluran cerna, inhalasi, kulit, dan filtrasi glomerulus"
  ],
  "kunciIndex": 3,
  "kunci": "Saluran cerna, inhalasi, kulit, dan intravena",
  "rationale": "Slide 2: xenobiotik masuk ke tubuh lewat digestif (saluran cerna), inhalasi, kulit, dan intravena. Sekresi empedu dan filtrasi glomerulus adalah jalur KELUAR (ekskresi), bukan jalur masuk.  —  **Diskriminator:** empedu dan urin = jalur ekskresi metabolit, bukan pintu masuk xenobiotik.",
  "grup": "Pengantar & Dua Fase",
  "bahas": "Slide 2: xenobiotik masuk ke tubuh lewat digestif (saluran cerna), inhalasi, kulit, dan intravena. Sekresi empedu dan filtrasi glomerulus adalah jalur KELUAR (ekskresi), bukan jalur masuk.",
  "diskriminator": "empedu dan urin = jalur ekskresi metabolit, bukan pintu masuk xenobiotik.",
  "level": "easy"
 },
 {
  "n": 3,
  "modul": "Biokimia · Pengantar & Dua Fase",
  "q": "**[UB asli · UB 1.3 #19]** Tujuan utama metabolisme xenobiotik di dalam tubuh adalah…",
  "opsi": [
   "Mengubah senyawa menjadi lebih nonpolar sehingga mudah disimpan",
   "Mengubah senyawa menjadi lebih polar sehingga mudah diekskresi",
   "Mengasetilasi semua obat lebih dulu sebelum masuk ke sirkulasi",
   "Membentuk hapten supaya antibodi dapat mengenali obat tersebut",
   "Menaikkan ikatan obat pada albumin supaya masa kerjanya panjang"
  ],
  "kunciIndex": 1,
  "kunci": "Mengubah senyawa menjadi lebih polar sehingga mudah diekskresi",
  "rationale": "**[UB asli · UB 1.3 #19]** Slide 3: tujuan kedua fase adalah meningkatkan kelarutan dalam air (polaritas) sehingga memudahkan ekskresi lewat urin atau empedu. Asetilasi hanya salah satu reaksi fase II, bukan tujuan; pembentukan hapten justru efek MERUGIKAN yang disebut di slide respon metabolisme. **Catatan:** batang soal kating berbunyi \"fungsi dari xenobiotik\"; yang dimaksud jelas tujuan METABOLISME xenobiotik, jadi batangnya dirapikan.  —  **Diskriminator:** senyawa nonpolar tertahan di tubuh karena direabsorpsi tubulus; yang polar ikut terbuang.",
  "grup": "Pengantar & Dua Fase",
  "bahas": "**[UB asli · UB 1.3 #19]** Slide 3: tujuan kedua fase adalah meningkatkan kelarutan dalam air (polaritas) sehingga memudahkan ekskresi lewat urin atau empedu. Asetilasi hanya salah satu reaksi fase II, bukan tujuan; pembentukan hapten justru efek MERUGIKAN yang disebut di slide respon metabolisme. **Catatan:** batang soal kating berbunyi \"fungsi dari xenobiotik\"; yang dimaksud jelas tujuan METABOLISME xenobiotik, jadi batangnya dirapikan.",
  "diskriminator": "senyawa nonpolar tertahan di tubuh karena direabsorpsi tubulus; yang polar ikut terbuang.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #19"
 },
 {
  "n": 4,
  "modul": "Biokimia · Pengantar & Dua Fase",
  "q": "Pasangan fase dan reaksi utamanya yang benar menurut kuliah adalah…",
  "opsi": [
   "Fase I konjugasi, fase II hidroksilasi",
   "Fase I hidrolisis, fase II hidroksilasi",
   "Fase I metilasi, fase II sulfasi saja",
   "Fase I glukuronidasi, fase II oksidasi",
   "Fase I hidroksilasi, fase II konjugasi"
  ],
  "kunciIndex": 4,
  "kunci": "Fase I hidroksilasi, fase II konjugasi",
  "rationale": "Slide 3: fase I = hidroksilasi, fase II = konjugasi. Hidrolisis memang terjadi di fase I tetapi bukan reaksi utamanya dan dikatalisis esterase, bukan sitokrom P450. Metilasi, sulfasi, dan glukuronidasi semuanya milik fase II.  —  **Diskriminator:** fase I memasang atau membuka gugus fungsional; fase II menempelkan molekul donor yang besar dan polar.",
  "grup": "Pengantar & Dua Fase",
  "bahas": "Slide 3: fase I = hidroksilasi, fase II = konjugasi. Hidrolisis memang terjadi di fase I tetapi bukan reaksi utamanya dan dikatalisis esterase, bukan sitokrom P450. Metilasi, sulfasi, dan glukuronidasi semuanya milik fase II.",
  "diskriminator": "fase I memasang atau membuka gugus fungsional; fase II menempelkan molekul donor yang besar dan polar.",
  "level": "medium"
 },
 {
  "n": 5,
  "modul": "Biokimia · Pengantar & Dua Fase",
  "q": "Seorang pria 39 tahun mendapat obat yang sangat lipofilik. Bila kedua fase metabolisme xenobiotik di hatinya terhambat berat, akibat yang paling mungkin adalah…",
  "opsi": [
   "Obat langsung dibuang lewat urin tanpa perlu diubah lebih dulu",
   "Obat terkonjugasi berlebihan sehingga kadar plasma cepat turun",
   "Obat tertahan lama di tubuh karena sulit diekskresi ginjal",
   "Obat berubah menjadi metabolit polar lewat jalur usus dan kulit",
   "Obat diekskresi utuh lewat empedu sehingga kadar plasma normal"
  ],
  "kunciIndex": 2,
  "kunci": "Obat tertahan lama di tubuh karena sulit diekskresi ginjal",
  "rationale": "Metabolit yang polar mudah dibuang lewat urin atau empedu; senyawa lipofilik yang tidak dimetabolisme akan difiltrasi lalu direabsorpsi kembali di tubulus dan terus bersirkulasi. Fase I di jaringan lain (paru, usus, kulit, ginjal) hanya menyumbang sedikit dan tidak dapat menggantikan hati yang rusak berat.  —  **Diskriminator:** lipofilik = direabsorpsi tubulus; polar = ikut urin.",
  "grup": "Pengantar & Dua Fase",
  "bahas": "Metabolit yang polar mudah dibuang lewat urin atau empedu; senyawa lipofilik yang tidak dimetabolisme akan difiltrasi lalu direabsorpsi kembali di tubulus dan terus bersirkulasi. Fase I di jaringan lain (paru, usus, kulit, ginjal) hanya menyumbang sedikit dan tidak dapat menggantikan hati yang rusak berat.",
  "diskriminator": "lipofilik = direabsorpsi tubulus; polar = ikut urin.",
  "level": "hard"
 },
 {
  "n": 6,
  "modul": "Biokimia · Fase I — Hidroksilasi",
  "q": "Reaksi utama fase I metabolisme xenobiotik dan enzim yang mengatalisisnya adalah…",
  "opsi": [
   "Hidroksilasi oleh monooksigenase sitokrom P450",
   "Hidrolisis oleh enzim esterase di dalam plasma darah",
   "Glukuronidasi oleh enzim glukuroniltransferase hati",
   "Konjugasi oleh enzim glutation S-transferase sitosol",
   "Asetilasi oleh enzim asetiltransferase di sitosol hati"
  ],
  "kunciIndex": 0,
  "kunci": "Hidroksilasi oleh monooksigenase sitokrom P450",
  "rationale": "Slide 4: reaksi utama fase I adalah hidroksilasi dengan enzim monooksigenase sitokrom P450. Esterase memang bekerja di fase I tetapi pada reaksi hidrolisis, sedangkan glukuroniltransferase, glutation S-transferase, dan asetiltransferase semuanya enzim fase II.  —  **Diskriminator:** fase I = P450 (hidroksilasi); nama enzim berakhiran -transferase hampir selalu fase II.",
  "grup": "Fase I — Hidroksilasi",
  "bahas": "Slide 4: reaksi utama fase I adalah hidroksilasi dengan enzim monooksigenase sitokrom P450. Esterase memang bekerja di fase I tetapi pada reaksi hidrolisis, sedangkan glukuroniltransferase, glutation S-transferase, dan asetiltransferase semuanya enzim fase II.",
  "diskriminator": "fase I = P450 (hidroksilasi); nama enzim berakhiran -transferase hampir selalu fase II.",
  "level": "easy"
 },
 {
  "n": 7,
  "modul": "Biokimia · Fase I — Hidroksilasi",
  "q": "Persamaan reaksi hidroksilasi fase I berbunyi RH + O2 + NADPH + H+ menghasilkan…",
  "opsi": [
   "R-OH + H2O2 + NADPH",
   "R-H + O2- + NADP+",
   "R-OH + O2 + NAD+",
   "R-OH + H2O + NADP+",
   "R-O-R + H2O + NADPH"
  ],
  "kunciIndex": 3,
  "kunci": "R-OH + H2O + NADP+",
  "rationale": "Slide 4: RH + O2 + NADPH + H+ menjadi R-OH + H2O + NADP+. Satu atom oksigen masuk ke substrat menjadi gugus hidroksil, satu atom lagi direduksi menjadi air, sementara NADPH teroksidasi menjadi NADP+. H2O2 dan superoksida adalah produk sampingan (ROS), bukan produk reaksi yang dituliskan di slide.  —  **Diskriminator:** monooksigenase: satu atom O ke substrat, satu atom O ke air.",
  "grup": "Fase I — Hidroksilasi",
  "bahas": "Slide 4: RH + O2 + NADPH + H+ menjadi R-OH + H2O + NADP+. Satu atom oksigen masuk ke substrat menjadi gugus hidroksil, satu atom lagi direduksi menjadi air, sementara NADPH teroksidasi menjadi NADP+. H2O2 dan superoksida adalah produk sampingan (ROS), bukan produk reaksi yang dituliskan di slide.",
  "diskriminator": "monooksigenase: satu atom O ke substrat, satu atom O ke air.",
  "level": "medium"
 },
 {
  "n": 8,
  "modul": "Biokimia · Fase I — Hidroksilasi",
  "q": "Donor elektron (kosubstrat tereduksi) pada reaksi monooksigenase fase I adalah…",
  "opsi": [
   "NADH",
   "NADPH",
   "FADH2",
   "PAPS",
   "UDP-asam glukuronat"
  ],
  "kunciIndex": 1,
  "kunci": "NADPH",
  "rationale": "Slide 4 menuliskan NADPH + H+ sebagai pemasok elektron bagi siklus P450 tereduksi dan teroksidasi. NADH adalah pembawa elektron rantai respirasi, sedangkan PAPS dan UDP-asam glukuronat adalah DONOR GUGUS pada fase II (sulfat dan glukuronid), bukan donor elektron.  —  **Diskriminator:** NADPH = reaksi biosintesis dan detoksifikasi; NADH = produksi ATP.",
  "grup": "Fase I — Hidroksilasi",
  "bahas": "Slide 4 menuliskan NADPH + H+ sebagai pemasok elektron bagi siklus P450 tereduksi dan teroksidasi. NADH adalah pembawa elektron rantai respirasi, sedangkan PAPS dan UDP-asam glukuronat adalah DONOR GUGUS pada fase II (sulfat dan glukuronid), bukan donor elektron.",
  "diskriminator": "NADPH = reaksi biosintesis dan detoksifikasi; NADH = produksi ATP.",
  "level": "medium"
 },
 {
  "n": 9,
  "modul": "Biokimia · Fase I — Hidroksilasi",
  "q": "Selain hidroksilasi, reaksi berikut juga dikatalisis enzim sitokrom P450 menurut kuliah, KECUALI…",
  "opsi": [
   "Dehalogenasi",
   "Desulfurasi",
   "Epoksidasi",
   "Deaminasi oksidatif",
   "Glukuronidasi"
  ],
  "kunciIndex": 4,
  "kunci": "Glukuronidasi",
  "rationale": "Slide 4: reaksi lain yang dikatalisis P450 adalah deaminasi, dehalogenasi, desulfurasi, epoksidasi, peroksigenasi, dan reduksi. Glukuronidasi adalah reaksi fase II dengan enzim glukuroniltransferase, jadi bukan pekerjaan P450.  —  **Diskriminator:** semua reaksi fase I mengubah gugus yang sudah ada; fase II menambahkan molekul donor.",
  "grup": "Fase I — Hidroksilasi",
  "bahas": "Slide 4: reaksi lain yang dikatalisis P450 adalah deaminasi, dehalogenasi, desulfurasi, epoksidasi, peroksigenasi, dan reduksi. Glukuronidasi adalah reaksi fase II dengan enzim glukuroniltransferase, jadi bukan pekerjaan P450.",
  "diskriminator": "semua reaksi fase I mengubah gugus yang sudah ada; fase II menambahkan molekul donor.",
  "level": "medium"
 },
 {
  "n": 10,
  "modul": "Biokimia · Fase I — Hidroksilasi",
  "q": "Reaksi fase I yang TIDAK dikatalisis sitokrom P450 melainkan enzim lain adalah…",
  "opsi": [
   "Epoksidasi oleh P450",
   "Peroksigenasi oleh hemoprotein",
   "Hidrolisis oleh esterase",
   "Deaminasi oleh monooksigenase",
   "Dehalogenasi oleh hemoprotein"
  ],
  "kunciIndex": 2,
  "kunci": "Hidrolisis oleh esterase",
  "rationale": "Slide 4 menyebut secara terpisah: reaksi lain pada fase I dengan enzim berbeda, yaitu hidrolisis oleh esterase. Epoksidasi, peroksigenasi, deaminasi, dan dehalogenasi masih masuk daftar reaksi yang dikerjakan P450.  —  **Diskriminator:** hidrolisis fase I = esterase; sisanya P450.",
  "grup": "Fase I — Hidroksilasi",
  "bahas": "Slide 4 menyebut secara terpisah: reaksi lain pada fase I dengan enzim berbeda, yaitu hidrolisis oleh esterase. Epoksidasi, peroksigenasi, deaminasi, dan dehalogenasi masih masuk daftar reaksi yang dikerjakan P450.",
  "diskriminator": "hidrolisis fase I = esterase; sisanya P450.",
  "level": "hard"
 },
 {
  "n": 11,
  "modul": "Biokimia · Fase I — Hidroksilasi",
  "q": "Menurut slide, reaksi fase I secara garis besar meliputi tiga hal, yaitu…",
  "opsi": [
   "Oksidasi, reduksi, dan hidrolisis",
   "Oksidasi, konjugasi, dan metilasi",
   "Reduksi, asetilasi, dan hidrolisis",
   "Hidrolisis, sulfasi, dan glukuronidasi",
   "Oksidasi, sulfasi, dan konjugasi glutation"
  ],
  "kunciIndex": 0,
  "kunci": "Oksidasi, reduksi, dan hidrolisis",
  "rationale": "Slide 5: oksidasi (penambahan gugus oksigen dan hilangnya hidrogen), reduksi (penambahan hidrogen dan hilangnya oksigen), serta hidrolisis (penambahan gugus OH dan H). Konjugasi, metilasi, asetilasi, sulfasi, dan glukuronidasi seluruhnya masuk fase II.  —  **Diskriminator:** fase I memakai tiga kata kerja kimia dasar; fase II memakai nama donor gugusnya.",
  "grup": "Fase I — Hidroksilasi",
  "bahas": "Slide 5: oksidasi (penambahan gugus oksigen dan hilangnya hidrogen), reduksi (penambahan hidrogen dan hilangnya oksigen), serta hidrolisis (penambahan gugus OH dan H). Konjugasi, metilasi, asetilasi, sulfasi, dan glukuronidasi seluruhnya masuk fase II.",
  "diskriminator": "fase I memakai tiga kata kerja kimia dasar; fase II memakai nama donor gugusnya.",
  "level": "easy"
 },
 {
  "n": 12,
  "modul": "Biokimia · Fase I — Hidroksilasi",
  "q": "Lokasi utama reaksi fase I beserta kompartemen selnya adalah…",
  "opsi": [
   "Hati, hanya di dalam matriks mitokondria hepatosit",
   "Ginjal, pada membran sel tubulus proksimal dan lisosom",
   "Usus halus, pada brush border enterosit dan badan Golgi",
   "Hati, pada membran retikulum endoplasma dan sitoplasma",
   "Paru, pada membran alveolus dan sitoplasma pneumosit"
  ],
  "kunciIndex": 3,
  "kunci": "Hati, pada membran retikulum endoplasma dan sitoplasma",
  "rationale": "Slide 6: lokasi fase I adalah hati, tepatnya membran retikulum endoplasma dan sitoplasma; jaringan lain yang ikut berperan adalah paru, usus, kulit, dan ginjal. Mitokondria memang memiliki sistem P450 untuk steroid, tetapi bukan yang ditekankan kuliah ini.  —  **Diskriminator:** P450 xenobiotik = mikrosom (retikulum endoplasma) hepatosit.",
  "grup": "Fase I — Hidroksilasi",
  "bahas": "Slide 6: lokasi fase I adalah hati, tepatnya membran retikulum endoplasma dan sitoplasma; jaringan lain yang ikut berperan adalah paru, usus, kulit, dan ginjal. Mitokondria memang memiliki sistem P450 untuk steroid, tetapi bukan yang ditekankan kuliah ini.",
  "diskriminator": "P450 xenobiotik = mikrosom (retikulum endoplasma) hepatosit.",
  "level": "easy"
 },
 {
  "n": 13,
  "modul": "Biokimia · Fase I — Hidroksilasi",
  "q": "Mengapa reaksi fase I justru dapat merugikan sel meskipun bertujuan detoksifikasi?",
  "opsi": [
   "Karena hidroksilasi membuat obat selalu kehilangan seluruh aktivitasnya",
   "Karena katalisis sitokrom P450 menghasilkan produk sampingan berupa ROS",
   "Karena hasilnya langsung berikatan dengan asam glukuronat di sitosol",
   "Karena fase I memakai habis simpanan asam amino glutamat hepatosit",
   "Karena fase I memindahkan obat dari hati ke jaringan lemak perifer"
  ],
  "kunciIndex": 1,
  "kunci": "Karena katalisis sitokrom P450 menghasilkan produk sampingan berupa ROS",
  "rationale": "Slide 7: sebagian besar reaksi fase I dikatalisis sitokrom P450 dan menghasilkan produk sampingan ROS, misalnya superoksida, radikal hidroksil, dan hidrogen peroksida; ROS merusak unsur di dalam mitokondria sampai terjadi kerusakan sel. Hidroksilasi memang umumnya menghentikan kerja obat, tetapi slide menegaskan tidak selalu.  —  **Diskriminator:** kerugian fase I datang dari ROS dan dari metabolit reaktif, bukan dari konjugasinya.",
  "grup": "Fase I — Hidroksilasi",
  "bahas": "Slide 7: sebagian besar reaksi fase I dikatalisis sitokrom P450 dan menghasilkan produk sampingan ROS, misalnya superoksida, radikal hidroksil, dan hidrogen peroksida; ROS merusak unsur di dalam mitokondria sampai terjadi kerusakan sel. Hidroksilasi memang umumnya menghentikan kerja obat, tetapi slide menegaskan tidak selalu.",
  "diskriminator": "kerugian fase I datang dari ROS dan dari metabolit reaktif, bukan dari konjugasinya.",
  "level": "hard"
 },
 {
  "n": 14,
  "modul": "Biokimia · Sitokrom P450",
  "q": "Sitokrom P450 secara struktur termasuk golongan…",
  "opsi": [
   "Glikoprotein dengan massa sekitar 55 kDa",
   "Flavoprotein dengan massa sekitar 25 kDa",
   "Lipoprotein dengan massa sekitar 110 kDa",
   "Metaloprotein seng dengan massa 55 kDa",
   "Hemoprotein dengan massa sekitar 55 kDa"
  ],
  "kunciIndex": 4,
  "kunci": "Hemoprotein dengan massa sekitar 55 kDa",
  "rationale": "Slide 8 dan 9: P450 adalah hemoprotein dengan massa 55 kDa. Katalase juga hemoprotein (4 gugus heme), sedangkan flavoprotein adalah enzim seperti xantin oksidase yang justru menjadi sumber superoksida.  —  **Diskriminator:** P450 dan katalase sama-sama hemoprotein; yang membedakan adalah jumlah heme dan reaksinya.",
  "grup": "Sitokrom P450",
  "bahas": "Slide 8 dan 9: P450 adalah hemoprotein dengan massa 55 kDa. Katalase juga hemoprotein (4 gugus heme), sedangkan flavoprotein adalah enzim seperti xantin oksidase yang justru menjadi sumber superoksida.",
  "diskriminator": "P450 dan katalase sama-sama hemoprotein; yang membedakan adalah jumlah heme dan reaksinya.",
  "level": "easy"
 },
 {
  "n": 15,
  "modul": "Biokimia · Sitokrom P450",
  "q": "Pernyataan yang benar mengenai peran sitokrom P450 pada obat adalah…",
  "opsi": [
   "Memetabolisme lebih dari 50 persen obat dan selalu menghilangkan seluruh aktivitas farmakologi obat tersebut",
   "Memetabolisme kurang dari 10 persen obat karena sebagian besar obat dibuang utuh",
   "Memetabolisme lebih dari 50 persen obat dan dapat menurunkan, menaikkan, atau tidak mengubah aktivitasnya",
   "Hanya memetabolisme senyawa endogen seperti steroid, tidak memetabolisme obat",
   "Hanya bekerja pada obat yang diberikan intravena karena melewati sirkulasi porta"
  ],
  "kunciIndex": 2,
  "kunci": "Memetabolisme lebih dari 50 persen obat dan dapat menurunkan, menaikkan, atau tidak mengubah aktivitasnya",
  "rationale": "Slide 8: P450 berperan pada fase I metabolisme bermacam xenobiotik, lebih dari 50 persen obat, dan efeknya dapat menurunkan, meningkatkan, atau tidak berpengaruh pada aktivitas obat. Slide yang sama menegaskan P450 juga memetabolisme senyawa endogen seperti steroid, jadi bukan salah satunya saja.  —  **Diskriminator:** P450 tidak selalu meng-inaktivasi: prodrug justru diaktifkan olehnya.",
  "grup": "Sitokrom P450",
  "bahas": "Slide 8: P450 berperan pada fase I metabolisme bermacam xenobiotik, lebih dari 50 persen obat, dan efeknya dapat menurunkan, meningkatkan, atau tidak berpengaruh pada aktivitas obat. Slide yang sama menegaskan P450 juga memetabolisme senyawa endogen seperti steroid, jadi bukan salah satunya saja.",
  "diskriminator": "P450 tidak selalu meng-inaktivasi: prodrug justru diaktifkan olehnya.",
  "level": "medium"
 },
 {
  "n": 16,
  "modul": "Biokimia · Sitokrom P450",
  "q": "Sifat sitokrom P450 yang membuatnya mampu bereaksi dengan berbagai macam senyawa adalah…",
  "opsi": [
   "Spesifisitas substratnya luas",
   "Jumlah gugus hemnya ada empat",
   "Letaknya di sitosol hepatosit",
   "Massanya yang kecil, 55 kDa",
   "Donor elektronnya berupa NADH"
  ],
  "kunciIndex": 0,
  "kunci": "Spesifisitas substratnya luas",
  "rationale": "Slide 8: P450 memiliki spesifisitas substrat luas sehingga bereaksi pada berbagai macam senyawa. Empat gugus heme adalah ciri katalase; letak P450 xenobiotik di membran retikulum endoplasma, dan donor elektronnya NADPH.  —  **Diskriminator:** spesifisitas luas = satu enzim, banyak substrat, konsekuensinya interaksi obat.",
  "grup": "Sitokrom P450",
  "bahas": "Slide 8: P450 memiliki spesifisitas substrat luas sehingga bereaksi pada berbagai macam senyawa. Empat gugus heme adalah ciri katalase; letak P450 xenobiotik di membran retikulum endoplasma, dan donor elektronnya NADPH.",
  "diskriminator": "spesifisitas luas = satu enzim, banyak substrat, konsekuensinya interaksi obat.",
  "level": "medium"
 },
 {
  "n": 17,
  "modul": "Biokimia · Sitokrom P450",
  "q": "Dapat diinduksinya dan dapat dihambatnya sitokrom P450 oleh obat tertentu paling tepat menimbulkan…",
  "opsi": [
   "Polimorfisme genetik enzim",
   "Reaksi hipersensitivitas tipe hapten",
   "Pembentukan radikal bebas superoksida",
   "Interaksi obat",
   "Sirosis hati"
  ],
  "kunciIndex": 3,
  "kunci": "Interaksi obat",
  "rationale": "Slide 9: P450 dapat diinduksi dan dapat dihambat oleh obat tertentu atau metabolitnya, dan keduanya berujung pada interaksi obat. Polimorfisme genetik adalah mekanisme terpisah yang menyebabkan metabolisme obat atipikal, sedangkan sirosis adalah kerusakan jaringan yang memengaruhi aktivitas enzim, bukan akibat induksi.  —  **Diskriminator:** induksi dan inhibisi = interaksi obat; polimorfisme = variasi bawaan antarindividu.",
  "grup": "Sitokrom P450",
  "bahas": "Slide 9: P450 dapat diinduksi dan dapat dihambat oleh obat tertentu atau metabolitnya, dan keduanya berujung pada interaksi obat. Polimorfisme genetik adalah mekanisme terpisah yang menyebabkan metabolisme obat atipikal, sedangkan sirosis adalah kerusakan jaringan yang memengaruhi aktivitas enzim, bukan akibat induksi.",
  "diskriminator": "induksi dan inhibisi = interaksi obat; polimorfisme = variasi bawaan antarindividu.",
  "level": "medium"
 },
 {
  "n": 18,
  "modul": "Biokimia · Sitokrom P450",
  "q": "Seorang pasien memetabolisme obat jauh lebih lambat daripada kebanyakan orang meskipun fungsi hatinya normal. Penjelasan yang paling sesuai kuliah adalah…",
  "opsi": [
   "Induksi sitokrom P450 oleh obat lain yang diminum bersamaan",
   "Polimorfisme genetik sitokrom P450 sehingga metabolismenya atipikal",
   "Kerusakan jaringan hati akibat sirosis yang belum terdeteksi",
   "Peningkatan jumlah gugus heme pada molekul sitokrom P450",
   "Peralihan reaksi fase I dari hati ke paru, usus, kulit, dan ginjal"
  ],
  "kunciIndex": 1,
  "kunci": "Polimorfisme genetik sitokrom P450 sehingga metabolismenya atipikal",
  "rationale": "Slide 9: P450 memiliki polimorfisme genetik yang menghasilkan metabolisme obat atipikal; karena itu genotyping profil P450 dipakai untuk individualisasi terapi. Sirosis dikesampingkan karena fungsi hati disebut normal, sedangkan induksi justru mempercepat, bukan memperlambat metabolisme.  —  **Diskriminator:** hati normal tapi metabolisme menyimpang = polimorfisme, bukan kerusakan jaringan.",
  "grup": "Sitokrom P450",
  "bahas": "Slide 9: P450 memiliki polimorfisme genetik yang menghasilkan metabolisme obat atipikal; karena itu genotyping profil P450 dipakai untuk individualisasi terapi. Sirosis dikesampingkan karena fungsi hati disebut normal, sedangkan induksi justru mempercepat, bukan memperlambat metabolisme.",
  "diskriminator": "hati normal tapi metabolisme menyimpang = polimorfisme, bukan kerusakan jaringan.",
  "level": "hard"
 },
 {
  "n": 19,
  "modul": "Biokimia · Sitokrom P450",
  "q": "Seorang pria 52 tahun dengan sirosis hepatis mendapat obat yang dimetabolisme sitokrom P450. Konsekuensi yang perlu diantisipasi adalah…",
  "opsi": [
   "Aktivitas enzim meningkat sehingga obat cepat habis dan dosis perlu dinaikkan",
   "Obat tidak lagi dimetabolisme hati dan seluruhnya diubah menjadi hapten",
   "Metabolisme beralih seluruhnya ke ginjal sehingga dosis tidak perlu diubah",
   "Reaksi fase II tetap normal sehingga kadar obat dalam plasma tidak berubah",
   "Aktivitas enzim menurun sehingga obat menumpuk dan dosis perlu diturunkan"
  ],
  "kunciIndex": 4,
  "kunci": "Aktivitas enzim menurun sehingga obat menumpuk dan dosis perlu diturunkan",
  "rationale": "Slide 9: bila terjadi kerusakan jaringan, misalnya sirosis, aktivitas P450 terpengaruh dan metabolisme obat terganggu. Terganggunya metabolisme berarti bersihan obat menurun dan obat menumpuk. Jaringan lain hanya menyumbang sebagian kecil fase I, sehingga tidak dapat menggantikan hati.  —  **Diskriminator:** hati rusak = bersihan turun = dosis diturunkan, bukan dinaikkan.",
  "grup": "Sitokrom P450",
  "bahas": "Slide 9: bila terjadi kerusakan jaringan, misalnya sirosis, aktivitas P450 terpengaruh dan metabolisme obat terganggu. Terganggunya metabolisme berarti bersihan obat menurun dan obat menumpuk. Jaringan lain hanya menyumbang sebagian kecil fase I, sehingga tidak dapat menggantikan hati.",
  "diskriminator": "hati rusak = bersihan turun = dosis diturunkan, bukan dinaikkan.",
  "level": "hard"
 },
 {
  "n": 20,
  "modul": "Biokimia · Sitokrom P450",
  "q": "Pada nomenklatur CYP3A4, angka 3, huruf A, dan angka 4 berturut-turut menunjukkan…",
  "opsi": [
   "Isoform, famili, dan subfamili enzim",
   "Subfamili, famili, dan isoform enzim",
   "Famili, subfamili, dan isoform enzim",
   "Jumlah heme, lokasi, dan massa enzim",
   "Kromosom, famili, dan jumlah substrat"
  ],
  "kunciIndex": 2,
  "kunci": "Famili, subfamili, dan isoform enzim",
  "rationale": "Slide 10: simbol CYP adalah singkatan sitokrom, dengan sistem CYP(famili) lalu huruf (subfamili) lalu angka isoform. Jadi angka pertama famili, huruf berikutnya subfamili, angka terakhir menunjuk enzim atau gen tertentu.  —  **Diskriminator:** urutan penamaan selalu dari kelompok besar ke kecil: famili, subfamili, isoform.",
  "grup": "Sitokrom P450",
  "bahas": "Slide 10: simbol CYP adalah singkatan sitokrom, dengan sistem CYP(famili) lalu huruf (subfamili) lalu angka isoform. Jadi angka pertama famili, huruf berikutnya subfamili, angka terakhir menunjuk enzim atau gen tertentu.",
  "diskriminator": "urutan penamaan selalu dari kelompok besar ke kecil: famili, subfamili, isoform.",
  "level": "easy"
 },
 {
  "n": 21,
  "modul": "Biokimia · Sitokrom P450",
  "q": "Menurut tabel isozim pada kuliah, isozim P450 dengan porsi metabolisme obat paling besar adalah…",
  "opsi": [
   "CYP3A4 (sekitar 52 persen)",
   "CYP2D6 (sekitar 25 persen)",
   "CYP2C (sekitar 20 persen)",
   "CYP1A2 (sekitar 2 persen)",
   "CYP2E1 (sekitar 40 persen)"
  ],
  "kunciIndex": 0,
  "kunci": "CYP3A4 (sekitar 52 persen)",
  "rationale": "Slide 11 (tabel): CYP1A2 2 persen, famili CYP2C 20 persen, CYP2D6 25 persen, CYP3A4 52 persen. CYP2E1 memang ada dan disebut pada bagan asetaminofen, tetapi tidak muncul di tabel porsi ini.  —  **Diskriminator:** urutan porsi dari besar ke kecil: 3A4, 2D6, 2C, 1A2.",
  "grup": "Sitokrom P450",
  "bahas": "Slide 11 (tabel): CYP1A2 2 persen, famili CYP2C 20 persen, CYP2D6 25 persen, CYP3A4 52 persen. CYP2E1 memang ada dan disebut pada bagan asetaminofen, tetapi tidak muncul di tabel porsi ini.",
  "diskriminator": "urutan porsi dari besar ke kecil: 3A4, 2D6, 2C, 1A2.",
  "level": "medium"
 },
 {
  "n": 22,
  "modul": "Biokimia · Sitokrom P450",
  "q": "Seorang perokok berat memerlukan dosis teofilin lebih tinggi daripada orang yang tidak merokok. Dasar yang paling sesuai tabel kuliah adalah…",
  "opsi": [
   "Merokok menghambat CYP1A2 sehingga teofilin menumpuk di darah",
   "Merokok menginduksi CYP3A4 yang memetabolisme kuinidin dan warfarin",
   "Merokok menghambat CYP2D6 yang memetabolisme kodein dan imipramin",
   "Merokok menginduksi CYP1A2 yang memetabolisme teofilin",
   "Merokok menginduksi CYP2C yang memetabolisme diazepam dan fenitoin"
  ],
  "kunciIndex": 3,
  "kunci": "Merokok menginduksi CYP1A2 yang memetabolisme teofilin",
  "rationale": "Slide 11 (tabel): CYP1A2 bersubstrat asetaminofen dan teofilin, dengan induktor barbecue dan merokok serta inhibitor antibiotik golongan kuinolon. Induksi mempercepat metabolisme sehingga kadar obat turun dan dosis perlu dinaikkan; inhibisi memberi akibat sebaliknya.  —  **Diskriminator:** induktor mempercepat bersihan (butuh dosis lebih besar); inhibitor memperlambat (risiko toksik).",
  "grup": "Sitokrom P450",
  "bahas": "Slide 11 (tabel): CYP1A2 bersubstrat asetaminofen dan teofilin, dengan induktor barbecue dan merokok serta inhibitor antibiotik golongan kuinolon. Induksi mempercepat metabolisme sehingga kadar obat turun dan dosis perlu dinaikkan; inhibisi memberi akibat sebaliknya.",
  "diskriminator": "induktor mempercepat bersihan (butuh dosis lebih besar); inhibitor memperlambat (risiko toksik).",
  "level": "hard"
 },
 {
  "n": 23,
  "modul": "Biokimia · Fase II — Glukuronidasi & Sulfasi",
  "q": "Lima tipe reaksi fase II yang disebut kuliah adalah…",
  "opsi": [
   "Glukuronidasi, sulfasi, hidroksilasi, asetilasi, dan metilasi",
   "Glukuronidasi, sulfasi, konjugasi glutation, asetilasi, metilasi",
   "Glukuronidasi, hidrolisis, konjugasi glutation, reduksi, metilasi",
   "Sulfasi, epoksidasi, konjugasi glutation, asetilasi, dan reduksi",
   "Sulfasi, deaminasi, konjugasi glutation, metilasi, dan hidrolisis"
  ],
  "kunciIndex": 1,
  "kunci": "Glukuronidasi, sulfasi, konjugasi glutation, asetilasi, metilasi",
  "rationale": "Slide 12 sampai 14: fase II terdiri atas konjugasi dengan asam glukuronat, sulfat, glutation, asetat, dan metilasi. Hidroksilasi, hidrolisis, epoksidasi, deaminasi, dan reduksi semuanya reaksi fase I.  —  **Diskriminator:** jika namanya menyebut donor gugus (glukuronat, sulfat, asetat, metil, glutation) berarti fase II.",
  "grup": "Fase II — Glukuronidasi & Sulfasi",
  "bahas": "Slide 12 sampai 14: fase II terdiri atas konjugasi dengan asam glukuronat, sulfat, glutation, asetat, dan metilasi. Hidroksilasi, hidrolisis, epoksidasi, deaminasi, dan reduksi semuanya reaksi fase I.",
  "diskriminator": "jika namanya menyebut donor gugus (glukuronat, sulfat, asetat, metil, glutation) berarti fase II.",
  "level": "easy"
 },
 {
  "n": 24,
  "modul": "Biokimia · Fase II — Glukuronidasi & Sulfasi",
  "q": "Donor gugus pada reaksi glukuronidasi adalah…",
  "opsi": [
   "Adenosin 3'-fosfat-5'-fosfosulfat",
   "S-adenosilmetionin",
   "Asetil-KoA dari mitokondria",
   "Glutation tereduksi (GSH)",
   "UDP-asam glukuronat"
  ],
  "kunciIndex": 4,
  "kunci": "UDP-asam glukuronat",
  "rationale": "Slide 14: donor glukuronid adalah UDP-glucuronic acid, yang terikat pada gugus oksigen, nitrogen, atau sulfat pada substrat. PAPS adalah donor sulfat, S-adenosilmetionin donor metil, asetil-KoA donor asetil, dan GSH donor pada konjugasi glutation.  —  **Diskriminator:** hafalkan pasangan donor: glukuronid UDP-GlcA, sulfat PAPS, metil SAM, asetil asetil-KoA.",
  "grup": "Fase II — Glukuronidasi & Sulfasi",
  "bahas": "Slide 14: donor glukuronid adalah UDP-glucuronic acid, yang terikat pada gugus oksigen, nitrogen, atau sulfat pada substrat. PAPS adalah donor sulfat, S-adenosilmetionin donor metil, asetil-KoA donor asetil, dan GSH donor pada konjugasi glutation.",
  "diskriminator": "hafalkan pasangan donor: glukuronid UDP-GlcA, sulfat PAPS, metil SAM, asetil asetil-KoA.",
  "level": "easy"
 },
 {
  "n": 25,
  "modul": "Biokimia · Fase II — Glukuronidasi & Sulfasi",
  "q": "Enzim glukuroniltransferase menurut kuliah terdapat di…",
  "opsi": [
   "Mitokondria dan membran lisosom",
   "Sitosol hepatosit saja, tidak di membran",
   "Retikulum endoplasma dan sitosol",
   "Membran plasma enterosit dan badan Golgi",
   "Nukleus dan membran retikulum endoplasma"
  ],
  "kunciIndex": 2,
  "kunci": "Retikulum endoplasma dan sitosol",
  "rationale": "Slide 14 menyebut enzim glukuroniltransferase berada di retikulum endoplasma dan sitosol. Bandingkan dengan asetiltransferase dan glutation S-transferase yang terutama di sitosol sel hati.  —  **Diskriminator:** glukuronidasi berbagi tempat dengan P450 di retikulum endoplasma; konjugasi lain lebih ke sitosol.",
  "grup": "Fase II — Glukuronidasi & Sulfasi",
  "bahas": "Slide 14 menyebut enzim glukuroniltransferase berada di retikulum endoplasma dan sitosol. Bandingkan dengan asetiltransferase dan glutation S-transferase yang terutama di sitosol sel hati.",
  "diskriminator": "glukuronidasi berbagi tempat dengan P450 di retikulum endoplasma; konjugasi lain lebih ke sitosol.",
  "level": "medium"
 },
 {
  "n": 26,
  "modul": "Biokimia · Fase II — Glukuronidasi & Sulfasi",
  "q": "**[UB asli · UB 1.3 #84]** Senyawa berikut yang menurut kuliah merupakan substrat reaksi glukuronidasi adalah…",
  "opsi": [
   "2-asetilaminofluoren",
   "Isoniazid",
   "Arilamin",
   "Diazepam",
   "Teofilin"
  ],
  "kunciIndex": 0,
  "kunci": "2-asetilaminofluoren",
  "rationale": "**[UB asli · UB 1.3 #84]** Slide 14: substrat glukuronidasi adalah 2-asetilaminofluoren, anilin, asam benzoat, meprobamat, fenol, dan steroid. Isoniazid adalah substrat ASETILASI (slide 19); arilamin bersama alkohol dan fenol adalah substrat SULFASI (slide 15); diazepam dan teofilin adalah substrat fase I sitokrom P450 pada tabel isozim. Pilihan di naskah kating hanya tiga butir dan satu butir kosong, jadi dilengkapi dengan pengecoh tetangga dari slide yang sama.  —  **Diskriminator:** isoniazid selalu asetilasi; arilamin dan alkohol sulfasi; 2-asetilaminofluoren glukuronidasi.",
  "grup": "Fase II — Glukuronidasi & Sulfasi",
  "bahas": "**[UB asli · UB 1.3 #84]** Slide 14: substrat glukuronidasi adalah 2-asetilaminofluoren, anilin, asam benzoat, meprobamat, fenol, dan steroid. Isoniazid adalah substrat ASETILASI (slide 19); arilamin bersama alkohol dan fenol adalah substrat SULFASI (slide 15); diazepam dan teofilin adalah substrat fase I sitokrom P450 pada tabel isozim. Pilihan di naskah kating hanya tiga butir dan satu butir kosong, jadi dilengkapi dengan pengecoh tetangga dari slide yang sama.",
  "diskriminator": "isoniazid selalu asetilasi; arilamin dan alkohol sulfasi; 2-asetilaminofluoren glukuronidasi.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #84"
 },
 {
  "n": 27,
  "modul": "Biokimia · Fase II — Glukuronidasi & Sulfasi",
  "q": "Glukuronidasi xenobiotik disebut mirip dengan proses fisiologis berikut…",
  "opsi": [
   "Konjugasi asam empedu dengan glisin",
   "Sintesis glikogen dari UDP-glukosa",
   "Sulfasi hormon steroid di kelenjar adrenal",
   "Glukuronidasi bilirubin di hepatosit",
   "Asetilasi histon di dalam inti sel hati"
  ],
  "kunciIndex": 3,
  "kunci": "Glukuronidasi bilirubin di hepatosit",
  "rationale": "Slide 14 menyatakan glukuronidasi xenobiotik mirip dengan proses glukuronidasi bilirubin, yang sama-sama memakai UDP-asam glukuronat dan enzim glukuroniltransferase di hepatosit. Sintesis glikogen memakai UDP-glukosa, bukan UDP-asam glukuronat.  —  **Diskriminator:** satu enzim yang sama menangani bilirubin dan banyak obat, sehingga keduanya bisa saling bersaing.",
  "grup": "Fase II — Glukuronidasi & Sulfasi",
  "bahas": "Slide 14 menyatakan glukuronidasi xenobiotik mirip dengan proses glukuronidasi bilirubin, yang sama-sama memakai UDP-asam glukuronat dan enzim glukuroniltransferase di hepatosit. Sintesis glikogen memakai UDP-glukosa, bukan UDP-asam glukuronat.",
  "diskriminator": "satu enzim yang sama menangani bilirubin dan banyak obat, sehingga keduanya bisa saling bersaing.",
  "level": "medium"
 },
 {
  "n": 28,
  "modul": "Biokimia · Fase II — Glukuronidasi & Sulfasi",
  "q": "Donor sulfat pada reaksi sulfasi fase II adalah…",
  "opsi": [
   "Adenosin trifosfat dan ion sulfat bebas",
   "Adenosin 3'-fosfat-5'-fosfosulfat (PAPS)",
   "S-adenosilmetionin yang membawa sulfat",
   "Sistein bebas hasil penguraian glutation",
   "UDP-sulfat yang dibentuk di retikulum"
  ],
  "kunciIndex": 1,
  "kunci": "Adenosin 3'-fosfat-5'-fosfosulfat (PAPS)",
  "rationale": "Slide 15: donor sulfat adalah PAPS, yaitu adenosin 3'-fosfat-5'-fosfosulfat. Sulfat bebas tidak langsung dipakai, harus diaktifkan lebih dulu menjadi PAPS; S-adenosilmetionin membawa gugus metil, bukan sulfat.  —  **Diskriminator:** gugus apa pun harus diaktifkan dulu oleh nukleotida sebelum dikonjugasikan.",
  "grup": "Fase II — Glukuronidasi & Sulfasi",
  "bahas": "Slide 15: donor sulfat adalah PAPS, yaitu adenosin 3'-fosfat-5'-fosfosulfat. Sulfat bebas tidak langsung dipakai, harus diaktifkan lebih dulu menjadi PAPS; S-adenosilmetionin membawa gugus metil, bukan sulfat.",
  "diskriminator": "gugus apa pun harus diaktifkan dulu oleh nukleotida sebelum dikonjugasikan.",
  "level": "easy"
 },
 {
  "n": 29,
  "modul": "Biokimia · Fase II — Glukuronidasi & Sulfasi",
  "q": "Kelompok senyawa yang menurut kuliah diikat pada reaksi sulfasi adalah…",
  "opsi": [
   "Alkohol, steroid, dan meprobamat",
   "Asam benzoat, anilin, dan steroid",
   "Isoniazid, anilin, dan asam benzoat",
   "Fenol, isoniazid, dan asam benzoat",
   "Alkohol, fenol, dan arilamin"
  ],
  "kunciIndex": 4,
  "kunci": "Alkohol, fenol, dan arilamin",
  "rationale": "Slide 15: yang diikat pada sulfasi adalah alkohol, fenol, dan arilamin. Steroid, meprobamat, asam benzoat, dan anilin ada di daftar substrat GLUKURONIDASI, sedangkan isoniazid masuk asetilasi. Fenol memang muncul di kedua daftar, sehingga pembeda harus dicari pada senyawa lain dalam pilihan.  —  **Diskriminator:** fenol adalah satu-satunya substrat yang dipakai dua jalur sekaligus (glukuronidasi dan sulfasi).",
  "grup": "Fase II — Glukuronidasi & Sulfasi",
  "bahas": "Slide 15: yang diikat pada sulfasi adalah alkohol, fenol, dan arilamin. Steroid, meprobamat, asam benzoat, dan anilin ada di daftar substrat GLUKURONIDASI, sedangkan isoniazid masuk asetilasi. Fenol memang muncul di kedua daftar, sehingga pembeda harus dicari pada senyawa lain dalam pilihan.",
  "diskriminator": "fenol adalah satu-satunya substrat yang dipakai dua jalur sekaligus (glukuronidasi dan sulfasi).",
  "level": "hard"
 },
 {
  "n": 30,
  "modul": "Biokimia · Fase II — Glukuronidasi & Sulfasi",
  "q": "**[UB asli · UB 1.3 #13]** Seorang lelaki datang ke puskesmas dengan demam dan nyeri kepala lalu diberi asetaminofen. Hasil konjugasi langsung asetaminofen yang bersifat nontoksik adalah…",
  "opsi": [
   "NAPQI",
   "Glutation",
   "Glukuronida",
   "Sistein bebas",
   "Asam urat"
  ],
  "kunciIndex": 2,
  "kunci": "Glukuronida",
  "rationale": "**[UB asli · UB 1.3 #13]** Bagan asetaminofen pada slide: asetaminofen dikonjugasi menjadi glukuronida dan sulfat yang keduanya nontoksik, sementara jalur sitokrom P450 (2E1) menghasilkan NAPQI yang toksik. Glutation bukan hasil konjugasi melainkan senyawa yang MENGIKAT NAPQI. **Catatan:** pada bagan yang sama, konjugat sistein dan asam merkapturat juga ditulis nontoksik, tetapi keduanya berasal dari penanganan NAPQI, bukan konjugasi langsung asetaminofen; karena naskah kating memasukkan asam merkapturat sebagai pengecoh, batang soal dipertegas menjadi \"konjugasi langsung\".  —  **Diskriminator:** dua jalur aman asetaminofen = glukuronidasi dan sulfasi; jalur P450 justru membentuk metabolit toksik.",
  "grup": "Fase II — Glukuronidasi & Sulfasi",
  "bahas": "**[UB asli · UB 1.3 #13]** Bagan asetaminofen pada slide: asetaminofen dikonjugasi menjadi glukuronida dan sulfat yang keduanya nontoksik, sementara jalur sitokrom P450 (2E1) menghasilkan NAPQI yang toksik. Glutation bukan hasil konjugasi melainkan senyawa yang MENGIKAT NAPQI. **Catatan:** pada bagan yang sama, konjugat sistein dan asam merkapturat juga ditulis nontoksik, tetapi keduanya berasal dari penanganan NAPQI, bukan konjugasi langsung asetaminofen; karena naskah kating memasukkan asam merkapturat sebagai pengecoh, batang soal dipertegas menjadi \"konjugasi langsung\".",
  "diskriminator": "dua jalur aman asetaminofen = glukuronidasi dan sulfasi; jalur P450 justru membentuk metabolit toksik.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #13"
 },
 {
  "n": 31,
  "modul": "Biokimia · Konjugasi Glutation",
  "q": "Glutation (GSH) adalah tripeptida yang tersusun atas…",
  "opsi": [
   "Asam glutamat, sistein, dan glisin",
   "Asam glutamat, metionin, dan glisin",
   "Asam aspartat, sistein, dan alanin",
   "Glutamin, sistein, dan asam aspartat",
   "Glisin, metionin, dan asam aspartat"
  ],
  "kunciIndex": 0,
  "kunci": "Asam glutamat, sistein, dan glisin",
  "rationale": "Slide 16 dan 37: glutation atau gamma-glutamilsisteinilglisin adalah tripeptida dari asam glutamat, sistein, dan glisin. Gugus SH yang menjadi inti kerjanya berasal dari sistein, bukan metionin.  —  **Diskriminator:** gugus reaktif glutation ada pada sistein; nama panjangnya sudah menyebut ketiga asam aminonya.",
  "grup": "Konjugasi Glutation",
  "bahas": "Slide 16 dan 37: glutation atau gamma-glutamilsisteinilglisin adalah tripeptida dari asam glutamat, sistein, dan glisin. Gugus SH yang menjadi inti kerjanya berasal dari sistein, bukan metionin.",
  "diskriminator": "gugus reaktif glutation ada pada sistein; nama panjangnya sudah menyebut ketiga asam aminonya.",
  "level": "easy"
 },
 {
  "n": 32,
  "modul": "Biokimia · Konjugasi Glutation",
  "q": "Enzim yang mengatalisis konjugasi xenobiotik dengan glutation dan lokasi terbanyaknya adalah…",
  "opsi": [
   "Glutation peroksidase, banyak di sitosol hati",
   "Glutation reduktase, banyak di membran mitokondria",
   "Gamma-glutamil transferase, banyak di tubulus ginjal",
   "Glutation S-transferase, banyak di sitosol hati",
   "Glukuroniltransferase, banyak di retikulum endoplasma"
  ],
  "kunciIndex": 3,
  "kunci": "Glutation S-transferase, banyak di sitosol hati",
  "rationale": "Slide 16: reaksinya R + GSH menjadi R-S-G dengan enzim glutation S-transferase yang terdapat banyak di liver, tepatnya sitosol. Glutation peroksidase mengurai H2O2, glutation reduktase mengembalikan GSSG menjadi GSH, dan gamma-glutamil transferase mengangkut asam amino di ginjal.  —  **Diskriminator:** S-transferase menempelkan GSH ke xenobiotik; peroksidase memakai GSH untuk mengurai peroksida.",
  "grup": "Konjugasi Glutation",
  "bahas": "Slide 16: reaksinya R + GSH menjadi R-S-G dengan enzim glutation S-transferase yang terdapat banyak di liver, tepatnya sitosol. Glutation peroksidase mengurai H2O2, glutation reduktase mengembalikan GSSG menjadi GSH, dan gamma-glutamil transferase mengangkut asam amino di ginjal.",
  "diskriminator": "S-transferase menempelkan GSH ke xenobiotik; peroksidase memakai GSH untuk mengurai peroksida.",
  "level": "easy"
 },
 {
  "n": 33,
  "modul": "Biokimia · Konjugasi Glutation",
  "q": "Substrat konjugasi glutation menurut kuliah adalah xenobiotik yang bersifat…",
  "opsi": [
   "Nukleofilik, termasuk antioksidan tertentu",
   "Elektrofilik, termasuk karsinogen tertentu",
   "Sangat polar sehingga sukar menembus membran",
   "Bermuatan negatif kuat seperti ion sulfat bebas",
   "Berukuran besar seperti protein plasma teroksidasi"
  ],
  "kunciIndex": 1,
  "kunci": "Elektrofilik, termasuk karsinogen tertentu",
  "rationale": "Slide 16: substrat konjugasi glutation adalah xenobiotik elektrofilik, termasuk karsinogen tertentu. Logikanya, gugus SH glutation bersifat nukleofilik sehingga menyerang molekul elektrofilik yang jika dibiarkan akan menyerang DNA dan protein sel.  —  **Diskriminator:** nukleofil (GSH) menetralkan elektrofil (metabolit reaktif) sebelum mengenai DNA.",
  "grup": "Konjugasi Glutation",
  "bahas": "Slide 16: substrat konjugasi glutation adalah xenobiotik elektrofilik, termasuk karsinogen tertentu. Logikanya, gugus SH glutation bersifat nukleofilik sehingga menyerang molekul elektrofilik yang jika dibiarkan akan menyerang DNA dan protein sel.",
  "diskriminator": "nukleofil (GSH) menetralkan elektrofil (metabolit reaktif) sebelum mengenai DNA.",
  "level": "medium"
 },
 {
  "n": 34,
  "modul": "Biokimia · Konjugasi Glutation",
  "q": "Setelah terkonjugasi dengan glutation, substrat mengalami pembuangan gugus glisinil dan glutamil serta penambahan gugus asetil sehingga akhirnya menjadi…",
  "opsi": [
   "Asam glukuronat yang lalu diekskresi",
   "Glutation teroksidasi (GSSG) di sitosol",
   "Asam amino sistein bebas di dalam darah",
   "Asam urat yang dibuang lewat urin ginjal",
   "Asam merkapturat yang lalu diekskresi"
  ],
  "kunciIndex": 4,
  "kunci": "Asam merkapturat yang lalu diekskresi",
  "rationale": "Slide 16: pasca konjugasi, substrat kehilangan gugus glisinil dan glutamil lalu gugus sisteinilnya diasetilasi sehingga terbentuk asam merkapturat yang diekskresi. GSSG adalah bentuk teroksidasi glutation pada fungsi antioksidan, bukan produk jalur konjugasi ini.  —  **Diskriminator:** ujung jalur konjugasi glutation selalu asam merkapturat di urin.",
  "grup": "Konjugasi Glutation",
  "bahas": "Slide 16: pasca konjugasi, substrat kehilangan gugus glisinil dan glutamil lalu gugus sisteinilnya diasetilasi sehingga terbentuk asam merkapturat yang diekskresi. GSSG adalah bentuk teroksidasi glutation pada fungsi antioksidan, bukan produk jalur konjugasi ini.",
  "diskriminator": "ujung jalur konjugasi glutation selalu asam merkapturat di urin.",
  "level": "hard"
 },
 {
  "n": 35,
  "modul": "Biokimia · Konjugasi Glutation",
  "q": "**[UB asli · UB 1.3 #20]** Senyawa yang mengubah N-asetil-p-benzokuinonimin (NAPQI) menjadi asam merkapturat adalah…",
  "opsi": [
   "Glukuronida",
   "Sistein bebas",
   "Glutation",
   "Vitamin C",
   "Quercetin"
  ],
  "kunciIndex": 2,
  "kunci": "Glutation",
  "rationale": "**[UB asli · UB 1.3 #20]** Bagan asetaminofen pada slide: NAPQI yang toksik ditangkap glutation lalu diubah menjadi konjugat sistein dan asam merkapturat yang nontoksik; sejalan dengan slide 16 yang menempatkan asam merkapturat sebagai produk akhir konjugasi glutation. Sistein adalah bagian dari rangkaian hasil, bukan senyawa yang mengonjugasi; vitamin C dan quercetin antioksidan non-enzimatik yang tidak membentuk konjugat merkapturat.  —  **Diskriminator:** merkapturat selalu menandakan jalur glutation, karena asalnya dari gugus sisteinil GSH.",
  "grup": "Konjugasi Glutation",
  "bahas": "**[UB asli · UB 1.3 #20]** Bagan asetaminofen pada slide: NAPQI yang toksik ditangkap glutation lalu diubah menjadi konjugat sistein dan asam merkapturat yang nontoksik; sejalan dengan slide 16 yang menempatkan asam merkapturat sebagai produk akhir konjugasi glutation. Sistein adalah bagian dari rangkaian hasil, bukan senyawa yang mengonjugasi; vitamin C dan quercetin antioksidan non-enzimatik yang tidak membentuk konjugat merkapturat.",
  "diskriminator": "merkapturat selalu menandakan jalur glutation, karena asalnya dari gugus sisteinil GSH.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #20"
 },
 {
  "n": 36,
  "modul": "Biokimia · Konjugasi Glutation",
  "q": "Fungsi glutation pada penguraian hidrogen peroksida dijalankan bersama enzim…",
  "opsi": [
   "Glutation peroksidase",
   "Glutation S-transferase",
   "Superoksida dismutase",
   "Gamma-glutamil transferase",
   "Glukosa-6-fosfat dehidrogenase"
  ],
  "kunciIndex": 0,
  "kunci": "Glutation peroksidase",
  "rationale": "Slide 17 butir 1: penguraian H2O2 memakai enzim glutation peroksidase. Superoksida dismutase bekerja pada superoksida, bukan H2O2; glukosa-6-fosfat dehidrogenase memasok NADPH untuk mengembalikan glutation ke bentuk tereduksi, jadi perannya menyokong, bukan mengurai peroksida.  —  **Diskriminator:** superoksida ditangani SOD; hidrogen peroksida ditangani katalase dan glutation peroksidase.",
  "grup": "Konjugasi Glutation",
  "bahas": "Slide 17 butir 1: penguraian H2O2 memakai enzim glutation peroksidase. Superoksida dismutase bekerja pada superoksida, bukan H2O2; glukosa-6-fosfat dehidrogenase memasok NADPH untuk mengembalikan glutation ke bentuk tereduksi, jadi perannya menyokong, bukan mengurai peroksida.",
  "diskriminator": "superoksida ditangani SOD; hidrogen peroksida ditangani katalase dan glutation peroksidase.",
  "level": "medium"
 },
 {
  "n": 37,
  "modul": "Biokimia · Konjugasi Glutation",
  "q": "Fungsi glutation sebagai pengangkut asam amino melewati membran sel ginjal berlangsung lewat enzim…",
  "opsi": [
   "Glutation S-transferase",
   "Glutation peroksidase",
   "Asetiltransferase sitosol",
   "Gamma-glutamil transferase",
   "Glukuroniltransferase mikrosom"
  ],
  "kunciIndex": 3,
  "kunci": "Gamma-glutamil transferase",
  "rationale": "Slide 17 butir 3: asam amino bergabung dengan GSH membentuk gamma-glutamil asam amino dan sisteinilglisin, dengan enzim gamma-glutamil transferase. Enzim transferase lain pada daftar ini bekerja pada konjugasi xenobiotik, bukan transpor asam amino.  —  **Diskriminator:** nama enzim menyebut gugus yang dipindahkan: gamma-glutamil dipindahkan ke asam amino.",
  "grup": "Konjugasi Glutation",
  "bahas": "Slide 17 butir 3: asam amino bergabung dengan GSH membentuk gamma-glutamil asam amino dan sisteinilglisin, dengan enzim gamma-glutamil transferase. Enzim transferase lain pada daftar ini bekerja pada konjugasi xenobiotik, bukan transpor asam amino.",
  "diskriminator": "nama enzim menyebut gugus yang dipindahkan: gamma-glutamil dipindahkan ke asam amino.",
  "level": "hard"
 },
 {
  "n": 38,
  "modul": "Biokimia · Konjugasi Glutation",
  "q": "Seorang anak laki-laki dengan defisiensi glukosa-6-fosfat dehidrogenase mengalami anemia hemolitik setelah minum obat tertentu. Hubungan dengan glutation adalah…",
  "opsi": [
   "Produksi glutation S-transferase hati menurun sehingga obat tidak dapat dikonjugasikan sama sekali",
   "Pasokan untuk mempertahankan glutation tereduksi berkurang sehingga eritrosit tidak terlindung dari peroksida",
   "Glutation berubah seluruhnya menjadi asam merkapturat sehingga simpanan sistein tubuh habis",
   "Enzim gamma-glutamil transferase ginjal berhenti mengangkut asam amino ke dalam eritrosit",
   "Glutation tidak lagi mengikat besi dalam hemoglobin sehingga eritrosit pecah di limpa"
  ],
  "kunciIndex": 1,
  "kunci": "Pasokan untuk mempertahankan glutation tereduksi berkurang sehingga eritrosit tidak terlindung dari peroksida",
  "rationale": "Slide 17 butir 2 menyebut glutation sebagai pereduksi penting intraseluler yang mempertahankan gugus SH, dan memberi contoh defisiensi G6PD yang berujung anemia hemolitik. Jalur pentosa fosfat lewat G6PD memasok NADPH; tanpa NADPH, glutation tereduksi tidak dapat dipulihkan sehingga membran dan hemoglobin eritrosit rusak oleh peroksida (slide 35).  —  **Diskriminator:** eritrosit tidak punya mitokondria, jadi NADPH dari jalur pentosa fosfat satu-satunya penopang GSH.",
  "grup": "Konjugasi Glutation",
  "bahas": "Slide 17 butir 2 menyebut glutation sebagai pereduksi penting intraseluler yang mempertahankan gugus SH, dan memberi contoh defisiensi G6PD yang berujung anemia hemolitik. Jalur pentosa fosfat lewat G6PD memasok NADPH; tanpa NADPH, glutation tereduksi tidak dapat dipulihkan sehingga membran dan hemoglobin eritrosit rusak oleh peroksida (slide 35).",
  "diskriminator": "eritrosit tidak punya mitokondria, jadi NADPH dari jalur pentosa fosfat satu-satunya penopang GSH.",
  "level": "hard"
 },
 {
  "n": 39,
  "modul": "Biokimia · Asetilasi & Metilasi",
  "q": "Reaksi asetilasi fase II berlangsung menurut persamaan…",
  "opsi": [
   "X + KoA menjadi asetil-X + asetil-KoA",
   "X + asetil-KoA menjadi X-glukuronida + KoA",
   "X + PAPS menjadi asetil-X + adenosin fosfat",
   "X + S-adenosilmetionin menjadi asetil-X + KoA",
   "X + asetil-KoA menjadi asetil-X + KoA"
  ],
  "kunciIndex": 4,
  "kunci": "X + asetil-KoA menjadi asetil-X + KoA",
  "rationale": "Slide 18 dan 19: X + asetil-KoA menghasilkan asetil-X + KoA, dengan enzim asetiltransferase. PAPS dan S-adenosilmetionin adalah donor untuk sulfasi dan metilasi, bukan untuk asetilasi.  —  **Diskriminator:** donor melepaskan gugusnya dan tersisa pembawanya: asetil-KoA menjadi KoA.",
  "grup": "Asetilasi & Metilasi",
  "bahas": "Slide 18 dan 19: X + asetil-KoA menghasilkan asetil-X + KoA, dengan enzim asetiltransferase. PAPS dan S-adenosilmetionin adalah donor untuk sulfasi dan metilasi, bukan untuk asetilasi.",
  "diskriminator": "donor melepaskan gugusnya dan tersisa pembawanya: asetil-KoA menjadi KoA.",
  "level": "easy"
 },
 {
  "n": 40,
  "modul": "Biokimia · Asetilasi & Metilasi",
  "q": "Enzim asetiltransferase menurut kuliah terutama terdapat di…",
  "opsi": [
   "Membran retikulum endoplasma hati",
   "Membran lisosom",
   "Sitosol sel hati",
   "Brush border sel epitel usus halus",
   "Sitosol sel tubulus proksimal ginjal"
  ],
  "kunciIndex": 2,
  "kunci": "Sitosol sel hati",
  "rationale": "Slide 18 dan 19 menuliskan enzim asetiltransferase berada di sitosol, terutama pada sel liver. Retikulum endoplasma adalah tempat P450 dan glukuroniltransferase.  —  **Diskriminator:** reaksi konjugasi sitosolik: asetilasi dan konjugasi glutation; reaksi mikrosomal: hidroksilasi dan glukuronidasi.",
  "grup": "Asetilasi & Metilasi",
  "bahas": "Slide 18 dan 19 menuliskan enzim asetiltransferase berada di sitosol, terutama pada sel liver. Retikulum endoplasma adalah tempat P450 dan glukuroniltransferase.",
  "diskriminator": "reaksi konjugasi sitosolik: asetilasi dan konjugasi glutation; reaksi mikrosomal: hidroksilasi dan glukuronidasi.",
  "level": "easy"
 },
 {
  "n": 41,
  "modul": "Biokimia · Asetilasi & Metilasi",
  "q": "Substrat reaksi asetilasi yang disebut kuliah adalah…",
  "opsi": [
   "Isoniazid",
   "Meprobamat",
   "Asam benzoat",
   "Anilin",
   "Alkohol"
  ],
  "kunciIndex": 0,
  "kunci": "Isoniazid",
  "rationale": "Slide 18 dan 19: substrat asetilasi adalah isoniazid, dan sifat polimorfisme enzimnya dapat berakibat toksik (contoh INH). Meprobamat, asam benzoat, dan anilin adalah substrat glukuronidasi, sedangkan alkohol substrat sulfasi.  —  **Diskriminator:** INH adalah penanda tetap untuk asetilasi, sekaligus contoh polimorfisme enzim fase II.",
  "grup": "Asetilasi & Metilasi",
  "bahas": "Slide 18 dan 19: substrat asetilasi adalah isoniazid, dan sifat polimorfisme enzimnya dapat berakibat toksik (contoh INH). Meprobamat, asam benzoat, dan anilin adalah substrat glukuronidasi, sedangkan alkohol substrat sulfasi.",
  "diskriminator": "INH adalah penanda tetap untuk asetilasi, sekaligus contoh polimorfisme enzim fase II.",
  "level": "medium"
 },
 {
  "n": 42,
  "modul": "Biokimia · Asetilasi & Metilasi",
  "q": "Seorang pasien tuberkulosis mendapat isoniazid dan mengalami efek toksik, sementara pasien lain dengan dosis sama tidak. Penjelasan yang sesuai slide asetilasi adalah…",
  "opsi": [
   "Perbedaan jumlah gugus heme pada enzim asetiltransferase",
   "Perbedaan tempat kerja enzim antara sitosol dan mikrosom",
   "Perbedaan donor asetil yang dipakai, asetil-KoA atau PAPS",
   "Sifat polimorfisme enzim asetiltransferase antarindividu",
   "Perbedaan kecepatan hidrolisis isoniazid oleh enzim esterase"
  ],
  "kunciIndex": 3,
  "kunci": "Sifat polimorfisme enzim asetiltransferase antarindividu",
  "rationale": "Slide 18 menuliskan secara eksplisit: sifat polimorfisme enzim dapat berakibat toksik, dengan contoh INH. Kecepatan asetilasi yang berbeda antarindividu (asetilator cepat dan lambat) membuat kadar obat dan metabolitnya berbeda meski dosisnya sama.  —  **Diskriminator:** respons sangat berbeda pada dosis sama = polimorfisme enzim, baik di fase I maupun fase II.",
  "grup": "Asetilasi & Metilasi",
  "bahas": "Slide 18 menuliskan secara eksplisit: sifat polimorfisme enzim dapat berakibat toksik, dengan contoh INH. Kecepatan asetilasi yang berbeda antarindividu (asetilator cepat dan lambat) membuat kadar obat dan metabolitnya berbeda meski dosisnya sama.",
  "diskriminator": "respons sangat berbeda pada dosis sama = polimorfisme enzim, baik di fase I maupun fase II.",
  "level": "hard"
 },
 {
  "n": 43,
  "modul": "Biokimia · Asetilasi & Metilasi",
  "q": "Donor gugus metil pada reaksi metilasi fase II adalah…",
  "opsi": [
   "L-metionin bebas",
   "S-adenosilmetionin",
   "Metiltransferase dalam mikrosom",
   "Asetil-KoA dari matriks mitokondria",
   "UDP-asam glukuronat dalam sitosol"
  ],
  "kunciIndex": 1,
  "kunci": "S-adenosilmetionin",
  "rationale": "Slide 19 dan 20: donor metil adalah S-adenosilmetionin, yang disebut juga metionin aktif, dengan enzim metiltransferase. L-metionin baru menjadi donor setelah diaktifkan oleh ATP; metiltransferase adalah enzimnya, bukan donornya.  —  **Diskriminator:** bedakan donor (S-adenosilmetionin) dari enzim (metiltransferase).",
  "grup": "Asetilasi & Metilasi",
  "bahas": "Slide 19 dan 20: donor metil adalah S-adenosilmetionin, yang disebut juga metionin aktif, dengan enzim metiltransferase. L-metionin baru menjadi donor setelah diaktifkan oleh ATP; metiltransferase adalah enzimnya, bukan donornya.",
  "diskriminator": "bedakan donor (S-adenosilmetionin) dari enzim (metiltransferase).",
  "level": "easy"
 },
 {
  "n": 44,
  "modul": "Biokimia · Asetilasi & Metilasi",
  "q": "Pembentukan S-adenosilmetionin pada bagan metilasi berlangsung dari…",
  "opsi": [
   "L-metionin + GTP, dengan pelepasan H2O saja",
   "L-sistein + ATP, dengan pelepasan Pi dan PPi",
   "L-metionin + asetil-KoA, dengan pelepasan KoA",
   "L-glutamat + ATP, dengan pelepasan Pi dan PPi",
   "L-metionin + ATP, dengan pelepasan Pi dan PPi"
  ],
  "kunciIndex": 4,
  "kunci": "L-metionin + ATP, dengan pelepasan Pi dan PPi",
  "rationale": "Slide 20: L-metionin + ATP menghasilkan S-adenosil metionin (metionin aktif) disertai pelepasan Pi dan PPi, lalu gugus metilnya diserahkan kepada substrat X. Sistein dan glutamat adalah penyusun glutation, bukan bahan metionin aktif.  —  **Diskriminator:** aktivasi memakai ATP dan melepas dua jenis fosfat, tanda hidrolisis sampai AMP.",
  "grup": "Asetilasi & Metilasi",
  "bahas": "Slide 20: L-metionin + ATP menghasilkan S-adenosil metionin (metionin aktif) disertai pelepasan Pi dan PPi, lalu gugus metilnya diserahkan kepada substrat X. Sistein dan glutamat adalah penyusun glutation, bukan bahan metionin aktif.",
  "diskriminator": "aktivasi memakai ATP dan melepas dua jenis fosfat, tanda hidrolisis sampai AMP.",
  "level": "medium"
 },
 {
  "n": 45,
  "modul": "Biokimia · Respon Metabolisme & Toksisitas",
  "q": "Respon metabolisme xenobiotik disebut menguntungkan karena…",
  "opsi": [
   "Metabolitnya menjadi hapten sehingga dikenali oleh sistem imun",
   "Metabolitnya berikatan kovalen dengan makromolekul di dalam sel",
   "Metabolitnya menjadi polar sehingga dapat diekskresi keluar tubuh",
   "Metabolitnya tertimbun di dalam jaringan lemak sehingga tidak ikut beredar",
   "Metabolitnya berubah menjadi radikal bebas yang cepat terurai"
  ],
  "kunciIndex": 2,
  "kunci": "Metabolitnya menjadi polar sehingga dapat diekskresi keluar tubuh",
  "rationale": "Slide 22: respon menguntungkan karena metabolit yang dihasilkan menjadi zat polar sehingga dapat diekskresi keluar tubuh. Pilihan lain justru deretan respon MERUGIKAN yang disebut slide yang sama.  —  **Diskriminator:** menguntungkan = polar dan keluar; merugikan = reaktif dan mengikat makromolekul.",
  "grup": "Respon Metabolisme & Toksisitas",
  "bahas": "Slide 22: respon menguntungkan karena metabolit yang dihasilkan menjadi zat polar sehingga dapat diekskresi keluar tubuh. Pilihan lain justru deretan respon MERUGIKAN yang disebut slide yang sama.",
  "diskriminator": "menguntungkan = polar dan keluar; merugikan = reaktif dan mengikat makromolekul.",
  "level": "easy"
 },
 {
  "n": 46,
  "modul": "Biokimia · Respon Metabolisme & Toksisitas",
  "q": "Ikatan kovalen metabolit reaktif dengan makromolekul sel menurut kuliah menimbulkan…",
  "opsi": [
   "Kerusakan DNA, RNA, dan protein sehingga terjadi cedera sel",
   "Pembentukan antibodi yang menyerang metabolit di sirkulasi",
   "Peningkatan kelarutan metabolit sehingga ekskresi dipercepat",
   "Penghambatan sitokrom P450 sehingga fase I berhenti bekerja",
   "Pembentukan asam merkapturat yang langsung dibuang ke urin"
  ],
  "kunciIndex": 0,
  "kunci": "Kerusakan DNA, RNA, dan protein sehingga terjadi cedera sel",
  "rationale": "Slide 23: pengikatan kovalen dengan makromolekul sel merusak DNA, RNA, dan protein. Pembentukan antibodi adalah jalur lain, yaitu bila metabolit bertindak sebagai hapten.  —  **Diskriminator:** satu metabolit reaktif, tiga akibat berbeda: cedera sel langsung, hapten, dan mutasi.",
  "grup": "Respon Metabolisme & Toksisitas",
  "bahas": "Slide 23: pengikatan kovalen dengan makromolekul sel merusak DNA, RNA, dan protein. Pembentukan antibodi adalah jalur lain, yaitu bila metabolit bertindak sebagai hapten.",
  "diskriminator": "satu metabolit reaktif, tiga akibat berbeda: cedera sel langsung, hapten, dan mutasi.",
  "level": "medium"
 },
 {
  "n": 47,
  "modul": "Biokimia · Respon Metabolisme & Toksisitas",
  "q": "Metabolit xenobiotik yang berikatan dengan makromolekul dan menjadi hapten akan menyebabkan…",
  "opsi": [
   "Mutasi gen yang berlanjut menjadi pertumbuhan sel kanker",
   "Kerusakan langsung rantai DNA tanpa keterlibatan sistem imun",
   "Peningkatan aktivitas sitokrom P450 lewat mekanisme induksi",
   "Rangsangan pembentukan antibodi dan reaksi hipersensitivitas",
   "Pembentukan radikal hidroksil lewat reaksi Fenton di sitosol"
  ],
  "kunciIndex": 3,
  "kunci": "Rangsangan pembentukan antibodi dan reaksi hipersensitivitas",
  "rationale": "Slide 22 dan 23: metabolit yang menjadi hapten merangsang pembentukan antibodi dan menyebabkan reaksi hipersensitivitas yang berakibat cedera sel, yaitu kerusakan lewat mekanisme imunologi. Jalur mutasi yang berujung kanker adalah cabang bagan yang berbeda.  —  **Diskriminator:** hapten = molekul kecil yang baru bersifat antigenik setelah menempel pada protein tubuh.",
  "grup": "Respon Metabolisme & Toksisitas",
  "bahas": "Slide 22 dan 23: metabolit yang menjadi hapten merangsang pembentukan antibodi dan menyebabkan reaksi hipersensitivitas yang berakibat cedera sel, yaitu kerusakan lewat mekanisme imunologi. Jalur mutasi yang berujung kanker adalah cabang bagan yang berbeda.",
  "diskriminator": "hapten = molekul kecil yang baru bersifat antigenik setelah menempel pada protein tubuh.",
  "level": "medium"
 },
 {
  "n": 48,
  "modul": "Biokimia · Respon Metabolisme & Toksisitas",
  "q": "Benzo[a]piren disebut karsinogen tidak langsung karena…",
  "opsi": [
   "Hanya merusak DNA bila jumlahnya sangat besar di dalam jaringan",
   "Memerlukan aktivasi monooksigenase lebih dulu agar menjadi reaktif",
   "Bereaksi dengan DNA tanpa perlu diubah oleh enzim apa pun lebih dulu",
   "Merusak DNA lewat perantara antibodi yang terbentuk akibat hapten",
   "Baru aktif setelah dikonjugasikan dengan asam glukuronat di hati"
  ],
  "kunciIndex": 1,
  "kunci": "Memerlukan aktivasi monooksigenase lebih dulu agar menjadi reaktif",
  "rationale": "Slide 23: benzo[a]piren memerlukan aktivasi monooksigenase sehingga bersifat karsinogenik tidak langsung, sedangkan senyawa yang mengalami alkilasi bereaksi langsung dengan DNA dan disebut karsinogen langsung. Jadi pembedanya adalah perlu atau tidaknya bioaktivasi oleh enzim fase I.  —  **Diskriminator:** butuh P450 dulu = karsinogen tidak langsung; langsung mengalkilasi DNA = karsinogen langsung.",
  "grup": "Respon Metabolisme & Toksisitas",
  "bahas": "Slide 23: benzo[a]piren memerlukan aktivasi monooksigenase sehingga bersifat karsinogenik tidak langsung, sedangkan senyawa yang mengalami alkilasi bereaksi langsung dengan DNA dan disebut karsinogen langsung. Jadi pembedanya adalah perlu atau tidaknya bioaktivasi oleh enzim fase I.",
  "diskriminator": "butuh P450 dulu = karsinogen tidak langsung; langsung mengalkilasi DNA = karsinogen langsung.",
  "level": "medium"
 },
 {
  "n": 49,
  "modul": "Biokimia · Respon Metabolisme & Toksisitas",
  "q": "Senyawa pengalkilasi digolongkan sebagai karsinogen langsung karena…",
  "opsi": [
   "Menjadi reaktif hanya setelah dihidroksilasi sitokrom P450",
   "Membentuk hapten yang memicu antibodi perusak inti sel",
   "Memerlukan konjugasi glutation sebelum menyerang rantai DNA",
   "Menghasilkan radikal bebas superoksida di dalam mitokondria",
   "Bereaksi langsung dengan DNA tanpa aktivasi enzim lebih dulu"
  ],
  "kunciIndex": 4,
  "kunci": "Bereaksi langsung dengan DNA tanpa aktivasi enzim lebih dulu",
  "rationale": "Slide 23 membedakan dua jenis karsinogen kimiawi: yang perlu aktivasi monooksigenase seperti benzo[a]piren, dan senyawa pengalkilasi yang langsung bereaksi dengan DNA. Konjugasi glutation justru upaya tubuh menetralkan senyawa elektrofilik semacam itu.  —  **Diskriminator:** perlu bioaktivasi atau tidak adalah satu-satunya pembeda dua golongan karsinogen kimiawi.",
  "grup": "Respon Metabolisme & Toksisitas",
  "bahas": "Slide 23 membedakan dua jenis karsinogen kimiawi: yang perlu aktivasi monooksigenase seperti benzo[a]piren, dan senyawa pengalkilasi yang langsung bereaksi dengan DNA. Konjugasi glutation justru upaya tubuh menetralkan senyawa elektrofilik semacam itu.",
  "diskriminator": "perlu bioaktivasi atau tidak adalah satu-satunya pembeda dua golongan karsinogen kimiawi.",
  "level": "medium"
 },
 {
  "n": 50,
  "modul": "Biokimia · Respon Metabolisme & Toksisitas",
  "q": "Faktor yang disebut kuliah memengaruhi aktivitas enzim metabolisme xenobiotik adalah…",
  "opsi": [
   "Golongan darah",
   "Tinggi badan dan berat badan",
   "Usia dan jenis kelamin",
   "Tekanan darah dan denyut nadi",
   "Jumlah eritrosit dan kadar hemoglobin"
  ],
  "kunciIndex": 2,
  "kunci": "Usia dan jenis kelamin",
  "rationale": "Slide 24: aktivitas enzim yang terlibat pada metabolisme xenobiotik dipengaruhi usia, jenis kelamin, dan faktor lain. Slide 9 menambahkan faktor lain yang konkret, yaitu induksi atau inhibisi oleh obat, polimorfisme genetik, dan kerusakan jaringan hati.  —  **Diskriminator:** faktor bawaan (usia, kelamin, polimorfisme) berbeda dari faktor didapat (obat lain, sirosis).",
  "grup": "Respon Metabolisme & Toksisitas",
  "bahas": "Slide 24: aktivitas enzim yang terlibat pada metabolisme xenobiotik dipengaruhi usia, jenis kelamin, dan faktor lain. Slide 9 menambahkan faktor lain yang konkret, yaitu induksi atau inhibisi oleh obat, polimorfisme genetik, dan kerusakan jaringan hati.",
  "diskriminator": "faktor bawaan (usia, kelamin, polimorfisme) berbeda dari faktor didapat (obat lain, sirosis).",
  "level": "easy"
 },
 {
  "n": 51,
  "modul": "Biokimia · ROS, RNS & Superoksida Dismutase",
  "q": "Contoh spesies oksigen reaktif (ROS) yang disebut kuliah adalah…",
  "opsi": [
   "Superoksida, radikal hidroksil, dan hidrogen peroksida",
   "Superoksida, peroksinitrit, dan nitrogen dioksida",
   "Nitric oxide, peroksinitrit, dan nitrogen dioksida",
   "Hidrogen peroksida, nitric oxide, dan ozon atmosfer",
   "Radikal hidroksil, nitric oxide, dan singlet oksigen"
  ],
  "kunciIndex": 0,
  "kunci": "Superoksida, radikal hidroksil, dan hidrogen peroksida",
  "rationale": "Slide 7 dan 25: ROS mencakup superoksida, radikal hidroksil, hidrogen peroksida, radikal peroksil, hidroperoksida organik, singlet oksigen, dan ozon. Nitric oxide, peroksinitrit, dan nitrogen dioksida masuk daftar RNS pada slide 26.  —  **Diskriminator:** jika namanya mengandung nitrogen (NO, ONOO-, NO2) berarti RNS, bukan ROS.",
  "grup": "ROS, RNS & Superoksida Dismutase",
  "bahas": "Slide 7 dan 25: ROS mencakup superoksida, radikal hidroksil, hidrogen peroksida, radikal peroksil, hidroperoksida organik, singlet oksigen, dan ozon. Nitric oxide, peroksinitrit, dan nitrogen dioksida masuk daftar RNS pada slide 26.",
  "diskriminator": "jika namanya mengandung nitrogen (NO, ONOO-, NO2) berarti RNS, bukan ROS.",
  "level": "easy"
 },
 {
  "n": 52,
  "modul": "Biokimia · ROS, RNS & Superoksida Dismutase",
  "q": "Menurut tabel ROS, spesies dengan waktu paruh paling singkat (sekitar 10 pangkat minus 9 detik) dan paling reaktif adalah…",
  "opsi": [
   "Anion superoksida",
   "Hidrogen peroksida",
   "Singlet oksigen",
   "Radikal hidroksil",
   "Hidroperoksida organik"
  ],
  "kunciIndex": 3,
  "kunci": "Radikal hidroksil",
  "rationale": "Slide 25: radikal hidroksil memiliki waktu paruh sekitar 10 pangkat minus 9 detik, sangat sangat reaktif, dan dihasilkan pada reaksi Fenton. Superoksida 10 pangkat minus 6 detik, singlet oksigen 10 pangkat minus 4 detik, sedangkan hidrogen peroksida dan hidroperoksida organik tergolong stabil.  —  **Diskriminator:** makin pendek waktu paruh, makin reaktif, dan makin dekat jaraknya merusak dari tempat terbentuk.",
  "grup": "ROS, RNS & Superoksida Dismutase",
  "bahas": "Slide 25: radikal hidroksil memiliki waktu paruh sekitar 10 pangkat minus 9 detik, sangat sangat reaktif, dan dihasilkan pada reaksi Fenton. Superoksida 10 pangkat minus 6 detik, singlet oksigen 10 pangkat minus 4 detik, sedangkan hidrogen peroksida dan hidroperoksida organik tergolong stabil.",
  "diskriminator": "makin pendek waktu paruh, makin reaktif, dan makin dekat jaraknya merusak dari tempat terbentuk.",
  "level": "hard"
 },
 {
  "n": 53,
  "modul": "Biokimia · ROS, RNS & Superoksida Dismutase",
  "q": "Menurut tabel ROS pada kuliah, spesies yang bersifat stabil adalah…",
  "opsi": [
   "Hidrogen peroksida dan radikal hidroksil",
   "Hidrogen peroksida dan hidroperoksida organik",
   "Anion superoksida dan singlet oksigen",
   "Radikal peroksil dan radikal hidroksil",
   "Singlet oksigen dan ozon atmosferik"
  ],
  "kunciIndex": 1,
  "kunci": "Hidrogen peroksida dan hidroperoksida organik",
  "rationale": "Slide 25 menandai H2O2 dan ROOH sebagai stabil; ROOH bahkan bereaksi dengan ion logam transisi menghasilkan spesies reaktif. Justru karena stabil, H2O2 dapat menyeberangi membran dan menjangkau tempat lain sebelum diurai katalase atau glutation peroksidase.  —  **Diskriminator:** stabil bukan berarti aman: H2O2 menjadi radikal hidroksil bila bertemu logam transisi.",
  "grup": "ROS, RNS & Superoksida Dismutase",
  "bahas": "Slide 25 menandai H2O2 dan ROOH sebagai stabil; ROOH bahkan bereaksi dengan ion logam transisi menghasilkan spesies reaktif. Justru karena stabil, H2O2 dapat menyeberangi membran dan menjangkau tempat lain sebelum diurai katalase atau glutation peroksidase.",
  "diskriminator": "stabil bukan berarti aman: H2O2 menjadi radikal hidroksil bila bertemu logam transisi.",
  "level": "medium"
 },
 {
  "n": 54,
  "modul": "Biokimia · ROS, RNS & Superoksida Dismutase",
  "q": "Menurut tabel, anion superoksida terutama dihasilkan di…",
  "opsi": [
   "Lisosom dan aparatus Golgi hepatosit",
   "Sitosol eritrosit dan plasma darah",
   "Inti sel dan membran retikulum kasar",
   "Atmosfer, lalu masuk lewat inhalasi",
   "Mitokondria dan sistem kardiovaskular"
  ],
  "kunciIndex": 4,
  "kunci": "Mitokondria dan sistem kardiovaskular",
  "rationale": "Slide 25: superoksida dengan waktu paruh 10 pangkat minus 6 detik dihasilkan di mitokondria, di sistem kardiovaskular, dan yang lain. Ozon adalah spesies yang disebut berada di atmosfer, bukan superoksida.  —  **Diskriminator:** rantai respirasi mitokondria adalah sumber ROS endogen terbesar.",
  "grup": "ROS, RNS & Superoksida Dismutase",
  "bahas": "Slide 25: superoksida dengan waktu paruh 10 pangkat minus 6 detik dihasilkan di mitokondria, di sistem kardiovaskular, dan yang lain. Ozon adalah spesies yang disebut berada di atmosfer, bukan superoksida.",
  "diskriminator": "rantai respirasi mitokondria adalah sumber ROS endogen terbesar.",
  "level": "medium"
 },
 {
  "n": 55,
  "modul": "Biokimia · ROS, RNS & Superoksida Dismutase",
  "q": "Pernyataan yang benar tentang spesies nitrogen reaktif menurut kuliah adalah…",
  "opsi": [
   "Peroksinitrit terbentuk dari hidrogen peroksida dan nitrat",
   "Nitric oxide terbentuk dari reaksi Fenton di mitokondria",
   "Peroksinitrit terbentuk dari superoksida dan nitric oxide",
   "Nitrogen dioksida dihasilkan enzim superoksida dismutase",
   "Nitric oxide bersifat stabil dengan waktu paruh paling lama"
  ],
  "kunciIndex": 2,
  "kunci": "Peroksinitrit terbentuk dari superoksida dan nitric oxide",
  "rationale": "Slide 26: peroksinitrit (ONOO-) terbentuk dari superoksida dan oksida nitrat dengan waktu paruh 10 pangkat minus 3 detik; nitric oxide berperan sebagai neurotransmitter dan pengatur tekanan darah; nitrogen dioksida terbentuk selama polusi atmosfer. Reaksi Fenton menghasilkan radikal hidroksil, bukan nitric oxide.  —  **Diskriminator:** peroksinitrit adalah titik temu jalur ROS dan RNS, karena bahannya satu dari tiap kelompok.",
  "grup": "ROS, RNS & Superoksida Dismutase",
  "bahas": "Slide 26: peroksinitrit (ONOO-) terbentuk dari superoksida dan oksida nitrat dengan waktu paruh 10 pangkat minus 3 detik; nitric oxide berperan sebagai neurotransmitter dan pengatur tekanan darah; nitrogen dioksida terbentuk selama polusi atmosfer. Reaksi Fenton menghasilkan radikal hidroksil, bukan nitric oxide.",
  "diskriminator": "peroksinitrit adalah titik temu jalur ROS dan RNS, karena bahannya satu dari tiap kelompok.",
  "level": "medium"
 },
 {
  "n": 56,
  "modul": "Biokimia · ROS, RNS & Superoksida Dismutase",
  "q": "Fungsi fisiologis nitric oxide yang disebut tabel RNS adalah…",
  "opsi": [
   "Neurotransmitter dan pengatur tekanan darah",
   "Pengurai hidrogen peroksida di dalam eritrosit",
   "Donor gugus metil pada reaksi fase II hati",
   "Pengangkut asam amino melewati membran ginjal",
   "Penghambat xantin oksidase pada jaringan iskemik"
  ],
  "kunciIndex": 0,
  "kunci": "Neurotransmitter dan pengatur tekanan darah",
  "rationale": "Slide 26 menuliskan nitric oxide sebagai neurotransmitter dan pengatur tekanan darah. Penguraian H2O2 adalah tugas katalase dan glutation peroksidase, transpor asam amino tugas glutation, dan penghambatan xantin oksidase adalah efek flavonoid.  —  **Diskriminator:** NO adalah contoh radikal yang punya fungsi fisiologis, bukan semata perusak.",
  "grup": "ROS, RNS & Superoksida Dismutase",
  "bahas": "Slide 26 menuliskan nitric oxide sebagai neurotransmitter dan pengatur tekanan darah. Penguraian H2O2 adalah tugas katalase dan glutation peroksidase, transpor asam amino tugas glutation, dan penghambatan xantin oksidase adalah efek flavonoid.",
  "diskriminator": "NO adalah contoh radikal yang punya fungsi fisiologis, bukan semata perusak.",
  "level": "easy"
 },
 {
  "n": 57,
  "modul": "Biokimia · ROS, RNS & Superoksida Dismutase",
  "q": "Superoksida menurut kuliah terbentuk apabila…",
  "opsi": [
   "Hidrogen peroksida bereaksi dengan ion besi lewat jalur reaksi Fenton",
   "Oksigen bereaksi dengan nitric oxide pada endotel pembuluh darah",
   "Glutation tereduksi menyerahkan atom hidrogen kepada radikal lipid",
   "Flavin tereduksi, misalnya pada xantin oksidase, dioksidasi univalen oleh oksigen",
   "Katalase memecah dua molekul hidrogen peroksida menjadi air dan oksigen"
  ],
  "kunciIndex": 3,
  "kunci": "Flavin tereduksi, misalnya pada xantin oksidase, dioksidasi univalen oleh oksigen",
  "rationale": "Slide 30: superoksida terbentuk kalau flavin tereduksi, misalnya pada xantin oksidase, dioksidasi kembali secara univalen oleh molekul oksigen, dengan persamaan Enz-Flavin-H2 + O2 menjadi Enz-Flavin-H + O2- + H+. Reaksi Fenton menghasilkan radikal hidroksil, sedangkan katalase justru membuang peroksida.  —  **Diskriminator:** univalen berarti oksigen hanya menerima satu elektron, sehingga terbentuk radikal, bukan air.",
  "grup": "ROS, RNS & Superoksida Dismutase",
  "bahas": "Slide 30: superoksida terbentuk kalau flavin tereduksi, misalnya pada xantin oksidase, dioksidasi kembali secara univalen oleh molekul oksigen, dengan persamaan Enz-Flavin-H2 + O2 menjadi Enz-Flavin-H + O2- + H+. Reaksi Fenton menghasilkan radikal hidroksil, sedangkan katalase justru membuang peroksida.",
  "diskriminator": "univalen berarti oksigen hanya menerima satu elektron, sehingga terbentuk radikal, bukan air.",
  "level": "hard"
 },
 {
  "n": 58,
  "modul": "Biokimia · ROS, RNS & Superoksida Dismutase",
  "q": "**[UB asli · UB 1.3 #28]** Selain oksigen, hasil pemecahan superoksida (O2-) oleh enzim superoksida dismutase adalah…",
  "opsi": [
   "H2O (air)",
   "H2O2 (hidrogen peroksida)",
   "ROOH (hidroperoksida organik)",
   "O3 (ozon atmosferik)",
   "ONOO- (peroksinitrit)"
  ],
  "kunciIndex": 1,
  "kunci": "H2O2 (hidrogen peroksida)",
  "rationale": "**[UB asli · UB 1.3 #28]** Slide 31: O2- + O2- + 2H+ menjadi H2O2 + O2. Air baru terbentuk pada tahap berikutnya, ketika H2O2 diurai katalase atau glutation peroksidase; hidroperoksida organik, ozon, dan peroksinitrit tidak berasal dari reaksi dismutasi. **Catatan:** reaksi ini menghasilkan DUA produk (H2O2 dan O2) sedangkan naskah kating memasang keduanya sebagai pilihan terpisah; batang soal dipertegas dengan kata \"selain oksigen\" agar hanya satu jawaban yang benar.  —  **Diskriminator:** SOD tidak menuntaskan detoksifikasi: produknya H2O2 yang masih harus diurai katalase atau glutation peroksidase.",
  "grup": "ROS, RNS & Superoksida Dismutase",
  "bahas": "**[UB asli · UB 1.3 #28]** Slide 31: O2- + O2- + 2H+ menjadi H2O2 + O2. Air baru terbentuk pada tahap berikutnya, ketika H2O2 diurai katalase atau glutation peroksidase; hidroperoksida organik, ozon, dan peroksinitrit tidak berasal dari reaksi dismutasi. **Catatan:** reaksi ini menghasilkan DUA produk (H2O2 dan O2) sedangkan naskah kating memasang keduanya sebagai pilihan terpisah; batang soal dipertegas dengan kata \"selain oksigen\" agar hanya satu jawaban yang benar.",
  "diskriminator": "SOD tidak menuntaskan detoksifikasi: produknya H2O2 yang masih harus diurai katalase atau glutation peroksidase.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #28"
 },
 {
  "n": 59,
  "modul": "Biokimia · ROS, RNS & Superoksida Dismutase",
  "q": "Pada reaksi dismutasi O2- + O2- + 2H+ menjadi H2O2 + O2, superoksida berperan sebagai…",
  "opsi": [
   "Oksidan saja",
   "Reduktan saja bagi molekul oksigen",
   "Akseptor proton tanpa transfer elektron",
   "Katalisator yang tidak ikut berubah bentuk",
   "Oksidan sekaligus reduktan"
  ],
  "kunciIndex": 4,
  "kunci": "Oksidan sekaligus reduktan",
  "rationale": "Slide 31 menyatakan pada reaksi ini superoksida bertindak baik sebagai oksidan maupun reduktan: satu molekul superoksida menerima elektron menjadi H2O2 dan satu lagi menyerahkan elektron menjadi O2. Itulah arti kata dismutasi, yaitu satu zat mengalami oksidasi dan reduksi sekaligus.  —  **Diskriminator:** dismutasi = dua molekul zat yang sama, satu teroksidasi dan satu tereduksi.",
  "grup": "ROS, RNS & Superoksida Dismutase",
  "bahas": "Slide 31 menyatakan pada reaksi ini superoksida bertindak baik sebagai oksidan maupun reduktan: satu molekul superoksida menerima elektron menjadi H2O2 dan satu lagi menyerahkan elektron menjadi O2. Itulah arti kata dismutasi, yaitu satu zat mengalami oksidasi dan reduksi sekaligus.",
  "diskriminator": "dismutasi = dua molekul zat yang sama, satu teroksidasi dan satu tereduksi.",
  "level": "hard"
 },
 {
  "n": 60,
  "modul": "Biokimia · ROS, RNS & Superoksida Dismutase",
  "q": "Perbedaan logam kofaktor superoksida dismutase sitosolik dan mitokondrial menurut kuliah adalah…",
  "opsi": [
   "Sitosolik mengandung Mn2+, mitokondrial mengandung Cu2+ dan Zn2+",
   "Sitosolik mengandung Se, mitokondrial mengandung Fe2+ dan Zn2+",
   "Sitosolik mengandung Cu2+ dan Zn2+, mitokondrial mengandung Mn2+",
   "Sitosolik mengandung Fe2+, mitokondrial mengandung Se dan Mn2+",
   "Keduanya mengandung Cu2+ dan Zn2+ dalam jumlah yang berbeda"
  ],
  "kunciIndex": 2,
  "kunci": "Sitosolik mengandung Cu2+ dan Zn2+, mitokondrial mengandung Mn2+",
  "rationale": "Slide 32: enzim sitosolik tersusun dari dua subunit yang masing-masing membawa satu ekuivalen Cu2+ dan Zn2+, sedangkan enzim mitokondrianya mengandung Mn2+, serupa enzim pada bakteri. Selenium bukan kofaktor SOD melainkan gugus prostetik glutation peroksidase (slide 35).  —  **Diskriminator:** Se selalu menunjuk glutation peroksidase; Cu-Zn dan Mn menunjuk SOD.",
  "grup": "ROS, RNS & Superoksida Dismutase",
  "bahas": "Slide 32: enzim sitosolik tersusun dari dua subunit yang masing-masing membawa satu ekuivalen Cu2+ dan Zn2+, sedangkan enzim mitokondrianya mengandung Mn2+, serupa enzim pada bakteri. Selenium bukan kofaktor SOD melainkan gugus prostetik glutation peroksidase (slide 35).",
  "diskriminator": "Se selalu menunjuk glutation peroksidase; Cu-Zn dan Mn menunjuk SOD.",
  "level": "medium"
 },
 {
  "n": 61,
  "modul": "Biokimia · Hidroperoksidase: Peroksidase & Katalase",
  "q": "Dua tipe enzim hidroperoksidase menurut kuliah adalah…",
  "opsi": [
   "Peroksidase dan katalase",
   "Peroksidase dan superoksida dismutase",
   "Katalase dan dismutase",
   "Katalase dan glutation S-transferase",
   "Peroksidase dan glutation reduktase"
  ],
  "kunciIndex": 0,
  "kunci": "Peroksidase dan katalase",
  "rationale": "Slide 33: ada dua tipe enzim hidroperoksidase, yaitu peroksidase dan katalase. Superoksida dismutase bekerja pada superoksida, bukan pada peroksida; glutation S-transferase enzim konjugasi fase II; glutation reduktase termasuk antioksidan enzimatik sekunder pada bagan slide 29.  —  **Diskriminator:** hidroperoksidase menangani peroksida; SOD menangani radikal superoksida.",
  "grup": "Hidroperoksidase: Peroksidase & Katalase",
  "bahas": "Slide 33: ada dua tipe enzim hidroperoksidase, yaitu peroksidase dan katalase. Superoksida dismutase bekerja pada superoksida, bukan pada peroksida; glutation S-transferase enzim konjugasi fase II; glutation reduktase termasuk antioksidan enzimatik sekunder pada bagan slide 29.",
  "diskriminator": "hidroperoksidase menangani peroksida; SOD menangani radikal superoksida.",
  "level": "easy"
 },
 {
  "n": 62,
  "modul": "Biokimia · Hidroperoksidase: Peroksidase & Katalase",
  "q": "**[UB asli · UB 1.3 #27]** Reaksi yang dikatalisis enzim katalase adalah…",
  "opsi": [
   "H2O2 + AH2 menjadi 2H2O + A",
   "O2- + O2- + 2H+ menjadi H2O2 + O2",
   "H2O2 menjadi H2O + CO2",
   "2H2O2 menjadi 2H2O + O2",
   "H2O menjadi 2H+ + O2-"
  ],
  "kunciIndex": 3,
  "kunci": "2H2O2 menjadi 2H2O + O2",
  "rationale": "**[UB asli · UB 1.3 #27]** Slide 33 dan 36: katalase memakai hidrogen peroksida sebagai donor sekaligus akseptor elektron, dengan reaksi 2H2O2 menjadi 2H2O + O2. Reaksi dengan akseptor elektron lain (AH2) adalah milik peroksidase, sedangkan reaksi dua superoksida adalah milik superoksida dismutase. **Catatan:** pada naskah kating pilihan a dan c tertulis identik; salah satu diganti dengan reaksi superoksida dismutase sebagai pengecoh tetangga agar soal punya satu jawaban.  —  **Diskriminator:** katalase: hanya H2O2 di kedua sisi; peroksidase: H2O2 ditambah akseptor elektron lain.",
  "grup": "Hidroperoksidase: Peroksidase & Katalase",
  "bahas": "**[UB asli · UB 1.3 #27]** Slide 33 dan 36: katalase memakai hidrogen peroksida sebagai donor sekaligus akseptor elektron, dengan reaksi 2H2O2 menjadi 2H2O + O2. Reaksi dengan akseptor elektron lain (AH2) adalah milik peroksidase, sedangkan reaksi dua superoksida adalah milik superoksida dismutase. **Catatan:** pada naskah kating pilihan a dan c tertulis identik; salah satu diganti dengan reaksi superoksida dismutase sebagai pengecoh tetangga agar soal punya satu jawaban.",
  "diskriminator": "katalase: hanya H2O2 di kedua sisi; peroksidase: H2O2 ditambah akseptor elektron lain.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #27"
 },
 {
  "n": 63,
  "modul": "Biokimia · Hidroperoksidase: Peroksidase & Katalase",
  "q": "Reaksi yang dikatalisis enzim peroksidase adalah…",
  "opsi": [
   "2H2O2 menjadi 2H2O + O2",
   "H2O2 + AH2 menjadi 2H2O + A",
   "O2- + O2- + 2H+ menjadi H2O2 + O2",
   "2GSH + H2O2 menjadi GSSG + O2",
   "H2O2 + O2 menjadi H2O + O3"
  ],
  "kunciIndex": 1,
  "kunci": "H2O2 + AH2 menjadi 2H2O + A",
  "rationale": "Slide 33 dan 34: peroksidase mereduksi senyawa peroksida dengan memakai berbagai akseptor elektron, H2O2 + AH2 menjadi 2H2O + A. Perhatikan bahwa pada peroksidase hasilnya hanya air dan senyawa A teroksidasi, sedangkan katalase menghasilkan air dan oksigen.  —  **Diskriminator:** ada tidaknya O2 di sisi produk membedakan katalase dari peroksidase.",
  "grup": "Hidroperoksidase: Peroksidase & Katalase",
  "bahas": "Slide 33 dan 34: peroksidase mereduksi senyawa peroksida dengan memakai berbagai akseptor elektron, H2O2 + AH2 menjadi 2H2O + A. Perhatikan bahwa pada peroksidase hasilnya hanya air dan senyawa A teroksidasi, sedangkan katalase menghasilkan air dan oksigen.",
  "diskriminator": "ada tidaknya O2 di sisi produk membedakan katalase dari peroksidase.",
  "level": "hard"
 },
 {
  "n": 64,
  "modul": "Biokimia · Hidroperoksidase: Peroksidase & Katalase",
  "q": "Contoh substansi yang bertindak sebagai akseptor elektron pada reaksi peroksidase menurut kuliah adalah…",
  "opsi": [
   "Glutation dan asam urat",
   "Tokoferol, kuinon, dan koenzim Q10",
   "Sitokrom c, tokoferol, dan asam urat",
   "Glutation, selenium, dan koenzim Q10",
   "Askorbat, kuinon, dan sitokrom c"
  ],
  "kunciIndex": 4,
  "kunci": "Askorbat, kuinon, dan sitokrom c",
  "rationale": "Slide 34: enzim peroksidase mereduksi H2O2 dengan beberapa substansi sebagai akseptor elektron, yaitu askorbat (vitamin C), kuinon, dan sitokrom c. Glutation memang akseptor, tetapi pada enzim khusus glutation peroksidase yang dibahas slide berikutnya.  —  **Diskriminator:** akseptor elektron umum peroksidase ada tiga; glutation khusus untuk glutation peroksidase.",
  "grup": "Hidroperoksidase: Peroksidase & Katalase",
  "bahas": "Slide 34: enzim peroksidase mereduksi H2O2 dengan beberapa substansi sebagai akseptor elektron, yaitu askorbat (vitamin C), kuinon, dan sitokrom c. Glutation memang akseptor, tetapi pada enzim khusus glutation peroksidase yang dibahas slide berikutnya.",
  "diskriminator": "akseptor elektron umum peroksidase ada tiga; glutation khusus untuk glutation peroksidase.",
  "level": "medium"
 },
 {
  "n": 65,
  "modul": "Biokimia · Hidroperoksidase: Peroksidase & Katalase",
  "q": "Enzim peroksidase menurut kuliah ditemukan pada…",
  "opsi": [
   "Darah, sumsum tulang, membran mukosa, dan hati",
   "Mitokondria otot rangka dan jaringan lemak coklat",
   "Tumbuhan, air susu, leukosit, dan trombosit",
   "Retikulum endoplasma hepatosit dan sel tubulus ginjal",
   "Eritrosit matang dan sel endotel pembuluh darah besar"
  ],
  "kunciIndex": 2,
  "kunci": "Tumbuhan, air susu, leukosit, dan trombosit",
  "rationale": "Slide 34: peroksidase terdapat pada tumbuhan, air susu, leukosit, trombosit, dan jaringan lain yang terlibat metabolisme eikosanoid. Daftar darah, sumsum tulang, membran mukosa, ginjal, dan hati adalah lokasi KATALASE pada slide 36.  —  **Diskriminator:** jangan tertukar: dua daftar lokasi yang berdekatan untuk dua enzim berbeda.",
  "grup": "Hidroperoksidase: Peroksidase & Katalase",
  "bahas": "Slide 34: peroksidase terdapat pada tumbuhan, air susu, leukosit, trombosit, dan jaringan lain yang terlibat metabolisme eikosanoid. Daftar darah, sumsum tulang, membran mukosa, ginjal, dan hati adalah lokasi KATALASE pada slide 36.",
  "diskriminator": "jangan tertukar: dua daftar lokasi yang berdekatan untuk dua enzim berbeda.",
  "level": "medium"
 },
 {
  "n": 66,
  "modul": "Biokimia · Hidroperoksidase: Peroksidase & Katalase",
  "q": "Katalase menurut kuliah merupakan hemoprotein yang mengandung…",
  "opsi": [
   "Empat gugus heme",
   "Satu gugus heme",
   "Dua subunit Cu2+ dan Zn2+",
   "Selenium sebagai gugus prostetik",
   "Mangan sebagai logam kofaktor"
  ],
  "kunciIndex": 0,
  "kunci": "Empat gugus heme",
  "rationale": "Slide 36: katalase adalah hemoprotein yang mengandung empat gugus heme dan mampu memakai satu molekul H2O2 sebagai donor elektron serta molekul H2O2 lain sebagai akseptor. Cu-Zn dan Mn adalah kofaktor SOD, sedangkan selenium gugus prostetik glutation peroksidase.  —  **Diskriminator:** sitokrom P450 juga hemoprotein tetapi satu heme; katalase empat heme.",
  "grup": "Hidroperoksidase: Peroksidase & Katalase",
  "bahas": "Slide 36: katalase adalah hemoprotein yang mengandung empat gugus heme dan mampu memakai satu molekul H2O2 sebagai donor elektron serta molekul H2O2 lain sebagai akseptor. Cu-Zn dan Mn adalah kofaktor SOD, sedangkan selenium gugus prostetik glutation peroksidase.",
  "diskriminator": "sitokrom P450 juga hemoprotein tetapi satu heme; katalase empat heme.",
  "level": "medium"
 },
 {
  "n": 67,
  "modul": "Biokimia · Hidroperoksidase: Peroksidase & Katalase",
  "q": "Seorang pria dengan asupan selenium sangat rendah menunjukkan peningkatan peroksidasi lipid membran eritrosit. Enzim yang paling terganggu adalah…",
  "opsi": [
   "Katalase eritrosit",
   "Superoksida dismutase sitosolik",
   "Glutation S-transferase hati",
   "Glutation peroksidase",
   "Glukuroniltransferase mikrosom"
  ],
  "kunciIndex": 3,
  "kunci": "Glutation peroksidase",
  "rationale": "Slide 35: pada eritrosit, glutation peroksidase mengandung selenium sebagai gugus prostetik, mengatalisis penghancuran H2O2 dan hidroperoksida lipid dengan glutation tereduksi, serta melindungi lipid membran dan hemoglobin. Kekurangan selenium langsung melumpuhkan enzim ini, sementara katalase (heme) dan SOD (Cu-Zn atau Mn) tidak bergantung selenium.  —  **Diskriminator:** selenium = glutation peroksidase; defisiensinya tampak sebagai peroksidasi lipid membran.",
  "grup": "Hidroperoksidase: Peroksidase & Katalase",
  "bahas": "Slide 35: pada eritrosit, glutation peroksidase mengandung selenium sebagai gugus prostetik, mengatalisis penghancuran H2O2 dan hidroperoksida lipid dengan glutation tereduksi, serta melindungi lipid membran dan hemoglobin. Kekurangan selenium langsung melumpuhkan enzim ini, sementara katalase (heme) dan SOD (Cu-Zn atau Mn) tidak bergantung selenium.",
  "diskriminator": "selenium = glutation peroksidase; defisiensinya tampak sebagai peroksidasi lipid membran.",
  "level": "hard"
 },
 {
  "n": 68,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Definisi antioksidan menurut kuliah adalah senyawa yang…",
  "opsi": [
   "Mempercepat reaksi oksidasi agar radikal segera terurai",
   "Menunda, memperlambat, atau menghambat reaksi oksidasi",
   "Mengikat xenobiotik menjadi metabolit polar untuk diekskresi",
   "Mengubah radikal bebas menjadi hapten yang dikenali antibodi",
   "Menghidroksilasi obat agar kerjanya berhenti lebih cepat"
  ],
  "kunciIndex": 1,
  "kunci": "Menunda, memperlambat, atau menghambat reaksi oksidasi",
  "rationale": "Slide 28: antioksidan adalah senyawa yang mampu menunda, memperlambat, atau menghambat reaksi oksidasi pada makanan maupun obat, sehingga sel lain terhindar dari radikal bebas. Pengikatan menjadi metabolit polar adalah definisi konjugasi fase II, bukan antioksidan.  —  **Diskriminator:** antioksidan mengerem oksidasi; enzim fase II mengubah kelarutan.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 28: antioksidan adalah senyawa yang mampu menunda, memperlambat, atau menghambat reaksi oksidasi pada makanan maupun obat, sehingga sel lain terhindar dari radikal bebas. Pengikatan menjadi metabolit polar adalah definisi konjugasi fase II, bukan antioksidan.",
  "diskriminator": "antioksidan mengerem oksidasi; enzim fase II mengubah kelarutan.",
  "level": "easy"
 },
 {
  "n": 69,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Pada bagan kelas antioksidan, kelompok enzim primer terdiri atas…",
  "opsi": [
   "Glutation reduktase dan glukosa-6-fosfat dehidrogenase",
   "Glutation S-transferase dan glukuroniltransferase hati",
   "Superoksida dismutase, katalase, dan enzim glutation reduktase",
   "Katalase, glutation peroksidase, dan sitokrom P450 hati",
   "Superoksida dismutase, katalase, dan glutation peroksidase"
  ],
  "kunciIndex": 4,
  "kunci": "Superoksida dismutase, katalase, dan glutation peroksidase",
  "rationale": "Bagan slide 29 (Carocho dan Ferreira, 2013): antioksidan enzimatik dibagi menjadi enzim primer (superoksida dismutase, katalase, glutation peroksidase) dan enzim sekunder (glutation reduktase, glukosa-6-fosfat dehidrogenase). Enzim sekunder tidak langsung membuang radikal, tetapi memulihkan glutation tereduksi.  —  **Diskriminator:** primer = langsung memusnahkan ROS; sekunder = mendaur ulang antioksidan.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Bagan slide 29 (Carocho dan Ferreira, 2013): antioksidan enzimatik dibagi menjadi enzim primer (superoksida dismutase, katalase, glutation peroksidase) dan enzim sekunder (glutation reduktase, glukosa-6-fosfat dehidrogenase). Enzim sekunder tidak langsung membuang radikal, tetapi memulihkan glutation tereduksi.",
  "diskriminator": "primer = langsung memusnahkan ROS; sekunder = mendaur ulang antioksidan.",
  "level": "medium"
 },
 {
  "n": 70,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Menurut bagan kelas antioksidan, kelompok non-enzimatik mencakup…",
  "opsi": [
   "Superoksida dismutase, katalase, dan glutation peroksidase",
   "Glutation reduktase, flavonoid, dan glukuroniltransferase",
   "Kofaktor koenzim Q10, mineral seng dan selenium, serta vitamin",
   "Sitokrom P450, karotenoid, dan asam fenolik hidroksibenzoat",
   "Esterase plasma, asam urat, dan glutation S-transferase hati"
  ],
  "kunciIndex": 2,
  "kunci": "Kofaktor koenzim Q10, mineral seng dan selenium, serta vitamin",
  "rationale": "Bagan slide 29: antioksidan non-enzimatik meliputi kofaktor (koenzim Q10), mineral (seng, selenium), senyawa organosulfur termasuk glutation, vitamin dan turunannya (A, C, E, K), karotenoid (beta-karoten, likopen, lutein, zeaxanthin), senyawa nitrogen non-protein (asam urat), flavonoid, serta asam fenolik. Enzim yang disebut pilihan lain berada di cabang enzimatik.  —  **Diskriminator:** mineral masuk non-enzimatik meski bekerja sebagai kofaktor enzim antioksidan.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Bagan slide 29: antioksidan non-enzimatik meliputi kofaktor (koenzim Q10), mineral (seng, selenium), senyawa organosulfur termasuk glutation, vitamin dan turunannya (A, C, E, K), karotenoid (beta-karoten, likopen, lutein, zeaxanthin), senyawa nitrogen non-protein (asam urat), flavonoid, serta asam fenolik. Enzim yang disebut pilihan lain berada di cabang enzimatik.",
  "diskriminator": "mineral masuk non-enzimatik meski bekerja sebagai kofaktor enzim antioksidan.",
  "level": "medium"
 },
 {
  "n": 71,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Sifat vitamin C menurut kuliah adalah…",
  "opsi": [
   "Larut air dan mudah rusak oleh udara, panas, serta alkali",
   "Larut lemak dan tahan terhadap panas serta suasana alkali",
   "Larut lemak dan disimpan dalam jumlah besar di jaringan hati",
   "Larut air tetapi tidak dapat dioksidasi dalam bentuk larutan",
   "Larut air dan hanya bekerja sebagai oksidan di dalam plasma"
  ],
  "kunciIndex": 0,
  "kunci": "Larut air dan mudah rusak oleh udara, panas, serta alkali",
  "rationale": "Slide 38: vitamin C larut di air, mudah hancur terhadap udara, serta mudah dioksidasi dalam bentuk larutan jika kena panas dan alkali. Vitamin yang larut lemak dan tersimpan di jaringan adalah vitamin E dan A.  —  **Diskriminator:** vitamin larut air tidak disimpan, sehingga perlu asupan harian.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 38: vitamin C larut di air, mudah hancur terhadap udara, serta mudah dioksidasi dalam bentuk larutan jika kena panas dan alkali. Vitamin yang larut lemak dan tersimpan di jaringan adalah vitamin E dan A.",
  "diskriminator": "vitamin larut air tidak disimpan, sehingga perlu asupan harian.",
  "level": "easy"
 },
 {
  "n": 72,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "**[UB asli · UB 1.3 #57]** Antioksidan yang berperan mempertahankan kadar vitamin E di dalam membran sel adalah…",
  "opsi": [
   "Vitamin A",
   "Flavonoid",
   "Karotenoid",
   "Vitamin C",
   "Tanin"
  ],
  "kunciIndex": 3,
  "kunci": "Vitamin C",
  "rationale": "**[UB asli · UB 1.3 #57]** Slide 39 menyebut asam askorbat berfungsi sebagai antioksidan dan mempertahankan tingkat vitamin E dalam membran sel; slide 38 dan 41 menegaskan mekanismenya, yaitu vitamin C sebagai donor H mengubah radikal tokoferil kembali menjadi alfa-tokoferol. Flavonoid, karotenoid, dan tanin juga antioksidan, tetapi tidak disebut meregenerasi vitamin E.  —  **Diskriminator:** vitamin C bekerja di fase air, vitamin E di fase lipid; vitamin C memulihkan vitamin E di batas keduanya.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "**[UB asli · UB 1.3 #57]** Slide 39 menyebut asam askorbat berfungsi sebagai antioksidan dan mempertahankan tingkat vitamin E dalam membran sel; slide 38 dan 41 menegaskan mekanismenya, yaitu vitamin C sebagai donor H mengubah radikal tokoferil kembali menjadi alfa-tokoferol. Flavonoid, karotenoid, dan tanin juga antioksidan, tetapi tidak disebut meregenerasi vitamin E.",
  "diskriminator": "vitamin C bekerja di fase air, vitamin E di fase lipid; vitamin C memulihkan vitamin E di batas keduanya.",
  "level": "medium",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #57"
 },
 {
  "n": 73,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Peran vitamin C sebagai donor hidrogen pada sistem antioksidan adalah…",
  "opsi": [
   "Mengubah glutation teroksidasi kembali menjadi glutation tereduksi",
   "Mengubah radikal tokoferil kembali menjadi alfa-tokoferol",
   "Mengubah superoksida menjadi hidrogen peroksida dan oksigen",
   "Mengubah hidrogen peroksida menjadi air dan molekul oksigen",
   "Mengubah beta-karoten menjadi retinol di dalam mukosa usus"
  ],
  "kunciIndex": 1,
  "kunci": "Mengubah radikal tokoferil kembali menjadi alfa-tokoferol",
  "rationale": "Slide 38 dan 41: vitamin C sebagai donor H merubah radikal tokoferol menjadi alfa-tokoferol, sehingga vitamin E dapat dipakai berulang. Pemulihan glutation teroksidasi dikerjakan glutation reduktase dengan NADPH, dismutasi superoksida oleh SOD, dan penguraian H2O2 oleh katalase.  —  **Diskriminator:** regenerasi antioksidan selalu butuh donor elektron: vitamin E ditolong vitamin C, glutation ditolong NADPH.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 38 dan 41: vitamin C sebagai donor H merubah radikal tokoferol menjadi alfa-tokoferol, sehingga vitamin E dapat dipakai berulang. Pemulihan glutation teroksidasi dikerjakan glutation reduktase dengan NADPH, dismutasi superoksida oleh SOD, dan penguraian H2O2 oleh katalase.",
  "diskriminator": "regenerasi antioksidan selalu butuh donor elektron: vitamin E ditolong vitamin C, glutation ditolong NADPH.",
  "level": "hard"
 },
 {
  "n": 74,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Manusia tidak dapat menyintesis vitamin C sendiri. Menurut kuliah, penyebabnya adalah…",
  "opsi": [
   "Tidak adanya asam glukuronat di dalam hepatosit manusia",
   "Rusaknya enzim glukuroniltransferase sejak masa embrional",
   "Hilangnya transporter vitamin C yang bergantung natrium",
   "Terurainya askorbat menjadi oksalat sebelum dapat dipakai",
   "Mutasi gen yang mengode enzim L-gulonolakton oksidase"
  ],
  "kunciIndex": 4,
  "kunci": "Mutasi gen yang mengode enzim L-gulonolakton oksidase",
  "rationale": "Slide 39: asam askorbat tidak disintesis tubuh karena glukuronat yang diperlukan untuk biosintesis vitamin C rusak akibat mutasi pada gen yang mengode L-gulonolactone oxidase. Transporter vitamin C yang bergantung natrium memang ada dua isoform (slide 40), tetapi itu soal penyerapan, bukan sintesis.  —  **Diskriminator:** cacat sintesis ada di enzim terakhir jalurnya, bukan pada ketersediaan bahan bakunya.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 39: asam askorbat tidak disintesis tubuh karena glukuronat yang diperlukan untuk biosintesis vitamin C rusak akibat mutasi pada gen yang mengode L-gulonolactone oxidase. Transporter vitamin C yang bergantung natrium memang ada dua isoform (slide 40), tetapi itu soal penyerapan, bukan sintesis.",
  "diskriminator": "cacat sintesis ada di enzim terakhir jalurnya, bukan pada ketersediaan bahan bakunya.",
  "level": "hard"
 },
 {
  "n": 75,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Menurut kuliah, dehidroaskorbat hasil reaksi askorbat dengan radikal bebas akan diubah menjadi…",
  "opsi": [
   "Oksalat dan urat",
   "Tartarat dan asam merkapturat",
   "Oksalat dan tartarat",
   "Asam glukuronat dan oksalat",
   "Asam urat dan asam glukuronat"
  ],
  "kunciIndex": 2,
  "kunci": "Oksalat dan tartarat",
  "rationale": "Slide 39: reaksi asam askorbat dengan radikal bebas menghasilkan radikal askorbat yang kemudian diproses menjadi askorbat dan dehidroaskorbat; askorbat meminimalkan ROS, sedangkan dehidroaskorbat diubah menjadi oksalat dan tartarat. Asam urat adalah antioksidan nitrogen non-protein pada bagan, bukan produk vitamin C.  —  **Diskriminator:** jalur buntu vitamin C berakhir pada oksalat, sehingga dosis sangat tinggi berisiko batu oksalat (literatur).",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 39: reaksi asam askorbat dengan radikal bebas menghasilkan radikal askorbat yang kemudian diproses menjadi askorbat dan dehidroaskorbat; askorbat meminimalkan ROS, sedangkan dehidroaskorbat diubah menjadi oksalat dan tartarat. Asam urat adalah antioksidan nitrogen non-protein pada bagan, bukan produk vitamin C.",
  "diskriminator": "jalur buntu vitamin C berakhir pada oksalat, sehingga dosis sangat tinggi berisiko batu oksalat (literatur).",
  "level": "medium"
 },
 {
  "n": 76,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Vitamin C juga dapat bertindak sebagai prooksidan. Maksud pernyataan slide ini adalah…",
  "opsi": [
   "Vitamin C dapat bersifat antioksidan sekaligus oksidan yang kurang reaktif",
   "Vitamin C hanya bekerja bila lebih dulu dioksidasi oleh radikal hidroksil di sitosol",
   "Vitamin C mengubah radikal tokoferil menjadi radikal yang lebih reaktif",
   "Vitamin C menghasilkan superoksida di dalam mitokondria secara langsung",
   "Vitamin C menghambat kerja katalase sehingga peroksida menumpuk di sel"
  ],
  "kunciIndex": 0,
  "kunci": "Vitamin C dapat bersifat antioksidan sekaligus oksidan yang kurang reaktif",
  "rationale": "Slide 38 menuliskan vitamin C sebagai prooksidan, yaitu antioksidan sekaligus oksidan yang kurang reaktif. Artinya setelah menyerahkan elektron, vitamin C sendiri menjadi radikal askorbat, tetapi radikal itu jauh kurang reaktif sehingga tetap menguntungkan.  —  **Diskriminator:** antioksidan baik justru yang radikal hasilnya stabil dan kurang reaktif.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 38 menuliskan vitamin C sebagai prooksidan, yaitu antioksidan sekaligus oksidan yang kurang reaktif. Artinya setelah menyerahkan elektron, vitamin C sendiri menjadi radikal askorbat, tetapi radikal itu jauh kurang reaktif sehingga tetap menguntungkan.",
  "diskriminator": "antioksidan baik justru yang radikal hasilnya stabil dan kurang reaktif.",
  "level": "medium"
 },
 {
  "n": 77,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Perbedaan tokoferol dan tokotrienol pada vitamin E menurut kuliah adalah…",
  "opsi": [
   "Tokoferol tidak jenuh, tokotrienol bentuk jenuh tanpa ikatan rangkap",
   "Tokoferol larut air, sedangkan tokotrienol larut di dalam lemak",
   "Tokoferol hanya ada empat bentuk, tokotrienol hanya satu bentuk",
   "Tokoferol bentuk jenuh, tokotrienol tidak jenuh dengan tiga ikatan rangkap",
   "Tokoferol berasal dari hewan, sedangkan tokotrienol berasal dari sayur"
  ],
  "kunciIndex": 3,
  "kunci": "Tokoferol bentuk jenuh, tokotrienol tidak jenuh dengan tiga ikatan rangkap",
  "rationale": "Slide 41: tokoferol alami ditetapkan sebagai alfa, beta, gamma, dan delta; tokoferol adalah bentuk jenuh vitamin E, sedangkan tokotrienol tidak jenuh dengan tiga ikatan rangkap dan memiliki rantai samping isoprenoid. Keduanya sama-sama larut lemak.  —  **Diskriminator:** akhiran -trienol sudah menyebutkan tiga ikatan rangkapnya.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 41: tokoferol alami ditetapkan sebagai alfa, beta, gamma, dan delta; tokoferol adalah bentuk jenuh vitamin E, sedangkan tokotrienol tidak jenuh dengan tiga ikatan rangkap dan memiliki rantai samping isoprenoid. Keduanya sama-sama larut lemak.",
  "diskriminator": "akhiran -trienol sudah menyebutkan tiga ikatan rangkapnya.",
  "level": "medium"
 },
 {
  "n": 78,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Sumber utama vitamin E menurut kuliah adalah…",
  "opsi": [
   "Jeruk, jambu biji, tomat, dan sayuran berdaun hijau segar",
   "Kacang-kacangan, biji-bijian, gandum utuh, dan minyak sayur",
   "Hati sapi, kuning telur, susu, dan minyak ikan laut dalam",
   "Wortel, labu kuning, ubi jalar, dan buah-buahan berwarna",
   "Daging merah, kerang, hasil laut, dan serealia tidak olahan"
  ],
  "kunciIndex": 1,
  "kunci": "Kacang-kacangan, biji-bijian, gandum utuh, dan minyak sayur",
  "rationale": "Slide 41: sumber utama vitamin E adalah kacang-kacangan, biji-bijian, gandum utuh, dan minyak sayur. Jeruk dan jambu biji adalah sumber vitamin C, sedangkan wortel dan labu kuning sumber karotenoid.  —  **Diskriminator:** minyak nabati = vitamin E; buah asam = vitamin C; sayur dan buah berwarna = karotenoid.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 41: sumber utama vitamin E adalah kacang-kacangan, biji-bijian, gandum utuh, dan minyak sayur. Jeruk dan jambu biji adalah sumber vitamin C, sedangkan wortel dan labu kuning sumber karotenoid.",
  "diskriminator": "minyak nabati = vitamin E; buah asam = vitamin C; sayur dan buah berwarna = karotenoid.",
  "level": "easy"
 },
 {
  "n": 79,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Pernyataan yang benar tentang karotenoid menurut kuliah adalah…",
  "opsi": [
   "Merupakan pigmen fenolik dengan isoform quercetin, kaempferol, dan katekin",
   "Merupakan vitamin larut air yang mudah rusak oleh panas serta alkali",
   "Merupakan enzim antioksidan primer bersama katalase dan dismutase",
   "Merupakan senyawa organosulfur bersama allil sulfida dan glutation",
   "Merupakan pigmen terpenoid dengan isoform beta-karoten, lutein, dan likopen"
  ],
  "kunciIndex": 4,
  "kunci": "Merupakan pigmen terpenoid dengan isoform beta-karoten, lutein, dan likopen",
  "rationale": "Slide 42: karotenoid adalah pigmen terpenoid dari sayuran, buah-buahan, kerang, telur, dan daging, dengan isoform paling umum beta-karoten, lutein, dan likopen; efeknya antioksidan serta menghambat aktivasi NF-kB, IL-6, dan TNF-alfa. Quercetin dan kaempferol adalah flavonoid, sedangkan allil sulfida tergolong organosulfur pada bagan slide 29.  —  **Diskriminator:** terpenoid berwarna = karotenoid; fenolik bercincin benzopiran = flavonoid.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 42: karotenoid adalah pigmen terpenoid dari sayuran, buah-buahan, kerang, telur, dan daging, dengan isoform paling umum beta-karoten, lutein, dan likopen; efeknya antioksidan serta menghambat aktivasi NF-kB, IL-6, dan TNF-alfa. Quercetin dan kaempferol adalah flavonoid, sedangkan allil sulfida tergolong organosulfur pada bagan slide 29.",
  "diskriminator": "terpenoid berwarna = karotenoid; fenolik bercincin benzopiran = flavonoid.",
  "level": "medium"
 },
 {
  "n": 80,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "**[UB asli · UB 1.3 #65]** Buah atau sayur yang mengandung likopen adalah…",
  "opsi": [
   "Brokoli",
   "Daun kelor",
   "Tomat",
   "Jeruk",
   "Pepaya muda"
  ],
  "kunciIndex": 2,
  "kunci": "Tomat",
  "rationale": "**[UB asli · UB 1.3 #65]** Likopen adalah karotenoid merah yang sumber utamanya tomat dan olahannya (literatur; sumber naskah kating berupa artikel PubMed tentang likopen). **Catatan:** slide hanya menyebut likopen sebagai salah satu isoform karotenoid (slide 42 dan bagan slide 29) dan TIDAK menyebut tomat atau sumber makanan likopen mana pun, jadi butir ini tidak dapat diverifikasi dari berkas dosen. Brokoli dan daun kelor kaya flavonoid serta lutein, bukan likopen.  —  **Diskriminator:** likopen = pigmen merah (tomat, semangka); lutein dan zeaxanthin = pigmen kuning hijau sayuran daun.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "**[UB asli · UB 1.3 #65]** Likopen adalah karotenoid merah yang sumber utamanya tomat dan olahannya (literatur; sumber naskah kating berupa artikel PubMed tentang likopen). **Catatan:** slide hanya menyebut likopen sebagai salah satu isoform karotenoid (slide 42 dan bagan slide 29) dan TIDAK menyebut tomat atau sumber makanan likopen mana pun, jadi butir ini tidak dapat diverifikasi dari berkas dosen. Brokoli dan daun kelor kaya flavonoid serta lutein, bukan likopen.",
  "diskriminator": "likopen = pigmen merah (tomat, semangka); lutein dan zeaxanthin = pigmen kuning hijau sayuran daun.",
  "level": "easy",
  "ubAsli": true,
  "kodeUB": "UB 1.3 #65"
 },
 {
  "n": 81,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Mekanisme flavonoid menghambat pembentukan radikal superoksida menurut kuliah adalah…",
  "opsi": [
   "Menghambat xantin oksidase lewat cincin benzopiran pada nukleusnya",
   "Menghambat siklooksigenase-2 lewat ikatan rangkap pada posisi 2,3",
   "Menghambat lipase pankreas sehingga penyerapan trigliserida menurun",
   "Menghambat alfa-amilase dan beta-glukosidase di dalam lumen usus",
   "Menghambat NADPH oksidase lewat gugus fenolik pada rantai samping"
  ],
  "kunciIndex": 0,
  "kunci": "Menghambat xantin oksidase lewat cincin benzopiran pada nukleusnya",
  "rationale": "Slide 43: benzopiran pada basis cincin nukleus flavonoid berperan menghambat fungsi xantin oksidase; inhibisi xantin oksidase menurunkan radikal bebas superoksida, menurunkan cedera oksidatif, dan mencegah iskemia. Penghambatan COX-2 oleh ikatan rangkap 2,3 juga benar, tetapi akibatnya hilangnya sintesis prostaglandin, bukan turunnya superoksida; penghambatan lipase, amilase, dan glukosidase adalah efek tanin.  —  **Diskriminator:** xantin oksidase adalah sumber superoksida (slide 30), jadi menghambatnya langsung menurunkan ROS.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 43: benzopiran pada basis cincin nukleus flavonoid berperan menghambat fungsi xantin oksidase; inhibisi xantin oksidase menurunkan radikal bebas superoksida, menurunkan cedera oksidatif, dan mencegah iskemia. Penghambatan COX-2 oleh ikatan rangkap 2,3 juga benar, tetapi akibatnya hilangnya sintesis prostaglandin, bukan turunnya superoksida; penghambatan lipase, amilase, dan glukosidase adalah efek tanin.",
  "diskriminator": "xantin oksidase adalah sumber superoksida (slide 30), jadi menghambatnya langsung menurunkan ROS.",
  "level": "hard"
 },
 {
  "n": 82,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Seorang peneliti ingin menjelaskan efek antiinflamasi dan antinyeri flavonoid. Dasar yang paling sesuai kuliah adalah…",
  "opsi": [
   "Cincin benzopiran menghambat xantin oksidase sehingga superoksida menurun",
   "Quercetin mengaktifkan NF-kB sehingga sitokin proinflamasi meningkat tajam",
   "Kaempferol meningkatkan ekspresi ICAM-1 dan VCAM-1 pada dinding pembuluh",
   "Ikatan rangkap 2,3 menghambat COX-2 sehingga sintesis prostaglandin tidak terjadi",
   "Tanin mengendapkan protein sehingga mediator inflamasi tidak dapat bekerja"
  ],
  "kunciIndex": 3,
  "kunci": "Ikatan rangkap 2,3 menghambat COX-2 sehingga sintesis prostaglandin tidak terjadi",
  "rationale": "Slide 43: flavonoid memiliki ikatan rangkap 2,3 yang menghambat kerja COX-2 sehingga tidak terjadi sintesis prostaglandin, dengan hasil inhibisi inflamasi dan rasa nyeri; flavonoid juga menghambat efek asam arakidonat. Slide 44 dan 45 justru menyebut quercetin MENGHAMBAT aktivasi NF-kB dan kaempferol MENURUNKAN ekspresi ICAM-1 serta VCAM-1, sehingga dua pilihan itu terbalik arah.  —  **Diskriminator:** jalur COX dan prostaglandin menjelaskan nyeri; jalur xantin oksidase menjelaskan stres oksidatif.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 43: flavonoid memiliki ikatan rangkap 2,3 yang menghambat kerja COX-2 sehingga tidak terjadi sintesis prostaglandin, dengan hasil inhibisi inflamasi dan rasa nyeri; flavonoid juga menghambat efek asam arakidonat. Slide 44 dan 45 justru menyebut quercetin MENGHAMBAT aktivasi NF-kB dan kaempferol MENURUNKAN ekspresi ICAM-1 serta VCAM-1, sehingga dua pilihan itu terbalik arah.",
  "diskriminator": "jalur COX dan prostaglandin menjelaskan nyeri; jalur xantin oksidase menjelaskan stres oksidatif.",
  "level": "hard"
 },
 {
  "n": 83,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Efek kaempferol pada aterosklerosis menurut kuliah adalah…",
  "opsi": [
   "Meningkatkan ambilan LDL teroksidasi oleh makrofag dinding pembuluh",
   "Mencegah oksidasi LDL dan menurunkan ekspresi ICAM-1 serta VCAM-1",
   "Meningkatkan ekspresi mRNA CD36 sehingga sel busa cepat terbentuk",
   "Mengaktifkan NF-kB sehingga rekrutmen monosit ke dinding meningkat",
   "Menghambat lipase pankreas sehingga penyerapan trigliserida menurun"
  ],
  "kunciIndex": 1,
  "kunci": "Mencegah oksidasi LDL dan menurunkan ekspresi ICAM-1 serta VCAM-1",
  "rationale": "Slide 45: kaempferol mencegah proses oksidasi LDL, menurunkan ekspresi ICAM-1 dan VCAM-1 pada dinding pembuluh darah, serta mencegah pembentukan sel busa dengan menurunkan ekspresi mRNA CD36 dan ambilan LDL teroksidasi pada makrofag. Pilihan lain menyatakan arah yang berlawanan dengan slide atau menyebut efek tanin.  —  **Diskriminator:** antioksidan pada aterosklerosis bekerja di tiga titik: oksidasi LDL, molekul adhesi, dan sel busa.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 45: kaempferol mencegah proses oksidasi LDL, menurunkan ekspresi ICAM-1 dan VCAM-1 pada dinding pembuluh darah, serta mencegah pembentukan sel busa dengan menurunkan ekspresi mRNA CD36 dan ambilan LDL teroksidasi pada makrofag. Pilihan lain menyatakan arah yang berlawanan dengan slide atau menyebut efek tanin.",
  "diskriminator": "antioksidan pada aterosklerosis bekerja di tiga titik: oksidasi LDL, molekul adhesi, dan sel busa.",
  "level": "medium"
 },
 {
  "n": 84,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Pernyataan yang benar tentang tanin menurut kuliah adalah…",
  "opsi": [
   "Terdiri atas flavonol dan flavanol serta menghambat aktivasi NF-kB",
   "Merupakan pigmen terpenoid yang menghambat aktivasi IL-6 dan TNF-alfa",
   "Merupakan vitamin larut lemak yang meregenerasi radikal tokoferil",
   "Merupakan mineral kofaktor superoksida dismutase bersama seng",
   "Terdiri atas tanin hidrolisable dan condensed serta mengendapkan protein"
  ],
  "kunciIndex": 4,
  "kunci": "Terdiri atas tanin hidrolisable dan condensed serta mengendapkan protein",
  "rationale": "Slide 46: tanin terdiri atas hydrolysable tannin (gallotannin, proantosianidin, ellagitannin) dan condensed tannin, merupakan senyawa fenolik yang berfungsi mengendapkan protein. Flavonol dan flavanol adalah subkelas flavonoid, sedangkan pigmen terpenoid adalah karotenoid.  —  **Diskriminator:** ciri khas tanin adalah kemampuannya mengendapkan protein (rasa sepat).",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 46: tanin terdiri atas hydrolysable tannin (gallotannin, proantosianidin, ellagitannin) dan condensed tannin, merupakan senyawa fenolik yang berfungsi mengendapkan protein. Flavonol dan flavanol adalah subkelas flavonoid, sedangkan pigmen terpenoid adalah karotenoid.",
  "diskriminator": "ciri khas tanin adalah kemampuannya mengendapkan protein (rasa sepat).",
  "level": "medium"
 },
 {
  "n": 85,
  "modul": "Biokimia · Antioksidan Non-enzimatik",
  "q": "Seorang mahasiswa membaca bahwa ekstrak kaya tanin menurunkan kadar glukosa darah setelah makan. Mekanisme yang sesuai kuliah adalah…",
  "opsi": [
   "Menghambat lipase pankreas sehingga trigliserida tidak terserap maksimal di usus",
   "Menghambat xantin oksidase sehingga radikal superoksida di pembuluh menurun",
   "Menghambat aktivitas alfa-amilase dan beta-glukosidase sehingga absorpsi glukosa melambat",
   "Menghambat COX-2 sehingga sintesis prostaglandin dan rasa nyeri berkurang",
   "Menghambat degradasi elastin sehingga jaringan perifer menjadi lebih stabil"
  ],
  "kunciIndex": 2,
  "kunci": "Menghambat aktivitas alfa-amilase dan beta-glukosidase sehingga absorpsi glukosa melambat",
  "rationale": "Slide 47: tanin sebagai agen antidiabetik menghambat absorpsi glukosa secara interstisial dan menurunkan kadar glukosa lewat inhibisi aktivitas alfa-amilase dan beta-glukosidase; efek antiinflamasinya meningkatkan ambilan glukosa lewat aktivasi PI3K. Penghambatan lipase pankreas berkaitan dengan trigliserida (slide 46), sedangkan penghambatan degradasi elastin adalah efek kardioprotektif.  —  **Diskriminator:** enzim pemecah karbohidrat dihambat untuk glukosa; lipase dihambat untuk lemak.",
  "grup": "Antioksidan Non-enzimatik",
  "bahas": "Slide 47: tanin sebagai agen antidiabetik menghambat absorpsi glukosa secara interstisial dan menurunkan kadar glukosa lewat inhibisi aktivitas alfa-amilase dan beta-glukosidase; efek antiinflamasinya meningkatkan ambilan glukosa lewat aktivasi PI3K. Penghambatan lipase pankreas berkaitan dengan trigliserida (slide 46), sedangkan penghambatan degradasi elastin adalah efek kardioprotektif.",
  "diskriminator": "enzim pemecah karbohidrat dihambat untuk glukosa; lipase dihambat untuk lemak.",
  "level": "hard"
 }
];
