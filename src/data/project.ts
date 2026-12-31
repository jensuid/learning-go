export type StarterFile = {
  path: string;
  label: string;
  description: string;
};

export type StarterChecklistItem = {
  id: string;
  label: string;
};

export type StarterProject = {
  id: string;
  shortTitle: string;
  title: string;
  description: string;
  requirement: string;
  downloadUrl: string;
  baseUrl: string;
  goals: string[];
  files: StarterFile[];
  checklist: StarterChecklistItem[];
};

export const starterProjects: StarterProject[] = [
  {
    id: 'catatan',
    shortTitle: 'Layanan Catatan',
    title: 'Proyek starter: Layanan Catatan',
    description: 'Proyek multi-file pertama yang menyatukan domain, repository in-memory, HTTP handler, test, dan server yang bisa dijalankan di mesin lokal.',
    requirement: 'Butuh Go 1.23+ · tanpa dependensi eksternal',
    downloadUrl: '/starter/catatan.zip',
    baseUrl: '/starter/catatan',
    goals: [
      'Memisahkan aturan domain dari transport HTTP dan penyimpanan.',
      'Menulis repository in-memory yang aman dipakai banyak goroutine.',
      'Menghubungkan routing, handler JSON, status code, dan validasi.',
      'Menguji handler dengan httptest sebelum menjalankan server.',
      'Menjalankan aplikasi multi-file dengan go run ./cmd/catatan.',
    ],
    files: [
      { path: 'README.md', label: 'README.md', description: 'Cara menjalankan, mencoba endpoint, dan tantangan lanjutan.' },
      { path: 'go.mod', label: 'go.mod', description: 'Identitas module dan versi Go proyek.' },
      { path: 'cmd/catatan/main.go', label: 'cmd/catatan/main.go', description: 'Wiring repository, handler, dan http.Server dengan timeout.' },
      { path: 'internal/domain/catatan.go', label: 'internal/domain/catatan.go', description: 'Model Catatan, validasi judul, dan error domain.' },
      { path: 'internal/repository/memory.go', label: 'internal/repository/memory.go', description: 'Penyimpanan in-memory dengan Mutex dan urutan stabil.' },
      { path: 'internal/httpapi/handler.go', label: 'internal/httpapi/handler.go', description: 'Routing ServeMux, handler JSON, dan status code.' },
      { path: 'internal/httpapi/handler_test.go', label: 'internal/httpapi/handler_test.go', description: 'Test httptest untuk create, validasi 400, dan id yang tidak ada.' },
    ],
    checklist: [
      { id: 'read', label: 'Baca README dan pahami pembagian tiap package.' },
      { id: 'test', label: 'Jalankan go test ./... sampai semua test lulus.' },
      { id: 'run', label: 'Jalankan go run ./cmd/catatan dan pastikan server aktif di :8080.' },
      { id: 'post', label: 'Coba POST /catatan dengan curl dan periksa respons 201.' },
      { id: 'list', label: 'Uji GET /catatan dan GET /catatan/{id}, termasuk id yang tidak ada.' },
      { id: 'invalid', label: 'Tambahkan test untuk judul kosong dan body JSON yang rusak.' },
      { id: 'extend', label: 'Tambahkan satu fitur: middleware logging atau DELETE /catatan/{id}.' },
      { id: 'shutdown', label: 'Tambahkan graceful shutdown dengan signal.NotifyContext.' },
    ],
  },
  {
    id: 'catatan-sqlite',
    shortTitle: 'Catatan + SQLite',
    title: 'Proyek starter: Catatan + SQLite',
    description: 'Versi kedua yang sama tetapi penyimpanannya SQLite melalui database/sql: migrasi, query berparameter, pemetaan error, dan test in-memory.',
    requirement: 'Butuh Go 1.26+ · modernc.org/sqlite',
    downloadUrl: '/starter/catatan-sqlite.zip',
    baseUrl: '/starter/catatan-sqlite',
    goals: [
      'Membuka pool koneksi SQLite sekali dan membagikannya.',
      'Menjalankan migrasi idempoten saat aplikasi dimulai.',
      'Memetakan sql.ErrNoRows ke error domain.',
      'Menguji handler dan repository dengan SQLite in-memory.',
      'Menjalankan server dengan database file lokal.',
    ],
    files: [
      { path: 'README.md', label: 'README.md', description: 'Cara menjalankan, menguji, dan tantangan migrasi.' },
      { path: 'go.mod', label: 'go.mod', description: 'Module, versi Go, dan dependency modernc.org/sqlite.' },
      { path: 'go.sum', label: 'go.sum', description: 'Checksum dependency yang dihasilkan go mod tidy.' },
      { path: 'cmd/catatan-sqlite/main.go', label: 'cmd/catatan-sqlite/main.go', description: 'Membuka database, migrasi, wiring handler, dan server.' },
      { path: 'internal/domain/catatan.go', label: 'internal/domain/catatan.go', description: 'Model Catatan, validasi, dan error domain.' },
      { path: 'internal/repository/sqlite.go', label: 'internal/repository/sqlite.go', description: 'Migrate, Create, Get, List, dan pemetaan sql.ErrNoRows.' },
      { path: 'internal/httpapi/handler.go', label: 'internal/httpapi/handler.go', description: 'Handler HTTP yang memanggil repository dengan r.Context().' },
      { path: 'internal/httpapi/handler_test.go', label: 'internal/httpapi/handler_test.go', description: 'Test httptest dengan SQLite in-memory dan MaxOpenConns(1).' },
    ],
    checklist: [
      { id: 'sqlite-read', label: 'Baca README dan pahami alur main → repository → SQLite.' },
      { id: 'sqlite-tidy', label: 'Jalankan go mod tidy dan periksa go.sum.' },
      { id: 'sqlite-test', label: 'Jalankan go test ./... sampai semua test lulus.' },
      { id: 'sqlite-run', label: 'Jalankan server dan pastikan catatan.db dibuat serta migrasi berhasil.' },
      { id: 'sqlite-post', label: 'Coba POST /catatan lalu GET /catatan dan GET /catatan/{id}.' },
      { id: 'sqlite-db', label: 'Buka database dan periksa tabel catatan berisi data yang benar.' },
      { id: 'sqlite-delete', label: 'Tambahkan DELETE /catatan/{id} beserta test 204 dan 404.' },
      { id: 'sqlite-shutdown', label: 'Tambahkan graceful shutdown dan pastikan db.Close dipanggil.' },
    ],
  },
  {
    id: 'workerpool',
    shortTitle: 'Worker Pool',
    title: 'Proyek starter: Worker Pool',
    description: 'Package concurrency yang dapat diuji: batas jumlah worker, hasil terurut, pembatalan context, dan propagasi error tanpa goroutine bocor.',
    requirement: 'Butuh Go 1.23+ · tanpa dependensi eksternal',
    downloadUrl: '/starter/workerpool.zip',
    baseUrl: '/starter/workerpool',
    goals: [
      'Membatasi jumlah goroutine dengan worker tetap.',
      'Mengumpulkan hasil melalui channel dan mengurutkannya kembali.',
      'Menghentikan seluruh pool saat satu tugas gagal.',
      'Menguji dengan go test -race untuk memastikan bebas data race.',
      'Menggunakan context untuk pembatalan dan deadline.',
    ],
    files: [
      { path: 'README.md', label: 'README.md', description: 'Cara menjalankan, output yang diharapkan, dan tantangan lanjutan.' },
      { path: 'go.mod', label: 'go.mod', description: 'Module dan versi Go proyek.' },
      { path: 'cmd/workerpool/main.go', label: 'cmd/workerpool/main.go', description: 'Contoh pemakaian dengan flag -workers.' },
      { path: 'internal/workerpool/pool.go', label: 'internal/workerpool/pool.go', description: 'Implementasi worker pool: jobs, results, context, error.' },
      { path: 'internal/workerpool/pool_test.go', label: 'internal/workerpool/pool_test.go', description: 'Test sukses, error menghentikan pool, pembatalan, dan input invalid.' },
    ],
    checklist: [
      { id: 'worker-read', label: 'Baca README dan pahami alur jobs → worker → results.' },
      { id: 'worker-test', label: 'Jalankan go test ./... sampai semua test lulus.' },
      { id: 'worker-race', label: 'Jalankan go test -race ./... dan pastikan bersih.' },
      { id: 'worker-run', label: 'Jalankan go run ./cmd/workerpool -workers 3 dan cocokkan output.' },
      { id: 'worker-error', label: 'Pastikan satu error menghentikan pool dan mengembalikan error tersebut.' },
      { id: 'worker-cancel', label: 'Tambahkan test untuk context yang dibatalkan di tengah pekerjaan.' },
      { id: 'worker-retry', label: 'Tambahkan retry/backoff untuk tugas yang gagal sementara.' },
      { id: 'worker-http', label: 'Gunakan worker pool dari handler HTTP atau CLI sederhana.' },
    ],
  },
];
