# Review UI/UX & Aksesibilitas — RuangGo (Ronde 2)

Tanggal: 2026-12-31
Target: build produksi `http://jensu-vps.tail6669e9.ts.net:8090/`

## Metodologi dan keterbatasan

- Dua subagent reviewer independen dijalankan; keduanya berhenti dengan `RATE_LIMIT; HTTP status: 429`.
- Laporan ini adalah audit langsung agen utama, bukan hasil reviewer independen.
- Host audit saat ini **tidak memiliki browser headless** (`chromium`, Chrome for Testing, Playwright tidak tersedia). Verifikasi visual dan interaksi baru tidak dapat dijalankan lewat browser; audit ini memakai:
  - inspeksi `src/styles.css`, `Layout.tsx`, halaman-halaman baru, dan data,
  - build TypeScript/Vite,
  - pemeriksaan HTTP route (200),
  - hasil uji browser dari ronde sebelumnya di host lama (focus trap, drawer mobile, dark mode, SRS, proyek starter) sebagai konteks historis, bukan bukti baru untuk perubahan terakhir.
- Karena tidak ada screenshot yang dapat dinilai, skor visual harus dibaca sebagai penilaian sistem desain dari kode, bukan persepsi akhir terhadap tampilan.

## Ringkasan eksekutif

| Aspek | Skor | Catatan |
|---|---:|---|
| Visual & artistik | 8.3/10 | Sistem warna/tipografi konsisten; halaman Kenapa Go melanjutkan bahasa editorial yang sama. Tidak ada penilaian screenshot pada ronde ini. |
| Alur UX | 8.2/10 | Navigasi 5 item, asesmen + SRS, proyek starter, dan halaman WhyGo membentuk alur yang masuk akal. |
| Kenyamanan penggunaan lama | 8.3/10 | Mode gelap, ukuran teks, reading measure, dan checklist lokal sudah ada. |
| Aksesibilitas | 7.2/10 | Modal/drawer/focus trap sudah baik dari ronde sebelumnya, tetapi masih ada celah menu mobile, tautan CTA kecil, dan belum ada uji pembaca layar. |
| Responsif | 8.2/10 | Breakpoint nav 1220 dan search compact 1320 sudah diuji sebelumnya; halaman baru belum diuji di browser setelah perubahan. |
| **Keseluruhan** | **8.1/10** | Produk terasa matang; prioritas berikutnya adalah pengujian visual/aksesibilitas otomatis dan perbaikan edge case. |

## Temuan

### Tinggi

**U1. Menu navigasi mobile belum memiliki Escape/klik-luar.**
Lokasi: `src/components/Layout.tsx`.
Bukti: `menuOpen` hanya ditutup oleh perubahan rute dan tombol toggle. Tidak ada handler `Escape` atau klik di luar menu; menu juga tidak memiliki backdrop/focus trap. Global keydown hanya menutup pencarian saat `searchOpen` dan pengaturan tampilan saat panelnya terbuka.
Rekomendasi: tambahkan klik-luar, `Escape`, `aria-expanded` (sudah ada), pengelolaan fokus, dan tutup menu saat pengguna memilih item.

**U2. Belum ada uji browser/axe untuk alur baru.**
Halaman `/kenapa-go`, tab ketiga `/proyek`, SRS `review=due`, dan mode latihan belum diverifikasi ulang di browser pada host ini. Bukti hanya build + inspeksi kode.
Rekomendasi: tambahkan Playwright/axe smoke test untuk:
- rute utama dan 5 nav item,
- modal search (focus trap + restore focus),
- drawer TOC mobile,
- dark mode + teks Besar pada 390/768/1024/1221/1321/1440,
- submit asesmen, retry wrong, review due, dan penyimpanan localStorage.

### Sedang

**U3. Area klik CTA teks di hero masih di bawah 44px.**
Lokasi: `src/pages/Home.tsx` `.hero-actions` — tautan “Jelajahi kurikulum” dan “Kenapa Go?” dirender dengan `.text-link` (tinggi ±25px). Ini tautan mandiri, bukan tautan di dalam kalimat, sehingga bukan pengecualian target inline.
Rekomendasi: beri `min-height: 44px`, padding vertikal, atau ubah menjadi tombol ghost/teks dengan area klik 44px.

**U4. Pencarian hanya mencakup lesson, belum halaman baru.**
Lokasi: `Layout.tsx` — `results` hanya memfilter `allLessons`.
Bukti: pengguna yang mencari “SQLite”, “proyek starter”, “kenapa go”, atau “asesmen” tidak akan menemukan halaman `/proyek`, `/kenapa-go`, atau `/asesmen`.
Rekomendasi: tambahkan indeks halaman statis (judul + deskripsi + kata kunci) ke pencarian; hasil dapat memakai `Link` biasa, bukan hanya `/belajar/:id`.

**U5. `?review=due` tanpa soal jatuh tempo jatuh ke uji penuh.**
Lokasi: `src/pages/AssessmentTest.tsx`.
Bukti: `nextPracticeIds.length > 0 ? nextPracticeIds : module.assessment.map(...)`; jika mode due kosong, komponen menampilkan semua soal. Pengguna bisa mengira sedang review.
Rekomendasi: tampilkan layar kosong “Tidak ada soal jatuh tempo” dengan tombol kembali ke hub; jangan mulai uji penuh secara diam-diam.

**U6. Beberapa aktivitas retry/transisi fokus belum dikelola.**
Lokasi: `AssessmentTest.tsx` — setelah submit/retry, hasil muncul/hilang dan fokus tidak dipindahkan ke judul hasil atau soal pertama.
Rekomendasi: pindahkan fokus ke `.assessment-result` atau heading soal pertama setelah submit/retry; gunakan `aria-live` yang sudah ada untuk hasil.

### Rendah

**U7. Pesan empty state SRS kurang tepat saat semua modul sudah dikerjakan.**
`assessment-due-empty` selalu menulis “Kerjakan uji modul terlebih dahulu” walaupun pengguna sudah menyelesaikan semua uji dan hanya sedang tidak ada yang jatuh tempo. Bedakan “belum pernah diuji” dan “tidak ada yang due saat ini”.

**U8. Panel pengaturan tampilan belum memiliki focus trap/aria-modal.**
Panel adalah popover non-modal, jadi focus trap tidak wajib. Pastikan pengguna keyboard dapat menutup dengan Escape (sudah ada) dan mengembalikan fokus ke tombol pemicu (perlu ditambahkan).

**U9. Laporan visual host lama tidak otomatis berlaku untuk WhyGo.**
Perlu screenshot manual pada 1440, 1024, 768, dan 390; khususnya grid 4 kolom halaman WhyGo (4 → 2 → 1) dan 3 tab proyek.

### Yang sudah kuat dari ronde sebelumnya

- Focus trap + inert + restore focus modal pencarian.
- Drawer TOC mobile dengan backdrop, klik-luar, `aria-expanded`, dan focus trap.
- Tema gelap/terang + ukuran teks tersimpan; header 5 nav + teks Besar diuji 0 overflow di 1221/1321/1440 pada host lama.
- `aria-live` pada umpan balik kuis/terminal; radio asesmen memakai input native dengan focus ring.
- Halaman proyek punya pratinjau kode, unduhan ZIP/file, dan checklist lokal yang persisten.

## Checklist alur

| Alur | Status pada audit ini |
|---|---|
| Build produksi + TypeScript | Lulus |
| `/` dan `/kenapa-go` HTTP | 200 |
| Home → Kenapa Go → Kurikulum (kode/route) | Terhubung; belum diuji klik di browser baru |
| 5 nav item + header teks Besar | Diuji pada ronde sebelumnya; 0 overflow |
| Asesmen + SRS due | Logika diaudit; butuh smoke test ulang di browser |
| Ubah kata sandi? | Tidak relevan (tanpa akun) |
| Proyek 3 starter + checklist | Data valid; ZIP/file tersedia; tab ketiga belum diuji visual |
| Mode gelap + teks Besar | Diuji pada ronde sebelumnya; halaman baru perlu screenshot ulang |

## 5 prioritas

1. Tambahkan Playwright + axe smoke test; jalankan di CI untuk seluruh rute dan 6 viewport.
2. Perbaiki menu mobile (Escape, klik-luar, focus management) dan CTA hero 44px.
3. Perluas pencarian ke `/proyek`, `/kenapa-go`, dan `/asesmen`.
4. Tambahkan empty state untuk `review=due`/`review=wrong` kosong.
5. Uji manual dengan screen reader (NVDA/VoiceOver) dan screenshot WhyGo/proyek di 1440/1024/768/390.

## Status perbaikan setelah audit

- Menu mobile kini menutup dengan Escape/klik-luar, memindahkan fokus ke tautan pertama saat dibuka, dan mengembalikan fokus ke tombol saat ditutup.
- CTA teks hero memiliki tinggi 44px.
- Pencarian kini mencakup halaman `/kenapa-go`, `/proyek`, `/asesmen`, `/lab`, `/playground`, dan `/kurikulum`.
- `?review=due`/`?review=wrong` kosong menampilkan empty state, bukan uji penuh.
- Fokus otomatis berpindah ke hasil setelah submit dan ke judul saat memulai ulang.
- Diverifikasi ulang dengan Chrome headless: menu Escape/klik-luar, pencarian “SQLite” (2 hasil) dan “Kenapa Go”, empty-state due, submit 100%, fokus `assessment-result`, 0 error konsol.
- 12 materi inti kini menampilkan latihan bertingkat dengan label DASAR, MENENGAH, dan TANTANGAN; aksen warna membedakan tingkat menengah dan tantangan.
- Opsi asesmen diacak per percobaan (termasuk saat mengulang), sementara jawaban dan skor tetap dipetakan dengan benar. Diverifikasi Chrome headless pada modul Fondasi: urutan opsi berbeda dari data, berubah saat diulang, 10/10 jawaban benar tetap menghasilkan 100%.
- Playwright + axe kini berjalan di CI lewat `.github/workflows/ci.yml` (81 test E2E: rute, interaksi, 60 pemeriksaan aksesibilitas/overflow pada 6 viewport, termasuk mode gelap + teks Besar).
- Temuan axe diperbaiki: kontras aksen warna modul, palet sintaks CodeMirror, nama aksesibel tombol pencarian, region gulir (`pre` proyek, panel kode simulasi, editor) yang dapat difokuskan, serta pengembalian fokus panel pengaturan saat Escape. Skip link kini memindahkan fokus ke konten utama, dan modal pencarian mempertahankan fokus di dalam dialog.
- `npm test` kini menjalankan 19 unit test untuk kurikulum, SRS/progres, dan pengacakan opsi.
- Masih terbuka: uji manual screen reader NVDA/VoiceOver dan review visual manual halaman WhyGo/proyek di 1440/1024/768/390; checklist uji manual tersedia di `reports/accessibility-manual-checklist.md`.
