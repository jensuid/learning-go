# Worker pool — proyek starter RuangGo

Proyek ini memisahkan pola concurrency ke package yang dapat diuji:

```
cmd/workerpool/main.go             contoh pemakaian + flag workers
internal/workerpool/pool.go        worker pool: jobs, results, context, error
internal/workerpool/pool_test.go   test sukses, error, pembatalan, input invalid
```

## Jalankan

```bash
go test ./...
go test -race ./...
go run ./cmd/workerpool -workers 3
```

Output yang diharapkan:

```
hasil: 2 4 6 8 10 12 14 16
```

## Tantangan berikutnya

1. Tambahkan retry dengan backoff untuk tugas yang gagal sementara.
2. Kumpulkan semua error dengan `errors.Join`.
3. Pertahankan urutan hasil tanpa `sort`, memakai indeks hasil.
4. Tambahkan batas waktu per tugas.
5. Pakai worker pool ini dari handler HTTP untuk memproses antrean pekerjaan.
