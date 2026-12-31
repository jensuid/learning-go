# Review Konten, Kurikulum, Akurasi Teknis, dan Redaksional — RuangGo

Tanggal: 2026-12-31
Target: `/home/dev/projects/learning-go` (30 materi, 6 modul)
Metode: inspeksi `src/data/curriculum.ts`, `src/pages/Lesson.tsx`, `Home.tsx`, `Curriculum.tsx`, `Playground.tsx`, `README.md`; eksekusi ulang seluruh contoh kode dengan `go run` (Go 1.27.3); pengecekan kunci jawaban 30 kuis; pencarian topik dengan grep.

## Catatan metode (penting)

Rencana awal adalah menjalankan dua reviewer independen terpisah (subagent). Itu **gagal**: dua subagent dan satu percobaan ulang berhenti dengan `QUOTA; HTTP status: 402`. Jalur alternatif juga tidak tersedia: `dsh headless` tidak punya kredensial LLM, `free-pi-cli` terpasang tidak lengkap (missing `@earendil-works/pi-coding-agent`). Karena itu laporan ini disusun oleh agen utama, bukan reviewer independen. Bukti di bawah adalah hasil eksekusi dan pengukuran langsung, bukan opini semata.

## Ringkasan eksekutif

| Aspek | Skor | Catatan |
|---|---:|---|
| Akurasi teknis | 8.5/10 | 28/28 contoh yang dapat diverifikasi cocok outputnya; 2 dilewati karena alasan yang sah. Beberapa klaim imprecis dan beberapa contoh tidak benar-benar mempraktikkan topik yang diajarkan. |
| Kelengkapan kurikulum | 6/10 | Cakupan topik luas dan urutannya masuk akal, tetapi dangkal; beberapa topik inti Go untuk "aplikasi nyata" tidak ada. |
| Kualitas pedagogi | 6/10 | Rata-rata 62 kata konten per materi; durasi yang diklaim jauh melebihi isi; latihan dan penilaian masih dangkal. |
| Redaksional bahasa | 7.5/10 | Bahasa Indonesia jernih dan konsisten; ada typo, campuran istilah tanpa glosarium, dan beberapa kalimat perlu diperbaiki. |
| **Keseluruhan** | **7/10** | Layak sebagai pengantar terstruktur, **belum** memadai untuk klaim "menguasai konsep dan aplikasi Go". |

## Status perbaikan setelah review

Beberapa temuan sudah diperbaiki dan diverifikasi ulang:

- `skOR` → `skor`; klaim "variabel tidak digunakan ditolak" sekarang menyebutkan variabel lokal dan pengecualian variabel tingkat package; "di-roll forward" → "dimajukan (roll forward)"; "standard library" → "pustaka standar Go"; pertanyaan kuis channel diperbaiki.
- Contoh `goroutines` sekarang memakai `sync.WaitGroup` (bukan `time.Sleep` untuk menunggu) dan output-nya deterministik: `kedua goroutine selesai` lalu `main selesai`.
- Kurikulum diperluas dari 30 menjadi **37 materi**: ditambah `toolchain`, `defer-panic-recover`, `closures`, `strings-runes`, `embedding-assert`, `io-readers`, dan `http-client`.
- Diperluas menjadi **39 materi** dengan `errors-advanced` (`errors.As`/`errors.Join`) dan `http-retry` (retry/backoff/context), lalu menjadi **42 materi / 7 modul** dengan modul proyek terpadu: CLI JSON, worker pool, dan URL shortener HTTP. Blok kode statis ditambahkan untuk contoh `database/sql` yang nyata, struktur proyek, dan Dockerfile multi-stage karena ketiganya tidak dapat dijalankan di Playground.
- Contoh yang tidak mempraktikkan topik diperbaiki: `testing` kini berisi `TestTotal` table-driven; `http-server` memakai `httptest`; `rest-project` menjalankan routing + handler JSON lewat `httptest`; `performance` berisi `BenchmarkTotal`; `cli-project` memakai `flag.FlagSet`; `observability` memakai `slog` dengan output deterministik; `deployment` memanggil `Shutdown`; `capstone` menjalankan POST /catatan lengkap dengan validasi.
- Validasi ulang: **42/42 contoh lolos `go run` dengan output cocok (0 error, 0 mismatch)**; **42/42 juga lolos melalui API Go Playground**.
- Label durasi di halaman materi diubah dari "menit baca" menjadi "estimasi ... menit"; angka materi di Home/Kurikulum kini dinamis.
- Seluruh 37 materi kini memiliki blok **Latihan** yang ditampilkan khusus di halaman materi; 8 kuis hafalan diganti menjadi soal skenario/prediksi output (slice, pointer, testing, goroutine, channel, sync, JSON, database).
- Ditambahkan **asesmen per modul**: 7 modul × 8 soal = **56 soal**, dengan skor, pembahasan, penyimpanan skor terbaik, dan mode "Ulangi yang salah" yang tidak menimpa skor uji penuh. Soal yang salah dapat diulang langsung dari hub; soal yang sudah benar di latihan dihapus dari daftar salah.
- Ditambahkan **spaced repetition**: setiap jawaban dijadwalkan ulang (interval 1 → 3 → 7 → ... hari; salah kembali 1 hari), hub menampilkan soal jatuh tempo, dan tersedia mode `?review=due`.
- Ditambahkan **tiga proyek starter multi-file** di halaman `/proyek`: Layanan Catatan (in-memory), Catatan + SQLite (`database/sql` + `modernc.org/sqlite`), dan Worker Pool (jobs/results channel, context, test `-race`). Masing-masing punya ZIP, pratinjau file, test, dan checklist lokal. Ketiganya lolos `go vet`/`go test`; proyek SQLite membutuhkan Go 1.26+.
- Statistik konten sekarang: 42 materi, **5.564 kata konten** (naik dari 1.851), total estimasi 1.047 menit. Kendala yang tersisa: sebagian topik masih lebih ringkas daripada konten ideal; contoh database dan Dockerfile bersifat statis dan membutuhkan proyek lokal.

Temuan yang masih terbuka: kedalaman sebagian besar lesson lama masih 2 paragraf pendek, contoh `database` masih ilustrasi karena Playground tidak menyediakan database, kualitas kuis sebagian masih hafalan, dan beberapa topik lanjutan (mis. transaksi nyata, `errors.As` mendalam, `http.Client` retry) belum menjadi lesson praktik. Rekomendasi pengembangan lanjutan tetap berlaku.

## Bukti verifikasi kode

- Saya menjalankan ulang semua `code` yang ada. Hasil: **28 contoh dieksekusi dan output penuhnya cocok** dengan `output` di data, **0 error kompilasi**, **0 mismatch**. Dua yang dilewati: `goroutines` (urutan output tidak deterministik) dan `observability` (timestamp).
- Semua 30 kuis sudah dibaca. **Kunci jawaban benar**, tetapi kualitas distraktor dan tingkat kognitifnya lemah (lihat temuan).
- Skrip verifikasi: `/tmp/full-output-check.mjs` (bukan bagian repo).

## Statistik kedalaman

| Modul | Materi | Kata konten | Total durasi klaim |
|---|---:|---:|---:|
| 01 Fondasi yang kokoh | 5 | 348 | 80 menit |
| 02 Data & struktur program | 5 | 327 | 112 menit |
| 03 Membangun aplikasi | 5 | 298 | 123 menit |
| 04 Concurrency | 5 | 310 | 128 menit |
| 05 Aplikasi web & data | 5 | 285 | 141 menit |
| 06 Menuju production | 5 | 283 | 155 menit |
| **Total** | **30** | **1.851** | **739 menit (12 jam 19 menit)** |

Setiap materi berisi **2 paragraf pendek** (52–83 kata), 1 cuplikan kode, 3 poin kunci, dan 1 kuis 3 opsi. Halaman materi menampilkan durasi sebagai **"X menit baca"** (`Lesson.tsx:75`). Contoh: `slices` 66 kata tetapi "25 menit baca"; `capstone` 62 kata tetapi 60 menit. Ini tidak kredibel dan membuat pengguna salah memperkirakan waktu.

Tipe materi: 23 `materi`, 6 `praktik`, 1 `kuis`. Materi bertipe `praktik` tidak selalu berisi instruksi latihan — sebagian hanya kode contoh + kuis.

## Temuan

### Kritis

**C1. Klaim "komprehensif/menguasai" tidak didukung kedalaman konten.**
Lokasi: seluruh `curriculum.ts`; `Home.tsx` ("Kuasai Go…", "30 materi terstruktur").
Bukti: total 1.851 kata untuk 30 materi (rata-rata 61,7 kata); 2 paragraf per materi; tidak ada uraian langkah kerja, studi kasus bertahap, atau latihan dengan kriteria selesai. `capstone` hanya mencetak checklist dan tidak membangun layanan.
Dampak: pengguna menyelesaikan 30 materi tetapi belum tentu bisa membangun aplikasi Go; kurikulum lebih mirip *glosarium beranotasi* daripada kursus penguasaan.
Rekomendasi: per materi tambahkan 1–3 bagian ("masalah nyata → kode → apa yang terjadi → kesalahan umum → latihan") dengan target 300–600 kata untuk topik inti, dan kaitkan durasi dengan jumlah itu.

**C2. Contoh kode tidak selalu mempraktikkan topik yang diajarkan.**
Lokasi dan bukti:
- `testing`: kode memakai `func main()` dengan perbandingan manual, bukan `func TestTotal(t *testing.T)`; materi menjelaskan `_test.go`. Pembaca tidak melihat test yang sebenarnya.
- `http-server`: tidak pernah memanggil `ListenAndServe`/`http.Server`; hanya mencetak `Handler siap: true` lalu mengomentari server.
- `database`: sama sekali tidak mengimpor `database/sql`, tidak menjalankan query/transaksi; hanya mencetak string SQL dan parameter.
- `rest-project`: hanya `json.MarshalIndent` sebuah map; tidak ada router, handler, method, atau status code.
- `performance`: hanya `strings.Builder`; tidak ada `testing.B` atau `pprof` seperti yang dijelaskan teksnya.
- `deployment`: hanya membaca `PORT` dan mencetak string build; tidak ada graceful shutdown seperti poin kuncinya.
- `cli-project`: judul "CLI catatan", tetapi kode tidak membaca argumen/`flag` atau input terminal; hanya menandai satu tugas.
Dampak: konsep utama tidak terhubung dengan kode yang bisa dijalankan dan diverifikasi.
Rekomendasi: pisahkan contoh "runnable di Playground" (beri label jelas) dari "contoh proyek" (tampilkan multi-file dengan penanda file, atau tambahkan tab yang jelas). Buat minimal 1 contoh runnable yang benar-benar menguji topik.

**C3. Contoh goroutine mengajarkan pola yang salah dan output tidak deterministik.**
Lokasi: `curriculum.ts` lesson `goroutines` (baris 168); output: `A selesai\nB selesai\nmain selesai`.
Bukti: kode memakai `time.Sleep(50 * time.Millisecond)` untuk menunggu dan mengandalkan urutan A lalu B. Urutan eksekusi goroutine tidak dijamin; `Sleep` bukan sinkronisasi sesuai poin kunci materi itu sendiri. Pengguna bisa melihat output berbeda dari yang tertulis.
Rekomendasi: ganti dengan `sync.WaitGroup` atau channel; jangan mencantumkan urutan A/B sebagai output pasti. Jelaskan bahwa urutan dapat berbeda. Simulasi goroutine juga selalu memproses task1 → task2 → task3 sehingga tidak menunjukkan sifat non-deterministik; tambahkan variasi atau label "penjadwalan ilustratif".

### Tinggi

**H1. Topik inti yang hilang untuk tujuan "aplikasi Go".**
Bukti grep `curriculum.ts`: `closure` 0, `type switch` 0, `type assertion` 0, `http.Client` 0, `os.Open` 0, `gofmt` 0, `go vet` 0, `WithCancel` 0; `recover` 1, `database/sql` 1, `defer` 4 (hanya disebut sepintas).
Kesenjangan: `defer`, `panic`/`recover`, closure dan scope, embedding/komposisi, type assertion/switch, `rune`/`byte`/`strings`/`bytes`, file I/O, `io.Reader`/`io.Writer`, module & dependensi (`go get`, `go mod tidy`), `gofmt`/`go vet`, HTTP client + timeout, `signal.NotifyContext` + shutdown, `database/sql` nyata, migrasi/transaksi, testing dengan table-driven & `-race`.
Rekomendasi: tambahkan minimal 6–8 lesson baru dan perpanjang lesson yang ada; atau akui cakupan saat ini sebagai "pengantar" dan beri jalur lanjutan.

**H2. Latihan dan asesmen dangkal.**
Bukti: hanya 1 lesson bertipe `kuis`; 6 `praktik`; setiap lesson punya 1 kuis 3 opsi. Banyak opsi pengecoh tidak masuk akal ("Map penuh", "Agar channel tidak penuh", "Menambah goroutine sebanyak mungkin"), sehingga kuis menguji pengenalan jawaban, bukan pemahaman.
Rekomendasi: tambahkan soal skenario ("kode ini menghasilkan apa dan mengapa"), pertanyaan prediksi output, tugas kecil (tulis fungsi, perbaiki bug), serta rubrik. Untuk capstone, sediakan user story dan acceptance criteria.

**H3. Redaksional: imprecisions dan typo.**
- `hello-go`: "Variabel atau import yang tidak digunakan langsung ditolak." Di Go, yang error adalah variabel **lokal** dan import yang tidak dipakai; variabel tingkat package boleh tidak dipakai. Perbaiki: "Variabel lokal atau import yang tidak digunakan ditolak compiler; variabel tingkat package boleh tidak dipakai."
- `pointers`: nama variabel `skOR` (baris 107) → `skor`. Ini typo yang mencolok di contoh kode.
- `deployment`: "di-roll forward" → "dimajukan dengan aman (roll forward)" / "kompatibel selama rollout".
- `rest-project`: "standard library" → pilih "pustaka standar" agar konsisten dengan bahasa Indonesia, atau gunakan "standard library Go" secara konsisten dengan penjelasan.
- `channels`: "Kapan kirim ke unbuffered channel selesai?" → "Kapan pengiriman ke channel unbuffered selesai?"
- `pointers`: "Apa arti *nilai pada fungsi tambahBonus?" → "Apa arti `*nilai` di dalam fungsi `tambahBonus`?"
- `slices`: output `cap=6` bergantung pada algoritma pertumbuhan runtime; jangan janjikan angka persis lintas versi Go. Tulis "kapasitas dapat berubah" atau hindari cap di output yang ditampilkan sebagai kebenaran mutlak.
- `observability`: `output` berupa placeholder `time=...`, bukan output nyata; beri contoh output lengkap atau tandai sebagai "contoh (timestamp bervariasi)".
Rekomendasi: lakukan satu kali proofreading menyeluruh; tambahkan glosarium istilah Inggris (`zero value`, `backing array`, `receiver`, `critical section`, `rendezvous`, `saturation`, `liveness/readiness`, `roll forward`, `idempoten`).

**H4. Kedalaman per topik tidak merata.**
Topik sulit (pointer, channel, context, database, concurrency) hanya 53–69 kata, sama panjang dengan topik mudah (hello-go 83 kata). Ini membuat topik sulit terasa terlalu cepat. Rekomendasi: alokasikan kata dan contoh sesuai kesulitan; tambahkan diagram mental yang tertulis (bukan hanya simulasi visual).

### Sedang

**M1. "Praktik" tidak berarti praktik.**
Lesson `functions`, `errors`, `testing`, `cli-project`, `rest-project`, `capstone` bertipe `praktik`, tetapi tidak ada instruksi tugas/verifikasi. Pembaca tidak tahu apakah sudah berhasil. Rekomendasi: beri satu brief latihan, starter code, output yang diharapkan, dan pertanyaan refleksi.

**M2. Durasi menggelembung.**
Total 739 menit ditampilkan sebagai 12 jam; dengan 1.851 kata, waktu baca realistis jauh di bawah itu. Ini memengaruhi kepercayaan. Rekomendasi: hitung durasi berdasarkan jumlah kata + waktu pengerjaan latihan, atau beri label "estimasi termasuk latihan".

**M3. Kuis: 1–2 opsi selalu jelas salah, tidak ada penjelasan distraktor.**
Kunci sudah benar, tetapi banyak soal hanya menguji hafalan definisi. Rekomendasi: minimal 30% soal bertipe analisis/prediksi output; untuk opsi yang salah, jelaskan mengapa salah (opsional).

**M4. Contoh `hello-go` tidak memperlihatkan `go run`.**
Materi menyebut "program yang berjalan" tetapi tidak ada langkah `go mod init`/`go run`/`gofmt`; `go.mod` juga tidak diajarkan. Rekomendasi: lesson 0 atau 1 tentang toolchain dasar (modul, `go run`, `go test`, `gofmt`, `go vet`).

**M5. Contoh web/database memakai placeholder tanpa driver.**
`database` memakai `$1` (PostgreSQL) tanpa menjelaskan driver atau perbedaan placeholder (`?` untuk MySQL/SQLite). Rekomendasi: jelaskan dependensi driver & DSN, atau pindahkan ke proyek multi-file.

**M6. Keterbacaan istilah.**
Istilah Inggris dipakai tanpa definisi singkat pada kemunculan pertama (backing array, critical section, rendezvous, saturation, liveness/readiness). Ini menghambat pemula Indonesia. Rekomendasi: glosarium per modul + definisi inline.

### Rendah

**L1. `observability` dan `goroutines` tidak bisa diverifikasi otomatis** (timestamp/non-determinisme). Itu wajar, tetapi statusnya perlu ditandai di UI.

**L2. Checkbox/tanda "praktik" dan "kuis"** di UI memakai teks lowercase; konsistensi redaksional lebih baik ("Praktik", "Kuis"). (Lokasi: `Curriculum.tsx` — `{item.type}`.)

**L3. `output` untuk `middleware`** kini `"Route cocok: true"` dan benar, tetapi kode contoh tidak menjalankan server; pastikan pembaca tidak mengira baris terakhir harus ditampilkan di Playground.

## Daftar kesenjangan kurikulum yang disarankan

1. Toolchain & project setup: `go mod init`, `go run`, `go build`, `go test`, `gofmt`, `go vet`, struktur folder.
2. Bahasa inti: `defer`, `panic`/`recover`, closure, scope, embedding, type assertion/switch, `rune`/`byte`/string, `iota`/const (opsional).
3. I/O & standard library: file I/O, `bufio`, `io.Reader`/`io.Writer`, `encoding/json` streaming, `time`, `regexp` (opsional).
4. Error handling lanjutan: sentinel error, custom error, wrapping, `errors.As`, validasi input.
5. Testing sejati: table-driven, subtests, helper, benchmark, `-race`, `httptest`.
6. HTTP client: timeout, context, retry/backoff (konsep), respons non-2xx, `http.Client` reuse.
7. Database nyata: driver, DSN, migration, transaksi, `sql.ErrNoRows`, connection pool, repository.
8. Production: graceful shutdown nyata, health/readiness, config/secrets, logging terstruktur + request ID, metrics/tracing, build/deploy container.
9. Proyek akhir: layanan catatan lengkap dengan user story, acceptance criteria, dan rubrik penilaian.

## Tabel status 30 materi

| # | ID | Status eksekusi | Catatan konten |
|---:|---|---|---|
| 1 | hello-go | Lulus | Klaim variabel unused imprecis |
| 2 | variables-types | Lulus | Baik |
| 3 | control-flow | Lulus | Baik |
| 4 | functions | Lulus | Tipe praktik tanpa tugas |
| 5 | foundation-check | Lulus | 1-satunya tipe kuis |
| 6 | slices | Lulus | `cap=6` bergantung versi |
| 7 | maps | Lulus | Baik |
| 8 | structs-methods | Lulus | Baik |
| 9 | pointers | Lulus | Typo `skOR` |
| 10 | errors | Lulus | Tipe praktik tanpa tugas |
| 11 | packages | Lulus | Baik |
| 12 | interfaces | Lulus | Baik |
| 13 | generics | Lulus | Baik |
| 14 | testing | Lulus | Contoh bukan test sebenarnya |
| 15 | cli-project | Lulus | Tidak ada CLI |
| 16 | goroutines | Dilewati | Sleep + urutan tidak deterministik |
| 17 | channels | Lulus | Istilah "kirim" perlu perbaikan |
| 18 | select | Lulus | Baik |
| 19 | sync | Lulus | Baik |
| 20 | context | Lulus | Baik |
| 21 | http-server | Lulus | Tidak menjalankan server |
| 22 | middleware | Lulus | Baik; placeholder benar |
| 23 | json-api | Lulus | Baik |
| 24 | database | Lulus | Tidak memakai database/sql |
| 25 | rest-project | Lulus | Tidak ada endpoint HTTP |
| 26 | project-layout | Lulus | Baik |
| 27 | observability | Dilewati | Output placeholder `time=...` |
| 28 | performance | Lulus | Tidak ada benchmark/pprof |
| 29 | deployment | Lulus | Tidak ada graceful shutdown |
| 30 | capstone | Lulus | Hanya checklist, bukan proyek |

## 5 prioritas perbaikan

1. **Perdalam konten** agar sesuai klaim "menguasai": target 300–600 kata untuk topik inti, tambah contoh kedua, kesalahan umum, dan latihan berrubrik.
2. **Buat contoh kode benar-benar mempraktikkan topiknya** (testing, http-server, database, performance, deployment, CLI, REST, capstone), dengan penanda jelas mana yang runnable di Playground dan mana yang butuh proyek.
3. **Perbaiki contoh goroutine** (WaitGroup/channel, tanpa urutan output tetap) dan tambahkan variasi pada simulasi scheduler.
4. **Lengkapi topik yang hilang** (toolchain, defer/panic/recover, closure, embedding, type assertion, I/O, module, HTTP client, database nyata, testing) lalu selaraskan durasi.
5. **Proofreading dan asesmen**: perbaiki `skOR`, "di-roll forward", "standard library", klaim variabel unused, tambahkan glosarium, ubah kuis menjadi skenario/prediksi.

## Verifikasi yang belum dilakukan

- Belum ada review oleh manusia/linguist independen (subagent gagal karena kuota).
- Belum diuji apakah contoh web/database benar-benar berjalan dengan driver nyata, karena memang tidak ada kode database di repo.
- Klaim pedagogi (apakah pengguna benar-benar paham setelah 30 materi) membutuhkan uji pengguna nyata, bukan hanya audit konten.
