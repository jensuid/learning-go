export type StarterFile = {
  path: string;
  label: string;
  description: string;
};

export type StarterChecklistItem = {
  id: string;
  label: string;
};

export const starterProject = {
  id: 'catatan',
  title: 'Proyek starter: Layanan Catatan',
  description: 'Proyek multi-file pertama yang menyatukan domain, repository, HTTP handler, test, dan server yang bisa dijalankan di mesin lokal.',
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
  ] as StarterFile[],
  checklist: [
    { id: 'read', label: 'Baca README dan pahami pembagian tiap package.' },
    { id: 'test', label: 'Jalankan go test ./... sampai semua test lulus.' },
    { id: 'run', label: 'Jalankan go run ./cmd/catatan dan pastikan server aktif di :8080.' },
    { id: 'post', label: 'Coba POST /catatan dengan curl dan periksa respons 201.' },
    { id: 'list', label: 'Uji GET /catatan dan GET /catatan/{id}, termasuk id yang tidak ada.' },
    { id: 'invalid', label: 'Tambahkan test untuk judul kosong dan body JSON yang rusak.' },
    { id: 'extend', label: 'Tambahkan satu fitur: middleware logging atau DELETE /catatan/{id}.' },
    { id: 'shutdown', label: 'Tambahkan graceful shutdown dengan signal.NotifyContext.' },
  ] as StarterChecklistItem[],
};
