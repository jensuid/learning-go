import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, ReactElement } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark, BookOpen, Check, CheckCircle2, ChevronRight, Clock3, Code2, FlaskConical, HelpCircle, Lightbulb, List, Target, X } from 'lucide-react';
import CodeRunner from '../components/CodeRunner';
import { HttpSimulation, PointerSimulation, SliceSimulation, GoroutineSimulation, ChannelSimulation } from '../components/Simulations';
import { allLessons, findLesson, modules } from '../data/curriculum';
import { useProgress } from '../lib/progress';

const simByLesson: Record<string, () => ReactElement> = {
  slices: () => <SliceSimulation embedded />,
  pointers: () => <PointerSimulation embedded />,
  goroutines: () => <GoroutineSimulation embedded />,
  channels: () => <ChannelSimulation embedded />,
  'http-server': () => <HttpSimulation embedded />,
};

function getExercise(paragraph: string) {
  const prefixes = [
    ['Latihan dasar:', 'tier-dasar', 'LATIHAN DASAR'],
    ['Latihan menengah:', 'tier-menengah', 'LATIHAN MENENGAH'],
    ['Tantangan:', 'tier-tantangan', 'TANTANGAN'],
    ['Latihan:', 'tier-umum', 'LATIHAN'],
  ] as const;
  for (const [prefix, tier, label] of prefixes) {
    if (paragraph.startsWith(prefix)) {
      return { tier, label, text: paragraph.slice(prefix.length).trim() };
    }
  }
  return null;
}

export default function LessonPage() {
  const { lessonId } = useParams();
  const lesson = findLesson(lessonId);
  const index = allLessons.findIndex((item) => item.id === lesson.id);
  const prev = allLessons[index - 1];
  const next = allLessons[index + 1];
  const lessonModule = modules.find((item) => item.id === lesson.moduleId);
  const { completed, bookmarks, toggleComplete, toggleBookmark, setLastLesson, quizAnswers, answerQuiz } = useProgress();
  const [selected, setSelected] = useState<number | null>(quizAnswers[lesson.id] ?? null);
  const [checked, setChecked] = useState(quizAnswers[lesson.id] !== undefined);
  const [tocOpen, setTocOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  const tocCloseRef = useRef<HTMLButtonElement>(null);
  const tocToggleRef = useRef<HTMLButtonElement>(null);
  const isDone = completed.includes(lesson.id);
  const isBookmarked = bookmarks.includes(lesson.id);
  const paragraphs = useMemo(() => lesson.content, [lesson.id]);
  const Simulation = simByLesson[lesson.id];

  useEffect(() => {
    setLastLesson(lesson.id);
    setSelected(quizAnswers[lesson.id] ?? null);
    setChecked(quizAnswers[lesson.id] !== undefined);
    setTocOpen(false);
    // quizAnswers sengaja tidak menjadi dependency: jawaban yang baru disimpan
    // tidak boleh mereset umpan balik kuis yang sedang ditampilkan. Status
    // jawaban dipulihkan saat berpindah materi.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id, setLastLesson]);

  useEffect(() => {
    document.title = `${lesson.title} — RuangGo`;
    return () => { document.title = 'RuangGo — Paham Go, bukan sekadar bisa'; };
  }, [lesson.title]);

  useEffect(() => {
    if (!tocOpen) return;
    const article = document.querySelector('.lesson-article');
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (article instanceof HTMLElement) article.inert = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => tocCloseRef.current?.focus(), 80);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setTocOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      if (article instanceof HTMLElement) article.inert = false;
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [tocOpen]);

  const handleTocKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab') return;
    const sidebar = sidebarRef.current;
    if (!sidebar) return;
    const focusable = Array.from(sidebar.querySelectorAll<HTMLElement>('a[href], button'))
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

  const answer = () => {
    if (selected === null) return;
    setChecked(true);
    answerQuiz(lesson.id, selected);
  };

  const moduleLessons = lessonModule?.lessons ?? [];

  return (
    <div className="lesson-page">
      <div className="reading-progress" role="progressbar" aria-label="Posisi materi dalam kurikulum" aria-valuemin={1} aria-valuemax={allLessons.length} aria-valuenow={index + 1}><i style={{ width: `${((index + 1) / allLessons.length) * 100}%` }} /></div>
      <div className="lesson-grid page-width">
        {tocOpen && <div className="lesson-sidebar-backdrop" onClick={() => setTocOpen(false)} aria-hidden="true" />}
        <aside ref={sidebarRef} id="lesson-toc" className={`lesson-sidebar ${tocOpen ? 'is-open' : ''}`} aria-label={`Daftar materi modul ${lessonModule?.title ?? ''}`} onKeyDown={handleTocKeyDown}>
          <div className="lesson-sidebar-head"><span className="eyebrow">MODUL {lesson.moduleNumber}</span><strong className="sidebar-module-title">{lessonModule?.title}</strong><button ref={tocCloseRef} className="icon-button toc-close" onClick={() => setTocOpen(false)} aria-label="Tutup daftar materi"><X size={18} /></button></div>
          <nav aria-label="Materi dalam modul">{moduleLessons.map((item) => <Link key={item.id} to={`/belajar/${item.id}`} className={`sidebar-lesson ${item.id === lesson.id ? 'active' : ''} ${completed.includes(item.id) ? 'completed' : ''}`}><span>{completed.includes(item.id) ? <Check size={14} /> : item.type === 'praktik' ? <Code2 size={15} /> : item.type === 'kuis' ? <HelpCircle size={15} /> : <BookOpen size={15} />}</span><span>{item.title}</span></Link>)}</nav>
          <div className="sidebar-progress"><div className="progress-label"><span>Kemajuan modul</span><strong>{moduleLessons.filter((item) => completed.includes(item.id)).length}/{moduleLessons.length}</strong></div><div className="progress-track"><i style={{ width: `${(moduleLessons.filter((item) => completed.includes(item.id)).length / moduleLessons.length) * 100}%` }} /></div></div>
          <Link to="/kurikulum" className="sidebar-all"><List size={15} /> Semua modul</Link>
        </aside>

        <article className="lesson-article">
          <div className="lesson-topline">
            <div className="breadcrumb"><Link to="/kurikulum">Kurikulum</Link><ChevronRight size={14} /><span>Modul {lesson.moduleNumber}</span><ChevronRight size={14} /><span>{lesson.title}</span></div>
            <div className="lesson-top-actions"><button className={`bookmark-button ${isBookmarked ? 'active' : ''}`} onClick={() => toggleBookmark(lesson.id)}><Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} /> {isBookmarked ? 'Disimpan' : 'Simpan'}</button><button ref={tocToggleRef} className="icon-button toc-toggle" onClick={() => setTocOpen(true)} aria-label="Buka daftar materi" aria-expanded={tocOpen} aria-controls="lesson-toc"><List size={18} /></button></div>
          </div>
          <header className="lesson-header">
            <div className="lesson-tags"><span className={`type-badge type-${lesson.type}`}>{lesson.type === 'materi' ? <BookOpen size={13} /> : lesson.type === 'praktik' ? <Code2 size={13} /> : <HelpCircle size={13} />}{lesson.type}</span><span><Clock3 size={14} /> estimasi {lesson.duration} menit</span>{isDone && <span className="done-badge"><CheckCircle2 size={14} /> Selesai</span>}</div>
            <h1>{lesson.title}</h1>
            <p className="lesson-lead">{lesson.description}</p>
          </header>

          <section className="lesson-body">
            <span className="eyebrow"><Lightbulb size={14} /> TENTANG KONSEP INI</span>
            {paragraphs.map((paragraph, i) => {
              const exercise = getExercise(paragraph);
              return exercise
                ? <div className={`lesson-exercise ${exercise.tier}`} key={i}><span className="exercise-label"><Target size={15} /> {exercise.label}</span><p>{exercise.text}</p></div>
                : <p key={i}>{paragraph}</p>;
            })}
            <div className="key-points"><h2><CheckCircle2 size={18} /> Yang perlu diingat</h2><ul>{lesson.keyPoints.map((point) => <li key={point}><Check size={16} /> {point}</li>)}</ul></div>
          </section>

          <CodeRunner initialCode={lesson.code} />

          {lesson.snippet && (
            <section className="lesson-snippet">
              <div className="lesson-snippet-head"><Code2 size={15} /><span>{lesson.snippetTitle ?? 'Contoh tambahan'}</span><i>STATIC</i></div>
              {lesson.snippetNote && <p className="lesson-snippet-note">{lesson.snippetNote}</p>}
              <pre>{lesson.snippet}</pre>
            </section>
          )}

          {lesson.relatedLink && (
            <div className="lesson-related">
              <div>
                <span className="eyebrow">{lesson.relatedLink.label}</span>
                <p>{lesson.relatedLink.text}</p>
              </div>
              <Link to={lesson.relatedLink.to}>Buka proyek <ArrowRight size={16} /></Link>
            </div>
          )}

          {Simulation && (
            <section className="lesson-simulation">
              <div className="lesson-sim-heading"><span className="eyebrow"><FlaskConical size={14} /> LAB VISUAL</span><p>Jangan cuma membayangkan—gerakkan dan amati modelnya.</p></div>
              <Simulation />
            </section>
          )}

          <section className="quiz-card">
            <div className="quiz-head"><div className="quiz-icon"><HelpCircle size={22} /></div><div><span className="eyebrow">CEK PEMAHAMAN</span><h2>{lesson.quiz.question}</h2></div></div>
            <div className="quiz-options">{lesson.quiz.options.map((option, i) => {
              const revealed = checked || quizAnswers[lesson.id] !== undefined;
              const correct = i === lesson.quiz.answer;
              const chosen = selected === i;
              return <button key={option} className={`quiz-option ${revealed && correct ? 'correct' : ''} ${revealed && chosen && !correct ? 'wrong' : ''} ${chosen && !revealed ? 'chosen' : ''}`} onClick={() => { if (!checked) setSelected(i); }} disabled={checked} aria-pressed={chosen}><span className="option-letter">{String.fromCharCode(65 + i)}</span><span>{option}</span>{revealed && correct && <Check size={18} />}{revealed && chosen && !correct && <X size={18} />}</button>;
            })}</div>
            {!checked ? <button className="button button-primary" onClick={answer} disabled={selected === null}>Periksa jawaban <ArrowRight size={16} /></button> : <div className={`quiz-feedback ${selected === lesson.quiz.answer ? 'correct' : 'wrong'}`} role="status" aria-live="polite" aria-atomic="true"><strong>{selected === lesson.quiz.answer ? 'Tepat!' : 'Belum tepat.'}</strong><p>{lesson.quiz.explanation}</p>{selected !== lesson.quiz.answer && <button className="text-link" onClick={() => { setChecked(false); setSelected(null); }}>Coba lagi <ArrowRight size={15} /></button>}</div>}
          </section>

          <section className="lesson-complete">
            <div><h2>{isDone ? 'Materi ini sudah kamu selesaikan.' : 'Sudah merasa paham?'}</h2><p>{isDone ? 'Lanjut ke materi berikutnya dan hubungkan konsep ini dengan yang baru.' : 'Tandai selesai setelah kamu bisa menjelaskan konsepnya dengan bahasamu sendiri.'}</p></div>
            <button className={`button ${isDone ? 'button-ghost' : 'button-primary'}`} onClick={() => toggleComplete(lesson.id)}>{isDone ? <CheckCircle2 size={18} /> : <Check size={18} />}{isDone ? 'Tandai belum selesai' : 'Tandai selesai'}</button>
          </section>

          <nav className="lesson-pagination" aria-label="Navigasi materi">
            {prev ? <Link to={`/belajar/${prev.id}`} className="pagination-link"><span><ArrowLeft size={16} /> Sebelumnya</span><strong>{prev.title}</strong><small>Modul {prev.moduleNumber}</small></Link> : <div />}
            {next && <Link to={`/belajar/${next.id}`} className="pagination-link next"><span>Berikutnya <ArrowRight size={16} /></span><strong>{next.title}</strong><small>Modul {next.moduleNumber} · {next.duration} menit</small></Link>}
          </nav>
        </article>
      </div>
    </div>
  );
}
