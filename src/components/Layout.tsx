import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ChevronRight, ClipboardCheck, FlaskConical, Home, Menu, Search, X } from 'lucide-react';
import Logo from './Logo';
import { allLessons, modules } from '../data/curriculum';
import { useProgress } from '../lib/progress';

const navItems = [
  { to: '/', label: 'Beranda', icon: Home },
  { to: '/kurikulum', label: 'Kurikulum', icon: BookOpen },
  { to: '/asesmen', label: 'Asesmen', icon: ClipboardCheck },
  { to: '/playground', label: 'Playground', icon: FlaskConical },
];

export default function Layout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeResult, setActiveResult] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const searchModalRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { completed } = useProgress();
  const isLesson = location.pathname.startsWith('/belajar/');

  const closeSearch = () => {
    setSearchOpen(false);
    window.requestAnimationFrame(() => searchTriggerRef.current?.focus());
  };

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
      if (event.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    setActiveResult(0);
    const background = [document.querySelector('.site-header'), document.querySelector('#main-content'), document.querySelector('.site-footer')]
      .filter((element): element is HTMLElement => element instanceof HTMLElement);
    background.forEach((element) => { element.inert = true; });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = window.requestAnimationFrame(() => searchInputRef.current?.focus());
    return () => {
      window.cancelAnimationFrame(frame);
      background.forEach((element) => { element.inert = false; });
      document.body.style.overflow = previousOverflow;
    };
  }, [searchOpen]);

  useEffect(() => {
    setActiveResult(0);
  }, [query]);

  const results = query.trim().length > 0
    ? allLessons.filter((lesson) => `${lesson.title} ${lesson.description} ${lesson.moduleTitle}`.toLowerCase().includes(query.toLowerCase())).slice(0, 7)
    : allLessons.slice(0, 5);

  const openResult = (id: string) => {
    setSearchOpen(false);
    navigate(`/belajar/${id}`);
  };

  const handleSearchInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveResult((current) => Math.min(current + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveResult((current) => Math.max(current - 1, 0));
    } else if (event.key === 'Enter' && results[activeResult]) {
      event.preventDefault();
      openResult(results[activeResult].id);
    }
  };

  const handleModalKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab') return;
    const modal = searchModalRef.current;
    if (!modal) return;
    const focusable = Array.from(modal.querySelectorAll<HTMLElement>('button, input, a[href], [tabindex]:not([tabindex="-1"])'))
      .filter((element) => !element.hasAttribute('disabled'));
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className={isLesson ? 'app-shell lesson-shell' : 'app-shell'}>
      <a href="#main-content" className="skip-link">Lewati ke konten</a>
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav id="main-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navigasi utama">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                <Icon size={17} /><span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button ref={searchTriggerRef} className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Cari materi" aria-haspopup="dialog">
              <Search size={17} /><span>Cari materi...</span><kbd>⌘ K</kbd>
            </button>
            <Link to={`/belajar/${allLessons.find((item) => !completed.includes(item.id))?.id ?? 'hello-go'}`} className="button button-small button-primary header-cta">
              Lanjut belajar <ArrowRight size={16} />
            </Link>
            <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={menuOpen} aria-controls="main-navigation">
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
            <div className="footer-links"><span>Belajar</span><Link to="/kurikulum">Kurikulum</Link><Link to="/asesmen">Asesmen</Link><Link to="/playground">Playground</Link><Link to="/lab">Lab visual</Link></div>
            <div className="footer-links"><span>Referensi</span><a href="https://go.dev/doc/" target="_blank" rel="noreferrer">Dokumentasi Go ↗</a><a href="https://go.dev/doc/effective_go" target="_blank" rel="noreferrer">Effective Go ↗</a><a href="https://go.dev/ref/spec" target="_blank" rel="noreferrer">Language spec ↗</a></div>
            <div className="footer-note"><span className="eyebrow">PRINSIP KAMI</span><p>Paham alasannya.<br />Bukan sekadar menirunya.</p></div>
          </div>
          <div className="footer-bottom"><span>© 2026 RuangGo. Dibuat untuk pembelajar yang penasaran.</span><span className="footer-status"><i /> Belajar pelan, paham lebih dalam.</span></div>
        </footer>
      )}

      {searchOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeSearch(); }}>
          <section ref={searchModalRef} className="search-modal" role="dialog" aria-modal="true" aria-label="Pencarian materi" onKeyDown={handleModalKeyDown}>
            <div className="search-input-wrap"><Search size={21} /><input ref={searchInputRef} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={handleSearchInputKeyDown} placeholder="Cari slice, goroutine, HTTP..." aria-label="Kata kunci" aria-controls="search-results" aria-autocomplete="list" aria-activedescendant={results[activeResult] ? `search-result-${results[activeResult].id}` : undefined} /><button className="icon-button" onClick={closeSearch} aria-label="Tutup pencarian"><X size={19} /></button></div>
            <div className="search-results" id="search-results" role="listbox" aria-label="Hasil pencarian">
              <span className="search-caption" role="status" aria-live="polite">{query ? `${results.length} materi ditemukan` : 'MULAI MENJELAJAH'}</span>
              {results.map((lesson, index) => (
                <button key={lesson.id} id={`search-result-${lesson.id}`} role="option" aria-selected={activeResult === index} className={`search-result ${activeResult === index ? 'active' : ''}`} onMouseEnter={() => setActiveResult(index)} onClick={() => openResult(lesson.id)}>
                  <span className="search-result-icon">{completed.includes(lesson.id) ? <Check size={17} /> : <BookOpen size={17} />}</span>
                  <span><strong>{lesson.title}</strong><small>Modul {lesson.moduleNumber} · {lesson.moduleTitle}</small></span><ChevronRight size={17} />
                </button>
              ))}
              {results.length === 0 && <div className="empty-search"><Search size={28} /><p>Belum menemukan materi itu.</p><span>Coba kata kunci yang lebih sederhana.</span></div>}
            </div>
            <div className="search-footer"><span><kbd>↑↓</kbd> pilih</span><span><kbd>↵</kbd> buka</span><span><kbd>esc</kbd> tutup</span><span>{modules.length} modul · {allLessons.length} materi</span></div>
          </section>
        </div>
      )}
    </div>
  );
}
