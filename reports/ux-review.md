# Review Visual, UX, UI, dan Aksesibilitas — RuangGo

Tanggal: 2026-12-31
Target: build produksi `http://100.84.9.49:8090/` (juga `http://administrator.tail6669e9.ts.net:8090/`)
Halaman yang diuji: `/`, `/kurikulum`, `/belajar/slices`, `/lab`, `/playground`
Viewport: 360, 390, 768, 1024, 1440 px
Metode: audit DOM/computed style via Chrome headless (CDP), pengukuran target sentuh, ukuran font, overflow, urutan heading, atribut ARIA, uji keyboard Tab, uji klik di luar drawer, uji alur interaksi nyata; inspeksi `src/styles.css`, `Layout.tsx`, `Lesson.tsx`, `Simulations.tsx`, `CodeRunner.tsx`, `progress.tsx`, `Curriculum.tsx`.

## Catatan metode (penting)

Reviewer independen via subagent **gagal dijalankan**: dua percobaan berhenti dengan `QUOTA; HTTP status: 402`; jalur `dsh headless` butuh kredensial LLM dan `free-pi-cli` terpasang tidak lengkap. Laporan ini adalah audit langsung oleh agen utama. Saya juga **tidak memiliki input gambar**, jadi penilaian "kesan visual" berasal dari inspeksi sistem CSS, struktur komponen, dan pengukuran DOM — bukan dari persepsi screenshot. Skor visual harus dibaca dengan batasan itu.

## Ringkasan eksekutif

| Aspek | Skor | Catatan |
|---|---:|---|
| Visual & artistik | 8/10 | Sistem warna, tipografi, dan komposisi konsisten; terasa editorial, bukan template. Penilaian terbatas tanpa inspeksi gambar. |
| Alur UX | 7.5/10 | Home → kurikulum → materi → kuis → selesai → materi berikutnya jelas; search, resume, dan progress berfungsi. |
| Kenyamanan penggunaan lama | 7.5/10 | Ukuran teks materi 16,48px / line-height 30,49px / lebar 720px — nyaman. Terganggu oleh teks sekunder kecil dan kontras rendah. |
| Aksesibilitas | 5.5/10 | Banyak masalah nyata: focus trap, aria-live, label, heading, target sentuh, kontras. |
| Responsif | 6.5/10 | 360/390/1024/1440 aman; **768px overflow 98px di /kurikulum**. |
| **Keseluruhan** | **7.2/10** | Tampilan kuat dan alur jelas; perbaikan aksesibilitas dan satu bug responsif wajib sebelum dipakai luas. |

## Status perbaikan setelah review

Temuan Kritis dan sebagian besar Tinggi sudah diperbaiki dan diverifikasi ulang dengan Chrome headless:

- **Overflow 768px:** `/kurikulum` kini 0px overflow di 360, 390, 768, 1024, dan 1440. Diperbaiki dengan `min-width: 0` pada grid/anak, pembungkusan deskripsi lesson sejak ≤960px, dan meta modul pindah baris.
- **Modal pencarian:** focus trap aktif (14× Tab tetap di modal), header/main/footer `inert`, tombol X berlabel, fokus kembali ke tombol pemicu setelah Esc, navigasi ↑/↓ + Enter berfungsi, hasil memakai `aria-activedescendant`.
- **Drawer TOC mobile:** backdrop muncul dan klik di luar menutup; tombol pemicu `aria-expanded`; fokus pindah ke tombol tutup; Tab tertahan di drawer; artikel `inert` saat terbuka.
- **Kontras:** `--muted` menjadi `#5b6861` (5,17:1 di paper; 4,94:1 di card-soft), placeholder `#66726b` (4,77:1), footer copyright dan label kode dinaikkan (sekitar 5,9:1).
- **Teks kecil:** lantai ukuran 12px untuk metadata (`small` dan label terkait); jumlah elemen <12px turun dari 44→21 di Home, 21→8 di halaman materi, 26→11 di Lab (sebelum tweak terakhir meta kurikulum).
- **Target sentuh:** semua kontrol utama (tombol ikon header, tombol kode, simulasi, filter, channel, bookmark, TOC) kini ≥44px. Tautan teks inline dan tautan footer masih 21–33px tinggi (memenuhi minimum 24px untuk sebagian, bukan target 44px).
- **Semantik/ARIA:** urutan heading diperbaiki (Home H1→H2; materi H1→H2; Playground H1→H2→H3); `<button>` kurikulum tidak lagi berisi `<p>`/`<div>`; feedback kuis `role=status` + `aria-live`; output kode `aria-live`; editor CodeMirror berlabel; tab/filter/opsi memakai `aria-pressed`; tombol menu memakai `aria-expanded`.
- **Streak:** sekarang memakai tanggal lokal pengguna, bukan UTC.
- **Bilah progres materi:** diberi peran `progressbar` dengan label "Posisi materi dalam kurikulum".
- **Simulasi goroutine:** memilih goroutine yang belum selesai secara acak sehingga urutan tidak lagi selalu 1→2→3.
- **Tema gelap & ukuran teks:** panel pengaturan tampilan di header menyediakan tema Terang/Gelap dan ukuran Kecil/Normal/Besar, tersimpan di `localStorage`, dengan skrip awal untuk mencegah kilatan tema. Kontras token gelap: ink 16:1, ink-soft 11,8:1, muted 5,9–7,3:1, aksen 11–12:1. Breakpoint navigasi dinaikkan ke 1220px (pencarian ringkas hingga 1320px) agar header tidak overflow saat teks Besar; diverifikasi 0 overflow di 390, 1024, 1221, 1321, dan 1440.
- **Halaman proyek & header:** `/proyek` menampilkan daftar file, pratinjau kode, unduhan ZIP/file, dan checklist; semua 0 overflow di 390/1440. Nav lima item dan teks Besar diverifikasi 0 overflow di 1221/1321/1440 setelah jarak header dirapatkan.
- **Validasi:** 0 error konsol; semua halaman di atas dimuat ulang setelah build; tidak ada overflow horizontal pada lima halaman di lima viewport.

Belum ditangani: target 44px untuk tautan inline, pengujian pembaca layar nyata, dan evaluasi estetika berbasis screenshot.

## Kekuatan yang terverifikasi

- **Sistem visual koheren**: kertas hangat `#f4f1e8`, hijau tinta `#173f35`, aksen lime `#d9ed9b` dan peach; radius 10/16/24 px; bayangan halus; garis tipis. Terasa sengaja dirancang.
- **Tipografi editorial**: Manrope untuk UI, Newsreader italic untuk penekanan, DM Mono untuk kode. Hierarki h1–h3 kuat; label eyebrow konsisten.
- **Kenyamanan membaca**: paragraf materi 16,48px, line-height 1,85, lebar maksimal 720px; artikel maksimal 840px. Ini mendukung sesi baca panjang.
- **Alur produk jelas**: CTA "Mulai dari fondasi", resume strip, "Lanjut belajar", bookmark, tandai selesai, kuis, navigasi sebelumnya/berikutnya. Progres tersimpan dan tampil di Home.
- **Simulasi nyata**: slice, pointer, goroutine, channel, dan HTTP memiliki kontrol serta penjelasan yang berubah sesuai aksi. Semua tab berfungsi; tidak ada error konsol.
- **Prefers-reduced-motion** dihormati (animasi/transisi dimatikan).
- **Tidak ada error konsol** pada semua halaman yang diuji.

## Temuan

### Kritis

**U1. Overflow horizontal 98px di `/kurikulum` pada viewport 768px.**
Bukti: `document.documentElement.scrollWidth` = **866px** vs `innerWidth` = 768px; elemen `.curriculum-module-head` dan `.curriculum-layout` melebar sampai 935–937px (right 960–961).
Penyebab: di breakpoint ≤960px `.curriculum-layout` menjadi satu kolom, tetapi track grid mengambil `min-content` dari `.lesson-list-copy small { white-space: nowrap }` dan `.curriculum-module-head` yang flex. Di ≤720px aturan mobile membungkus teks, sehingga masalah hanya muncul di 768–960px.
Rekomendasi: tambahkan `min-width: 0` pada anak grid (`.module-list`, `.curriculum-module`, `.curriculum-module-title`) dan izinkan deskripsi lesson wrap sejak ≤960px, misalnya `white-space: normal` atau `min-width: 0` + `overflow: hidden`.

**U2. Focus trap dan pengelolaan fokus modal pencarian tidak ada.**
Bukti: setelah membuka pencarian, menekan Tab 7 kali memindahkan fokus keluar modal ke `BODY` (elemen hasil: `inModal: false`). Latar tidak `inert`, tidak ada focus trap, dan fokus tidak dikembalikan ke tombol pemicu. Tombol tutup (ikon X) tidak punya `aria-label` (terverifikasi sebagai satu-satunya button tanpa nama di modal). Input punya `aria-label` yang baik.
Dampak: pengguna keyboard/screen reader dapat "bocor" ke halaman di belakang dialog.
Rekomendasi: `inert` pada konten utama saat modal terbuka, focus trap (Tab/Shift+Tab), `aria-label="Tutup pencarian"` pada tombol X, simpan dan kembalikan fokus ke `.search-trigger`, dan tambahkan `role="listbox"`/navigasi panah bila ingin mendukung keyboard penuh.

**U3. Drawer TOC mobile tidak modal.**
Bukti: `.lesson-sidebar` offset 290px, `position: fixed`, tidak ada backdrop; klik di area konten (x=370, y=400) saat drawer terbuka **tidak menutup** drawer. Tidak ada focus trap/inert; `aria-expanded` pada tombol pemicu (`toc-toggle`) juga tidak ada. Overlay z-index 110 menutupi bagian kiri, tetapi konten di belakang tetap bisa ter-scroll/tab.
Rekomendasi: backdrop klik-tutup, `aria-expanded`, focus trap, `aria-label`/`aria-controls`, dan kunci scroll body saat drawer terbuka.

### Tinggi

**U4. Target sentuh di bawah 44px tersebar di setiap halaman.**
Bukti pengukuran: 10–20 elemen per halaman < 44px. Contoh:
- tombol cari 38×38, tombol menu mobile 38×38, brand 133×33 (360px);
- tombol jeda simulasi hero 28×28;
- tombol "Simpan" 91×33, "Reset" 96×37, "Jalankan kode" 150×37, "append" 136×38, "Ulangi" 99×37;
- breadcrumb "Kurikulum" 54×20 — **gagal minimum 24×24 WCAG 2.2 AA**;
- nav link 109–132×41, tombol header 38px tinggi.
Rekomendasi: naikkan minimal 44×44 untuk kontrol utama dan 24×24 untuk tautan inline; perbesar padding vertikal breadcrumb, `button-small`, dan tombol ikon header.

**U5. Teks sangat kecil dan kontras rendah pada teks sekunder.**
Bukti ukuran: 44 elemen teks < 12px di Home (1440), 51 di Kurikulum. Contoh: eyebrow 0.7rem (11,2px), label simulasi 0.56rem (8,96px), label output 0.6rem (9,6px), caption search 0.62rem (9,92px), footer 0.72rem (11,5px).
Bukti kontras (dihitung): 
- `#69756e` (muted) di `#f4f1e8` (paper) = **4,25:1** (gagal 4,5 untuk teks normal); di `#f0ecdf` = **4,07:1**.
- placeholder `#9aa49e` di card = **2,44:1**.
- copyright footer rgba(233,241,225,.42) di `#0e2b24` = **3,49:1**.
- label kode rgba(233,241,225,.40) di `#132a25` = **3,34:1**.
Yang lolos: `ink-soft` di paper 8,87:1; teks utama dan tombol utama ≥ 8:1; muted di card 4,56:1.
Rekomendasi: gelapkan `--muted` sampai ≥4,5 pada paper (mis. sekitar `#5c6962`), naikkan placeholder/footer/label; jadikan minimum 12px untuk label meta dan 13–14px untuk label informatif. Gunakan `#4d5a53` untuk teks sekunder yang penting.

**U6. Struktur heading dan HTML tidak semantik.**
Bukti: urutan heading terdeteksi:
- `/belajar/slices`: `H2:Data & struktur program` (sidebar) muncul **sebelum** `H1:Array & slice`, lalu `H3` tanpa `H2` di artikel.
- Home: `H1` → `H3` (hero visual) → `H2`.
- `/kurikulum`: `H1` → `H3` (aside).
- `/playground`: `H1` → `H3` → `H4`.
- `/lab`: `H1` → `H3`.
Selain itu, di `Curriculum.tsx:31` `<button class="curriculum-module-head">` berisi `<p>` dan `<div>` — tidak valid menurut content model HTML untuk button.
Rekomendasi: jadikan judul modul di sidebar `h2` setelah `h1` atau pindahkan aside setelah artikel di DOM; ubah heading dekoratif menjadi `<p>`/`<div>` atau level yang benar; ganti `<p>`/`<div>` di dalam button dengan `<span>` ber-style block.

**U7. Umpan balik dinamis tidak diumumkan ke screen reader.**
Bukti: `.quiz-feedback` adalah `<div>` tanpa `aria-live`/`role=status`; output terminal/CodeRunner tidak punya `aria-live`; `.cm-content` (CodeMirror) adalah `contenteditable` tanpa accessible name (label kosong); tombol opsi kuis tidak punya `aria-pressed`. Tab lab, filter, dan channel mode hanya mengandalkan kelas `.active` tanpa `aria-pressed`/`aria-current`.
Rekomendasi: `aria-live="polite"` untuk feedback kuis & output eksekusi, `aria-label` pada editor ("Editor kode Go"), `aria-pressed` pada tab/filter, dan pastikan perubahan status terbaca.

**U8. Streak harian memakai tanggal UTC, bukan zona waktu pengguna.**
Lokasi: `src/lib/progress.tsx:44` dan `:47` memakai `new Date().toISOString().slice(0,10)`.
Bukti: pengguna Asia/Jakarta (UTC+7) yang belajar pukul 00:00–07:00 akan dihitung pada tanggal UTC sebelumnya. Streak bisa tidak bertambah atau ter-reset salah.
Rekomendasi: gunakan komponen tanggal lokal (`getFullYear`, `getMonth`, `getDate`) atau `Intl.DateTimeFormat` dengan zona waktu browser.

**U9. Bilah "progress" di halaman materi menyesatkan.**
Lokasi: `.reading-progress` di `Lesson.tsx:60` memakai `(index + 1) / allLessons.length`.
Bukti: lebarnya menunjukkan posisi materi ke-30, bukan posisi baca halaman. Tanpa label, pengguna wajar menganggapnya indikator scroll. 
Rekomendasi: ganti nama/aria-label menjadi "posisi materi" atau ubah menjadi scroll progress yang sebenarnya; tampilkan persentase dengan label.

### Sedang

**U10. Pencarian bergaya command palette, tetapi navigasi keyboard belum lengkap.**
Bukti: saat fokus di input dan menekan ArrowDown, fokus tetap di `INPUT` (tidak pindah ke hasil); Enter tidak membuka hasil; harus Tab. Tidak ada `aria-activedescendant`/role listbox. Ikon ⌘K di label tidak menyebut Ctrl di Windows/Linux meskipun shortcut mendukung keduanya.
Rekomendasi: ArrowUp/Down untuk memilih, Enter untuk membuka, Esc menutup, `aria-activedescendant`, dan label shortcut adaptif OS.

**U11. Simulasi goroutine hanya memperlihatkan satu urutan tetap.**
Bukti: `GoroutineSimulation` memakai `findIndex` pada progress sehingga task1 selesai lebih dulu, lalu task2, lalu task3; teks justru mengatakan urutan aktual dapat berbeda. Untuk pengguna, "simulasi" tidak memperlihatkan ketidakpastian yang menjadi inti materi.
Rekomendasi: acak urutan pemilihan per langkah (dengan seed ditampilkan) atau sediakan tombol "acak ulang"; jelaskan bahwa ini ilustrasi. Pertimbangkan menampilkan WaitGroup yang menunggu semua task.

**U12. Konten praktik tanpa affordance produk.**
Bukan bug, tetapi beberapa lesson bertipe "praktik"/"capstone" hanya menampilkan kode contoh dan kuis; tidak ada checklist, starter task, atau kriteria selesai di UI. Ini mengurangi rasa "praktik" pada alur UX.

**U13. Kode tidak dapat disalin/di-reset per bagian di halaman materi?**
`CodeRunner` menyediakan Reset, tetapi tidak ada tombol Copy; di Playground juga tidak ada Copy/format. Untuk penggunaan lama, Copy jauh lebih berguna daripada Reset yang menghapus editan. (Prioritas rendah–sedang; "Reset" yang berdampingan dengan "Jalankan" mudah terklik tidak sengaja.)

**U14. Fokus setelah aksi penting tidak dikelola.**
Menandai selesai mengubah label tombol tetapi tidak memindahkan fokus ke konfirmasi/CTA berikutnya; feedback kuis tidak difokuskan. Pengguna keyboard harus mencari posisi baru. Rekomendasi: fokus ke feedback/CTA berikutnya atau gunakan live region.

### Rendah

**U15. Label mikro berbahasa Inggris bercampur.** "LIVE MODEL", "MEMORY EXPLORER", "SIMULASI LANGSUNG", "MENTAL MODEL", "COBA SENDIRI" konsisten secara visual, tetapi bisa menambah noise untuk pembaca Indonesia; pertimbangkan konsistensi bahasa.

**U16. Tidak ada mode gelap / pengaturan ukuran teks.** Opsional, tetapi untuk sesi panjang pengguna dapat menginginkan preferensi tampilan; saat ini hanya mengikuti tema terang.

**U17. Chunk editor ~476KB (157KB gzip) dimuat di halaman materi.** Di tailnet desktop tidak masalah; di mobile/jaringan lambat mungkin terasa berat. Lazy-load CodeMirror saat pengguna membuka/menjalankan kode dapat mengurangi beban awal.

## Checklist alur yang diuji

| Alur | Hasil | Bukti |
|---|---|---|
| Home memuat, CTA, resume strip | Lulus | 0 overflow (360/390/768/1024/1440); resume tampil setelah materi selesai |
| Kurikulum: buka modul, filter, buka lesson | Lulus fungsional, **gagal responsif 768** | overflow 98px terukur |
| Materi: baca, bookmark, tandai selesai | Lulus | `localStorage` `completed:["slices"]`; tombol berubah |
| Kuis: pilih, periksa, feedback | Lulus | Feedback "Tepat!" dan penjelasan tampil; status dipulihkan saat kembali ke lesson |
| Navigasi materi sebelumnya/berikutnya | Lulus | `/belajar/slices` → `/belajar/maps` → kembali |
| Search "goroutine" | Lulus | 1 hasil → `/belajar/goroutines` |
| Modal search keyboard | **Gagal focus trap** | 7 × Tab → `BODY`; tombol X tanpa nama |
| Lab 5 eksperimen + kontrol | Lulus | Semua tab dan tombol mengubah penjelasan; tidak ada error |
| Playground "Jalankan kode" via tailnet | Lulus | Output 3 baris benar |
| Edit kode di halaman materi + Jalankan | Lulus | Output `Sebelum: 80 / Sesudah: 90` |
| Mobile TOC open lalu klik area konten | **Gagal**: tidak menutup | `stillOpenAfterOutsideClick: true` |
| Overflow 360/390/1024/1440 (semua halaman) | Lulus | 0px |
| Error konsol | Lulus | 0 exception/console error di semua pengujian |
| Reduced motion | Lulus (kode) | Aturan `prefers-reduced-motion` ada |

## 5 prioritas perbaikan

1. **Perbaiki overflow `/kurikulum` di 768px** (`min-width: 0`, izinkan wrap sejak ≤960px).
2. **Aksesibilitas modal & drawer**: focus trap/inert, backdrop + klik-tutup, `aria-label` tombol X, `aria-expanded`, kembalikan fokus.
3. **Kontras & ukuran teks sekunder**: naikkan `--muted` ≥4,5:1 di paper/card-soft, perbaiki placeholder/footer/code label, minimum 12px untuk label.
4. **Target sentuh 44px** untuk tombol header ikon, jeda simulasi, bookmark, tombol kecil, dan breadcrumb (24px minimum).
5. **Semantik & pengumuman**: heading h1→h2→h3, validitas button, `aria-live` untuk kuis/output, label editor CodeMirror, `aria-pressed` untuk tab/filter. Perbaiki juga streak ke tanggal lokal.

## Batasan

- Tidak ada reviewer independen (kuota). Ini audit agen utama.
- Penilaian estetika tidak berdasarkan screenshot yang dapat dilihat model; hanya CSS/DOM.
- Belum dilakukan uji dengan pembaca layar nyata (NVDA/VoiceOver) atau pengguna dengan disabilitas.
- Belum diuji pada Safari/Firefox; semua pengujian browser memakai Chrome headless.
