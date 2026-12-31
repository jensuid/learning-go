# RuangGo — Paham Go, bukan sekadar bisa

Learning web berbahasa Indonesia untuk menguasai konsep dan aplikasi Go:
42 materi terstruktur dalam 7 modul, 70 soal asesmen dengan opsi diacak,
playground Go, 5 lab visual interaktif, kuis dengan penjelasan, serta progres
yang tersimpan di browser.

## Menjalankan

Prasyarat: Node.js 22+ dan Go 1.23+.

```bash
npm install
npm run dev          # development, http://localhost:5173
npm run build        # build produksi ke dist/
npm run preview -- --port 4173
```

Untuk menyajikan build produksi dengan satu binary Go (juga menyediakan proxy
`POST /api/execute` ke Go Playground):

```bash
npm run build
go run ./cmd/server -addr :8080 -dist ./dist
# buka http://localhost:8080
```

## Pengujian

```bash
npm test                         # unit test Vitest
npx playwright install chromium # sekali per mesin
npm run test:e2e                 # rute, interaksi, dan axe di 6 viewport
npm run test:e2e:a11y            # hanya matriks aksesibilitas
```

`test:e2e` menyajikan build produksi di `dist/` melalui `vite preview` pada
port 4173, jadi jalankan `npm run build` lebih dahulu. CI di
`.github/workflows/ci.yml` menjalankan unit test, build, lalu Playwright + axe.

## Fitur

- **Kurikulum**: 7 modul — Fondasi, Data & struktur program, Membangun aplikasi,
  Concurrency, Aplikasi web & data, Menuju production, Proyek terpadu. Mencakup toolchain,
  defer/panic/recover, closure, string/rune, embedding, io.Reader/Writer,
  error kustom/errors.As, HTTP client/retry, serta contoh testing, benchmark,
  REST, dan capstone yang runnable. Contoh database dan Dockerfile tersedia
  sebagai blok kode statis. Modul 07 berisi proyek terpadu: CLI JSON, worker
  pool, dan URL shortener HTTP.
- **Halaman materi**: penjelasan konsep, poin kunci, contoh kode yang dapat
  dijalankan langsung, blok Latihan di setiap materi (12 materi inti memiliki
  latihan bertingkat dasar, menengah, dan tantangan), kuis dengan umpan balik,
  tandai selesai, simpan materi.
- **Asesmen per modul**: 10 soal per modul (70 soal) dengan opsi yang diacak
  setiap percobaan, skor tersimpan, pembahasan, tombol “Ulangi yang salah” dari
  hub maupun hasil, dan soal yang sudah benar di latihan dihapus dari daftar
  salah tanpa mengubah skor terbaik.
- **Spaced repetition**: setiap soal yang dikerjakan dijadwalkan ulang
  (1 → 3 → 7 → ... hari); hub menampilkan soal jatuh tempo dan mode review
  `?review=due`.
- **Proyek multi-file**: halaman `/proyek` berisi tiga starter—Layanan Catatan
  (in-memory), Catatan + SQLite (`database/sql` + `modernc.org/sqlite`), dan
  Worker Pool (concurrency + test race)—
  masing-masing dengan `cmd/`, `internal/domain`, `internal/repository`,
  `internal/httpapi`, unduhan ZIP, pratinjau per file, dan checklist lokal.
- **Lab visual**: simulasi slice/backing array, pointer, scheduler goroutine,
  channel (unbuffered & buffered), dan perjalanan HTTP request.
- **Playground**: editor kode Go (CodeMirror) dengan eksekusi melalui proxy
  server (`/api/execute`, yang meneruskan ke Go Playground).
- **Progres**: jumlah materi selesai, menit fokus, streak harian, materi
  terakhir — disimpan di `localStorage`.
- **Pencarian**: materi dan halaman (Kenapa Go, Proyek, Asesmen, Lab,
  Playground) dengan pintasan `Ctrl/⌘ + K`.
- **Pengaturan tampilan**: tema terang/gelap dan ukuran teks kecil/normal/besar;
  preferensi tersimpan di browser dan mengikuti preferensi sistem saat pertama dibuka.
- **Kenapa Go?**: halaman `/kenapa-go` berisi alasan teknis, peta domain
  kekuatan Go, matriks keputusan, dan empat mitos yang diluruskan.

## Struktur

```
src/
  data/curriculum.ts     # seluruh konten 42 materi + 70 soal
  data/project.ts        # metadata starter project multi-file
  lib/assessment.ts      # pengacakan urutan opsi asesmen
  lib/progressModel.ts   # helper progres, SRS, dan assessment yang diuji
  lib/progress.tsx       # context progres + localStorage
  components/            # layout, editor, code runner, simulasi
  pages/                 # Home, Curriculum, Lesson, Assessment, Lab, Playground
cmd/server/main.go       # server Go: aset statis + proxy execute
public/starter/          # proyek starter catatan dan catatan-sqlite + ZIP
tests/e2e/               # rute, interaksi, dan aksesibilitas (Playwright + axe)
```

Contoh kode di `curriculum.ts` diverifikasi dapat dikompilasi dan dijalankan
dengan `go run`; semua modul TypeScript lolos `tsc --noEmit`. Unit test mencakup
validasi kurikulum, SRS/progres, dan pengacakan opsi; E2E mencakup rute,
interaksi utama, serta pemeriksaan axe pada seluruh rute dan 6 viewport.

## Akses via tailnet

Server produksi berjalan sebagai service systemd user `ruanggo.service` dan
hanya mendengarkan di alamat IP tailnet (bukan `0.0.0.0`), sehingga tidak
terekspos ke LAN maupun internet publik.

```bash
# build ulang bila kode berubah
npm run build
go build -o bin/ruanggo ./cmd/server

# pasang / perbarui service
cp deploy/ruanggo.service ~/.config/systemd/user/ruanggo.service
XDG_RUNTIME_DIR=/run/user/$(id -u) systemctl --user daemon-reload
XDG_RUNTIME_DIR=/run/user/$(id -u) systemctl --user enable --now ruanggo.service

# cek
XDG_RUNTIME_DIR=/run/user/$(id -u) systemctl --user status ruanggo.service
curl -s http://$(tailscale ip -4):8090/api/health
```

URL akses dari perangkat lain di tailnet yang sama:

- `http://administrator.tail6669e9.ts.net:8090/` (MagicDNS)
- `http://100.84.9.49:8090/` (IP tailnet)

Untuk HTTPS, jalankan sekali sebagai root agar Serve menambah listener 8090:

```bash
sudo tailscale serve --bg --https=8090 http://127.0.0.1:8090
sudo tailscale set --operator=$USER   # opsional: agar tidak perlu sudo lagi
```

Setelah itu gunakan `https://administrator.tail6669e9.ts.net:8090/`.
