import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ChevronRight, ClipboardCheck, FlaskConical, Folder, Home, Menu, Moon, Search, SlidersHorizontal, Sun, X } from 'lucide-react';
import Logo from './Logo';
import { allLessons, modules } from '../data/curriculum';
import { useProgress } from '../lib/progress';

const navItems = [
  { to: '/', label: 'Beranda', icon: Home },
  { to: '/kurikulum', label: 'Kurikulum', icon: BookOpen },
  { to: '/asesmen', label: 'Asesmen', icon: ClipboardCheck },
  { to: '/proyek', label: 'Proyek', icon: Folder },
  { to: '/playground', label: 'Playground', icon: FlaskConical },
];

export default function Layout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeResult, setActiveResult] = useState(0);
  const [displayOpen, setDisplayOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('ruanggo-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch { /* abaikan */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [fontSize, setFontSize] = useState<'small' | 'normal' | 'large'>(() => {
    try {
      const saved = localStorage.getItem('ruanggo-font');
      if (saved === 'small' || saved === 'normal' || saved === 'large') return saved;
    } catch { /* abaikan */ }
    return 'normal';
  });
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const searchModalRef = useRef<HTMLElement>(null);
  const displayRef = useRef<HTMLDivElement>(null);
  const displayTriggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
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
    setDisplayOpen(false);
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
      if (event.key === 'Escape' && searchOpen) closeSearch();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [searchOpen]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('ruanggo-theme', theme); } catch { /* abaikan */ }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.font = fontSize;
    try { localStorage.setItem('ruanggo-font', fontSize); } catch { /* abaikan */ }
  }, [fontSize]);

  useEffect(() => {
    if (!displayOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (!displayRef.current?.contains(event.target as Node)) setDisplayOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDisplayOpen(false);
        displayTriggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [displayOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !menuButtonRef.current?.contains(target)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    const frame = window.requestAnimationFrame(() => menuRef.current?.querySelector<HTMLElement>('.nav-link')?.focus());
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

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

  const pageEntries = [
    { id: 'page-kenapa-go', title: 'Kenapa Go?', description: 'Alasan memilih Go, peta domain kekuatan, matriks keputusan, dan mitos.', meta: 'Halaman · Fondasi', path: '/kenapa-go', keywords: 'kenapa go domain keputusan mitos cloud backend cli' },
    { id: 'page-proyek', title: 'Proyek starter multi-file', description: 'Catatan in-memory, Catatan + SQLite, Worker Pool, ZIP, dan checklist.', meta: 'Halaman · Praktik', path: '/proyek', keywords: 'proyek starter multi file catatan sqlite worker pool zip checklist' },
    { id: 'page-asesmen', title: 'Asesmen per modul', description: '70 soal dengan opsi diacak, skor, pembahasan, review soal salah, dan jadwal pengulangan.', meta: 'Halaman · Asesmen', path: '/asesmen', keywords: 'asesmen ujian kuis soal skor review spaced repetition' },
    { id: 'page-lab', title: 'Lab visual', description: 'Simulasi slice, pointer, goroutine, channel, dan HTTP request.', meta: 'Halaman · Visual', path: '/lab', keywords: 'lab visual simulasi slice pointer goroutine channel http' },
    { id: 'page-playground', title: 'Playground Go', description: 'Editor dan eksekusi kode Go langsung di browser.', meta: 'Halaman · Praktik', path: '/playground', keywords: 'playground editor kode jalankan go' },
    { id: 'page-kurikulum', title: 'Kurikulum', description: 'Peta belajar 7 modul dan 42 materi terstruktur.', meta: 'Halaman · Belajar', path: '/kurikulum', keywords: 'kurikulum modul materi peta belajar' },
  ];
  const normalizedQuery = query.trim().toLowerCase();
  const lessonEntries = allLessons.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    description: lesson.description,
    meta: `Modul ${lesson.moduleNumber} · ${lesson.moduleTitle}`,
    path: `/belajar/${lesson.id}`,
    completed: completed.includes(lesson.id),
    kind: 'lesson' as const,
    haystack: `${lesson.title} ${lesson.description} ${lesson.moduleTitle} ${lesson.keyPoints.join(' ')} ${lesson.content.join(' ')}`.toLowerCase(),
  }));
  const pageSearchEntries = pageEntries.map((entry) => ({
    ...entry,
    completed: false,
    kind: 'page' as const,
    haystack: `${entry.title} ${entry.description} ${entry.keywords}`.toLowerCase(),
  }));
  const results = normalizedQuery.length > 0
    ? [...lessonEntries, ...pageSearchEntries].filter((entry) => entry.haystack.includes(normalizedQuery)).slice(0, 7)
    : lessonEntries.slice(0, 5);

  const openResult = (path: string) => {
    setSearchOpen(false);
    navigate(path);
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
      openResult(results[activeResult].path);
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
          <nav ref={menuRef} id="main-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navigasi utama">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                <Icon size={17} /><span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button ref={searchTriggerRef} className="search-trigger" onClick={() => setSearchOpen(true)} aria-haspopup="dialog">
              <Search size={17} /><span>Cari materi...</span><kbd>⌘ K</kbd>
            </button>
            <div className="display-settings" ref={displayRef}>
              <button ref={displayTriggerRef} className="icon-button" onClick={() => setDisplayOpen((open) => !open)} aria-label="Pengaturan tampilan" aria-expanded={displayOpen} aria-controls="display-panel">
                <SlidersHorizontal size={18} />
              </button>
              {displayOpen && (
                <div className="display-panel" id="display-panel" role="group" aria-label="Pengaturan tampilan">
                  <span className="display-panel-title">PENGATURAN TAMPILAN</span>
                  <div className="display-row">
                    <span>Tema</span>
                    <div className="display-options">
                      <button className={theme === 'light' ? 'active' : ''} onClick={() => setTheme('light')} aria-pressed={theme === 'light'}><Sun size={14} /> Terang</button>
                      <button className={theme === 'dark' ? 'active' : ''} onClick={() => setTheme('dark')} aria-pressed={theme === 'dark'}><Moon size={14} /> Gelap</button>
                    </div>
                  </div>
                  <div className="display-row">
                    <span>Ukuran teks</span>
                    <div className="display-options">
                      <button className={fontSize === 'small' ? 'active' : ''} onClick={() => setFontSize('small')} aria-pressed={fontSize === 'small'}>Kecil</button>
                      <button className={fontSize === 'normal' ? 'active' : ''} onClick={() => setFontSize('normal')} aria-pressed={fontSize === 'normal'}>Normal</button>
                      <button className={fontSize === 'large' ? 'active' : ''} onClick={() => setFontSize('large')} aria-pressed={fontSize === 'large'}>Besar</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <Link to={`/belajar/${allLessons.find((item) => !completed.includes(item.id))?.id ?? 'hello-go'}`} className="button button-small button-primary header-cta">
              Lanjut belajar <ArrowRight size={16} />
            </Link>
            <button ref={menuButtonRef} className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={menuOpen} aria-controls="main-navigation">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}><Outlet /></main>

      {!isLesson && (
        <footer className="site-footer">
          <div className="footer-top">
            <div className="footer-intro"><Logo /><p>Ruang tenang untuk memahami Go.<br />Dari baris pertama hingga siap production.</p></div>
            <div className="footer-links"><span>Belajar</span><Link to="/kenapa-go">Kenapa Go?</Link><Link to="/kurikulum">Kurikulum</Link><Link to="/asesmen">Asesmen</Link><Link to="/proyek">Proyek</Link><Link to="/playground">Playground</Link><Link to="/lab">Lab visual</Link></div>
            <div className="footer-links"><span>Referensi</span><a href="https://go.dev/doc/" target="_blank" rel="noreferrer">Dokumentasi Go ↗</a><a href="https://go.dev/doc/effective_go" target="_blank" rel="noreferrer">Effective Go ↗</a><a href="https://go.dev/ref/spec" target="_blank" rel="noreferrer">Language spec ↗</a></div>
            <div className="footer-note"><span className="eyebrow">PRINSIP KAMI</span><p>Paham alasannya.<br />Bukan sekadar menirunya.</p></div>
          </div>
          <div className="footer-bottom"><span>© 2026 RuangGo. Dibuat untuk pembelajar yang penasaran.</span><span className="footer-status"><i /> Belajar pelan, paham lebih dalam.</span></div>
        </footer>
      )}

      {searchOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeSearch(); }}>
          <section ref={searchModalRef} className="search-modal" role="dialog" aria-modal="true" aria-label="Pencarian materi" onKeyDown={handleModalKeyDown}>
            <div className="search-input-wrap"><Search size={21} /><input ref={searchInputRef} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={handleSearchInputKeyDown} placeholder="Cari materi, proyek, asesmen..." aria-label="Kata kunci" aria-controls="search-results" aria-autocomplete="list" aria-activedescendant={results[activeResult] ? `search-result-${results[activeResult].id}` : undefined} /><button className="icon-button" onClick={closeSearch} aria-label="Tutup pencarian"><X size={19} /></button></div>
            <div className="search-results" id="search-results" role="listbox" aria-label="Hasil pencarian">
              <span className="search-caption" role="status" aria-live="polite">{query ? `${results.length} hasil ditemukan` : 'MULAI MENJELAJAH'}</span>
              {results.map((entry, index) => (
                <button key={entry.id} id={`search-result-${entry.id}`} role="option" aria-selected={activeResult === index} className={`search-result ${activeResult === index ? 'active' : ''}`} onMouseEnter={() => setActiveResult(index)} onClick={() => openResult(entry.path)}>
                  <span className="search-result-icon">{entry.kind === 'lesson' && entry.completed ? <Check size={17} /> : <BookOpen size={17} />}</span>
                  <span><strong>{entry.title}</strong><small>{entry.meta}</small></span><ChevronRight size={17} />
                </button>
              ))}
              {results.length === 0 && <div className="empty-search"><Search size={28} /><p>Belum menemukan materi atau halaman itu.</p><span>Coba kata kunci yang lebih sederhana.</span></div>}
            </div>
            <div className="search-footer"><span><kbd>↑↓</kbd> pilih</span><span><kbd>↵</kbd> buka</span><span><kbd>esc</kbd> tutup</span><span>{modules.length} modul · {allLessons.length} materi</span></div>
          </section>
        </div>
      )}
    </div>
  );
}
