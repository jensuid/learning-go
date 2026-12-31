import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Boxes, CheckCircle2, Cloud, Gauge, Globe,
  Layers3, Network, Package, Radio, Server, ShieldCheck, TerminalSquare, Wrench, XCircle, Zap,
} from 'lucide-react';
import { modules } from '../data/curriculum';

const reasons = [
  { icon: Network, title: 'Dirancang untuk layanan jaringan', text: 'HTTP, context, TLS, JSON, dan database/sql ada di pustaka standar. Go lahir untuk menangani server dan kode dalam skala besar.' },
  { icon: Zap, title: 'Concurrency yang jelas', text: 'Goroutine ringan dan channel memberi model yang mudah dipahami untuk request bersamaan, worker pool, timeout, dan pembatalan.' },
  { icon: Package, title: 'Deployment satu binary', text: 'go build menghasilkan binary statis. Tanpa runtime atau VM, cross-compile mudah, image container kecil, dan titik gagal lebih sedikit.' },
  { icon: Wrench, title: 'Tooling yang konsisten', text: 'gofmt, go test, go vet, race detector, pprof, dan go mod tersedia bawaan. Sedikit keputusan yang harus diperdebatkan tim.' },
  { icon: Gauge, title: 'Cepat dikompilasi, cukup cepat saat berjalan', text: 'Go bukan bahasa tercepat, tetapi performa jaringan dan memorinya baik. Build dan startup cepat membuat iterasi terasa ringan.' },
  { icon: BookOpen, title: 'Mudah dibaca dan dirawat', text: 'Sedikit kata kunci, error eksplisit, interface kecil, tanpa inheritance. Kode tetap bisa dipahami anggota tim baru dan bertahan lama.' },
  { icon: Cloud, title: 'Ekosistem cloud-native', text: 'Docker, Kubernetes, etcd, Prometheus, Terraform, Caddy, Traefik, NATS, CockroachDB, dan banyak tooling lain ditulis dengan Go.' },
];

const domains = [
  { icon: Server, title: 'Backend API & microservices', text: 'Throughput tinggi, I/O-bound, JSON/gRPC, autentikasi, antrean, dan layanan bisnis.', examples: 'API produk · payment service · notification service' },
  { icon: Cloud, title: 'Cloud-native infrastructure', text: 'Controller, operator, provisioner, dan automation yang mengelola banyak resource.', examples: 'Docker · Kubernetes · etcd · Terraform' },
  { icon: Globe, title: 'Proxy, gateway & network daemon', text: 'Menangani banyak koneksi bersamaan dengan TLS, routing, dan timeout yang presisi.', examples: 'Caddy · Traefik · DNS server · VPN' },
  { icon: TerminalSquare, title: 'CLI & developer tools', text: 'Startup cepat, cross-platform, dan satu binary tanpa runtime tambahan.', examples: 'kubectl · gh · Docker CLI · Hugo' },
  { icon: Layers3, title: 'Observability & data infrastructure', text: 'Streaming metrik/log, collector, dan layanan yang perlu menangani koneksi konkuren.', examples: 'Prometheus · Grafana backend · InfluxDB · NATS' },
  { icon: Boxes, title: 'Worker pool, antrean, crawler, ETL', text: 'Membatasi jumlah pekerja, mengumpulkan hasil, dan menghormati context.', examples: 'job runner · billing queue · media processor' },
  { icon: Radio, title: 'Edge, IoT & appliance', text: 'Footprint kecil, cross-compile ke ARM, dan deployment di perangkat terbatas.', examples: 'agent monitoring · edge gateway · network device' },
  { icon: ShieldCheck, title: 'Layanan yang butuh reliabilitas operasional', text: 'Butuh test, race detector, build cepat, deploy mudah, dan kode yang dapat diwariskan.', examples: 'fintech internal · booking · inventory' },
];

const goodFit = [
  'Layanan jaringan dengan banyak request I/O-bound.',
  'Tim yang butuh kode mudah dibaca dan build cepat.',
  'Produk yang harus mudah di-deploy dan dirawat bertahun-tahun.',
  'CLI, proxy, worker pool, API, observability, dan automation.',
  'Sistem yang ingin memakai standar library dan dependensi secukupnya.',
];

const notFit = [
  'Aplikasi desktop/mobile native yang kaya UI.',
  'Machine learning dan data science (ekosistem Python lebih lengkap).',
  'Frontend yang berjalan di browser.',
  'Game engine, grafis, atau komputasi numerik berat.',
  'Hard real-time/embedded yang tidak boleh bergantung pada GC.',
  'Prototipe yang menuntut fleksibilitas bahasa dinamis.',
];

const myths = [
  { myth: 'Go selalu lebih cepat dari bahasa lain.', fact: 'Bukan. Keunggulannya adalah kombinasi performa yang baik, build cepat, dan biaya operasional rendah. Untuk CPU-bound ekstrem, C++ atau Rust bisa lebih tepat.' },
  { myth: 'Goroutine berarti paralel tanpa batas.', fact: 'Concurrency bukan parallelism. Goroutine tetap membutuhkan batas, context, dan sinkronisasi; worker pool mencegah jumlah pekerja tumbuh tanpa kendali.' },
  { myth: 'Harus memakai framework agar profesional.', fact: 'net/http sudah cukup untuk banyak layanan. Framework boleh dipakai jika kebutuhannya nyata, bukan karena rasa takut menulis routing sendiri.' },
  { myth: 'Generics adalah tujuan belajar Go.', fact: 'Generics adalah alat. Interface kecil, komposisi, dan fungsi biasa sering lebih jelas. Pelajari setelah fondasi dan masalah nyata muncul.' },
];

export default function WhyGo() {
  const keyModules = modules.filter((module) => ['concurrency', 'web', 'production', 'proyek'].includes(module.id));

  return (
    <div className="why-page page-width">
      <section className="page-hero why-hero">
        <div>
          <span className="eyebrow">KEMBALI KE FONDASI</span>
          <h1>Kenapa Go?<br /><em>Bukan karena sedang tren.</em></h1>
          <p>Go bukan bahasa untuk segala hal. Ia dirancang untuk membangun layanan jaringan dan infrastruktur yang cepat dikembangkan, mudah dirawat, dan murah dioperasikan.</p>
          <div className="why-hero-actions">
            <Link to="/kurikulum" className="button button-primary">Lihat peta belajar <ArrowRight size={17} /></Link>
            <Link to="/proyek" className="text-link">Coba proyek nyata <ArrowRight size={16} /></Link>
          </div>
        </div>
        <aside className="why-brief" aria-label="Ringkasan Singkat">
          <span className="eyebrow">RINGKASAN 30 DETIK</span>
          <h2>Pilih Go ketika…</h2>
          <ul>
            <li><CheckCircle2 size={16} /> Banyak request dan pekerjaan bersamaan.</li>
            <li><CheckCircle2 size={16} /> Deploy harus sederhana dan stabil.</li>
            <li><CheckCircle2 size={16} /> Tim butuh kode yang mudah dibaca.</li>
            <li><CheckCircle2 size={16} /> Kamu membangun API, CLI, proxy, atau worker.</li>
          </ul>
        </aside>
      </section>

      <section className="why-section">
        <div className="section-heading">
          <span className="eyebrow">ALASAN TEKNIS & PRAKTIS</span>
          <h2>Tujuh alasan Go terasa <em>sederhana dan cukup.</em></h2>
          <p>Kesederhanaan bukan berarti kurang mampu. Go mengurangi pilihan yang tidak perlu agar tim bisa fokus pada masalah dan operasi.</p>
        </div>
        <div className="why-reasons">
          {reasons.map(({ icon: Icon, title, text }) => (
            <article className="why-reason" key={title}>
              <span className="why-icon"><Icon size={22} strokeWidth={1.6} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="why-section why-domains-section">
        <div className="section-heading split-heading">
          <div>
            <span className="eyebrow">PETA DOMAIN</span>
            <h2>Di mana Go benar-benar <em>bersinar?</em></h2>
          </div>
          <div><p>Kekuatan Go paling terasa ketika sistem harus melayani banyak koneksi, berjalan lama, dan dioperasikan oleh tim kecil.</p></div>
        </div>
        <div className="why-domains">
          {domains.map(({ icon: Icon, title, text, examples }) => (
            <article className="why-domain" key={title}>
              <div className="why-domain-icon"><Icon size={22} strokeWidth={1.6} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <small>{examples}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="why-section">
        <div className="section-heading">
          <span className="eyebrow">MATRIKS KEPUTUSAN</span>
          <h2>Pakai Go kalau… <em>atau pilih lain jika…</em></h2>
        </div>
        <div className="why-decision">
          <article className="why-fit why-fit-yes">
            <div className="why-fit-head"><CheckCircle2 size={22} /><h3>Pilih Go</h3></div>
            <ul>{goodFit.map((item) => <li key={item}><CheckCircle2 size={16} /> {item}</li>)}</ul>
          </article>
          <article className="why-fit why-fit-no">
            <div className="why-fit-head"><XCircle size={22} /><h3>Pertimbangkan bahasa lain</h3></div>
            <ul>{notFit.map((item) => <li key={item}><XCircle size={16} /> {item}</li>)}</ul>
          </article>
        </div>
      </section>

      <section className="why-section why-myths-section">
        <div className="section-heading">
          <span className="eyebrow">YANG PERLU DILURUSKAN</span>
          <h2>Empat mitos yang <em>mengaburkan penilaian.</em></h2>
        </div>
        <div className="why-myths">
          {myths.map((item) => (
            <article className="why-myth" key={item.myth}>
              <span className="why-myth-label">MITOS</span>
              <h3>{item.myth}</h3>
              <span className="why-fact-label">KENYATAAN</span>
              <p>{item.fact}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="why-section why-map-section">
        <div className="why-map">
          <div>
            <span className="eyebrow">DI RUANGGO</span>
            <h2>Fokus pada yang paling bernilai.</h2>
            <p>Kekuatan Go paling terasa di concurrency, layanan web, dan production. Fondasi bahasa tetap penting, tetapi habiskan energi terbesar di bagian ini.</p>
            <Link to="/belajar/hello-go" className="button button-primary">Mulai dari fondasi <ArrowRight size={17} /></Link>
          </div>
          <div className="why-modules">
            {keyModules.map((module) => (
              <Link key={module.id} to={`/kurikulum#${module.id}`} className="why-module">
                <span className="module-number">{module.number}</span>
                <span><strong>{module.title}</strong><small>{module.description}</small></span>
                <ArrowRight size={17} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
