# RuangGo — Paham Go, bukan sekadar bisa

Learning web berbahasa Indonesia untuk menguasai konsep dan aplikasi Go:
30 materi terstruktur dalam 6 modul, playground Go, 5 lab visual interaktif,
kuis dengan penjelasan, serta progres yang tersimpan di browser.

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

## Fitur

- **Kurikulum**: 6 modul — Fondasi, Data & struktur program, Membangun aplikasi,
  Concurrency, Aplikasi web & data, Menuju production.
- **Halaman materi**: penjelasan konsep, poin kunci, contoh kode yang dapat
  dijalankan langsung, kuis dengan umpan balik, tandai selesai, simpan materi.
- **Lab visual**: simulasi slice/backing array, pointer, scheduler goroutine,
  channel (unbuffered & buffered), dan perjalanan HTTP request.
- **Playground**: editor kode Go (CodeMirror) dengan eksekusi melalui proxy
  server (`/api/execute`, yang meneruskan ke Go Playground).
- **Progres**: jumlah materi selesai, menit fokus, streak harian, materi
  terakhir — disimpan di `localStorage`.
- **Pencarian**: pintasan `Ctrl/⌘ + K`.

## Struktur

```
src/
  data/curriculum.ts     # seluruh konten 30 materi + kuis
  lib/progress.tsx       # context progres + localStorage
  components/            # layout, editor, code runner, simulasi
  pages/                 # Home, Curriculum, Lesson, Lab, Playground
cmd/server/main.go       # server Go: aset statis + proxy execute
```

Contoh kode di `curriculum.ts` diverifikasi dapat dikompilasi dan dijalankan
dengan `go run`; semua modul TypeScript lolos `tsc --noEmit`.
