# Layanan Catatan + SQLite — proyek starter RuangGo

Versi kedua proyek starter: data sekarang disimpan di SQLite melalui
`database/sql`. Struktur domain dan HTTP tetap sama, repository diganti.

```
cmd/catatan-sqlite/main.go       wiring database + HTTP server
internal/domain/catatan.go       model + validasi
internal/repository/sqlite.go    migrasi, query, dan pemetaan error
internal/httpapi/handler.go      handler + routing
internal/httpapi/handler_test.go test dengan httptest + SQLite in-memory
```

## Jalankan

Butuh Go 1.26+. Modul SQLite memakai driver murni-Go `modernc.org/sqlite`.

```bash
go mod tidy
go test ./...
go run ./cmd/catatan-sqlite
```

Server berjalan di `http://localhost:8080` dan membuat file `catatan.db`.

## Coba endpoint

```bash
curl -i -X POST http://localhost:8080/catatan \
  -H 'Content-Type: application/json' \
  -d '{"judul":"Belajar SQLite"}'

curl -i http://localhost:8080/catatan
curl -i http://localhost:8080/catatan/1
```

## Tantangan berikutnya

1. Tambahkan endpoint `DELETE /catatan/{id}` dengan transaksi.
2. Tambahkan kolom `dibuat_pada` dan migrasi bertahap.
3. Tambahkan test repository untuk `sql.ErrNoRows`.
4. Tambahkan graceful shutdown + `db.Close()`.
5. Ganti SQLite dengan PostgreSQL tanpa mengubah domain dan handler.
