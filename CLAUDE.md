# persiapan-ub

Catatan lintas proyek ada di vault. Di laptop: `../../INDEX.md`, `../../workflow.md`, `../../projects/persiapan-ub/STATE.md`, `../../projects/persiapan-ub/NEXT.md`. Di luar laptop (path `../../` tidak ada): tambahkan repo private `zer0braincell-001/vault` ke sesi dan baca file yang sama di sana. Memori kerja utama proyek ini tetap file CLAUDE.md ini; vault hanya ringkasan. Kalau sesi mengubah status atau keputusan besar proyek, di akhir sesi perbarui juga `projects/persiapan-ub/STATE.md` + `NEXT.md` di repo vault (git pull --rebase dulu, push sesudah, tanpa force; keputusan + alasan + status + bola di siapa; tanpa riwayat, tanpa data pribadi).

Project: dashboard "Persiapan UB" — hub web belajar FK, nampung banyak quiz recall per blok (sekarang Blok 1.1, 1.2, dan 1.3).
Single `index.html` (shell home + daftar quiz + engine quiz), data bank soal per-quiz di `data/<id>.js`.
GitHub Pages public: https://zer0braincell-001.github.io/persiapan-ub/

## Aturan
- Vanilla JS. Satu-satunya dependency runtime = **KaTeX via cdnjs (pinned 0.16.9)** — pengecualian sadar, jangan tambah yang lain.
- Data quiz dimuat lewat `<script src>` ke `window.QUIZ_BANK[id]`, **BUKAN `fetch()`** — supaya jalan di Pages DAN `file://`.
- Wajib ada `[hidden]{display:none!important}` + `body{margin:0}` + `<meta charset="utf-8">`. Jangan dihapus.
- Nambah quiz = tambah `data/<id>.js` + satu `<script src>` + satu entri di array `QUIZZES` di `index.html`. Tidak ada tempat lain yang perlu disentuh.
- Entri `QUIZZES` boleh diberi `sembunyi:true` kalau quiz itu punya tab sendiri — entrinya tetap WAJIB ada karena `startQuiz()` mencarinya di situ, tapi tidak muncul di Daftar Quiz.
- Skema item soal: `{ n, modul, q, opsi[], kunciIndex, kunci, rationale }`. Benar = `kunciIndex`.
  Opsi **wajib** diacak saat render; jawaban dilacak via **index asli**, bukan posisi tampil.
- Jangan sentuh `../fk-quizz/` — project terpisah.

## Markup di dalam data soal — JANGAN pakai HTML
`richText()` di `index.html` hanya mengenali dua hal: `$...$` (diteruskan ke KaTeX) dan `**tebal**`.
Semua sisanya dijadikan **text node**. Jadi `<b>`, `<i>`, `<br>`, `<span>` akan **tampil sebagai teks mentah** ke user.
- Tebal → `**teks**`. Miring → tidak didukung, tulis biasa.
- Hindari karakter `$` di soal/penjelasan kecuali memang rumus KaTeX — `$` tunggal memecah parser.
- **Bug yang masih ada:** `data/hemoglobinopati.js` memuat ~74 tag `<b>`/`<i>` yang tampil mentah. Belum dibersihkan.

## Nav
Tab topbar: **Home · 1.1 · 1.2 · 1.3 · Tema**. Label sengaja dipendekkan jadi angka blok saja.
Tombol shortcut "Daftar Quiz" di halaman Home sudah dihapus (kelas `.cta` kini tidak terpakai).

## Tab Blok 1.2 (`#/blok12`)
Blok 1.2 punya **tab sendiri** di topbar, bukan kartu di Daftar Quiz (Daftar Quiz = Blok 1.1).
View `#viewB12`, dirender `renderB12()`. Isinya: kartu Mulai cepat → daftar 17 kuliah → chip per pola.
Semua tautannya menuju engine yang sama lewat `#/quiz/ub-1-2?ppt=..&pola=..&modul=..&only=..`.

**Kenapa satu quiz id, bukan satu quiz per PPT:** `P.st.answers` dikunci per **nomor soal (`n`)**,
jadi satu `id` = satu catatan jawaban. Dengan filter, soal yang dijawab di view "PPT 6" otomatis
terhitung juga di "Semua PPT". Kalau tiap PPT dibuat quiz terpisah, user harus mengerjakan ulang.

Dimensi filter di `P.st` (semua ikut `filteredIdx()`): `modul` · `ppt` · `pola` · `only` (`*|todo|wrong|flag`) · `level` (`*|easy|medium|hard`, hanya bank yang punya field `level`).
## Mode scroll (`st.view`) — 7 Des 2026
Tombol `#tView` ("Mode scroll") mengganti tampilan satu-soal-per-layar dengan daftar semua soal hasil `filteredIdx()` berurutan
(`#scrollList`, kelas `body.vscroll` menyembunyikan grid, pager, dan `#stage`). Disimpan per quiz di `st.view` (`quiz|scroll`),
preset URL `?view=scroll`. Kartu dibuat `buildCard(bi,pos)` (dipakai juga oleh `renderStage`), dimuat bertahap per
`SCROLL_CHUNK` = 25 lewat IntersectionObserver + tombol "Muat lagi" (bank 1213 soal tidak membekukan halaman).
Menjawab/menandai di mode scroll hanya merender ulang kartu itu (`refreshItem`), jadi posisi scroll tetap; jawaban masuk store
yang sama (per `n`), progres identik dengan mode kuis. `#tPeek` ("Buka semua kunci", `P.peek`, tidak disimpan) = mode baca:
kunci + pembahasan tampil tanpa mencatat jawaban; nonaktif saat Mode Ujian belum dikoreksi (`peekOn()` memakai `revealNow()`).
Tautan dari luar sebaiknya selalu mengirim `modul=*&level=*&only=*` juga, karena preset disimpan ke `st` dan filter lama bisa tertinggal.

## Ulangi bercakupan & Pulihkan
Tombol **Ulangi** (`#tReset`) TIDAK menghapus seluruh bank. Ia hanya menghapus soal yang
sedang tampil, yaitu hasil `filteredIdx()` — jadi "Ulangi" saat filter PPT 16 aktif hanya
menghapus PPT 16, progres PPT lain utuh. `scopeLabel()` menyusun nama cakupan untuk dialog.
Sebelum menghapus, `snapshot(label)` menyimpan salinan `answers`, `flags`, dan `submitted`
ke `st.undo` (array, maks `UNDO_MAX` = 3, yang terlama dibuang lebih dulu).
Tombol **Pulihkan** (`#tUndo`) mengembalikan snapshot terakhir lalu membuangnya dari riwayat;
tombolnya tersembunyi saat `st.undo` kosong, diperbarui lewat `updateUndoBtn()` di `renderAll()`.
Masuk/keluar Mode Ujian dan "Ulangi ujian" juga memanggil `snapshot()` sehingga ikut bisa dipulihkan.
Jangan kembalikan `tReset` ke penghapusan menyeluruh — user secara eksplisit memintanya per-PPT.

Select `#fPpt` dan `#fPola` **otomatis tersembunyi** kalau bank soalnya tidak punya field itu,
jadi quiz Blok 1.1 tampil persis seperti semula. Dropdown `#fModul` menyusut mengikuti `st.ppt`.

Kelas CSS: `.krow` (baris kuliah), `.qsc` (kartu mulai cepat), `.pchip` (chip pola).
**Jangan pakai `.chip` untuk chip pola** — `.chip` adalah tombol palet nomor dan punya `aspect-ratio:1/1`.

## Tab Blok 1.3 (`#/blok13`) — Sistem Digestif & Metabolisme
View `#viewB13`, dirender `renderB13()`. **Dua lapis navigasi** (UI dirombak 6 Nov 2026 atas permintaan user):
1. Segmented control `#b13src`: **Materi Aslab | Materi Dosen**.
2. Tab mata kuliah `#b13mapel`: **Anatomi | Biokimia | Fisiologi | Histologi** (di layar ≤520px tampil grid 2×2, bukan scroll samping).
3. Panel `#b13panel`: kartu kepala mata kuliah (progres gabungan + tautan panduan bila ada), lalu grup
   "Bank soal dari PPT aslab" dan "Naskah asli kakak tingkat" (hanya di sumber aslab, karena responsi = aslab).
   Sumber dosen tanpa bank menampilkan empty state per mata kuliah.

Konfigurasi `B13 = { mapel:[ { key, nama, topik, panduan?, aslab:[], asli:[], dosen:[] } ] }`.
Tiap kartu `{ id, nama, ket }` = quiz sendiri dengan progres sendiri; baris jadi `<a>` begitu `bankOf(id)` terisi.
Pilihan tab disimpan di `app.b13 = { src, mapel }` (localStorage `persiapan-ub.v1`) dan ditulis ke URL lewat
`history.replaceState` → `#/blok13?src=aslab&m=anat` (bisa dibagikan; tidak memicu `route()`).
Kelas CSS berawalan `.b3` (`.b3seg`, `.b3mtabs`, `.b3head`, `.b3guide`, `.b3grp`, `.b3row`, `.b3empty`).
Menambah bank = satu entri di `aslab`/`asli`/`dosen` mata kuliah yang tepat, plus `data/<id>.js`,
`<script src>`, dan entri `QUIZZES` (`sembunyi:true`). Mata kuliah baru = satu objek baru di `B13.mapel`.

Pemetaan saat ini (kolom "seksi" = posisi lama sebelum UI dirombak):
| seksi | kartu | quiz id | soal |
|---|---|---|---|
| PPT Aslab | Responsi Fisiologi · Termoregulasi | `ub-1-3-responsi-fisio` | 179 |
| PPT Aslab | Responsi Biokimia · Lipid & Karbohidrat | `ub-1-3-responsi-biokim` | 209 |
| PPT Aslab | Responsi Anatomi · Abdomen & digestif | `ub-1-3-responsi-anat` | 150 |
| Naskah asli | Responsi Biokimia 1.3 | `ub-1-3-resp-asli` | 30 |
| Naskah asli | AZYTRALIS 2022 | `ub-1-3-azytralis` | 29 |
| Naskah asli | LATSOL Pre-Test 2026 | `ub-1-3-latsol` | 25 |
| Naskah asli | Responsi Anatomi 1.3 | `ub-1-3-resp-anat` | 34 |
| Naskah asli | Soal Responsi Anatomi FIX | `ub-1-3-resp-anat-fix` | 29 |
| Pretest Fisiologi | Pretest Termoregulasi | `ub-1-3-pre-termo` | 19 |
| Pretest Fisiologi | Pretest Anconeus 2021 | `ub-1-3-pre-2021` | 20 |
| Pretest Fisiologi | Pretest Fisiologi 2023 | `ub-1-3-pre-2023` | 20 |
| Pretest Fisiologi | Pretest Termoregulasi 2018 | `ub-1-3-pre-2018` | 14 |
| Pretest | Pretes Digestivus Inferior (Aryo) | `ub-1-3-pre-digest` | 11 |
| PPT Aslab | Histologi GIT (Afif) | `ub-1-3-responsi-histo` | 105 |
| Naskah asli | Posttest Histologi GIT | `ub-1-3-post-histo` | 50 |
| Dosen · Anatomi | Anatomi Tractus Digestivus (Siti Munawaroh) | `ub-1-3-dosen-anat` | 112 |
| Dosen · Anatomi | Anatomi Organa Digestiva Accessoria (Muthmainah) | `ub-1-3-dosen-anat-acc` | 89 |
| Dosen · Biokimia | Biokimia Pencernaan (Jarot S.) | `ub-1-3-dosen-pencernaan` | 85 |
| Dosen · Biokimia | Metabolisme Karbohidrat (Jarot S.) | `ub-1-3-dosen-metkh` | 85 |
| Dosen · Biokimia | Regulasi Metabolisme (Sri Wulandari) | `ub-1-3-dosen-regulasi` | 87 |
| Dosen · Biokimia | Metabolisme Lipid (Ida) | `ub-1-3-dosen-lipid` | 88 |
| Dosen · Biokimia | Metabolisme Protein (Jarot S.) | `ub-1-3-dosen-protein` | 85 |
| Dosen · Biokimia | Asam Nukleat & Porfirin (Veronika) | `ub-1-3-dosen-nukleat-porfirin` | 83 |
| Dosen · Biokimia | Vitamin & Mineral (Danus Hermawan) | `ub-1-3-dosen-vitmin` | 90 |
| Dosen · Biokimia | Xenobiotik & Redoks (Ida) | `ub-1-3-dosen-xenobiotik` | 85 |
| Dosen · Fisiologi | Mekanika Saluran Pencernaan (Sinu Andhi) | `ub-1-3-dosen-fisio` | 107 |
| Dosen · Fisiologi | Absorpsi & Pengaturan Saraf-Hormon (Sinu Andhi) | `ub-1-3-dosen-absorpsi` | 83 |
| Dosen · Fisiologi | Fisiologi Organa Accessoria (Sri Wulandari) | `ub-1-3-dosen-fisio-acc` | 88 |
| Dosen · Histologi | Histologi Tractus Digestivus (Suyatmi) | `ub-1-3-dosen-histo-git` | 83 |
| Dosen · Histologi | Histologi Organa Assesoria (Lies) | `ub-1-3-dosen-histo-acc` | 80 |
| Lintas mapel (di atas tab) | Naskah UB 1.3 kakak tingkat | `ub-1-3-ub-asli` | 105 |
| Naskah asli | Responsi Biokimia 2023 | `ub-1-3-resp-2023` | 26 |
| Naskah asli | Responsi Biokimia 2020 | `ub-1-3-resp-2020` | 30 |
| Naskah asli | Latsol Responsi 2022 | `ub-1-3-latsol-2022` | 16 |

Total tab 1.3 = **2431 soal** di 34 bank: aslab 996 (18 bank) + dosen 1330 (15 bank) + naskah UB 105. Per mata kuliah (aslab + dosen):
Anatomi 224 + 201, Biokimia 365 + 688, Fisiologi 252 + 278, Histologi 155 + 163.
Label topik mapel: Biokimia "Pencernaan, metabolisme makro-mikro & xenobiotik", Fisiologi "Termoregulasi, faal pencernaan & organa accessoria", Histologi "GIT & organa assesoria".
Naskah asli/pretest dikelompokkan per mata kuliah: resp-anat, resp-anat-fix, pre-digest → Anatomi; resp-asli, azytralis, latsol, resp-2023, resp-2020, latsol-2022 → Biokimia; pre-termo/2021/2023/2018 → Fisiologi.

### Perluasan materi dosen 1.3 + naskah UB 1.3 — 1 Des 2026
User mengirim 16 topik kuliah Blok 1.3 dan meminta **±80 soal dasar per topik, campuran easy-medium-hard**. Pemetaan topik → bank:
1 Pengantar Blok (tidak ada berkas, dilewati) · 2 Anatomi dinding abdomen–gaster → `dosen-anat` (PPTX Siti Munawaroh; dinding
abdomen dr. Muthmainah TIDAK dikirim, hanya tercakup bank aslab) · 3 Mekanika → `dosen-fisio` · 4 Biokim pencernaan → `dosen-pencernaan`
(berkas versi baru, md5 `623d7116…`) · 5 Histo tractus → `dosen-histo-git` · 6 Absorpsi & pengaturan saraf-hormon → `dosen-absorpsi`
(PDF Sinu yang sama, hlm 13–23 + 85–116; sengaja tidak menduplikasi soal `dosen-fisio`) · 7 Anatomi accessoria → `dosen-anat-acc` ·
8 Metabolisme KH → `dosen-metkh` · 9 Regulasi → `dosen-regulasi` · 10 Histo assesoria → `dosen-histo-acc` · 11 Lipid → `dosen-lipid` ·
12 Fisiologi accessoria → `dosen-fisio-acc` · 13 Protein → `dosen-protein` · 14 Asam nukleat + porfirin → `dosen-nukleat-porfirin`
(porfirin 49 + nukleat 34; porfirin hanya dikirim sebagai .txt, tabel porfiria tidak terbaca) · 15 Vitamin larut air/lemak + mineral →
`dosen-vitmin` · 16 Xenobiotik → `dosen-xenobiotik`.
- **Field `level`** (`easy|medium|hard`) di semua bank dosen 1.3 + naskah UB. Engine: select `#fLevel` (`st.level`, ikut `filteredIdx()`,
  `scopeLabel()`, preset URL `?level=`), otomatis tersembunyi kalau bank tidak punya `level`; badge level tampil di kepala soal.
  Bank lama yang soalnya hafalan tetap condong easy (`dosen-fisio` 63/38/6) — label diberi jujur, soal lama tidak diubah.
- Bank lama diperluas dengan **menambah di akhir** (n lama, q, kunciIndex, kunci tidak berubah; diverifikasi skrip pembanding).
  Dua opsi pengecoh lama diubah teksnya agar tidak jadi prefiks kunci: metkh #38 ("Kobalamin (vitamin B12)"), anat #87.
- **Butir UB asli di bank topik:** `ubAsli:true`, `kodeUB:"UB 1.3 #n"`, rationale diawali `**[UB asli · UB 1.3 #n]**`.
- **Naskah `ub-1-3-ub-asli`** (PEMBAHASAN UB 1.3, 105 soal, kunci = teks merah di PDF, diekstrak pymupdf warna span). Konvensi naskah asli
  (`asliPenuh`, `kunciDari`, `kodeAsli`, `sumberKating`). 77 opsi utuh; kunci 96 pembahasan / 9 analisis. Dirender `#b13ub` di atas tab
  (`B13.ub`), karena lintas mata kuliah. Posisi kunci di data condong ke indeks 0 karena urutan opsi sumber dipertahankan (diacak saat render).
- **Peta bobot UB 1.3** (105 butir): Biokimia 51–55, Fisiologi 22–26, Histologi 16, Anatomi 12. Per kuliah: Mekanika Sinu 10–14, Porfirin 9,
  Protein 8, Biokim pencernaan 7–8, Xenobiotik 8, Lipid 7, Vit-mineral 7, Fisio accessoria 7, Regulasi 5, Absorpsi 5, Metabolisme KH 4,
  Histo tractus 9 (kuliah + asistensi), Histo assesoria 7, Asam nukleat 0.
- **Kunci kating UB 1.3 yang dikoreksi:** #9 (lavage linea mediana tidak menembus vagina m. recti), #52 (erosi = mukosa, bukan submukosa).
  Di bank topik juga: #46 batas inferior oropharynx = tepi atas epiglottis (slide Siti Munawaroh sendiri; "sulcus terminalis" adalah batas
  isthmus faucium — di naskah asli kunci kating dipertahankan karena opsi yang benar tidak ada), #92 batang "bronchus dexter" → sinister.
  Soal dengan dua opsi yang dapat dibenarkan diberi Catatan: #14 (lisin juga ketogenik murni), #40 (demilun di mukoserous & seromukous), dll.
- **Kesalahan slide yang ditandai `**Catatan:**`** (ringkas): Protein — SGOT/SGPT disebut "produk", definisi deaminasi = transaminasi,
  "alanin hidroksilase", PKU "albino", ATP siklus urea 1 vs 2 di CPS I. Porfirin — jembatan metin "=NH−", bilirubin terkonjugasi "non polar",
  fototerapi "UV". Lipid — linoleat/linolenat tertukar (18:3/18:2), VLDL "dilepas sel usus", "25-dihydroxyvitamin D3". Regulasi — HMP
  shunt "ketoacids", "glucose 1-phosphatase", glukoneogenesis "dari lemak". Vit-mineral — penglihatan = retinol (11-cis-retinal), toksisitas
  vit A "tekanan CSS turun", GPx "butuh FAD", "burning food", besi diserap "di lambung" (konflik dengan biokim pencernaan: jejunum/duodenum).
  Fisio accessoria — triad porta "hepatic vein", pepsinogen sebagai zimogen pankreas. Absorpsi — misel = emulsifikasi, dua set angka
  absorpsi air. Anatomi accessoria — rumus gigi susu, VF "menghasilkan kalsium". Histo assesoria — gastrin "hormon pulau Langerhans".
- Berkas sumber tidak disimpan di repo (sama seperti sebelumnya). Generator per bank ada di scratchpad sesi, tidak di repo.
- **Kurikulum berubah mulai angkatan 25 (info user, 1 Des 2026):** naskah kating angkatan SEBELUM 25 memuat farmakologi, sedangkan
  mulai angkatan 25 blok ini tidak ada farmakologi. Jadi naskah angkatan lama kurang relevan: butir farmakologinya jangan dijadikan
  peta bobot atau soal, dan naskah angkatan 25 diprioritaskan. Naskah PEMBAHASAN UB 1.3 tampaknya angkatan 25 (mengutip materi 2025/2026).
  Naskah responsi/pretest 1.3 yang sudah ada (2018–2023) praktis tanpa butir farmakologi, jadi tidak ada yang dibuang.
- Berkas `notes Anatomi Organa digestivus assesoria-2024 2.pdf` yang dikirim belakangan identik (md5 `bd1cfd34…`) dengan versi "1"
  yang sudah dipakai `dosen-anat-acc`.

### `belajar-ub-1-3.html` — ringkasan materi UB 1.3 — 7 Des 2026
Halaman statis (permintaan user: "bagian belajar UB, mode scroll + ringkasan materi, fokus yang kemungkinan muncul").
Ditautkan dari `B13.belajar` (dua kartu `.b3guide` di atas naskah UB dalam `#b13ub`: halaman ini + scroll naskah UB).
- 14 section, urut menurut jumlah butir naskah UB 1.3: mekanika/absorpsi 14, porfirin 9, histo GIT 9, protein 8, xenobiotik 8,
  biokim pencernaan 8, lipid 7, vit-mineral 7, fisio accessoria 7, histo assesoria 7, anatomi 12 (sengaja di bawah: tersebar 7 sumber),
  regulasi 5, KH 4, asam nukleat 0. Tiap section: daftar "Pernah keluar di UB 1.3" DIRENDER dari `data/ub-1-3-ub-asli.js`
  (atribut `data-ub` = nilai `modul` dipisah `|`), lalu konsep inti (tabel, `.rv` untuk Tutup jawaban), lalu `co bad` koreksi slide.
- Tautan scroll dibangun dari `data-links` (`id:label`, `id@modul:label` untuk subtopik, `=href:label` untuk halaman biasa) →
  `index.html#/quiz/<id>?view=scroll&modul=..&level=*&only=*`. Angka di label tautan (mis. "(107)") ditulis tangan; perbarui kalau bank berubah.
- Isi ditulis dari 13 berkas yang dikirim 7 Des (11 kuliah): mekanika Sinu (md5 sama dengan 12 Nov), xenobiotik .ppt, **porfirin PDF asli
  119 hlm** (`175dba77…`; tabel porfiria, pencetus, produk heme oksigenase, ikterus kini terbaca — bank `dosen-nukleat-porfirin` BELUM
  diperbarui dari berkas ini), lipid .ppt 2025 (tanpa nama dosen), regulasi, KH (md5 sama), vitamin larut air/lemak, mineral, asam nukleat,
  protein, fisio accessoria, histo assesoria (md5 sama). Biokim pencernaan, histo GIT, anatomi TIDAK dikirim: section-nya hanya butir UB +
  tautan ke panduan/bank. Bagian dari literatur diberi tag `LIT`.
- localStorage `persiapan-ub.belajar13.v1` = `{ _tutup, done:{<sectionId>:1} }` (kunci = id section, aman disisipi section baru).

### Bank materi dosen Blok 1.3 (`ub-1-3-dosen-*`) — 12 Nov 2026
Satu bank per berkas dosen, **masing-masing < 100 soal** (permintaan user: "dibawah 100", prioritas soal yang kalau
dikerjakan berarti sudah paham). Semua disusun sendiri, kunci dari analisis berkas; bukan naskah asli. Skema sama dengan
bank aslab 1.3: `modul` = `"<Mapel> · <grup>"`, field `grup/bahas/diskriminator`, `rationale` = bahas + `  —  **Diskriminator:** ...`
(bagian diskriminator boleh kosong). Field `ppt` tidak dipakai (alasan sama dengan bank fisiologi aslab).
- Berkas: `Metabolisme_Karbohidrat_2026c.pptx` (39 slide), `Biokimia_Pencernaan_2026c.pptx` (52), `2_Anatomi_Tractus_Digestivus_1.pdf` (47 hlm),
  `KULIAH_4_8_Mekanika_Saluran_Pencernaan.pdf` (116 hlm, ±50 hlm hanya gambar Guyton/Netter), `The_histology_of_Digestive_tract-lecture_note.pdf` (62),
  `Histologi_organa_assesoria_Dr._Lies_2026.pdf` (54). Tidak disimpan di repo. Dua PPT Jarot: teks ADA di shape (berbeda dengan PPT aslab
  biokim), tetapi slide 21/27/29/49 Biokimia Pencernaan teksnya di gambar → tetap render.
- (Dulu) belum ada soal UB kating 1.3. Sejak 1 Des 2026 ada naskah PEMBAHASAN UB 1.3; peta bobotnya di bagian "Perluasan materi dosen" di atas.
- PDF anatomi dosen kemungkinan sama dengan "PDF dosen" yang dipakai bank aslab n 95–121, tetapi md5 berkas lama tidak pernah dicatat.
  md5 berkas sesi ini: anatomi `89278d2b…`, mekanika `c432561e…`, histo tractus `2e94b336…`, histo assesoria `0016505b…`,
  metabolisme KH `24608a60…`, biokimia pencernaan `03239830…`.

**Bias panjang opsi (WAJIB dicek untuk bank buatan baru).** Versi pertama bank dosen: kunci = opsi terpanjang pada 49–77 % soal,
strategi "pilih yang terpanjang" mencetak sampai 71 %. Diperbaiki dengan menulis ulang pengecoh agar sama rinci, lalu menambah satu
pengecoh panjang yang salah. Hasil akhir: strategi pilih-terpanjang 17–26 %, pilih-terpendek 2–13 % (acak = 20 %). Cek dengan
skrip node kecil sebelum commit: hitung persentase soal yang kuncinya = opsi terpanjang, dan cari opsi yang merupakan prefiks opsi lain
(pengecoh kembar).

**Audit bank aslab (12 Nov 2026).** Bank aslab ternyata lebih bias daripada bank dosen sebelum diperbaiki. Skor strategi
pilih-terpanjang, sebelum → sesudah: responsi-histo 67→26 %, post-histo 68→10 %, responsi-anat 50→26 %, responsi-fisio 51→21 %,
responsi-biokim 44→17 %, pre-digest 55→27 %, resp-anat-fix 48→21 % (dihitung hanya atas soal buatan). Yang diubah HANYA teks
pengecoh: kunci, posisi kunci, `n`, rationale, dan jumlah opsi diverifikasi tidak berubah (skrip pembanding versi lama vs baru),
jadi progres localStorage aman. **Tidak disentuh:** soal `asliResponsi:true` dan `asliPenuh:true` (opsi dari naskah asli), serta
naskah dengan opsi sebagian asli (resp-asli, azytralis, latsol). Pretest 2023/termo juga bias (37–40 %), tetapi itu opsi asli
kating, jadi dibiarkan. Pengecoh yang disebut di rationale tidak diganti. Di bank fisio dan biokim aslab, field `kunci` berisi
**huruf** (a–e) sesuai posisi, bukan teks opsi; di bank lain `kunci` = teks opsi. Jangan "membetulkan" salah satunya.

**Konflik silang aslab vs dosen (catatan silang ditambahkan di rationale):**
- Hasil siklus Krebs: slide aslab (responsi-biokim #192, butir responsi asli) menulis "2 ATP, 6 NADH, 2 FADH2, 4 CO2" untuk
  "satu putaran"; itu angka satu glukosa (dua putaran). Bank dosen metkh #42/#46 memakai per putaran (1 GTP, 3 NADH, 1 FADH2, 2 CO2).
- GALT kolon: PPT aslab = submukosa; kating dan kuliah dosen Suyatmi = lamina propria (responsi-histo #93).
- Lapisan luar esofagus toraks: aslab Afif dan anatomi dosen = adventitia; histologi dosen Suyatmi = serosa (responsi-histo #35, dosen-histo-git #26).
- Konsisten antar-sumber (tidak perlu catatan): GDP 60–110, GLUT 1–4, sel G di pilorus, sekretin/motilin dari usus halus, plak Peyer = ileum.

**Kesalahan / konflik sumber dosen yang ditandai `**Catatan:**` — jangan diikuti diam-diam:**
- Metabolisme KH: suksinat → "malat" langsung (fumarat & fumarase terlewat, padahal ada di bagan slide yang sama); oksaloasetat
  "kembali terkonversi menjadi asetil-KoA" (salah: OAA berkondensasi dengan asetil-KoA → sitrat); kalimat "fungsi: memenuhi kebutuhan
  glukosa… organ utama hati & ginjal" ada di slide Krebs padahal milik glukoneogenesis; GDP normal 60–110 dan 2 jam PP < 170
  (rujukan umum ≈70–99 dan < 140) — kunci memakai angka slide.
- Biokimia Pencernaan: tabel tempat absorpsi menaruh besi di jejunum, Figure 43-3 di deck yang sama berlabel "duodenal mucosal cell";
  "Salmonella thyposa" (baku: S. Typhi). pH pepsin 1,5–2,5 (biokim) vs pH lambung 1,6–2,4 (fisio) — berdekatan, dibiarkan.
- Fisiologi (Sinu): CCK dari "sel T" (baku sel I; kuliah histologi dosen pun menulis sel I); "sel leher mukus (goblet cell)";
  peristaltik "25 cm/dtk" (Guyton 0,5–2 cm/dtk); ghrelin ditaruh di kelenjar pilorik (literatur: mukosa oksintik).
- Histologi Suyatmi: serosa/adventitia sama-sama "bermesotel" dan esofagus diberi serosa (anatomi dosen: adventitia); plak Peyer
  "terutama di usus besar" + preparat "INTESTINUM CRASSUM – PLAQUE PEYER'S" (tabel dosen sendiri: Peyer = ileum); GRP "dari saraf
  simpatis" (vagal); papila hanya 3 jenis (anatomi dosen: 4 termasuk foliata).
- Histologi Lies: sublingual "seromukous" & submandibular "mukoserous" (Junqueira: submandibularis dominan serous, sublingualis dominan
  mukous); duktus interkalatus parotis "pseudokolumner" (baku: kuboid); hepatosit "RE sedikit"; zona lobulus "permanent response"
  (terminologi lama: permanent repose); otot vesica fellea "paling tebal".
- Rectum "2/3 bawah retroperitoneal sekunder" (anatomi dosen) tidak dijadikan kunci soal (istilahnya meragukan; 1/3 bawah sebenarnya subperitoneal), hanya muncul sebagai pengecoh.

### Quiz `ub-1-3-responsi-fisio` — Responsi Fisiologi 1.3 (Termoregulasi)
`data/ub-1-3-responsi-fisio.js`, **179 soal**, 18 modul. Disusun dari tiga PPT aslab
(Termoregulasi, Praktikum Termoregulasi, Kelainan Termoregulasi) ditambah dokumen
Pembahasan Responsi Fisiologi 1.3.

**Field `ppt` SENGAJA tidak dipakai di bank ini.** `buildExtraFilters()` melabeli dropdown
`#fPpt` dengan `B12.kuliah[k]`, yaitu nama kuliah **Blok 1.2**. Memberi bank 1.3 field `ppt`
akan menghasilkan label seperti "PPT 1 · Histologi Integument" — salah blok. Field `pola`
aman karena `B12.pola[k] || k` punya fallback ke kodenya, jadi filter pola tetap aktif.

**Penanda soal responsi.** Soal yang berasal dari dokumen responsi ditandai di awal
`rationale` dengan `**[Responsi asli · SOAL n]**`, plus `asliResponsi:true` dan
`kodeResponsi` berisi **nomor asli dokumen**. Saat ini 19 dari 179 soal.

**Dokumen responsi memuat 19 soal, bukan 20:** bernomor 1–12 dan 14–20 — **nomor 13 tidak
ada di berkas sumber**. Celah pada `kodeResponsi` itu benar; jangan dirapatkan.

**Konflik sumber yang sudah ditandai `**Catatan:**` di bank dan sebaiknya dibiarkan:**
- **Suhu aksila.** Slide Termoregulasi memuat dua versi dalam satu slide: setara oral
  (Sherwood) dan lebih rendah ±0,5–1°C (Modul Skillslab). Soal responsi memakai versi
  Modul Skillslab, dan itu yang dipakai sebagai kunci.
- **Persentase perpindahan panas.** Gambar Guyton pada slide: radiasi 60%, evaporasi 22%,
  konduksi ke udara 15%, konduksi ke benda 3% (total 100%). Catatan slide yang sama
  menambahkan "konveksi 12%", yang tidak muat dalam total itu.
- **Penyebab kenaikan suhu pasca-ovulasi.** Catatan PPT Termoregulasi mengutip Sherwood
  bahwa penjelasan progesteron sudah tidak dipakai dan penyebabnya belum diketahui;
  catatan PPT Kelainan Termoregulasi justru menjelaskannya lewat progesteron termogenik.
  Dua PPT aslab bertentangan.
- **Lokasi paling representatif terhadap suhu inti.** Satu catatan slide menyebut temporal
  sebagai penentu terbaik menurut Sherwood, lalu menyimpulkan per rektal tetap yang paling
  representatif. Kunci memakai per rektal, sesuai soal responsi.
- **Soal katak (responsi #7).** Opsi sumber berbunyi pengaruh lingkungan "tidak dapat
  ditoleransi" oleh suhu inti, berlawanan dengan definisi poikiloterm di slide praktikum.
  Opsi sumber cacat dan tidak dipakai sebagai kunci.
- **Responsi #5 dan #8 cacat di sumber** (dua opsi berisi titik; satu soal punya enam opsi
  plus coretan). Sudah dilengkapi dan dirapikan, ditandai di `rationale`.
- **Responsi #14 (edukasi banyak minum)** tidak ada di ketiga PPT, hanya di dokumen responsi.

**PPT aslab tidak disimpan di repo** — sama seperti PPT Blok 1.2, user melampirkannya
tiap sesi. Berlaku untuk SELURUH PPT aslab Blok 1.3 (fisiologi maupun biokimia):
slide berupa **gambar polos tanpa teks sama sekali** (`slideTextChar` = 0), dan isi
tertulisnya hanya sebagian ada di **speaker notes** — pada PPT biokimia bahkan hanya
3 dari 42 slide yang ber-notes. **Wajib dua langkah:** ekstrak notes dengan python-pptx,
DAN render tiap slide jadi gambar (LibreOffice ke PDF lalu `pdftoppm`) lalu dibaca.
Membaca teks shape saja menghasilkan berkas kosong dan akan menyesatkan.
Berkas PPT biokimia besar (sampai 110 MB), konversi butuh timeout longgar.

### Quiz `ub-1-3-responsi-biokim` — Responsi Biokimia 1.3 (Lipid & Karbohidrat)
`data/ub-1-3-responsi-biokim.js`, **209 soal**, 30 modul. Disusun dari empat PPT aslab
(Teori Lipid, Praktikum Lipid, Praktikum Karbohidrat, Teori Karbohidrat) ditambah dokumen
Responsi Biokimia 1.3. Field `ppt` tidak dipakai, alasannya sama seperti bank fisiologi.

**Dokumen responsi memuat 30 soal dan semuanya tercakup** (`kodeResponsi` 1–30, tanpa celah).

**Yang TIDAK ada di PPT aslab mana pun — sudah ditandai `**Catatan:**`:**
- **Responsi #2** menanyakan nama enzim pada strip hijau GCU (glukosa oksidase). Slide hanya
  menyebut strip hijau untuk glukosa, biru kolesterol, kuning asam urat; nama enzim tidak ada.
- **Responsi #19** fungsi kolesterol (garam empedu, vitamin D, hormon steroid). **SUDAH TIDAK
  BERLAKU** sejak revisi Teori Lipid 2 Nov 2026, yang menambahkan slide Kolesterol dan
  membahas keempat fungsinya. Catatan di bank soal sudah diperbarui.
- **Responsi #6** nama asam amino glukogenik (alanin, glutamin). Slide glukoneogenesis hanya
  menyebut "protein dan lemak" tanpa nama asam amino.
- **Responsi #16** istilah "dekarboksilasi oksidatif". Bagan Krebs menampilkan piruvat 3C →
  asetil-KoA 2C, tetapi tidak menyebut istilahnya.
- **Responsi #26** angka 120 hari masa hidup eritrosit. Tabel slide menyebut "2–3 bulan".
- **Responsi #13** di dokumen sumber terpotong: tertulis "Butirat diberi H2SO4: ??" tanpa opsi
  dan tanpa jawaban. Soal disusun ulang dari slide hidrolisis mentega (atas keputusan user).
- **Nilai HDL** pada slide GCU: wanita >40, pria >50 mg/dL. Banyak rujukan klinis justru
  menetapkan ambang lebih tinggi pada wanita. Dipakai versi slide, perbedaannya ditandai.
- **Responsi #17** memuat dua opsi yang sama-sama benar sebagian (menurunkan tegangan
  permukaan, dan penjelasan dua gugus). Slide menempatkan tegangan permukaan sebagai mekanisme utama.

**Catatan berkas:** user sempat mengunggah `Praktikum_Lipid_Bella.pptx` dua kali. Berkas
`..._(1).pptx` BUKAN duplikat identik — ia versi lebih kotor (salah ketik "d!an" pada notes
slide 5, dan catatan nyasar berisi huruf "a" di slide 20). Dipakai berkas yang asli.

### Naskah asli Blok 1.3 (`ub-1-3-resp-asli`, `ub-1-3-azytralis`, `ub-1-3-latsol`)
Tiga naskah soal kakak tingkat, disajikan **apa adanya** di seksi "Naskah asli kakak tingkat"
pada tab 1.3. Dibangun dengan konvensi yang sama seperti `B12_ASLI`: tiap soal membawa
`asliPenuh` dan `kunciDari`, yang ikut dicetak di akhir `rationale`. Quiz-nya terpisah dari
bank turunan, jadi progresnya sendiri — disengaja, dipakai sebagai try out.

| id | asal | soal | opsi utuh | kunci dari pembahasan | bergambar |
|---|---|---|---|---|---|
| `ub-1-3-resp-asli` | Responsi Biokimia 1.3 | 30 | 6 | 21 | 0 |
| `ub-1-3-azytralis` | AZYTRALIS 2022 | 29 | 12 | 29 | 2 |
| `ub-1-3-latsol` | LATSOL Pre-Test 2026 | 25 | 21 | 21 | 3 |

Total **84 soal**; hanya **39 yang opsinya utuh dari sumber**, 45 sisanya dilengkapi.

**AZYTRALIS memuat 29 soal, bukan 30:** bernomor 1–11 dan 13–30 — **nomor 12 tidak ada di
berkas sumber**. Celah pada `kodeAsli` itu benar; jangan dirapatkan.

**LATSOL membawa data frekuensi** yang tidak ada di sumber lain: beberapa butir ditandai
pernah muncul di pre-test astroxon 2020 dan anconeus 2021, dan dua butir mencatat aslab
menyebut tabelnya wajib dihafal. Ini dipakai sebagai peta bobot dan dikutip di `rationale`.

**Kunci yang BERTENTANGAN dengan PPT — ditandai, jangan didamaikan:**
- **Enzim strip hijau GCU.** Tiga sumber, tiga jawaban: Responsi menulis glukosa oksidase,
  AZYTRALIS nomor 6 menulis GDH FAH tetapi nomor 22 menulis glukosa oksidase (bertentangan
  di dalam dokumen yang sama), LATSOL menulis GDH FAH. **PPT aslab tidak menyebut enzim
  sama sekali**, hanya warna strip. Tidak ada rujukan yang dapat memutuskan.
- **AZYTRALIS #30 (jari tengah/manis).** Kuncinya "kulitnya lebih tipis" — berlawanan dengan
  catatan slide yang menyebut jari kelingking TIDAK disarankan justru karena kulitnya lebih
  tipis. Dengan kaidah PPT, kulit tipis adalah alasan menghindari, bukan memilih. Soal cacat.
- **AZYTRALIS #11 (bau akrolein).** Kuncinya sulfur dioksida, padahal slide menyebut bau itu
  berasal dari akrolein hasil dehidrasi gliserol. Sulfur dioksida tidak disebut di PPT mana pun.
- **AZYTRALIS #27 (kelarutan gliserol).** Penulis sumber menyatakan jawabannya diperoleh dari
  percobaan di YouTube, bukan dari PPT maupun praktikum. Tidak dapat diverifikasi.
- **AZYTRALIS #14 dan #26.** Penulis sendiri menyatakan ragu (#14) dan mengaku sempat menjawab
  keliru (#26).
- **AZYTRALIS #23 (residu kertas saring).** Slide hanya membahas bercak lemak, tidak membahas
  penghitungan residu.
- **LATSOL #6.** Sukrosa dan stachyosa sama-sama tersusun ikatan glikosidik, sehingga soal ini
  punya dua opsi yang dapat dibenarkan.
- **LATSOL #8.** Batang soal menanyakan "enzim", padahal jawabannya insulin yang merupakan
  hormon. Kata enzim diganti zat agar tidak menyesatkan.

### Naskah biokimia tambahan (`ub-1-3-resp-2023`, `ub-1-3-resp-2020`, `ub-1-3-latsol-2022`) — 18 Nov 2026
User minta "langsung jadiin latsol, pure soalnya aja": naskah disajikan apa adanya (konvensi `asliPenuh`/`kunciDari`/`kodeAsli`),
TIDAK ada soal turunan. Generator di luar repo; data langsung di `data/`.
| id | berkas sumber (md5 awal) | soal | opsi utuh | penanda kunci |
|---|---|---|---|---|
| `ub-1-3-resp-2023` | `Responsi Biokimia 1.3.pdf` "TAHUN 2023" (`0ce3f9ae…`) | 26 | 7 | highlight kuning (`get_drawings`) + teks "Jawab:" |
| `ub-1-3-resp-2020` | `Responsi Biokimia Blok 1.3 SoalKunci.docx` (`1df6ab60…`) | 30 | 30 | run bold/highlight; batang = numId 10, opsi = numId lain |
| `ub-1-3-latsol-2022` | `pdf_20221212_201516_0000.pdf` "Latihan Soal Responsi, Azytralis 2022" (`13b9ba16…`) | 16 | 4 | soal di halaman genap, pembahasan di halaman sesudahnya |
- Naskah 2023 nomor 27 kosong (dikecualikan). Banyak opsi tidak diingat penulis ("lupa"), jadi 19 soal dilengkapi.
- 2022: sebagian besar isian → pilihan ganda; nomor 10–11 benar/salah tetap **2 opsi** (engine menerimanya). Nomor 2 dan 12 soal yang sama di sumber, dua-duanya dipertahankan.
  BERBEDA dari `ub-1-3-azytralis` (itu "Soal dan Pembahasan Responsi" AZYTRALIS 2022).
- 2020 nomor 3 tidak punya batang soal di sumber (batang disusun dari opsi); nomor 9 punya DUA opsi bertanda.
- Berkas yang ikut dilampirkan tapi BUKAN baru: `1.3 Responsi Biokimia 2.pdf` (`e910ad5b…`) = naskah `ub-1-3-resp-asli`;
  `SOAL DAN PEMBAHASAN RESPONSI BIOKIMIA BLOK 1.3 1.pdf` (`0a7b5b0e…`) = `ub-1-3-azytralis`.
- **Kunci kating SALAH** (dikoreksi, `kunciDari:"analisis"`): 2023 #2 sorotan "lipoprotein" untuk bahan glukoneogenesis (→ alanin);
  2023 #23 "VLDL" untuk pengangkut TAG makanan (→ kilomikron, sesuai tabel PPT aslab).
- Cacat/konflik ditandai `**Catatan:**`: 2020 #1 semua opsi memuat alkohol (polar) padahal ditanya pelarut nonpolar; 2020 #8 akrolein
  "kondensasi" (slide: dehidrasi, opsinya tidak ada); 2020 #11 kolesterol netral (slide) vs trigliserida juga netral (Harper);
  2020 #17 kofaktor Krebs Fe (tidak ada di PPT); 2020 #24 dan 2023 #15 alasan "kulit tipis" terbalik (sama dengan AZYTRALIS #30);
  2022 #8 pembahasan menyebut arteriosklerosis = penumpukan kalsium (kurang tepat); 2022 #11 glukoneogenesis dari lipid (hanya gliserol);
  2022 #13 enzim GCU glukosa oksidase (konflik tiga sumber, lihat di atas).
- Bias panjang opsi soal yang dilengkapi: pilih-terpanjang 1/19 (2023) dan 1/12 (2022, tidak termasuk seri), pilih-terpendek 4/19.

### Temuan PPT aslab biokim sesi 17–18 Nov 2026 (belum masuk bank, dipakai saat mengajar)
- md5 4 PPT yang dilampirkan sesi ini: Teori Karbohidrat Kayrene `aa5461c7…` (42 slide), Teori Lipid Agib `47724b9d…` (16 slide),
  Praktikum Lipid Bella `906b6c4f…`, Praktikum Karbohidrat Lintang `a1812900…`. md5 sesi sebelumnya tidak pernah dicatat.
- Teori KH: hanya contoh **aldosa** (slide 26); ketosa cuma fruktosa, padahal kating 2023 #7 (eritrulosa) dan 2020 #25 (ribulosa) menanyakan ketosa.
  Slide 38 memakai kriteria ADA (GDP 100–125 prediabetes, ≥126 DM, HbA1c 5,7–6,4 / ≥6,5) — beda dengan angka dosen (GDP 60–110, 2 jam PP < 170).
  Stereokimia hanya satu kotak di slide 6; 0 soal kating tentang D/L, epimer, anomer.
- Teori Lipid slide 11: ejaan "lignokerat"/"kerotat" (baku lignoserat/serotat); valerat (5 C) satu-satunya ganjil. Notes slide 12: "asam lenoleat" (= linoleat).
- Praktikum Lipid: urutan hasil ikatan tak jenuh (paling tidak jenuh) minyak kelapa → margarin → lemak padat, bertentangan dengan
  komposisi minyak kelapa (kaya laurat/miristat jenuh, angka iod rendah). Kunci responsi tetap urutan slide.
- **Peta bobot Teori KH** (42 soal dari 5 naskah, latsol 2022 belum dihitung): struktur & klasifikasi 11 (26 %), DM/GLUT/HbA1c 11 (26 %),
  jalur glikolisis–glikogenolisis–glukoneogenesis–glikogenesis 10 (24 %), serat/laktosa/absorpsi 6 (14 %), Krebs 4 (10 %).
  Mengajar Teori KH dimulai 17 Nov dari bagian struktur (diminta user: gugus fungsi, lalu D/L-glukosa), lalu asam lemak jenuh/tak jenuh.

### Pretest Fisiologi Blok 1.3 (`ub-1-3-pre-*`) — naskah asli termoregulasi
Empat naskah pretest termoregulasi dari angkatan berbeda, disajikan **apa adanya** di seksi
"Pretest Fisiologi (naskah asli)" pada tab 1.3 (`B13.pretest`). Konvensi sama seperti `B12_ASLI`:
tiap soal membawa `asliPenuh` dan `kunciDari`, yang ikut dicetak di akhir `rationale`.

| id | asal | soal | opsi utuh | penanda kunci di sumber |
|---|---|---|---|---|
| `ub-1-3-pre-termo` | Pretest Fisiologi 1.3 Sistem Termoregulasi | 19 | 19 | **highlight kuning**, lengkap |
| `ub-1-3-pre-2021` | Pretest Anconeus 2021 | 20 | 20 | highlight kuning pada 11 soal, sisanya dari Pembahasan |
| `ub-1-3-pre-2023` | Pretest Fisiologi 1.3 Tahun 2023 | 20 | 20 | **bold**, lengkap 20 soal |
| `ub-1-3-pre-2018` | Pretest Termoregulasi, Kedokteran 2018 | 14 | 11 | **tidak ada sama sekali** |

Total **73 soal**; 70 opsinya utuh dari sumber. Kunci: 59 dari pembahasan/penanda sumber, 14 dari analisis.

**Keempat berkas adalah naskah BERBEDA, bukan duplikat** — md5 berbeda dan isinya berlainan.
Jangan digabung.

**Dua soal dikecualikan karena bukan soal akademik:** nomor 20 pada naskah Termoregulasi
(teka-teki detektif tentang pembunuhan) dan nomor 15 pada naskah 2018 ("Sebutkan seluruh
asisten fisiologi angkatan 2016 dan 2017"). Celah penomoran `kodeAsli` itu benar.

**Cara penanda kunci diekstrak** (berbeda tiap berkas, jangan pakai satu metode untuk semua):
- `.docx` Anconeus → `python-docx`, cek `run.font.highlight_color`.
- PDF 2023 → `pymupdf`, cek `'Bold' in span['font']` atau bit flag 4.
- PDF Termoregulasi → `pymupdf` **`page.get_drawings()`** dengan fill kuning (R>0.85, G>0.85, B<0.4).
  Highlight-nya BUKAN anotasi dan BUKAN bold — `page.annots()` mengembalikan kosong.
- `.pptx` 2018 → tidak ada penanda apa pun, seluruh kunci lewat analisis.

**Jebakan parser yang sudah menelan waktu:** batang soal sering memuat daftar bernomor
(`1.` `2.` `3.` `4.`) dan cara kerja praktikum bernomor sampai `16)`. Regex nomor soal polos
akan membacanya sebagai soal baru. Yang bekerja: **syarat nomor berurutan** (`n == cur+1`),
bukan filter koordinat x.

**Konflik dan cacat sumber yang sudah ditandai `**Catatan:**` — jangan didamaikan:**
- **Termoregulasi #14 (baju renang basah)** — sumber menyorot **DUA opsi sekaligus**, evaporasi
  dan konduksi kepada objek. Batang soal menyebut kondisi memakai baju basah, sehingga kunci
  yang dipakai konduksi kepada objek, sesuai isi pembahasannya sendiri.
- **Anconeus #2 (faktor termogenesis)** — pembahasan sumber menyimpulkan nomor 1, 3, dan 4 benar,
  tetapi **tidak ada opsi yang memuat ketiganya**. Dipakai opsi yang seluruh unsurnya benar
  meski tidak lengkap. Soal cacat di sumber.
- **2023 #16 vs Termoregulasi #7 (fever fisiologis atau patologis)** — naskah 2023 memasukkan
  fever ke dalam sistem fisiologis yang berhubungan dengan suhu tubuh; naskah Termoregulasi
  justru memisahkan variasi fisiologis dari patologis dan menempatkan demam di sisi patologis.
  **Dua naskah bertentangan**, dibiarkan apa adanya.
- **2023 #6 (persentase perpindahan panas)** — pembahasan mencantumkan konveksi 12 % di samping
  radiasi 60 %, konduksi udara 15 %, konduksi benda 3 %, evaporasi 22 %. Empat angka terakhir
  sudah 100 %, jadi angka konveksi itu tidak muat. Konflik yang sama dengan PPT aslab.
- **2023 #20 (aksila vs oral)** — memakai versi Modul Skillslab (aksila lebih rendah), bukan
  versi Sherwood (setara oral). Konsisten dengan kunci bank `ub-1-3-responsi-fisio`.
- **2018 #2 (yang meningkatkan suhu tubuh)** — olahraga dan asupan makan sama-sama tercantum
  sebagai faktor termogenesis di slide, jadi dua opsi dapat dibenarkan. Sumber hanya memuat
  empat opsi, satu ditambahkan.
- **2018 #3 (suhu sentral)** — organ thorax, abdomen, dan SSP sama-sama tergolong suhu inti.
  Pemilihan organ thorax bersandar pada naskah Termoregulasi #19, bukan pada sumber 2018 sendiri.
- **2018 #4** — slide sumber **tidak memuat opsi sama sekali**; kelima opsi baku sebab-akibat ditambahkan.

**Berkas pretest tidak disimpan di repo**, sama seperti PPT aslab — user melampirkannya tiap sesi.

### Quiz `ub-1-3-responsi-anat` — Responsi Anatomi 1.3
`data/ub-1-3-responsi-anat.js`, **150 soal**, 18 modul, dari EMPAT PPT asistensi: Dinding Abdomen (Zydane),
Tractus Digestivus Inferior (Khai), Systema Digestiva Accessoria (Fatih), Tractus Digestivus Superior (Naufal),
dilengkapi PDF dosen. n 1–94 = tiga PPT pertama; n 95–121 = bekas bank `ub-1-3-anat-dosen` (oesophagus, gaster,
duodenum, cavum oris, glandulae, pharynx) yang **dilebur** ke sini setelah PPT Naufal muncul; n 122–150 = PPT Naufal.
Bank `ub-1-3-anat-dosen` sudah dihapus (belum pernah ter-deploy, jadi tidak ada progres user yang hilang).
- `modul` berformat `"Anatomi · <Subtopik>"`. Field `ppt` sengaja tidak dipakai (alasan sama dengan bank fisiologi).
- `rationale` = penjelasan + `"  —  **Diskriminator:** ..."`; field tambahan `grup`, `bahas`, `diskriminator`.
- Semua soal disusun sendiri, bukan naskah asli; kunci dari analisis.
- Sempat bernama `ub-1-3-aslab` (PR #10, dibangun di atas main tanpa PR #9); diganti nama saat digabung.

**Kesalahan PPT Naufal yang ditandai** (jangan diikuti): a. lingualis "cabang a. carotis interna" (externa);
angustia media "bronchus dexter" (sinister); batas parotis "inferior arcus zygomaticus" (zygoma = superior);
foregut "sampai duodenum pars superior" (batasnya papilla major). Variasi, bukan salah: a. gastrica dextra
dari a. hepatica communis (Naufal) vs propria (umum).

**Peta bobot responsi anatomi** (46 soal unik dari dua naskah kating, 6 Nov 2026): cavum oris/lingua/glandula/pharynx
12 (26%) · intestinum crassum 10 (22%) · VF/bilier/pancreas 8 (17%) · hepar+porta 4 · peritoneum 4 ·
dinding+inguinal 4 · oesophagus+gaster 3 · lapisan dinding 1 · jejunum-ileum 0 (tapi nomor 1 di pretes).
**Tractus superior + cavum oris = 33% responsi** — versi pertama panduan salah melabelinya "prioritas 2"
karena mengira materinya hanya dari dosen; ternyata ada PPT aslab Naufal. Sudah dikoreksi, label PRIORITAS 2 dihapus. Responsi berbentuk **isian**: struktur ditunjuk +
satu pertanyaan lanjutan (saraf/embrio/muara/klinis).

### Naskah asli anatomi (`ub-1-3-resp-anat`, `ub-1-3-resp-anat-fix`, `ub-1-3-pre-digest`)
Sumber: RESPONSI_ANATOMI_1.3.docx (sesi Merah 24 nomor; sesi Hitam hanya mengulang parotis & omentum, tidak dimasukkan;
no. 25 duplikat no. 2; 3A tak berjawaban dikecualikan), SOAL_RESPONSI_FIX.docx (22 nomor, no. 23 kosong),
TIMER_Pretes_Trac_Digestivus_Inferior_Aryo.pptx (4 nomor akademik; no. 5 "hasil UB 1.2" dikecualikan).
Semuanya soal ISIAN, jadi seluruh opsi dilengkapi (`asliPenuh:false` untuk semua). Sub-soal a/b dipecah,
`kodeAsli` = nomor + huruf sumber. Soal bergambar diberi awalan `[Soal bergambar]` + deskripsi struktur;
gambar tidak disalin ke repo. **Pembahasan Pretes 3B-C, 3D, 3E keliru** (jawab "midgut/hindgut" untuk arteri,
"splanchnicus mayus" untuk midgut, "splanchnicolumbalis" untuk parasimpatis) — dikoreksi dengan `kunciDari:"analisis"`.
Praktikum_Klinis_Allyssa.pptx.pdf hanya rangkuman klinis + latsol, dipakai untuk isi panduan (Murphy, Charcot, sirosis).
- Sempat bernama `ub-1-3-aslab` / `ub-1-3-dosen` (PR #10, dibangun di atas main tanpa PR #9).
  Diganti nama saat digabung dengan PR #9, sebelum ada progres user yang tersimpan.

### `pretes-anatomi-1-3.html` — latihan pretes anatomi (isian)
Halaman statis mandiri, ditautkan dari kepala mata kuliah Anatomi di tab 1.3 (`B13.mapel[anat].latihan`;
`renderB13()` merender `panduan` dan `latihan` sebagai dua kartu `.b3guide`). Meniru format pretes aslab
(contoh: Pretes Tractus Digestivus Inferior, Aryo): isian bernomor (A)(B)(C).
- 4 paket = 4 PPT aslab: Superior/Naufal (34 isian), Accessoria/Fatih (35), Inferior/Khai (32), Dinding/Zydane (26).
  Semua soal disusun sendiri untuk latihan, BUKAN naskah asli. Data inline di array `PAKET`.
- **Tanpa gambar** (7 Nov 2026, atas permintaan user): skema SVG buatan sendiri (`FIG`) dihapus karena terlalu kasar dan
  menyesatkan; nomor bergambar diganti isian deskriptif. Gambar asli PPT/atlas TIDAK boleh masuk repo public (kredit tidak cukup).
  Latihan bergambar = file pribadi `Tebak_Struktur_Anatomi_1.3.html` (33 gambar dari dua naskah responsi kating), dikirim
  ke user, sengaja tidak di-commit.
- Mode **pretes**: satu nomor per layar, timer 60 dtk (`DETIK`), kunci dibuka setelah nomor terakhir. Mode **latihan**:
  semua nomor, tombol "Lihat kunci" per isian. Penilaian mandiri Benar/Salah, disimpan di
  `persiapan-ub.pretes13.v1` = `{ _pk, _mode, [paketId]: { mark: { "<nomorIdx>-<isianIdx>": 1|0 } } }`.
  Kunci tanda dikunci per indeks → menyisipkan isian di tengah menggeser penilaian lama; tambahkan di akhir.
- Kesalahan PPT Naufal (a. lingualis, angustia media) dan aslab Fatih (sulcus VCI) dicatat di catatan kunci.

### Histologi 1.3 (`ub-1-3-responsi-histo`, `ub-1-3-post-histo`, `histologi-1-3.html`) — 9 Nov 2026
Cakupan **hanya GIT atas + GIT bawah** (keputusan user). Hepar, vesica fellea, pankreas, kelenjar ludah TIDAK masuk.
Sumber: `GIT_ATAS_AFIF.pptx` (30 slide) dan `GIT_BAWAH_AFIF.pptx` (33 slide), aslab Afif, Histromion 2024.
Berbeda dari PPT fisio/biokim: teks ADA di shape + notes, tetapi preparatnya gambar (label/panah di gambar) → tetap render.
Di PPT bawah gambar dipasang sebagai `blipFill` pada shape (bukan `p:pic`), jadi `shape_type==13` tidak menemukannya;
crop dari render pakai `a:xfrm` elemen yang memuat `blipFill`.
- **Bank aslab** 105 soal, `modul` = `"Histologi · <grup>"`, rationale = bahas + `  —  **Diskriminator:** ...`, field `grup/bahas/diskriminator`.
- **Naskah asli** 50 soal = Posttest Anconeus 2021 (docx, 3 shift × 10; batang soal berupa screenshot Zoom, jawaban di
  teks PEMBAHASAN) + kompilasi PDF 20 soal (jawaban **bold**). Dua PDF yang dilampirkan (`POSTEST_GIT.pdf`, `POSTEST_GIT_1.pdf`)
  **identik** md5 `e3a09cda…`. Semua isian/BS → pilihan ganda, `asliPenuh:false`, `kodeAsli` = `"Anconeus S<shift> <no>"` / `"Kompilasi #<no>"`.
- **Peta bobot** (50 soal, semuanya identifikasi gambar + 1 pertanyaan lanjutan, timer 10–45 dtk): lingua 6, duodenum 6,
  fundus 5, pylorus 5, crassum 5, recto-anal 5, esofagus 4, ileum 4, appendix 4, pyloro-duodenal 3, jejunum 3.
  GIT atas 46 % / bawah 54 %. Hormon, Cajal, GE junction, tonsila lingualis: 0 soal.
- **Kunci kating SALAH** (dikoreksi, `kunciDari:"analisis"`): Kompilasi #9 (Meissner → Auerbach), #11 (duodenum/Brunner →
  ileum; gambarnya identik slide ileum PPT, Anconeus S3 #9, dan foto drive `21 illeum.jpg`), #12 (submukosa "JP longgar"),
  #20 (ciri lamina propria ditulis sebagai submukosa).
- **Konflik dibiarkan:** GALT crassum di submukosa (PPT) vs lamina propria (kating); jumlah papila manusia 3 (notes) vs 4
  (slide + kating); sel M di jejunum (slide) vs ileum (notes); gambar ileum yang sama dijawab plak Peyer vs dome area.
- **Kesalahan PPT Afif** (jangan diikuti): adventitia bermesotel; goblet "buffer penetral kimus"; CCK "sekresi empedu oleh
  hepatosit"; sekretin/motilin dari neuroendokrin lambung; "T. Muskularis Mukosa" sebagai tunika.
- `histologi-1-3.html`: panduan statis tanpa gambar, mode Tutup jawaban (`.rv`), checklist; localStorage `persiapan-ub.histo13.v1`
  (checklist per indeks, tambah item di akhir).
- **Latihan bergambar = artifact PRIVAT** https://claude.ai/artifact/9Zocoz5Lyz2KPpp4R375HZ (slug `455da390-6f7a-44ca-bbfa-692bebc841a0`),
  ditautkan dari `B13.mapel[histo].latihan` (link eksternal dibuka `target=_blank`). Isi: Tebak preparat 103 gambar (PPT + drive),
  posttest 50 soal bergambar (screenshot dipotong ke area slide, tanpa wajah peserta), catatan gambar tangan drive.
  User sempat minta gambar itu masuk web repo ("link ga kesebar"); DITOLAK karena repo/Pages publik dan melanggar aturan
  gambar PPT/atlas — diganti artifact privat. Jangan pindahkan gambarnya ke repo.
- **`tebak-preparat-histo-1-3.html`** (kuis web, `B13.mapel[histo].latihan`): 33 foto mikroskop HP dari drive `preparat4`
  di `img/histo13/` (720px, q70, ±470 KB total). Ini satu-satunya gambar histo di repo, dan boleh karena **bukan** gambar
  PPT/atlas (user meminta "kuis gambar masukin", 9 Nov). `ileum6` sengaja dibuang (isinya tidak jelas). Label = nama file
  pemilik drive. Foto `PREPARAT/GIT` TIDAK dimasukkan: beberapa identik dengan gambar di PPT aslab. Skor terbaik di
  `persiapan-ub.tebakhisto13.v1`. Artifact privat pindah ke `latihan2`; `renderB13()` kini merender panduan, latihan, latihan2.
- **Format soal tebak (9 Nov, permintaan user):** tiap gambar = pertanyaan sendiri + **5 opsi** (1 benar + 4 pengecoh
  tetangga terdekat), jawaban SPESIFIK (mis. "Papila circumvallata", "Kelenjar Brunner"), bukan nama organ umum. Kalau ada
  penunjuk (panah/kotak/huruf/jarum), yang ditanya struktur yang ditunjuk. Data & pengecoh baku per jawaban di
  `DEF` skrip generator (tidak di repo); di halaman web disimpan inline di `DATA` (`{img,q,opsi[0]=benar,ket,asal}`), opsi diacak saat render.
- **Status artifact:** sempat dijadikan PUBLIK oleh user (9 Nov); republish ke artifact publik diblokir pengaman otomatis.
  User mengembalikannya ke PRIVAT, lalu versi soal-spesifik (106 soal tebak, 5 opsi) diterbitkan (versi `1794230272-51f3`).
  Sebelum republish, cek `read` lewat get_artifact; kalau bukan `owner`, minta user memprivatkan dulu.
- **Drive preparat user** (D:\DOWNLOAD2): `PREPARAT/GIT` (39 foto lab bersih, label dari nama file), `preparat4` (foto mikroskop
  HP + gambar tangan "Khas"). Dua folder `preparat4-…` berisi file dengan nama+ukuran sama (md5 tidak bisa dicek: shell device
  gagal start). Catatan tangan menulis "villi" untuk fundus/pylorus — gaster tidak punya vili.

### `anatomi-1-3.html` — panduan belajar anatomi mandiri
Halaman statis terpisah (bukan view di index.html), karena isinya HTML/SVG kaya yang tidak bisa lewat `richText()`.
- Target ujian: **responsi/OSPE praktikum** + senggol kasus. User punya waktu 1–3 hari (Nov 2026).
- Isi: urutan belajar + jadwal 3 hari/1 hari, 13 modul, skema SVG gambaran sendiri (vagina recti, dermatom,
  Hesselbach, bingkai colon, huruf H hepar), tabel pembanding, checklist responsi, bagian **Koreksi sumber**.
- **Tidak ada gambar atlas** — repo public, gambar PPT kebanyakan Netter/Sobotta. Jangan tambahkan.
  Latihan tebak-struktur bergambar dibuat sebagai artifact PRIVAT di akun user, bukan di repo.
- Label sumber: `ASLAB` (inti), `DOSEN` (pengayaan), `LIT` (tambahan literatur). Bagian 00 = peta bobot + urutan menurut bobot.
- Mode **Tutup jawaban**: elemen ber-kelas `.rv` dikaburkan (teks SVG disembunyikan); ketuk untuk membuka.
- localStorage: tema dibaca dari `persiapan-ub.v1` (sama dengan index), checklist + status tutup di
  `persiapan-ub.anatomi13.v1`. Checklist disimpan per **indeks** checkbox dalam tiap `data-ck` —
  kalau menyisipkan item di tengah, centang lama bergeser; tambahkan di akhir saja.
- PPT anatomi berbeda dari PPT fisio/biokim: teksnya ADA di shape + notes, cukup python-pptx.

Kesalahan sumber yang sudah ditandai di halaman (jangan "dibetulkan" balik):
aslab "Sulcus V. Cava Superior" (seharusnya inferior); dosen "omentum minus/foramen Winslow ke pars
descendens duodeni" (literatur: pars superior); dosen "linea arcuata atau linea semilunaris" (dua garis berbeda);
aslab titik Lanz "1/6" (literatur umumnya 1/3); aslab ureter di hypochondriaca sinistra; aslab aliran
v. epigastrica superior/inferior ke v. femoralis (yang ke femoralis adalah v. epigastrica superficialis).


## Bank naskah asli kakak tingkat (`ub-1-2-soal`, dst.)
Selain bank soal tersusun (`ub-1-2`), ada bank **naskah asli** UB tahun sebelumnya yang disajikan apa adanya.
Terdaftar di `B12_ASLI` di `index.html` dan dirender `renderAsli()` sebagai seksi di tab Blok 1.2.
Quiz-nya **terpisah** dari `ub-1-2`, jadi progresnya sendiri — disengaja, karena dipakai sebagai try out.

Tiga bank, total **315 soal**:
| id | asal | soal | catatan |
|---|---|---|---|
| `ub-1-2-soal` | SOAL UB 1.2 | 98 | dari 100; nomor 24 & 48 dikecualikan |
| `ub-1-2-costraver` | COSTRAVER 2023 | 87 | dari 88; nomor 26 dikecualikan, 89 kosong di sumber |
| `ub-1-2-remed` | Tentir + Rangkuman **digabung** | 130 | paper yang sama, 56 butir beririsan |

REMED sengaja digabung: Tentir punya blok Pembahasan tapi opsinya banyak yang kosong,
Rangkuman punya jawaban tercatat tapi sebagian besar butirnya BUKAN pilihan ganda.
Digabung keduanya saling menambal; dipisah, keduanya pincang dan user mengerjakan 56 soal dua kali.

### Aturan penyajian naskah asli
Kunci jawaban **tidak ditandai** di keempat berkas sumber, dan beberapa kunci yang tertulis **keliru**.
Karena itu tiap soal wajib membawa dua penanda, yang ikut dicetak di akhir `rationale`:
- `asliPenuh:false` → ada opsi yang dilengkapi karena di sumber tertulis `-`, `lupa`, atau duplikat.
- `kunciDari` → dari mana kunci berasal: `"pembahasan"` (blok Pembahasan di sumber),
  `"rangkuman"` (jawaban yang dicatat berkas Rangkuman), atau `"analisis"` (ditentukan sendiri).

Angka keseluruhan: dari 315 soal, hanya **155 yang opsinya utuh dari sumber**; 160 sisanya dilengkapi.
Kunci: 100 dari Pembahasan, 74 dari Rangkuman, 141 dari analisis. **Tidak satu pun berkas sumber
menandai kunci jawabannya**, jadi penanda ini wajib ada dan jangan dihapus.
Soal yang sumbernya cacat (opsi kembar, pertanyaan rancu, pembahasan salah) diberi `**Catatan:**` di `rationale`.
Soal yang bergantung gambar diberi awalan `[Soal bergambar]`; kalau kuncinya juga tak dapat ditentukan, soal itu
**dikecualikan** dan nomornya dicatat di header file data.

## ALUR KERJA MENGAJAR — baca ini sebelum menanggapi PPT baru

User adalah mahasiswa kedokteran FK UNS. Blok berjalan per Nov–Des 2026: **1.3** (responsi aslab + UB). Bagian ini awalnya ditulis untuk Blok 1.2;
untuk 1.3 bank kating = naskah di tabel tab 1.3 di atas, dan peta bobot dibuat per mata kuliah.
Pola kerjanya tetap dan sudah terbukti: **user kirim PPT → ajarkan per bagian → buat soal → masukkan ke repo.**

### Langkah 0 — Peta bobot (WAJIB, sebelum mengajar apa pun)
Peta bobot dibuat dari **empat bank soal UB kakak tingkat** yang dilampirkan user di awal sesi:
SOAL UB 1.2 (100 butir) · COSTRAVER 2023 (88) · Tentir Remed (116) · Rangkuman Soal (101).

**Berkas itu TIDAK disimpan di repo** — user melampirkannya sendiri tiap sesi baru, karena
PDF aslinya membawa gambar yang hilang kalau hanya teksnya yang disimpan.
**Kalau belum dilampirkan, MINTA dulu dan jangan mulai mengajar.** Tanpa bank soal, peta bobot
mustahil dibuat, dan tanpa peta bobot user tidak tahu mana yang layak dihafal mati.
Jangan diam-diam melewati langkah ini.

Catatan penting saat memetakan: **Tentir dan Rangkuman adalah dua catatan atas paper yang SAMA**,
56 butirnya beririsan — jangan dihitung dua kali.

Buka jawaban dengan tabel: nomor soal, topik, dan apakah slide menjawabnya langsung.
Kalau sebuah PPT bobotnya rendah, **katakan terus terang** — jangan dibesar-besarkan.

### Langkah 1 — Pecah jadi beberapa bagian
Umumkan pembagiannya di awal, lalu **kirim SATU bagian saja** dan berhenti.
User akan membalas "lanjut". Jangan kirim seluruh PPT sekaligus.
Hitung bagiannya jujur: kalau mengumumkan 6 bagian, kirim 6 — user pernah menagih
dua bagian yang hilang, dan dia benar.

### Langkah 2 — Cara menjelaskan
- **Turunkan, jangan suruh hafal.** Kalau sebuah fakta bisa dinalar dari prinsip, tunjukkan
  penurunannya. Hafalan tertukar di bawah tekanan ujian; penurunan tidak. Contoh yang berhasil:
  letak garis Z dan pita H diturunkan dari "Z melekatkan aktin, H zona tanpa tumpang tindih".
- **Tabel pembanding, bukan daftar definisi.** Distraktor UB hampir selalu diambil dari
  **ciri tetangga yang sungguhan**, jadi yang dilatih harus kemampuan MEMBEDAKAN.
  Susun tabel dan suruh user membacanya per KOLOM, bukan per baris.
- **Tandai diskriminatornya.** Hampir tiap soal UB dikunci oleh satu kata: lintang/bujur,
  anak/dewasa, sentral/perifer, satu serat/seluruh otot. Tunjukkan kata itu secara eksplisit.
- **Bongkar nama Latinnya.** Epi-/peri-/endo-, an-iso-trop, fascia/macula/gap — namanya sering
  sudah berisi jawabannya.
- **JANGAN memberi pertanyaan cek pemahaman yang harus diketik.** User sudah memintanya
  dihentikan: UB berbentuk pilihan ganda, mengetik jawaban membuang waktunya.
  Semua pengujian masuk ke bank soal. Penjelasan tetap jalan — dari situ dia belajar.

### Langkah 3 — Buat soalnya
Setelah seluruh bagian tersampaikan, susun **100+ soal** untuk PPT itu (user eksplisit:
"intinya mencakup semua dan menyeluruh"). Ikuti konvensi `ub-1-2` di bawah, lalu masukkan
ke repo, verifikasi di browser headless, commit, push, buat PR.

### Nada bicara
Bahasa Indonesia. User meminta **sparring partner, bukan asisten yang menyetujui**:
- Periksa premisnya sebelum mengerjakan. Kalau permintaannya bersandar pada asumsi yang salah,
  **katakan dulu** — dia beberapa kali mengubah rencana setelah premisnya dikoreksi.
- Sebutkan kalau ada lebih dari satu tafsir yang masuk akal, lalu minta kejelasan.
- Jangan validasi kosong, jangan emoji, langsung ke pokoknya.

### Kejujuran — ini yang paling dijaga user
- **Sumbernya sering salah.** Bank soal kating memuat kunci yang keliru dan soal cacat.
  Tandai, jangan diikuti diam-diam.
- **PPT dosen menang atas catatan mahasiswa** kalau keduanya bertentangan (kasus TMJ:
  PPT bilang ginglymoarthrodial, Rangkuman bilang condylaris — dipakai PPT).
- **Akui kesalahan sendiri secara terbuka.** Pernah terjadi: angka porsi soal disebut dari
  ingatan lalu meleset, materi PPT 12 bocor ke soal PPT 1-3, dan empat bagian dikirim
  padahal enam dijanjikan. User menemukan ketiganya. Lebih baik kamu yang menemukan duluan.
- **Jangan mengaku-ngaku materi yang belum diajarkan.** Kalau soal menyentuh PPT yang belum
  dipelajari, katakan PPT berapa dan sarankan menundanya.
- **Verifikasi angka dari data, bukan dari ingatan**, sebelum menuliskannya.

## Quiz `ub-1-2` — Bank Soal UB Blok 1.2
`data/ub-1-2.js`, 1213 soal, mencakup **PPT 1–16 lengkap**. Tiap PPT dibatasi maksimal 85 soal — sengaja dirampingkan agar bisa dikerjakan tuntas; soal UB asli tidak pernah dibuang saat perampingan.

**Koreksi penomoran (27 Okt 2026):** kuliah "Kinesiologi Ekstremitas Superior" ternyata adalah
kuliah **Ekstremitas Superior 2**, jadi 125 soalnya dipindah dari `ppt:17` ke `ppt:9`.
Entri nomor 17 di daftar kuliah di bawah karena itu kosong dan kemungkinan rangkap dengan nomor 9.
Hanya `ppt` dan `modul` yang diubah; `n` tidak disentuh sehingga progres localStorage tetap utuh.

Urutan kuliah Blok 1.2 (angka ini dipakai sebagai prefix `modul`):
1 Histologi Integument · 2 Terminologi & Pengantar Anatomi · 3 Fisiologi Integument ·
4 Anatomi Cranium & Truncus · 5 Ekstremitas Superior 1 · 6 Histologi Jaringan Otot ·
7 Histologi Tulang · 8 Cranium & Truncus 2 · 9 Ekstremitas Superior 2 · 10 Ekstremitas Inferior 1 ·
11 Histologi Kartilago & Sendi · 12 Biokimia Remodelling Tulang · 13 Ekstremitas Inferior 2 ·
14 Fisiologi Otot Polos & Jantung · 15 Biokimia Mineral Tulang & Cairan Sendi ·
16 Fisiologi Kontraksi Otot Rangka, NMJ & Refleks · 17 Kinesiologi Ekstremitas Superior

### Konvensi khusus quiz ini
- `modul` berformat `"PPT <n>: <Subtopik>"`. Engine menampilkan badge dari `modul.split(":")[0]`,
  jadi badge otomatis jadi `"PPT 6"`, sementara dropdown filter memakai string penuh.
  **Satu subtopik per ±5–30 soal** — jangan satu modul per soal, dropdown jadi tak terpakai.
- `rationale` punya dua bagian, dipisah `"  —  "`:
  1. penjelasan jawaban;
  2. `**Pola <Nama Pola>:** <diskriminator>` — kaidah pembeda yang bisa dipakai ulang di soal lain.
- Soal yang berasal dari bank soal UB asli ditandai di awal `rationale`:
  `**[UB asli · <kode soal>]** ` (mis. `**[UB asli · SOAL 6]**`). Saat ini **350 dari 1213** soal.
- Selain field skema engine, tiap soal punya field terstruktur yang dipakai tab Blok 1.2:
  `ppt` (angka kuliah) · `grup` (subtopik) · `pola` (kode 3 huruf) · `ubAsli` (bool) ·
  `kodeUB` · `bahas` · `diskriminator`. `rationale` adalah gabungan ketiganya dan sengaja
  dibuat mandiri supaya engine lama tetap bisa memainkan bank ini apa adanya.
- Kode pola yang sah: KAT LAW TTG PRO USI NAM KER ANG TUR. Label panjangnya ada di `B12.pola`.
- Penjelasan **tidak boleh menyebut huruf opsi** ("Opsi B salah karena...") — opsi diacak saat render,
  jadi referensi huruf akan jadi salah. Rujuk **isi** opsinya.

### Cara menambah PPT berikutnya
1. Tambahkan item ke array di `data/ub-1-2.js`, lanjutkan `n` dari nomor terakhir (jangan menomori ulang —
   progres user di localStorage dikunci per `n`).
2. Update `jumlahSoal` pada entri `ub-1-2` di `QUIZZES` dan rentang PPT di `topik`.
3. Nama kuliah sudah terdaftar lengkap 1–17 di `B12.kuliah`; baris kuliah yang belum ada soalnya
   otomatis tampil nonaktif dengan keterangan "belum dipelajari". Tidak perlu diubah.
4. Update baris jumlah soal + cakupan PPT di bagian atas file CLAUDE.md ini.
5. Verifikasi sebelum commit:
   - `node --check data/ub-1-2.js`
   - muat `index.html` di browser headless, buka `#/quiz/ub-1-2`, pastikan tidak ada
     "File data/... tidak termuat", dropdown modul bertambah, dan `**` terender jadi `<strong>`;
     buka juga `#/blok12` dan pastikan baris kuliah baru muncul dengan jumlah soal yang benar.
