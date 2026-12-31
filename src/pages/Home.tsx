import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { ArrowRight, BookOpen, Braces, CheckCircle2, ChevronRight, Clock3, Code2, Compass, FlaskConical, Layers3, Lightbulb, MousePointer2, Play, Route, Sparkles } from 'lucide-react';
import HeroDiagram from '../components/HeroDiagram';
import { allLessons, modules } from '../data/curriculum';
import { useProgress } from '../lib/progress';

const steps = [
  { number: '01', icon: Lightbulb, title: 'Pahami konsepnya', text: 'Penjelasan jernih dengan analogi yang tepat—tanpa jargon yang tidak perlu.' },
  { number: '02', icon: MousePointer2, title: 'Lihat yang tak terlihat', text: 'Simulasi visual membantu kamu membangun mental model yang benar.' },
  { number: '03', icon: Code2, title: 'Tulis & jalankan', text: 'Ubah kode, jalankan, dan lihat hasilnya langsung. Rasa ingin tahu dianjurkan.' },
  { number: '04', icon: CheckCircle2, title: 'Uji pemahamanmu', text: 'Pertanyaan singkat dan umpan balik langsung memastikan kamu benar-benar paham.' },
];

export default function Home() {
  const { completed, lastLesson, minutes, streak } = useProgress();
  const current = allLessons.find((item) => item.id === lastLesson) ?? allLessons[0];
  const percent = Math.round((completed.length / allLessons.length) * 100);

  return (
    <>
      <section className="hero page-width">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> BELAJAR GO, DENGAN CARA YANG BERBEDA</div>
          <h1>Dari sekadar bisa,<br />menjadi <em>benar-benar paham.</em></h1>
          <p className="hero-description">Kuasai Go melalui penjelasan yang jernih, simulasi interaktif, dan praktik nyata. Satu konsep demi satu konsep, hingga semuanya masuk akal.</p>
          <div className="hero-actions"><Link to={completed.length ? `/belajar/${current.id}` : '/belajar/hello-go'} className="button button-primary button-large">{completed.length ? 'Lanjutkan belajar' : 'Mulai dari fondasi'}<ArrowRight size={19} /></Link><Link to="/kurikulum" className="text-link">Jelajahi kurikulum <ChevronRight size={17} /></Link><Link to="/kenapa-go" className="text-link">Kenapa Go? <ArrowRight size={16} /></Link></div>
          <div className="hero-meta"><span><BookOpen size={15} /> {allLessons.length} materi terstruktur</span><span><FlaskConical size={15} /> 5 lab interaktif</span><span><span className="tiny-check">✓</span> Gratis, tanpa daftar</span></div>
        </div>
        <HeroDiagram />
      </section>

      {completed.length > 0 && (
        <section className="resume-strip page-width">
          <div className="resume-icon"><Play size={20} fill="currentColor" /></div>
          <div className="resume-copy"><span className="eyebrow">TERAKHIR DIPELAJARI</span><strong>{current.title}</strong><small>Modul {current.moduleNumber} · {current.moduleTitle}</small></div>
          <div className="resume-stats"><span><strong>{completed.length}</strong> / {allLessons.length} materi</span><span><strong>{minutes}</strong> menit fokus</span><span><strong>{streak}</strong> hari beruntun</span></div>
          <div className="resume-progress"><div className="progress-label"><span>Progres belajar</span><strong>{percent}%</strong></div><div className="progress-track"><i style={{ width: `${percent}%` }} /></div></div>
          <Link to={`/belajar/${current.id}`} className="button button-primary">Lanjut <ArrowRight size={17} /></Link>
        </section>
      )}

      <section className="learning-flow section-space page-width">
        <div className="section-heading centered"><span className="eyebrow">BUKAN SEKADAR DIBACA. DIPELAJARI.</span><h2>Satu alur. Pemahaman yang utuh.</h2><p>Setiap materi dirancang untuk mengubah rasa bingung menjadi<br className="desktop-only" /> momen <em>“oh, ternyata begitu.”</em></p></div>
        <div className="flow-grid">{steps.map(({ number, icon: Icon, title, text }, index) => <article className="flow-step" key={number}><div className="flow-step-top"><span className="flow-icon"><Icon size={23} strokeWidth={1.6} /></span><span className="step-number">{number}</span></div><h3>{title}</h3><p>{text}</p>{index < steps.length - 1 && <span className="flow-arrow">→</span>}</article>)}</div>
      </section>

      <section className="curriculum-preview section-space">
        <div className="page-width">
          <div className="section-heading split-heading"><div><span className="eyebrow">PETA PERJALANANMU</span><h2>Dasar yang kuat.<br />Kemampuan yang nyata.</h2></div><div><p>Tidak melompat-lompat. Setiap modul membangun<br className="desktop-only" /> pemahaman dari modul sebelumnya.</p><Link to="/kurikulum" className="text-link">Lihat kurikulum lengkap <ArrowRight size={17} /></Link></div></div>
          <div className="module-preview-grid">
            {modules.slice(0, 3).map((module) => {
              const done = module.lessons.filter((item) => completed.includes(item.id)).length;
              return <Link to={`/kurikulum#${module.id}`} className="module-preview-card" key={module.id} style={{ '--module-color': module.color } as CSSProperties}><div className="module-card-top"><span className="module-number">{module.number}</span><span className="module-duration"><Clock3 size={14} /> {module.lessons.reduce((sum, item) => sum + item.duration, 0)} menit</span></div><div className="module-illustration" aria-hidden="true">{module.number === '01' ? <Braces /> : module.number === '02' ? <Layers3 /> : <Route />}<span>{module.number === '01' ? 'func learn() {' : module.number === '02' ? 'type Knowledge struct {' : 'type Builder interface {'}</span><i>{module.number === '01' ? '  return understanding' : module.number === '02' ? '  Concepts []Concept' : '  Build() Solution'}</i><span>{'}'}</span></div><span className="module-subtitle">{module.subtitle}</span><h3>{module.title}</h3><p>{module.description}</p><div className="module-card-bottom"><span>{module.lessons.length} materi {done > 0 && `· ${done} selesai`}</span><span className="round-arrow"><ArrowRight size={18} /></span></div></Link>;
            })}
          </div>
          <div className="more-modules"><span>Selanjutnya</span>{modules.slice(3).map((module) => <Link key={module.id} to={`/kurikulum#${module.id}`}><i style={{ background: module.color }} />{module.title}<ChevronRight size={15} /></Link>)}</div>
        </div>
      </section>

      <section className="visual-learning section-space page-width">
        <div className="visual-learning-card">
          <div className="visual-learning-copy"><span className="eyebrow light">LAB VISUAL · JANGAN CUMA BAYANGKAN</span><h2>Konsep abstrak.<br /><em>Sekarang terlihat.</em></h2><p>Pointer, slice, dan concurrency jadi lebih mudah saat kamu bisa melihat apa yang terjadi di balik layar.</p><ul><li><CheckCircle2 size={18} /> Jalankan simulasi sesuai ritmemu</li><li><CheckCircle2 size={18} /> Amati perubahan memori dan aliran data</li><li><CheckCircle2 size={18} /> Hubungkan visual dengan kode Go</li></ul><Link to="/lab" className="button button-lime">Masuk ke lab visual <FlaskConical size={18} /></Link></div>
          <div className="memory-demo" aria-hidden="true"><div className="memory-demo-head"><span>MEMORY EXPLORER</span><span>slice.go</span></div><div className="memory-code"><span><i>01</i>{'numbers := []int{10, 20}'}</span><span className="highlight"><i>02</i>numbers = append(numbers, 30)</span><span><i>03</i>fmt.Println(numbers)</span></div><div className="memory-label"><span>SLICE HEADER</span><span>BACKING ARRAY</span></div><div className="memory-map"><div className="slice-header"><span>ptr <b>0xc000</b></span><span>len <b>3</b></span><span>cap <b>4</b></span></div><div className="memory-link"><i /><i /><i /></div><div className="array-cells"><span><b>10</b><small>[0]</small></span><span><b>20</b><small>[1]</small></span><span className="new-cell"><b>30</b><small>[2]</small></span><span className="empty-cell"><b>·</b><small>[3]</small></span></div></div><div className="memory-caption"><Sparkles size={15} /><span>append menambah elemen dan memperbarui slice header.</span></div></div>
        </div>
      </section>

      <section className="philosophy section-space page-width"><div className="philosophy-mark">“</div><blockquote>Go bukan tentang menulis kode yang terlihat pintar.<br />Ia tentang membuat hal kompleks terasa <em>sederhana.</em></blockquote><p>Itulah cara kami mengajar: jernih, praktis, dan selalu menjelaskan alasannya.</p><div className="philosophy-sign"><Compass size={21} /><span>Belajar dengan rasa ingin tahu. Bertumbuh dengan pemahaman.</span></div></section>

      <section className="final-cta page-width"><div><span className="eyebrow">BARIS PERTAMA DIMULAI DI SINI</span><h2>Satu langkah kecil hari ini.<br /><em>Fondasi untuk perjalanan jauh.</em></h2></div><div><p>Tidak perlu menunggu siap. Mulai dari program pertamamu,<br className="desktop-only" /> lalu biarkan rasa penasaran membawamu maju.</p><Link to="/belajar/hello-go" className="button button-primary button-large">Mulai belajar Go <ArrowRight size={19} /></Link></div></section>
    </>
  );
}
