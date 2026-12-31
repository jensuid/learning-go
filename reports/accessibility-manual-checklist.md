# Checklist Uji Manual Screen Reader — RuangGo

Tanggal: 2027-01-01
Status: **belum dijalankan**. Host pengembangan adalah VPS Linux headless tanpa
NVDA, VoiceOver, Orca, atau display yang dapat dipakai pembaca layar. Checklist
ini untuk dijalankan manusia di Windows atau macOS.

## Alat yang disarankan

- Windows 11 + NVDA (mode browse) + Chrome atau Firefox.
- macOS + VoiceOver (VoiceOver Utility) + Safari atau Chrome.

Uji di URL produksi atau hasil `npm run build` + `npm run preview -- --port 4173`.
Gunakan tampilan default, lalu ulangi bagian pengaturan dengan tema gelap dan
ukuran teks Besar.

## Alur wajib

1. **Skip link dan landmark.** Muat ulang beranda, tekan Tab dari address bar.
   Fokus pertama harus "Lewati ke konten"; Enter harus memindahkan fokus ke
   konten utama. Pastikan header, navigasi utama, main, dan footer dikenali
   sebagai landmark.
2. **Navigasi utama.** Pastikan lima tautan (Beranda, Kurikulum, Asesmen,
   Proyek, Playground) terbaca, halaman aktif dikenali, dan "Lanjut belajar"
   memiliki nama yang jelas.
3. **Pencarian.** Tekan Ctrl/⌘+K. Dialog "Pencarian materi" harus diumumkan,
   fokus masuk ke input "Kata kunci", dan hasilnya terbaca sebagai pilihan.
   Coba panah bawah, Enter, lalu Escape; fokus harus kembali ke tombol pencarian.
   Uji juga kata kunci "SQLite" dan "Kenapa Go".
4. **Menu mobile.** Pada lebar 390px, buka "Buka menu". Fokus harus masuk ke
   tautan pertama, Escape menutup menu, dan fokus kembali ke tombol menu.
   Klik di luar menu juga harus menutupnya.
5. **Daftar materi mobile.** Buka materi, lalu "Buka daftar materi". Fokus
   masuk ke tombol tutup; Escape menutup drawer dan mengembalikan fokus ke
   tombol pembuka.
6. **Materi inti.** Di `/belajar/goroutines`, pastikan label LATIHAN DASAR,
   MENENGAH, dan TANTANGAN terbaca berurutan. Pada editor kode, pastikan
   textbox bernama "Editor kode Go" dapat difokuskan; Tab berikutnya harus
   keluar dari editor (bukan terjebak), dan tombol kuis memberi umpan balik
   melalui status/live region.
7. **Asesmen.** Di `/asesmen/fondasi`, pastikan 10 soal terbaca, setiap opsi
   memiliki nama, progres "terjawab" terbaca, tombol kirim memberi status.
   Setelah kirim, fokus harus pindah ke ringkasan hasil dan live region
   mengumumkan skor. Uji tombol "Ulangi yang salah" dan urutan opsi yang acak.
8. **Review due.** Buka `/asesmen/data?review=due` tanpa jadwal: heading
   "Tidak ada soal yang jatuh tempo." harus terbaca dan tombol "Mulai uji
   penuh" dapat dijangkau.
9. **Pengaturan tampilan.** Buka tombol "Pengaturan tampilan". Tombol Terang/
   Gelap dan Kecil/Normal/Besar harus memiliki state pressed. Escape harus
   menutup panel dan mengembalikan fokus ke tombol pemicu.
10. **Lab dan proyek.** Di `/lab`, pastikan kontrol simulasi punya nama dan
    panel kode yang dapat digulir dapat difokuskan dengan Tab. Di `/proyek`,
    pastikan tab proyek/file memakai state pressed, pratinjau kode yang
    digulir dapat difokuskan, checkbox checklist punya label, dan tautan unduh
    terbaca.
11. **Tampilan gelap dan teks besar.** Ulangi beranda, materi, asesmen, dan
    proyek pada 390px dan 1440px. Tidak boleh ada teks terpotong, elemen
    bertumpuk, atau fokus yang hilang.

## Format pencatatan temuan

| Tanggal | OS / pembaca layar | Browser | Halaman / alur | Hasil | Catatan |
|---|---|---|---|---|---|
| | | | | Lulus / Gagal | |

## Cakupan otomatis yang sudah berjalan

`npm run test:e2e` menjalankan 81 test Playwright: 11 smoke rute, 10 interaksi
utama, dan 60 pemeriksaan axe + overflow horizontal (9 rute × 6 viewport,
ditambah 6 variasi beranda mode gelap + teks Besar). `npm run test:e2e:a11y`
dapat dijalankan untuk matriks aksesibilitas saja.

Otomasi ini tidak menggantikan penilaian pengalaman membaca dengan pembaca
layar nyata, terutama untuk urutan pembacaan, kejelasan pengumuman live region,
dan kenyamanan navigasi keyboard jangka panjang.
