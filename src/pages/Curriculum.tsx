import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, CheckCircle2, ChevronDown, Clock3, Code2, FlaskConical, HelpCircle, LockKeyhole, Play } from 'lucide-react';
import { allLessons, modules } from '../data/curriculum';
import { useProgress } from '../lib/progress';

export default function Curriculum() {
  const { completed } = useProgress();
  const location = useLocation();
  const [open, setOpen] = useState<string[]>(modules.map((module) => module.id));
  const [filter, setFilter] = useState<'semua' | 'belum' | 'selesai'>('semua');
  const totalMinutes = allLessons.reduce((sum, item) => sum + item.duration, 0);

  useEffect(() => {
    if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }, [location.hash]);

  return (
    <div className="curriculum-page page-width">
      <section className="page-hero curriculum-hero"><div><span className="eyebrow">KURIKULUM YANG SISTEMATIS</span><h1>Satu peta. <em>Perjalanan yang jelas.</em></h1><p>Dari sintaks pertama hingga layanan yang siap production. Pelajari secara berurutan atau pilih topik yang kamu butuhkan.</p></div><div className="curriculum-summary"><div><strong>6</strong><span>modul bertahap</span></div><div><strong>30</strong><span>materi & latihan</span></div><div><strong>{Math.round(totalMinutes / 60)}<small>j</small></strong><span>waktu belajar</span></div></div></section>
      <div className="curriculum-toolbar"><div className="filter-tabs" aria-label="Filter materi">{(['semua', 'belum', 'selesai'] as const).map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item === 'semua' ? 'Semua materi' : item === 'belum' ? 'Belum selesai' : 'Sudah selesai'}{item === 'selesai' && <span>{completed.length}</span>}</button>)}</div><span className="curriculum-progress"><CheckCircle2 size={17} /> {completed.length} dari {allLessons.length} selesai</span></div>
      <div className="curriculum-layout">
        <div className="module-list">
          {modules.map((module) => {
            const moduleDone = module.lessons.filter((item) => completed.includes(item.id)).length;
            const visibleLessons = module.lessons.filter((item) => filter === 'semua' || (filter === 'selesai' ? completed.includes(item.id) : !completed.includes(item.id)));
            const isOpen = open.includes(module.id);
            return (
              <section className="curriculum-module" id={module.id} key={module.id} style={{ '--module-color': module.color } as CSSProperties}>
                <button className="curriculum-module-head" onClick={() => setOpen((items) => isOpen ? items.filter((id) => id !== module.id) : [...items, module.id])} aria-expanded={isOpen}>
                  <span className="curriculum-module-number">{module.number}</span><span className="curriculum-module-title"><small>{module.subtitle}</small><strong>{module.title}</strong><p>{module.description}</p></span><span className="curriculum-module-meta"><span>{moduleDone}/{module.lessons.length} selesai</span><div className="progress-track"><i style={{ width: `${(moduleDone / module.lessons.length) * 100}%` }} /></div></span><ChevronDown className={isOpen ? 'rotated' : ''} size={20} />
                </button>
                {isOpen && <div className="curriculum-lessons">{visibleLessons.map((item) => <Link to={`/belajar/${item.id}`} className={`curriculum-lesson ${completed.includes(item.id) ? 'completed' : ''}`} key={item.id}><span className="lesson-state">{completed.includes(item.id) ? <Check size={16} /> : item.type === 'praktik' ? <Code2 size={17} /> : item.type === 'kuis' ? <HelpCircle size={17} /> : <BookOpen size={17} />}</span><span className="lesson-list-copy"><strong>{item.title}</strong><small>{item.description}</small></span><span className="lesson-list-meta"><span>{item.type}</span><small><Clock3 size={13} /> {item.duration} menit</small></span><span className="lesson-open"><Play size={15} fill="currentColor" /></span></Link>)}{visibleLessons.length === 0 && <div className="module-empty">Tidak ada materi pada filter ini.</div>}</div>}
              </section>
            );
          })}
        </div>
        <aside className="curriculum-aside"><div className="aside-card"><span className="aside-icon"><FlaskConical size={23} /></span><h3>Lebih suka belajar<br />dengan mencoba?</h3><p>Masuk ke lab visual dan lihat konsep Go bekerja secara langsung.</p><Link to="/lab" className="text-link">Buka lab visual <ArrowRight size={16} /></Link></div><div className="aside-note"><LockKeyhole size={18} /><div><strong>Progres tersimpan otomatis</strong><p>Semua progres tersimpan aman di browser ini. Tidak perlu membuat akun.</p></div></div></aside>
      </div>
    </div>
  );
}
