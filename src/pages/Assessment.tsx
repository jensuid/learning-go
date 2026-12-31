import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ClipboardCheck, RotateCcw, Target } from 'lucide-react';
import { modules } from '../data/curriculum';
import { useProgress } from '../lib/progress';

function masteryLabel(score: number) {
  if (score >= 80) return 'Kuat';
  if (score >= 60) return 'Cukup';
  return 'Perlu diulang';
}

export default function Assessment() {
  const { assessments } = useProgress();
  const totalQuestions = modules.reduce((sum, module) => sum + module.assessment.length, 0);
  const attempted = modules.filter((module) => assessments[module.id]).length;
  const attempts = Object.values(assessments).reduce((sum, item) => sum + item.attempts, 0);
  const average = attempted
    ? Math.round(modules.reduce((sum, module) => sum + (assessments[module.id]?.bestScore ?? 0), 0) / attempted)
    : 0;

  return (
    <div className="assessment-page page-width">
      <section className="page-hero assessment-hero">
        <div>
          <span className="eyebrow">ASESMEN PER MODUL</span>
          <h1>Uji pemahaman.<br /><em>Temukan celahnya.</em></h1>
          <p>Jawab soal tiap modul, baca pembahasan, lalu ulangi hanya soal yang salah. Skor tersimpan di browser ini.</p>
        </div>
        <div className="assessment-hero-badge"><ClipboardCheck size={44} strokeWidth={1.3} /><span>{totalQuestions} soal<br />untuk {modules.length} modul</span></div>
      </section>

      <section className="assessment-overview" aria-label="Ringkasan asesmen">
        <div className="assessment-stat"><span>Modul diuji</span><strong>{attempted}<small> / {modules.length}</small></strong></div>
        <div className="assessment-stat"><span>Rata-rata skor terbaik</span><strong>{attempted ? average : '—'}{attempted > 0 && <small>%</small>}</strong></div>
        <div className="assessment-stat"><span>Total percobaan</span><strong>{attempts}</strong></div>
      </section>

      <section className="assessment-note">
        <Target size={18} />
        <p><strong>Skor 80% ke atas</strong> menandakan pemahaman kuat. Skor 60–79% cukup; di bawah 60% sebaiknya baca ulang materi lalu ulangi soal yang salah.</p>
      </section>

      <div className="assessment-list">
        {modules.map((module) => {
          const result = assessments[module.id];
          const score = result?.bestScore ?? 0;
          return (
            <article className="assessment-card" key={module.id} style={{ '--module-color': module.color } as CSSProperties}>
              <div className="assessment-card-top">
                <span className="module-number">{module.number}</span>
                <span>{module.assessment.length} soal</span>
              </div>
              <h2>{module.title}</h2>
              <p>{module.description}</p>
              <div className="assessment-score-row">
                <div className="progress-track"><i style={{ width: `${score}%` }} /></div>
                <strong>{result ? `${score}%` : '—'}</strong>
              </div>
              <div className="assessment-card-meta">
                {result ? (
                  <>
                    <span><CheckCircle2 size={14} /> {masteryLabel(result.bestScore)}</span>
                    <small>Terbaik {result.bestScore}% · {result.attempts} percobaan</small>
                  </>
                ) : (
                  <>
                    <span>Belum diuji</span>
                    <small>Bisa diulang kapan saja</small>
                  </>
                )}
              </div>
              <Link to={`/asesmen/${module.id}`} className="button button-primary">
                {result ? 'Ulangi uji modul' : 'Mulai uji modul'} <ArrowRight size={16} />
              </Link>
              {result && result.wrongIds.length > 0 && (
                <Link to={`/asesmen/${module.id}?review=wrong`} className="text-link assessment-retry">
                  <RotateCcw size={14} /> Ulangi yang salah ({result.wrongIds.length})
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
