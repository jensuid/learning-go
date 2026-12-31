# Layanan Catatan — proyek starter RuangGo

Proyek kecil ini menunjukkan struktur multi-file Go:

```
cmd/catatan/main.go             wiring program + HTTP server
internal/domain/catatan.go      model dan aturan validasi
internal/repository/memory.go   penyimpanan in-memory yang aman concurrent
internal/httpapi/handler.go     handler HTTP + routing
internal/httpapi/handler_test.go test dengan httptest
```

## Jalankan

```bash
go test ./...
go run ./cmd/catatan
```

Server berjalan di `http://localhost:8080`.

## Coba endpoint

```bash
curl -i -X POST http://localhost:8080/catatan \
  -H 'Content-Type: application/json' \
  -d '{"judul":"Belajar Go"}'

curl -i http://localhost:8080/catatan
curl -i http://localhost:8080/catatan/1
```

## Tantangan berikutnya

1. Tambahkan test untuk `GET /catatan` dan `GET /catatan/{id}`.
2. Tambahkan middleware request ID/logging.
3. Ganti repository in-memory dengan database.
4. Tambahkan graceful shutdown saat menerima `SIGTERM`.
5. Tambahkan endpoint `DELETE /catatan/{id}` beserta test-nya.
