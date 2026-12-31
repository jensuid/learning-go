import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ChevronRight, FlaskConical, Home, Menu, Search, X } from 'lucide-react';
import Logo from './Logo';
import { allLessons, modules } from '../data/curriculum';
import { useProgress } from '../lib/progress';

const navItems = [
  { to: '/', label: 'Beranda', icon: Home },
  { to: '/kurikulum', label: 'Kurikulum', icon: BookOpen },
  { to: '/playground', label: 'Playground', icon: FlaskConical },
];

export default function Layout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { completed } = useProgress();
  const isLesson = location.pathname.startsWith('/belajar/');

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
      if (event.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const results = query.trim().length > 0
    ? allLessons.filter((lesson) => `${lesson.title} ${lesson.description} ${lesson.moduleTitle}`.toLowerCase().includes(query.toLowerCase())).slice(0, 7)
    : allLessons.slice(0, 5);

  return (
    <div className={isLesson ? 'app-shell lesson-shell' : 'app-shell'}>
      <a href="#main-content" className="skip-link">Lewati ke konten</a>
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navigasi utama">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                <Icon size={17} /><span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Cari materi">
              <Search size={17} /><span>Cari materi...</span><kbd>⌘ K</kbd>
            </button>
            <Link to={`/belajar/${allLessons.find((item) => !completed.includes(item.id))?.id ?? 'hello-go'}`} className="button button-small button-primary header-cta">
              Lanjut belajar <ArrowRight size={16} />
            </Link>
            <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content"><Outlet /></main>

      {!isLesson && (
        <footer className="site-footer">
          <div className="footer-top">
            <div className="footer-intro"><Logo /><p>Ruang tenang untuk memahami Go.<br />Dari baris pertama hingga siap production.</p></div>
            <div className="footer-links"><span>Belajar</span><Link to="/kurikulum">Kurikulum</Link><Link to="/playground">Playground</Link><Link to="/lab">Lab visual</Link></div>
            <div className="footer-links"><span>Referensi</span><a href="https://go.dev/doc/" target="_blank" rel="noreferrer">Dokumentasi Go ↗</a><a href="https://go.dev/doc/effective_go" target="_blank" rel="noreferrer">Effective Go ↗</a><a href="https://go.dev/ref/spec" target="_blank" rel="noreferrer">Language spec ↗</a></div>
            <div className="footer-note"><span className="eyebrow">PRINSIP KAMI</span><p>Paham alasannya.<br />Bukan sekadar menirunya.</p></div>
          </div>
          <div className="footer-bottom"><span>© 2026 RuangGo. Dibuat untuk pembelajar yang penasaran.</span><span className="footer-status"><i /> Belajar pelan, paham lebih dalam.</span></div>
        </footer>
      )}

      {searchOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
          <section className="search-modal" role="dialog" aria-modal="true" aria-label="Pencarian materi">
            <div className="search-input-wrap"><Search size={21} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari slice, goroutine, HTTP..." aria-label="Kata kunci" /><button className="icon-button" onClick={() => setSearchOpen(false)}><X size={19} /></button></div>
            <div className="search-results">
              <span className="search-caption">{query ? `${results.length} materi ditemukan` : 'MULAI MENJELAJAH'}</span>
              {results.map((lesson) => (
                <button key={lesson.id} className="search-result" onClick={() => navigate(`/belajar/${lesson.id}`)}>
                  <span className="search-result-icon">{completed.includes(lesson.id) ? <Check size={17} /> : <BookOpen size={17} />}</span>
                  <span><strong>{lesson.title}</strong><small>Modul {lesson.moduleNumber} · {lesson.moduleTitle}</small></span><ChevronRight size={17} />
                </button>
              ))}
              {results.length === 0 && <div className="empty-search"><Search size={28} /><p>Belum menemukan materi itu.</p><span>Coba kata kunci yang lebih sederhana.</span></div>}
            </div>
            <div className="search-footer"><span><kbd>↵</kbd> buka materi</span><span><kbd>esc</kbd> tutup</span><span>{modules.length} modul · {allLessons.length} materi</span></div>
          </section>
        </div>
      )}
    </div>
  );
}
