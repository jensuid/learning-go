# Review Konten & Teknik — RuangGo (Ronde 2)

Tanggal: 2026-12-31
Target: `/home/dev/projects/learning-go` (42 materi, 7 modul, 56 soal asesmen, 3 starter project)

## Metodologi dan keterbatasan

- Rencana dua reviewer independen dijalankan lewat subagent. **Gagal** karena provider mengembalikan `RATE_LIMIT; HTTP status: 429` pada dua percobaan (konten dan UX).
- Laporan ini disusun oleh agen utama berdasarkan audit langsung, bukan oleh reviewer independen yang berhasil.
- Verifikasi yang berhasil dijalankan:
  - `go run` untuk **42/42 contoh** dengan Go 1.27.3: **0 error, 0 mismatch**.
  - `go vet` dan `go test ./...` untuk starter `catatan`, `catatan-sqlite`, dan `workerpool`; `workerpool` juga lolos `go test -race`.
  - Pemeriksaan struktur 56 soal asesmen: id unik, opsi unik, indeks jawaban valid, penjelasan ada.
  - `npm run build` / `tsc --noEmit` sukses; halaman utama dan `/kenapa-go` merespons HTTP 200.
  - Inspeksi logika SRS dan data; browser headless tidak tersedia di host saat audit ini, sehingga alur interaktif baru tidak diuji ulang di browser.

## Ringkasan eksekutif

| Aspek | Skor | Catatan |
|---|---:|---|
| Akurasi teknis | 9/10 | Semua contoh kode yang dapat dijalankan cocok; starter project teruji. Masih ada detail snippet dan versi toolchain yang perlu diperjelas. |
| Kelengkapan kurikulum | 8.5/10 | Cakupan luas dan terhubung ke proyek/asesmen; beberapa topik masih dangkal dan topik lanjutan tertentu belum ada. |
| Kualitas pedagogi | 8/10 | Setiap materi punya Latihan; 56 soal, SRS, dan 3 starter project membuat alur belajar jauh lebih aplikatif. Kedalaman bacaan belum merata. |
| Redaksional | 8.5/10 | Bahasa konsisten dan jelas; beberapa istilah Inggris perlu glosarium, tetapi tidak ditemukan typo kritis baru. |
| **Keseluruhan** | **8.5/10** | Sudah kuat sebagai learning web Go; bukan pengganti pengalaman proyek nyata jangka panjang. |

## Temuan

### Tinggi

**H1. Kedalaman bacaan belum merata.**
42 materi sekarang berisi **5.564 kata konten** (rata-rata ±132 kata/materi). Ini peningkatan besar dari 1.851 kata, dan setiap materi punya Latihan, tetapi banyak materi masih 2–3 paragraf pendek. Topik sulit seperti concurrency, context, dan database membutuhkan lebih banyak contoh gagal, trade-off, dan latihan bertingkat.
Lokasi: `src/data/curriculum.ts`; modul `concurrency` total 627 kata untuk 5 materi.
Rekomendasi: targetkan 300–500 kata untuk 10–12 materi inti terlebih dahulu, bukan menambah materi baru.

**H2. Bank asesmen masih dominan recall/konseptual.**
56 soal sudah mencakup seluruh lesson, tetapi banyak soal tingkatnya “apa arti/fungsi X?”. Soal prediksi output dan debugging baru ada di sebagian kuis lesson, belum banyak di bank per modul.
Lokasi: `assessments` di `src/data/curriculum.ts`.
Rekomendasi: tambahkan minimal 2 soal prediksi output/debugging per modul, serta acak urutan opsi saat ujian untuk mengurangi hafalan posisi jawaban.

**H3. Snippet Dockerfile tidak cocok langsung dengan starter pertama.**
Lokasi: `src/data/curriculum.ts`, lesson `deployment` (`snippet` Dockerfile).
Bukti: snippet memakai `COPY go.mod go.sum ./` dan `RUN go mod download`, sedangkan starter `catatan` tidak memiliki `go.sum` karena tanpa dependency eksternal. Catatan snippet hanya menyebut mengganti path `./cmd/server`, bukan penyesuaian `go.sum`/path binary.
Rekomendasi: ganti menjadi `COPY go.mod ./` untuk proyek tanpa dependency, atau jelaskan varian dengan/tanpa `go.sum`; samakan juga path `./cmd/catatan`/`./cmd/catatan-sqlite`.

**H4. Lesson database belum menautkan ke starter SQLite yang nyata.**
Lokasi: lesson `database`; halaman `/proyek` proyek `catatan-sqlite`.
Bukti: lesson masih berupa ilustrasi query (karena Playground tidak punya database), sedangkan sekarang ada proyek SQLite nyata yang bisa dijalankan.
Rekomendasi: tambahkan tautan/rujukan “praktik nyata: proyek Catatan + SQLite” di lesson `database` dan (opsional) di modul 07.

### Sedang

**M1. Perilaku `?review=due` ketika tidak ada soal jatuh tempo.**
Bukti inspeksi: di `AssessmentTest`, jika `review=due` tetapi `dueIds` kosong, `nextPracticeIds` kosong dan halaman kembali ke seluruh soal modul (bukan empty state).
Dampak: pengguna yang membuka tautan review dari bookmark/riwayat bisa tanpa sadar menjalankan uji penuh dan mengubah skor.
Rekomendasi: tampilkan empty state “Tidak ada soal jatuh tempo” atau arahkan kembali ke hub; jangan jatuh ke uji penuh.

**M2. SRS interval sempat tidak sesuai dokumentasi — sudah diperbaiki saat audit.**
Bukti: implementasi sebelumnya menghasilkan 1 → 3 → 6 → 12 hari; dokumentasi menyebut 1 → 3 → 7. Kode sekarang memakai `REVIEW_INTERVALS = [1, 3, 7, 14, 30, 60]`.
Sisa risiko: alur SRS belum diuji ulang di browser setelah perubahan ini karena host tidak memiliki browser headless.

**M3. Siklus pengujian otomatis belum ada di repo aplikasi.**
Tidak ada test suite untuk validasi kurikulum, logika SRS, progress, atau alur React. `npm test` mengarah ke Vitest tetapi tidak ada test yang ditemukan. Starter project sudah punya test Go, tetapi aplikasi utamanya belum.
Rekomendasi: tambahkan test untuk:
- semua `code` + `output` (script Go),
- kunci jawaban 56 soal,
- perhitungan SRS,
- reducer/progress,
- smoke test rute React.

**M4. Prasyarat versi Go berbeda antar bagian.**
README utama menyebut Go 1.23+; proyek `catatan-sqlite` membutuhkan Go 1.26+ karena `modernc.org/sqlite v1.64.0`. Halaman proyek sudah menampilkan kebutuhan itu, tetapi README utama dan pesan global bisa membingungkan.
Rekomendasi: cantumkan tabel kebutuhan versi di README dan halaman `/proyek`.

**M5. Beberapa istilah Inggris belum dijelaskan di tempat.**
`backing array`, `zero value`, `receiver`, `critical section`, `rendezvous`, `saturation`, `liveness/readiness`, `roll forward`. Sebagian dijelaskan kontekstual, tetapi glosarium akan membantu pemula Indonesia.

### Rendah

**L1. Judul “Why Go” dan peta domain sudah baik, tetapi tautan ke modul spesifik baru di halaman WhyGo; lesson terkait belum saling menautkan.** Pertimbangkan tautan balik dari modul 4–6 ke `/kenapa-go`.

**L2. Beberapa kuis punya pengecoh yang terlalu mudah.** Ini menurunkan daya beda asesmen; tambahkan opsi yang mewakili kesalahan umum.

**L3. Kode contoh `http-client` memakai `fakeTransport`; bagus untuk test, tetapi pembaca perlu diingatkan bahwa produksi memakai transport nyata.** Pastikan pesan ini tetap menonjol.

## Status verifikasi

- 42/42 contoh kurikulum: lulus `go run`, output cocok.
- 3 starter project: lulus `go vet`; `go test`; workerpool lulus `-race`.
- 56 soal: struktur valid; tidak ditemukan kunci jawaban salah dalam pemeriksaan manual.
- Build web: sukses.
- Yang belum diverifikasi ulang di browser pada host ini: alur SRS due/wrong, tab proyek ketiga, halaman WhyGo secara visual, dark mode + teks Besar setelah perubahan terakhir.

## 5 prioritas

1. Perdalam 10–12 lesson inti (concurrency, web, database, production) sampai 300–500 kata dengan contoh gagal dan latihan bertingkat.
2. Tambahkan soal prediksi output/debugging ke bank asesmen dan acak opsi.
3. Perbaiki snippet Dockerfile dan tautkan lesson database ke starter SQLite.
4. Tambahkan empty state untuk `review=due`/`review=wrong` tanpa soal.
5. Tambahkan test otomatis aplikasi (kurikulum, SRS, progress, smoke test) dan jalankan di CI.

## Status perbaikan setelah audit

- Interval SRS sudah disamakan menjadi 1 → 3 → 7 → 14 → 30 → 60 hari.
- Snippet Dockerfile tidak lagi bergantung pada `go.sum`; catatan caching dependency ditambahkan.
- Lesson `database` kini menautkan ke starter `/proyek` Catatan + SQLite.
- Prioritas 1 (2027-01-01): 12 lesson inti — `goroutines`, `channels`, `select`, `sync`, `context`, `http-server`, `http-client`, `http-retry`, `database`, `observability`, `performance`, `deployment` — diperdalam menjadi 308–342 kata per lesson. Setiap lesson kini memuat contoh kegagalan, trade-off, dan tiga tingkat latihan (dasar, menengah, tantangan). Total kata konten naik dari 5.564 menjadi 7.876.
- Prioritas 2 (2027-01-01): bank asesmen menjadi 70 soal (10 soal per modul). Setiap modul mendapat dua soal tambahan berupa prediksi output atau debugging. Urutan opsi diacak per percobaan di halaman uji, dengan pemetaan ulang jawaban benar; latihan ulang juga mengacak ulang opsi.
- Verifikasi: `npm run build` lulus; validator struktur menemukan 42 lesson, 70 soal, id unik, opsi unik, indeks jawaban valid, dan 12 lesson inti berada di rentang 300–500 kata. Chrome headless memverifikasi label latihan bertingkat, 10 soal modul Fondasi, opsi yang teracak, skor 100% setelah memilih jawaban benar melalui urutan acak, dan 0 error konsol.
- Prioritas 5 (2027-01-01): 19 unit test Vitest untuk validasi kurikulum (42 materi, 70 soal, 12 materi inti 300–500 kata), SRS (interval 1 → 3 → 7 → 14 → 30 → 60), progres/asesmen, dan pengacakan opsi. Suite Playwright berisi 81 test: smoke 11 rute, 10 interaksi, serta 60 pemeriksaan axe + overflow horizontal. GitHub Actions menjalankan unit test, build, lalu Playwright + axe.
- Masih terbuka: uji manual screen reader NVDA/VoiceOver; langkahnya tersedia di `reports/accessibility-manual-checklist.md`.
