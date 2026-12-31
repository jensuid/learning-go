export type Lesson = {
  id: string;
  title: string;
  duration: number;
  type: 'materi' | 'praktik' | 'kuis';
  description: string;
  content: string[];
  code: string;
  output: string;
  keyPoints: string[];
  quiz: { question: string; options: string[]; answer: number; explanation: string };
};

export type Module = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  lessons: Lesson[];
};

const lesson = (
  id: string,
  title: string,
  duration: number,
  description: string,
  content: string[],
  code: string,
  output: string,
  keyPoints: string[],
  quiz: Lesson['quiz'],
  type: Lesson['type'] = 'materi',
): Lesson => ({ id, title, duration, description, content, code, output, keyPoints, quiz, type });

export const modules: Module[] = [
  {
    id: 'fondasi', number: '01', title: 'Fondasi yang kokoh', subtitle: 'Mulai berpikir dalam Go', color: '#5d806e',
    description: 'Kenali filosofi Go, bangun program pertama, dan pahami bagian-bagian dasar yang akan dipakai setiap hari.',
    lessons: [
      lesson('hello-go', 'Program pertamamu', 12, 'Dari file kosong menjadi program yang berjalan. Pahami package, import, dan fungsi main tanpa menghafal.',
        ['Go sengaja memiliki sedikit kata kunci dan aturan yang tegas. Tujuannya bukan membuatmu menulis kode sesingkat mungkin, melainkan membuat kode mudah dibaca oleh orang lain—termasuk dirimu enam bulan lagi. Setiap program yang dapat dijalankan dimulai dari package main dan fungsi main.',
          'Bayangkan package sebagai sebuah ruangan, import sebagai alat yang dibawa masuk, dan main sebagai pintu utama. Compiler Go akan memeriksa seluruh ruangan sebelum program berjalan. Variabel lokal atau import yang tidak digunakan ditolak compiler (variabel tingkat package boleh tidak dipakai): keputusan kecil yang menjaga proyek tetap rapi saat membesar.'],
        'package main\n\nimport "fmt"\n\nfunc main() {\n\t// Semua dimulai dari sini.\n\tfmt.Println("Halo, Go!")\n\tfmt.Println("Satu langkah kecil, fondasi yang kuat.")\n}',
        'Halo, Go!\nSatu langkah kecil, fondasi yang kuat.',
        ['package main menandai program executable.', 'func main adalah titik masuk program.', 'fmt.Println menulis teks diikuti baris baru.'],
        { question: 'Di mana eksekusi program Go dimulai?', options: ['Di baris paling atas file', 'Di fungsi main dalam package main', 'Di fungsi yang pertama dipanggil import'], answer: 1, explanation: 'Runtime Go memanggil fungsi main pada package main setelah inisialisasi package selesai.' }),
      lesson('variables-types', 'Variabel & tipe data', 18, 'Simpan informasi dengan tipe yang tepat. Kenali deklarasi, zero value, dan type inference.',
        ['Tipe data adalah kesepakatan tentang bentuk dan operasi yang sah pada sebuah nilai. Go bersifat statically typed: kesepakatan itu diperiksa saat kompilasi, bukan ketika pengguna sudah menjalankan program. Ini menangkap banyak kesalahan lebih awal.',
          'Deklarasi := meminta Go menyimpulkan tipe dari nilai di sebelah kanan dan hanya dapat dipakai di dalam fungsi. Gunakan var ketika membutuhkan zero value atau tipe eksplisit. Setiap tipe memiliki nilai awal yang berguna: string kosong, angka nol, dan boolean false.'],
        'package main\n\nimport "fmt"\n\nfunc main() {\n\tname := "Rani"\n\tlevel := 1\n\tvar completed bool\n\tvar score float64 = 98.5\n\n\tfmt.Printf("%s • level %d • nilai %.1f\\n", name, level, score)\n\tfmt.Println("Selesai:", completed)\n}',
        'Rani • level 1 • nilai 98.5\nSelesai: false',
        [':= mendeklarasikan sekaligus mengisi variabel.', 'Tipe tidak berubah setelah deklarasi.', 'Zero value membuat variabel siap digunakan.'],
        { question: 'Apa nilai awal variabel var selesai bool?', options: ['nil', 'false', 'true'], answer: 1, explanation: 'Zero value untuk bool adalah false. Go tidak membiarkan variabel berisi memori acak.' }),
      lesson('control-flow', 'Percabangan & perulangan', 20, 'Buat program mengambil keputusan dan mengulang pekerjaan dengan if, switch, dan for.',
        ['Go tidak memiliki while atau do-while; satu keyword for menangani semua bentuk perulangan. Ini mengurangi variasi sintaks yang perlu dikenali. Kondisi if dan for tidak membutuhkan tanda kurung, sementara blok selalu memakai kurung kurawal.',
          'if dapat memiliki pernyataan inisialisasi singkat sebelum kondisi. Variabelnya hanya hidup di dalam blok tersebut—cocok untuk membatasi cakupan nilai sementara. switch di Go tidak jatuh ke case berikutnya secara otomatis, sehingga lebih aman untuk percabangan.'],
        'package main\n\nimport "fmt"\n\nfunc main() {\n\tfor i := 1; i <= 5; i++ {\n\t\tif i%2 == 0 {\n\t\t\tfmt.Println(i, "genap")\n\t\t} else {\n\t\t\tfmt.Println(i, "ganjil")\n\t\t}\n\t}\n}',
        '1 ganjil\n2 genap\n3 ganjil\n4 genap\n5 ganjil',
        ['for adalah satu-satunya konstruksi perulangan.', 'Gunakan if untuk kondisi dan switch untuk banyak cabang.', 'break tidak wajib pada setiap case switch.'],
        { question: 'Bagaimana Go menyediakan perulangan seperti while?', options: ['Dengan for diikuti kondisi', 'Dengan repeat', 'Go tidak mendukungnya'], answer: 0, explanation: 'for kondisi { ... } bekerja seperti while pada bahasa lain.' }),
      lesson('functions', 'Fungsi yang jelas', 22, 'Pecah masalah menjadi fungsi kecil, kembalikan beberapa nilai, dan tangani error secara eksplisit.',
        ['Fungsi yang baik melakukan satu hal dan memberi nama pada hal itu. Parameter masuk dari kiri, tipe hasil berada setelah kurung parameter. Go dapat mengembalikan lebih dari satu nilai; pasangan (hasil, error) adalah pola yang akan sering kamu temui.',
          'Named return tersedia, tetapi bukan alasan untuk membuat fungsi panjang yang sulit dilacak. Untuk fungsi kecil ia dapat memperjelas dokumentasi. Dalam kebanyakan kasus, return eksplisit membuat alur lebih mudah dipahami.'],
        'package main\n\nimport "fmt"\n\nfunc bagi(a, b float64) (float64, error) {\n\tif b == 0 {\n\t\treturn 0, fmt.Errorf("pembagi tidak boleh nol")\n\t}\n\treturn a / b, nil\n}\n\nfunc main() {\n\thasil, err := bagi(12, 3)\n\tif err != nil {\n\t\tfmt.Println("Error:", err)\n\t\treturn\n\t}\n\tfmt.Println("Hasil:", hasil)\n}',
        'Hasil: 4',
        ['Fungsi dapat mengembalikan beberapa nilai.', 'Periksa error segera setelah pemanggilan.', 'Nama fungsi menjelaskan perilakunya.'],
        { question: 'Apa konvensi umum nilai terakhir fungsi Go?', options: ['Status HTTP', 'Error', 'Jumlah return'], answer: 1, explanation: 'Konvensi Go menempatkan error sebagai nilai kembalian terakhir.', }, 'praktik'),
      lesson('foundation-check', 'Uji fondasimu', 8, 'Satukan package, variabel, kontrol alur, dan fungsi dalam tantangan singkat.',
        ['Saatnya memeriksa mental model, bukan kecepatan menghafal sintaks. Baca kode dari luar ke dalam: temukan package, lihat data yang disimpan, lalu ikuti alur fungsi. Prediksi output sebelum menjalankan contoh.',
          'Jika jawabanmu belum tepat, kembali ke materi terkait dan ubah contohnya. Pemahaman tumbuh dari melakukan prediksi, mengamati hasil, lalu memperbaiki model yang keliru.'],
        'package main\n\nimport "fmt"\n\nfunc sapa(nama string) string {\n\treturn "Halo, " + nama\n}\n\nfunc main() {\n\tfor _, nama := range []string{"Ari", "Bima"} {\n\t\tfmt.Println(sapa(nama))\n\t}\n}',
        'Halo, Ari\nHalo, Bima',
        ['Prediksi output sebelum menekan Run.', 'range memberikan indeks dan nilai.', 'String dapat digabung dengan operator +.'],
        { question: 'Apa yang diberikan range pada slice?', options: ['Hanya indeks', 'Indeks dan salinan nilai', 'Pointer ke slice'], answer: 1, explanation: 'range menghasilkan indeks dan salinan elemen. Gunakan _ jika indeks tidak dibutuhkan.' }, 'kuis'),
    ],
  },
  {
    id: 'data', number: '02', title: 'Data & struktur program', subtitle: 'Modelkan dunia nyata', color: '#b9875e',
    description: 'Pahami slice, map, struct, pointer, dan error melalui model memori yang terlihat dan contoh nyata.',
    lessons: [
      lesson('slices', 'Array & slice', 25, 'Lihat apa yang sebenarnya terjadi saat slice tumbuh, dipotong, dan dibagikan.',
        ['Array memiliki panjang tetap yang menjadi bagian tipenya. Slice jauh lebih sering digunakan: ia adalah descriptor kecil berisi pointer ke array, panjang (len), dan kapasitas (cap). Dua slice dapat menunjuk array yang sama.',
          'append mengisi ruang kapasitas yang tersedia atau mengalokasikan array baru ketika penuh. Karena itu, selalu simpan hasil append. Jangan mengandalkan detail pertumbuhan kapasitas; yang penting adalah memahami kapan data mungkin berbagi backing array.'],
        'package main\n\nimport "fmt"\n\nfunc main() {\n\tangka := []int{10, 20, 30}\n\tfmt.Printf("awal: %v len=%d cap=%d\\n", angka, len(angka), cap(angka))\n\tangka = append(angka, 40)\n\tfmt.Printf("tumbuh: %v len=%d cap=%d\\n", angka, len(angka), cap(angka))\n\tfmt.Println("potongan:", angka[1:3])\n}',
        'awal: [10 20 30] len=3 cap=3\ntumbuh: [10 20 30 40] len=4 cap=6\npotongan: [20 30]',
        ['len adalah jumlah elemen yang terlihat.', 'cap adalah ruang backing array yang tersedia.', 'Selalu gunakan kembali hasil append.'],
        { question: 'Apa yang dikembalikan append?', options: ['Error saja', 'Slice yang mungkin menunjuk array baru', 'Pointer ke elemen terakhir'], answer: 1, explanation: 'append dapat menggunakan array lama atau mengalokasikan array baru, sehingga hasilnya harus disimpan.' }),
      lesson('maps', 'Map: akses berdasarkan kunci', 18, 'Simpan relasi kunci–nilai dan hindari jebakan nilai yang tidak ditemukan.',
        ['Map adalah struktur data hash untuk mencari nilai berdasarkan kunci. Ia cocok untuk indeks, cache, atau pengelompokan, tetapi urutan iterasinya tidak dijamin. Jika urutan penting, gunakan slice atau urutkan kunci secara eksplisit.',
          'Membaca kunci yang tidak ada menghasilkan zero value. Gunakan bentuk value, ok := m[key] untuk membedakan nilai nol yang memang tersimpan dari kunci yang tidak ada. Map harus diinisialisasi sebelum ditulis.'],
        'package main\n\nimport "fmt"\n\nfunc main() {\n\tstok := map[string]int{"kopi": 12, "teh": 8}\n\tstok["kopi"]--\n\tjumlah, ada := stok["susu"]\n\tfmt.Println("Kopi:", stok["kopi"])\n\tfmt.Printf("Susu: jumlah=%d tersedia=%t\\n", jumlah, ada)\n}',
        'Kopi: 11\nSusu: jumlah=0 tersedia=false',
        ['Map menyimpan pasangan kunci dan nilai.', 'Gunakan value, ok untuk memeriksa keberadaan.', 'Urutan iterasi map tidak dijamin.'],
        { question: 'Apa arti ok == false pada value, ok := m[key]?', options: ['Nilainya nol', 'Kunci tidak ada di map', 'Map penuh'], answer: 1, explanation: 'ok menyatakan keberadaan kunci, terlepas dari nilai yang tersimpan.' }),
      lesson('structs-methods', 'Struct & method', 24, 'Gabungkan data yang berkaitan dan berikan perilaku tanpa hierarki class.',
        ['Struct mengelompokkan field menjadi satu tipe yang bermakna. Method adalah fungsi dengan receiver: ia mengaitkan perilaku pada tipe tersebut. Go tidak memiliki class atau inheritance; komposisi dan interface kecil menggantikan hierarki yang rumit.',
          'Gunakan value receiver ketika method hanya membaca dan nilai kecil untuk disalin. Gunakan pointer receiver ketika method perlu mengubah data atau menghindari penyalinan struct besar. Konsistensi receiver pada satu tipe membuat API lebih mudah dipahami.'],
        'package main\n\nimport "fmt"\n\ntype Tabungan struct {\n\tPemilik string\n\tSaldo   int\n}\n\nfunc (t *Tabungan) Setor(jumlah int) {\n\tt.Saldo += jumlah\n}\n\nfunc main() {\n\takun := Tabungan{Pemilik: "Nadia", Saldo: 50000}\n\takun.Setor(25000)\n\tfmt.Printf("%s: Rp%d\\n", akun.Pemilik, akun.Saldo)\n}',
        'Nadia: Rp75000',
        ['Struct memodelkan data yang saling terkait.', 'Method memiliki receiver.', 'Pointer receiver dapat mengubah struct asli.'],
        { question: 'Kapan pointer receiver paling tepat?', options: ['Saat method harus mengubah receiver', 'Saat method mengembalikan string', 'Untuk semua method tanpa kecuali'], answer: 0, explanation: 'Pointer receiver memungkinkan perubahan pada nilai asli dan menghindari penyalinan struct.' }),
      lesson('pointers', 'Pointer tanpa misteri', 22, 'Pahami alamat, nilai, dan kapan sebuah pointer benar-benar dibutuhkan.',
        ['Pointer menyimpan alamat memori sebuah nilai. Operator & mengambil alamat, sedangkan * mengakses nilai pada alamat tersebut. Go mengelola memori dengan garbage collector; kamu menggunakan pointer untuk berbagi dan mengubah data, bukan untuk manual memory management.',
          'Pointer bukan pilihan default untuk membuat program lebih cepat. Gunakan ketika perlu mengubah nilai pemanggil, menyatakan ketiadaan nilai dengan hati-hati, atau menghindari salinan data besar. Pointer nil dapat menyebabkan panic saat di dereference.'],
        'package main\n\nimport "fmt"\n\nfunc tambahBonus(nilai *int) {\n\t*nilai += 10\n}\n\nfunc main() {\n\tskor := 80\n\tfmt.Println("Sebelum:", skor)\n\ttambahBonus(&skor)\n\tfmt.Println("Sesudah:", skor)\n}',
        'Sebelum: 80\nSesudah: 90',
        ['& mengambil alamat sebuah nilai.', '* membaca atau mengubah nilai yang ditunjuk.', 'Pointer dipakai untuk berbagi perubahan.'],
        { question: 'Apa arti *nilai pada fungsi tambahBonus?', options: ['Membuat pointer baru', 'Mengakses nilai di alamat pointer', 'Mengalikan variabel'], answer: 1, explanation: 'Pada konteks tersebut, tanda * melakukan dereference untuk mengubah nilai yang ditunjuk.' }),
      lesson('errors', 'Error adalah nilai', 23, 'Tangani kegagalan sebagai bagian normal dari alur program, bukan pengecualian yang tersembunyi.',
        ['Error di Go adalah nilai yang dikembalikan secara eksplisit. Pola if err != nil memang repetitif, tetapi membuat titik kegagalan terlihat. Panggilan fungsi tidak menyembunyikan lompatan alur seperti exception.',
          'Bungkus error dengan %w ketika menambahkan konteks agar errors.Is dan errors.As tetap dapat memeriksa penyebabnya. Gunakan panic hanya untuk kondisi programmer error yang benar-benar tidak dapat dipulihkan, bukan untuk validasi input biasa.'],
        'package main\n\nimport (\n\t"errors"\n\t"fmt"\n)\n\nvar ErrKosong = errors.New("nama kosong")\n\nfunc validasi(nama string) error {\n\tif nama == "" {\n\t\treturn fmt.Errorf("validasi pengguna: %w", ErrKosong)\n\t}\n\treturn nil\n}\n\nfunc main() {\n\terr := validasi("")\n\tfmt.Println("Error:", err)\n\tfmt.Println("Penyebab dikenali:", errors.Is(err, ErrKosong))\n}',
        'Error: validasi pengguna: nama kosong\nPenyebab dikenali: true',
        ['Error diperiksa sebagai nilai biasa.', '%w mempertahankan rantai penyebab error.', 'errors.Is memeriksa error tertentu.'],
        { question: 'Mengapa menggunakan %w saat membungkus error?', options: ['Agar error berjalan lebih cepat', 'Agar penyebab dapat diperiksa dengan errors.Is', 'Agar error berubah menjadi panic'], answer: 1, explanation: '%w membungkus error sehingga rantai penyebab tetap dapat ditelusuri.' }, 'praktik'),
    ],
  },
  {
    id: 'aplikasi', number: '03', title: 'Membangun aplikasi', subtitle: 'Dari kode menjadi sistem', color: '#77769a',
    description: 'Rancang package, abstraksi interface, generics, dan pengujian untuk aplikasi yang mudah berkembang.',
    lessons: [
      lesson('packages', 'Package & module', 20, 'Organisasikan kode berdasarkan tanggung jawab, bukan sekadar jenis file.',
        ['Package adalah unit kompilasi dan batas API. Nama yang diawali huruf besar diekspor; huruf kecil tetap privat. Desain package dari sudut pandang pengguna: sediakan sedikit fungsi dan tipe yang kohesif, sembunyikan detail implementasi.',
          'go.mod mencatat module path dan versi dependensi. Hindari package bernama util yang menjadi tempat segala hal. Lebih baik package kecil dengan nama yang menjelaskan domain, misalnya payment atau catalog.'],
        'package main\n\nimport "fmt"\n\n// Nama diekspor karena diawali huruf besar.\ntype Pengguna struct {\n\tNama string\n\tkota string // privat di package ini\n}\n\nfunc main() {\n\tp := Pengguna{Nama: "Dewi", kota: "Bandung"}\n\tfmt.Println(p.Nama, "•", p.kota)\n}',
        'Dewi • Bandung',
        ['Huruf besar mengekspor identifier.', 'go.mod mengelola identitas dan dependensi module.', 'Package sebaiknya kohesif dan berfokus.'],
        { question: 'Identifier apa yang dapat diakses package lain?', options: ['Yang diawali huruf besar', 'Yang diawali underscore', 'Semua identifier'], answer: 0, explanation: 'Aturan visibilitas Go sederhana: huruf awal kapital berarti exported.' }),
      lesson('interfaces', 'Interface: kontrak kecil', 26, 'Tulis kode yang bergantung pada perilaku, bukan implementasi konkret.',
        ['Interface mendefinisikan sekumpulan method. Sebuah tipe memenuhi interface secara implisit—tidak ada deklarasi implements. Ini memungkinkan abstraksi ditemukan setelah tipe dibuat dan mengurangi ketergantungan antar package.',
          'Terima interface, kembalikan tipe konkret adalah pedoman yang berguna. Definisikan interface di sisi konsumen dan jaga tetap kecil. io.Reader dengan satu method adalah contoh kuat: banyak sumber data dapat diproses oleh fungsi yang sama.'],
        'package main\n\nimport "fmt"\n\ntype Penyimpan interface {\n\tSimpan(pesan string) string\n}\n\ntype Memory struct{}\n\nfunc (Memory) Simpan(pesan string) string {\n\treturn "tersimpan: " + pesan\n}\n\nfunc proses(s Penyimpan) {\n\tfmt.Println(s.Simpan("catatan"))\n}\n\nfunc main() { proses(Memory{}) }',
        'tersimpan: catatan',
        ['Kepuasan interface bersifat implisit.', 'Interface kecil lebih mudah dikomposisi.', 'Interface membantu mengganti implementasi saat testing.'],
        { question: 'Bagaimana tipe memenuhi interface Go?', options: ['Menulis implements', 'Memiliki semua method yang diminta', 'Mewarisi interface'], answer: 1, explanation: 'Implementasi interface bersifat struktural dan implisit berdasarkan method set.' }),
      lesson('generics', 'Generics secukupnya', 18, 'Kurangi duplikasi tanpa kehilangan kejelasan dan keamanan tipe.',
        ['Generics memungkinkan fungsi atau tipe bekerja dengan beberapa tipe data sambil tetap diperiksa compiler. Type parameter ditulis dalam kurung siku dan constraint membatasi operasi yang dapat dilakukan.',
          'Jangan mengubah setiap fungsi menjadi generic. Jika interface atau fungsi biasa sudah jelas, gunakan itu. Generics paling berguna untuk struktur data dan algoritma yang memang tidak bergantung pada tipe elemen.'],
        'package main\n\nimport "fmt"\n\nfunc pertama[T any](items []T) (T, bool) {\n\tif len(items) == 0 {\n\t\tvar zero T\n\t\treturn zero, false\n\t}\n\treturn items[0], true\n}\n\nfunc main() {\n\tnilai, ok := pertama([]string{"Go", "Rust"})\n\tfmt.Println(nilai, ok)\n}',
        'Go true',
        ['[T any] mendeklarasikan type parameter.', 'Constraint menentukan kemampuan tipe.', 'Gunakan generics hanya saat mengurangi duplikasi nyata.'],
        { question: 'Apa arti constraint any?', options: ['Tipe harus berupa interface kosong saat runtime', 'Semua tipe diperbolehkan', 'Tipe harus pointer'], answer: 1, explanation: 'any adalah alias interface{} dan sebagai constraint menerima semua tipe.' }),
      lesson('testing', 'Testing sebagai jaring pengaman', 24, 'Bangun kebiasaan menguji perilaku, termasuk kasus tepi dan kegagalan.',
        ['File test diakhiri _test.go dan fungsi diawali Test dengan parameter *testing.T. Table-driven test adalah idiom umum: daftar kasus memudahkan penambahan skenario tanpa menyalin seluruh kerangka test.',
          'Uji perilaku publik, bukan detail privat yang mudah berubah. Jalankan go test ./... untuk seluruh package dan go test -race ./... untuk mendeteksi data race pada jalur yang dieksekusi test.'],
        'package main\n\nimport "fmt"\n\nfunc total(harga []int) int {\n\tjumlah := 0\n\tfor _, h := range harga {\n\t\tjumlah += h\n\t}\n\treturn jumlah\n}\n\nfunc main() {\n\t// Dalam proyek nyata, pindahkan kasus ini ke fungsi TestTotal.\n\tkasus := []struct{ masukan []int; ingin int }{{[]int{5, 7}, 12}, {nil, 0}}\n\tfor _, k := range kasus {\n\t\tfmt.Println("Lulus:", total(k.masukan) == k.ingin)\n\t}\n}',
        'Lulus: true\nLulus: true',
        ['Nama file test berakhiran _test.go.', 'Table-driven test memudahkan variasi kasus.', 'Sertakan input kosong dan kondisi error.'],
        { question: 'Apa ciri table-driven test?', options: ['Test hanya untuk database', 'Daftar kasus diuji melalui satu kerangka', 'Semua test memakai map'], answer: 1, explanation: 'Sekumpulan struct kasus uji dijalankan dengan logika assertion yang sama.' }, 'praktik'),
      lesson('cli-project', 'Proyek: CLI catatan', 35, 'Satukan struct, slice, error, dan package menjadi aplikasi command line kecil.',
        ['Aplikasi CLI yang baik memisahkan parsing input dari logika domain. Fungsi main mengatur dependensi dan alur, sementara fungsi lain dapat diuji tanpa membaca terminal. Mulai dari satu perintah yang bekerja end-to-end sebelum menambah fitur.',
          'Pada latihan ini, daftar tugas disimpan di memori agar fokus pada model program. Pada proyek nyata kamu dapat menambahkan encoding/json untuk persistensi dan flag untuk argumen tanpa mengubah aturan bisnisnya.'],
        'package main\n\nimport "fmt"\n\ntype Tugas struct {\n\tNama   string\n\tSelesai bool\n}\n\nfunc main() {\n\ttugas := []Tugas{{Nama: "Belajar slice"}, {Nama: "Menulis test"}}\n\ttugas[0].Selesai = true\n\tfor _, t := range tugas {\n\t\tstatus := "belum"\n\t\tif t.Selesai { status = "selesai" }\n\t\tfmt.Printf("[%s] %s\\n", status, t.Nama)\n\t}\n}',
        '[selesai] Belajar slice\n[belum] Menulis test',
        ['Pisahkan logika domain dari input/output.', 'Modelkan data sebelum menambah fitur.', 'Bangun satu alur lengkap lebih dahulu.'],
        { question: 'Mengapa logika domain dipisahkan dari main?', options: ['Agar lebih banyak file', 'Agar mudah diuji dan digunakan ulang', 'Karena main tidak boleh memiliki struct'], answer: 1, explanation: 'Pemisahan mengurangi coupling dan memungkinkan test tanpa interaksi terminal.' }, 'praktik'),
    ],
  },
  {
    id: 'concurrency', number: '04', title: 'Concurrency', subtitle: 'Banyak pekerjaan, satu alur jelas', color: '#5e8797',
    description: 'Bangun mental model goroutine, channel, select, sinkronisasi, dan pembatalan dengan simulasi visual.',
    lessons: [
      lesson('goroutines', 'Goroutine: kerja bersamaan', 25, 'Jalankan pekerjaan secara concurrent dan pahami mengapa urutan hasil tidak dijamin.',
        ['Goroutine adalah fungsi yang berjalan secara concurrent dan dikelola runtime Go. Ia jauh lebih ringan daripada thread sistem operasi. Scheduler Go memetakan banyak goroutine ke sejumlah thread; kamu tidak perlu mengatur thread secara manual.',
          'Concurrency adalah struktur program untuk menangani banyak hal; parallelism adalah mengeksekusi beberapa hal pada saat bersamaan. Program dapat concurrent dengan satu CPU. main tidak menunggu goroutine lain secara otomatis, jadi koordinasi penyelesaian harus dirancang. Contoh di bawah memakai WaitGroup untuk menunggu kedua goroutine; detailnya kita bedah di lesson sync.'],
        'package main\n\nimport (\n\t"fmt"\n\t"sync"\n\t"time"\n)\n\nfunc kerja(wg *sync.WaitGroup) {\n\tdefer wg.Done()\n\ttime.Sleep(20 * time.Millisecond)\n}\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\twg.Add(2)\n\tgo kerja(&wg)\n\tgo kerja(&wg)\n\twg.Wait()\n\tfmt.Println("kedua goroutine selesai")\n\tfmt.Println("main selesai")\n}',
        'kedua goroutine selesai\nmain selesai',
        ['go memulai fungsi sebagai goroutine.', 'Urutan penyelesaian tidak dijamin.', 'Gunakan sinkronisasi, bukan sleep, pada program nyata.'],
        { question: 'Apa yang terjadi jika main selesai?', options: ['Semua goroutine dijamin selesai', 'Program berhenti meski goroutine lain belum selesai', 'main selalu menunggu satu menit'], answer: 1, explanation: 'Ketika main kembali, program berakhir. Gunakan WaitGroup atau channel untuk menunggu pekerjaan.' }),
      lesson('channels', 'Channel: aliran antar pekerja', 28, 'Kirim data dan koordinasi melalui channel, bukan berbagi memori tanpa aturan.',
        ['Channel adalah pipa bertipe yang menghubungkan goroutine. Operasi kirim dan terima memberi sinkronisasi sekaligus transfer data. Channel unbuffered membuat pengirim menunggu penerima; buffered memberi ruang terbatas sebelum pengirim memblokir.',
          'Pengirim yang bertanggung jawab menutup channel ketika tidak ada lagi data. close bukan cara memberi sinyal berhenti kepada pengirim. Penerima dapat memakai range hingga channel ditutup dan seluruh isi buffered telah dikonsumsi.'],
        'package main\n\nimport "fmt"\n\nfunc main() {\n\tpesan := make(chan string)\n\tgo func() {\n\t\tpesan <- "halo dari goroutine"\n\t}()\n\thasil := <-pesan\n\tfmt.Println(hasil)\n}',
        'halo dari goroutine',
        ['<- mengirim atau menerima sesuai posisi.', 'Unbuffered channel mempertemukan pengirim dan penerima.', 'Tutup channel dari sisi pengirim.'],
        { question: 'Kapan pengiriman ke channel unbuffered selesai?', options: ['Langsung selalu', 'Saat ada penerima yang siap', 'Setelah channel ditutup'], answer: 1, explanation: 'Unbuffered channel menyinkronkan pengirim dan penerima melalui rendezvous.' }),
      lesson('select', 'Select: responsif terhadap banyak kanal', 23, 'Tunggu beberapa operasi channel dan rancang timeout tanpa polling.',
        ['select menunggu beberapa komunikasi channel dan memilih salah satu case yang siap. Jika lebih dari satu siap, pilihan dilakukan pseudo-random. default membuat select non-blocking, tetapi jangan menggunakannya untuk busy loop.',
          'time.After berguna untuk timeout sederhana. Pada aplikasi jangka panjang, context lebih tepat untuk menyebarkan pembatalan. Selalu pikirkan siapa yang berhenti, siapa yang membersihkan resource, dan apa yang terjadi saat tidak ada case yang siap.'],
        'package main\n\nimport (\n\t"fmt"\n\t"time"\n)\n\nfunc main() {\n\tpesan := make(chan string)\n\tgo func() {\n\t\ttime.Sleep(10 * time.Millisecond)\n\t\tpesan <- "data tiba"\n\t}()\n\tselect {\n\tcase p := <-pesan:\n\t\tfmt.Println(p)\n\tcase <-time.After(time.Second):\n\t\tfmt.Println("timeout")\n\t}\n}',
        'data tiba',
        ['select memilih case komunikasi yang siap.', 'default membuat operasi non-blocking.', 'Timeout mencegah penantian tanpa batas.'],
        { question: 'Apa fungsi default dalam select?', options: ['Selalu dijalankan terakhir', 'Dijalankan jika tidak ada case yang siap', 'Menutup semua channel'], answer: 1, explanation: 'default mencegah select memblokir ketika semua case komunikasi belum siap.' }),
      lesson('sync', 'WaitGroup & mutex', 27, 'Koordinasikan penyelesaian dan lindungi state bersama dari data race.',
        ['sync.WaitGroup menunggu sekumpulan goroutine selesai. Tambahkan counter sebelum memulai goroutine, panggil Done saat selesai, dan Wait di koordinator. defer wg.Done() memastikan counter berkurang meski ada return lebih awal.',
          'Mutex melindungi critical section ketika beberapa goroutine mengakses state yang sama. Jaga critical section sekecil mungkin dan jangan menyalin mutex setelah digunakan. Race detector adalah alat penting, tetapi hanya menemukan race pada jalur yang benar-benar dijalankan.'],
        'package main\n\nimport (\n\t"fmt"\n\t"sync"\n)\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tvar mu sync.Mutex\n\ttotal := 0\n\tfor i := 0; i < 3; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tmu.Lock()\n\t\t\ttotal++\n\t\t\tmu.Unlock()\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println("Total:", total)\n}',
        'Total: 3',
        ['WaitGroup menunggu pekerjaan selesai.', 'Mutex memberi akses eksklusif ke critical section.', 'go test -race membantu menemukan data race.'],
        { question: 'Mengapa total++ dilindungi mutex?', options: ['Agar goroutine lebih cepat', 'Karena operasi baca-modifikasi-tulis dapat berbenturan', 'Agar channel tidak penuh'], answer: 1, explanation: 'total++ bukan satu operasi atomik; akses bersamaan tanpa perlindungan menyebabkan data race.' }),
      lesson('context', 'Context & pembatalan', 25, 'Hentikan pekerjaan dengan sopan saat request berakhir atau deadline tercapai.',
        ['context.Context membawa deadline, sinyal pembatalan, dan nilai lingkup request. Operasi yang memblokir harus memperhatikan ctx.Done() agar tidak meninggalkan goroutine bocor ketika pemanggil sudah tidak membutuhkan hasil.',
          'Teruskan context sebagai parameter pertama; jangan simpan di struct. Gunakan context.WithTimeout pada batas operasi dan selalu panggil cancel untuk melepaskan resource. Context bukan tempat menyimpan parameter umum.'],
        'package main\n\nimport (\n\t"context"\n\t"fmt"\n\t"time"\n)\n\nfunc main() {\n\tctx, cancel := context.WithTimeout(context.Background(), 15*time.Millisecond)\n\tdefer cancel()\n\tselect {\n\tcase <-time.After(50 * time.Millisecond):\n\t\tfmt.Println("selesai")\n\tcase <-ctx.Done():\n\t\tfmt.Println("dibatalkan:", ctx.Err())\n\t}\n}',
        'dibatalkan: context deadline exceeded',
        ['Context menyebarkan sinyal pembatalan.', 'Selalu defer cancel.', 'Pilih antara hasil dan ctx.Done() saat menunggu.'],
        { question: 'Mengapa ctx.Done() perlu dipantau?', options: ['Agar pekerjaan dapat berhenti ketika dibatalkan', 'Untuk menambah kapasitas channel', 'Untuk membuat context global'], answer: 0, explanation: 'Pemantauan Done mencegah pekerjaan dan resource tetap hidup setelah hasil tidak diperlukan.' }),
    ],
  },
  {
    id: 'web', number: '05', title: 'Aplikasi web & data', subtitle: 'Layani pengguna sungguhan', color: '#9b6d70',
    description: 'Bangun HTTP server, middleware, JSON API, akses database, dan REST service dengan pustaka standar Go.',
    lessons: [
      lesson('http-server', 'HTTP server pertama', 24, 'Pahami request, response, handler, dan siklus hidup sebuah permintaan.',
        ['net/http menyediakan server production-ready dengan API yang ringkas. Handler menerima ResponseWriter untuk menulis respons dan *Request yang berisi method, path, header, body, serta context request.',
          'Pisahkan pembuatan route dari ListenAndServe agar server mudah diuji dengan httptest. Tulis header status sebelum body dan selalu batasi ukuran input yang berasal dari jaringan.'],
        'package main\n\nimport (\n\t"fmt"\n\t"net/http"\n)\n\nfunc main() {\n\t// Contoh inti handler; server tidak dijalankan di playground.\n\thandler := func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Fprintf(w, "Halo dari %s", r.URL.Path)\n\t}\n\tfmt.Println("Handler siap:", handler != nil)\n\t// http.ListenAndServe(":8080", http.HandlerFunc(handler))\n}',
        'Handler siap: true',
        ['Handler memproses request dan menulis response.', 'Route sebaiknya dapat diuji terpisah.', 'Gunakan context request untuk pembatalan.'],
        { question: 'Apa peran http.ResponseWriter?', options: ['Membaca body request', 'Menulis header dan body respons', 'Menyimpan database'], answer: 1, explanation: 'ResponseWriter adalah interface untuk membangun respons HTTP.' }),
      lesson('middleware', 'Routing & middleware', 25, 'Susun route dan lapisan cross-cutting tanpa mengaburkan alur request.',
        ['ServeMux modern mendukung pola method dan path parameter seperti GET /users/{id}. Middleware adalah fungsi yang membungkus handler untuk logging, autentikasi, recovery, atau header umum.',
          'Urutan middleware menentukan alur. Logging di lapisan luar dapat mengamati seluruh request, sementara autentikasi hanya dipasang pada route yang membutuhkan. Hindari menyimpan state request di variabel global; gunakan parameter dan context secara bijak.'],
        'package main\n\nimport (\n\t"fmt"\n\t"net/http"\n)\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc("GET /halo/{nama}", func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Fprint(w, "Halo, "+r.PathValue("nama"))\n\t})\n\treq, _ := http.NewRequest("GET", "/halo/Rani", nil)\n\t_, pattern := mux.Handler(req)\n\tfmt.Println("Route cocok:", pattern != "")\n}',
        'Route cocok: true',
        ['Pola route dapat mencakup HTTP method.', 'r.PathValue membaca path parameter.', 'Middleware membungkus handler.'],
        { question: 'Apa bentuk umum middleware HTTP?', options: ['func(http.Handler) http.Handler', 'func(error) string', 'func() chan Request'], answer: 0, explanation: 'Middleware menerima handler berikutnya dan mengembalikan handler baru.' }),
      lesson('json-api', 'JSON tanpa tebakan', 22, 'Encode dan decode data dengan kontrak field yang eksplisit.',
        ['encoding/json menerjemahkan struct menjadi JSON berdasarkan field yang diekspor dan struct tag. Gunakan json.NewEncoder untuk respons dan json.NewDecoder dengan body yang dibatasi untuk request.',
          'Validasi tetap diperlukan setelah decode: tipe yang cocok tidak menjamin nilai masuk akal. Tolak field tidak dikenal bila kontrak API harus ketat dan pastikan hanya satu objek JSON yang diterima.'],
        'package main\n\nimport (\n\t"encoding/json"\n\t"fmt"\n)\n\ntype User struct {\n\tNama string `json:"nama"`\n\tAktif bool `json:"aktif"`\n}\n\nfunc main() {\n\tdata, _ := json.Marshal(User{Nama: "Rani", Aktif: true})\n\tfmt.Println(string(data))\n\tvar user User\n\t_ = json.Unmarshal(data, &user)\n\tfmt.Printf("%+v\\n", user)\n}',
        '{"nama":"Rani","aktif":true}\n{Nama:Rani Aktif:true}',
        ['Struct tag menentukan nama field JSON.', 'Hanya field exported yang diproses.', 'Decode dan validasi adalah dua langkah berbeda.'],
        { question: 'Mengapa field struct harus exported untuk JSON?', options: ['Agar encoding/json dapat mengaksesnya', 'Agar menjadi primary key', 'Agar otomatis divalidasi'], answer: 0, explanation: 'Package encoding/json hanya dapat membaca dan menulis field yang diekspor.' }),
      lesson('database', 'Database & transaksi', 30, 'Kelola koneksi, query aman, dan transaksi dengan database/sql.',
        ['sql.DB bukan satu koneksi, melainkan pool koneksi yang aman dipakai bersama goroutine. Buat sekali dan bagikan; jangan membuka pool baru pada setiap request. Gunakan placeholder query untuk mencegah SQL injection.',
          'Transaksi mengelompokkan perubahan yang harus berhasil atau gagal bersama. Gunakan QueryRowContext dan QueryContext agar pembatalan request diteruskan ke database. Selalu periksa error dari Rows dan tutup resource sesuai kontrak.'],
        'package main\n\nimport "fmt"\n\nfunc cariPengguna(id int) string {\n\t// Placeholder $1 atau ? bergantung pada driver database.\n\tquery := "SELECT nama FROM users WHERE id = $1"\n\tfmt.Println("Query:", query)\n\tfmt.Println("Parameter:", id)\n\treturn "Query aman dari concatenation input"\n}\n\nfunc main() { fmt.Println(cariPengguna(42)) }',
        'Query: SELECT nama FROM users WHERE id = $1\nParameter: 42\nQuery aman dari concatenation input',
        ['sql.DB mengelola pool koneksi.', 'Parameter query mencegah SQL injection.', 'Context menghubungkan pembatalan hingga database.'],
        { question: 'Apa yang direpresentasikan *sql.DB?', options: ['Satu koneksi yang harus dibuka per query', 'Pool koneksi database', 'Satu transaksi'], answer: 1, explanation: '*sql.DB adalah handle pool koneksi yang dirancang untuk digunakan bersama dan berumur panjang.' }),
      lesson('rest-project', 'Proyek: REST API', 40, 'Rancang endpoint, status code, validasi, dan error response yang konsisten.',
        ['REST API yang baik memiliki kontrak yang dapat diprediksi. Gunakan method dan status code secara tepat, format error yang konsisten, serta validasi di batas sistem. Handler mengorkestrasi request; aturan bisnis tetap berada di service yang dapat diuji.',
          'Mulai dari resource dan alur pengguna, bukan dari framework. Standard library Go sudah cukup untuk banyak layanan. Tambahkan dependensi hanya jika manfaatnya jelas dan kamu memahami trade-off operasionalnya.'],
        'package main\n\nimport (\n\t"encoding/json"\n\t"fmt"\n)\n\ntype Response struct {\n\tData any `json:"data,omitempty"`\n\tError string `json:"error,omitempty"`\n}\n\nfunc main() {\n\trespons := Response{Data: map[string]string{"status": "ok"}}\n\tbody, _ := json.MarshalIndent(respons, "", "  ")\n\tfmt.Println(string(body))\n}',
        '{\n  "data": {\n    "status": "ok"\n  }\n}',
        ['Status code adalah bagian kontrak API.', 'Handler mengorkestrasi, service memuat aturan bisnis.', 'Format respons harus konsisten.'],
        { question: 'Di mana aturan bisnis sebaiknya ditempatkan?', options: ['Di lapisan service yang dapat diuji', 'Di struct tag JSON', 'Di middleware logging'], answer: 0, explanation: 'Service memisahkan aturan bisnis dari transport HTTP sehingga lebih mudah diuji dan digunakan ulang.' }, 'praktik'),
    ],
  },
  {
    id: 'production', number: '06', title: 'Menuju production', subtitle: 'Andal, terukur, siap berkembang', color: '#a18b4e',
    description: 'Tutup perjalanan dengan arsitektur, observability, performa, deployment, dan proyek akhir yang utuh.',
    lessons: [
      lesson('project-layout', 'Struktur proyek yang bertumbuh', 20, 'Atur kode berdasarkan domain dan dependensi, bukan template yang berlebihan.',
        ['Tidak ada satu struktur wajib untuk semua proyek Go. Mulai sederhana: package main di cmd/nama-aplikasi dan package domain di root atau internal. Tambahkan lapisan ketika batas tanggung jawab benar-benar muncul.',
          'Arah dependensi lebih penting daripada jumlah folder. Domain tidak seharusnya bergantung pada HTTP atau database; adapter bergantung ke dalam. Hindari membuat abstraksi untuk kebutuhan yang belum ada.'],
        'package main\n\nimport "fmt"\n\ntype Catatan struct{ Judul string }\n\ntype CatatanService struct{}\n\nfunc (CatatanService) Buat(judul string) Catatan {\n\treturn Catatan{Judul: judul}\n}\n\nfunc main() {\n\tservice := CatatanService{}\n\tfmt.Printf("Domain: %+v\\n", service.Buat("Rilis v1"))\n}',
        'Domain: {Judul:Rilis v1}',
        ['Mulai dari struktur paling sederhana.', 'Domain tidak bergantung pada adapter.', 'internal membatasi import dari luar module.'],
        { question: 'Prinsip terpenting struktur proyek adalah…', options: ['Jumlah folder tetap', 'Arah dependensi dan tanggung jawab yang jelas', 'Semua file di package main'], answer: 1, explanation: 'Struktur yang baik menjaga batas dan arah dependensi, bukan sekadar mengikuti template.' }),
      lesson('observability', 'Logging, metrics & tracing', 24, 'Buat sistem dapat dijelaskan saat perilakunya tidak sesuai harapan.',
        ['Observability membantu menjawab pertanyaan baru tentang sistem tanpa menebak. Log terstruktur mencatat kejadian dengan konteks, metrics menunjukkan tren, dan trace menghubungkan langkah sebuah request lintas komponen.',
          'Gunakan request ID untuk menghubungkan sinyal, tetapi jangan mencatat password, token, atau data sensitif. Ukur latency, error rate, traffic, dan saturation sebagai titik awal. Instrumentasi harus membantu keputusan operasional.'],
        'package main\n\nimport (\n\t"log/slog"\n\t"os"\n)\n\nfunc main() {\n\tlogger := slog.New(slog.NewTextHandler(os.Stdout, nil))\n\tlogger.Info("request selesai", "method", "GET", "path", "/notes", "status", 200, "duration_ms", 18)\n}',
        'time=... level=INFO msg="request selesai" method=GET path=/notes status=200 duration_ms=18',
        ['Log terstruktur mudah dicari mesin.', 'Metrics menunjukkan pola dan tren.', 'Jangan mencatat rahasia atau data sensitif.'],
        { question: 'Sinyal apa yang menghubungkan tahapan satu request?', options: ['Trace', 'File go.mod', 'Garbage collector'], answer: 0, explanation: 'Trace dan span menggambarkan perjalanan serta durasi request melintasi komponen.' }),
      lesson('performance', 'Performa berdasarkan bukti', 26, 'Ukur dahulu, optimalkan bagian yang berdampak, dan verifikasi hasilnya.',
        ['Optimasi tanpa pengukuran sering memindahkan masalah atau mempersulit kode. Benchmark dengan testing.B memberi gambaran performa, sementara pprof membantu menemukan CPU, memori, dan blocking yang dominan.',
          'Perhatikan alokasi pada jalur panas, tetapi jangan mengorbankan kejelasan untuk perubahan mikro yang tidak berdampak. Bandingkan hasil dengan beban yang realistis dan ulangi pengukuran untuk mengurangi noise.'],
        `package main

import (
	"fmt"
	"strings"
)

func main() {
	var b strings.Builder
	for _, kata := range []string{"ukur", "optimalkan", "verifikasi"} {
		b.WriteString(kata)
		b.WriteByte(' ')
	}
	fmt.Println(strings.TrimSpace(b.String()))
}`,
        'ukur optimalkan verifikasi',
        ['Benchmark memberi data kinerja.', 'pprof menunjukkan sumber biaya.', 'Optimalkan bottleneck yang terbukti.'],
        { question: 'Langkah pertama optimasi performa?', options: ['Mengganti semua slice dengan pointer', 'Mengukur dan membuat profil', 'Menambah goroutine sebanyak mungkin'], answer: 1, explanation: 'Pengukuran mengidentifikasi bottleneck nyata dan menjadi baseline perbandingan.' }),
      lesson('deployment', 'Build & deploy dengan tenang', 25, 'Siapkan binary, konfigurasi, health check, dan shutdown yang aman.',
        ['Go dapat dikompilasi menjadi satu binary sehingga artefak deployment kecil dan sederhana. Simpan konfigurasi di environment, pisahkan rahasia dari image, dan sediakan endpoint readiness serta liveness sesuai kebutuhan platform.',
          'Graceful shutdown menghentikan penerimaan request baru lalu memberi waktu request aktif selesai. Gunakan signal.NotifyContext dan Server.Shutdown dengan timeout. Pastikan migrasi database dapat dimajukan (roll forward) dengan aman dan kompatibel selama rollout.'],
        'package main\n\nimport (\n\t"fmt"\n\t"os"\n)\n\nfunc main() {\n\tport := os.Getenv("PORT")\n\tif port == "" { port = "8080" }\n\tfmt.Println("Konfigurasi port:", port)\n\tfmt.Println("Build: CGO_ENABLED=0 go build ./cmd/server")\n}',
        'Konfigurasi port: 8080\nBuild: CGO_ENABLED=0 go build ./cmd/server',
        ['Binary Go menyederhanakan artefak deployment.', 'Konfigurasi dipisahkan dari kode.', 'Shutdown memberi request aktif waktu selesai.'],
        { question: 'Apa tujuan graceful shutdown?', options: ['Mematikan semua request seketika', 'Menyelesaikan request aktif sebelum berhenti', 'Menonaktifkan health check'], answer: 1, explanation: 'Server berhenti menerima koneksi baru dan menunggu pekerjaan aktif hingga selesai atau timeout.' }),
      lesson('capstone', 'Proyek akhir: layanan catatan', 60, 'Rancang dan bangun layanan Go lengkap—dari domain hingga deployment.',
        ['Proyek akhir menggabungkan seluruh kemampuan: model domain, HTTP API, penyimpanan, validasi, test, logging, context, dan deployment. Bangun secara vertikal: satu endpoint lengkap lebih bernilai daripada banyak lapisan kosong.',
          'Tuliskan kriteria selesai sebelum coding. Contohnya: pengguna dapat membuat dan membaca catatan, input invalid mendapat respons 400, test utama lulus, request memiliki timeout, dan server dapat berhenti dengan bersih. Dokumentasikan keputusan penting di README.'],
        'package main\n\nimport "fmt"\n\nfunc main() {\n\tchecklist := []string{"Domain & HTTP API", "Validasi & test", "Observability", "Graceful shutdown"}\n\tfor i, item := range checklist {\n\t\tfmt.Printf("%d. %s — siap dikerjakan\\n", i+1, item)\n\t}\n\tfmt.Println("Mulai kecil. Selesaikan end-to-end.")\n}',
        '1. Domain & HTTP API — siap dikerjakan\n2. Validasi & test — siap dikerjakan\n3. Observability — siap dikerjakan\n4. Graceful shutdown — siap dikerjakan\nMulai kecil. Selesaikan end-to-end.',
        ['Bangun satu slice vertikal yang lengkap.', 'Tentukan kriteria selesai yang dapat diuji.', 'Dokumentasikan cara menjalankan dan keputusan desain.'],
        { question: 'Pendekatan terbaik memulai capstone?', options: ['Membuat semua abstraksi sekaligus', 'Satu alur lengkap lalu diperluas', 'Menunggu semua library dipilih'], answer: 1, explanation: 'Vertical slice memberi umpan balik nyata dan memastikan seluruh lapisan bekerja bersama.' }, 'praktik'),
    ],
  },
];

export const allLessons = modules.flatMap((module) => module.lessons.map((item) => ({ ...item, moduleId: module.id, moduleTitle: module.title, moduleNumber: module.number })));

export function findLesson(id?: string) {
  return allLessons.find((item) => item.id === id) ?? allLessons[0];
}
