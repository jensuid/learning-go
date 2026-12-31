import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ClipboardCheck, Clock3, RotateCcw, Target } from 'lucide-react';
import { modules } from '../data/curriculum';
import { localDateKey, useProgress } from '../lib/progress';

function masteryLabel(score: number) {
  if (score >= 80) return 'Kuat';
  if (score >= 60) return 'Cukup';
  return 'Perlu diulang';
}

export default function Assessment() {
  const { assessments, reviewSchedule } = useProgress();
  const totalQuestions = modules.reduce((sum, module) => sum + module.assessment.length, 0);
  const attempted = modules.filter((module) => assessments[module.id]).length;
  const attempts = Object.values(assessments).reduce((sum, item) => sum + item.attempts, 0);
  const average = attempted
    ? Math.round(modules.reduce((sum, module) => sum + (assessments[module.id]?.bestScore ?? 0), 0) / attempted)
    : 0;
  const today = localDateKey();
  const dueByModule = modules.map((module) => ({
    module,
    ids: module.assessment
      .filter((question) => {
        const schedule = reviewSchedule[question.id];
        return schedule !== undefined && schedule.due <= today;
      })
      .map((question) => question.id),
  }));
  const totalDue = dueByModule.reduce((sum, item) => sum + item.ids.length, 0);

  return (
    <div className="assessment-page page-width">
      <section className="page-hero assessment-hero">
        <div>
          <span className="eyebrow">ASESMEN PER MODUL</span>
          <h1>Uji pemahaman.<br /><em>Temukan celahnya.</em></h1>
          <p>Jawab soal tiap modul, baca pembahasan, lalu ulangi hanya soal yang salah. Urutan opsi diacak setiap percobaan; skor tersimpan di browser ini.</p>
        </div>
        <div className="assessment-hero-badge"><ClipboardCheck size={44} strokeWidth={1.3} /><span>{totalQuestions} soal<br />untuk {modules.length} modul</span></div>
      </section>

      <section className="assessment-overview" aria-label="Ringkasan asesmen">
        <div className="assessment-stat"><span>Modul diuji</span><strong>{attempted}<small> / {modules.length}</small></strong></div>
        <div className="assessment-stat"><span>Rata-rata skor terbaik</span><strong>{attempted ? average : '—'}{attempted > 0 && <small>%</small>}</strong></div>
        <div className="assessment-stat"><span>Total percobaan</span><strong>{attempts}</strong></div>
        <div className="assessment-stat"><span>Jatuh tempo hari ini</span><strong>{totalDue}</strong></div>
      </section>

      <section className="assessment-note">
        <Target size={18} />
        <p><strong>Skor 80% ke atas</strong> menandakan pemahaman kuat. Skor 60–79% cukup; di bawah 60% sebaiknya baca ulang materi lalu ulangi soal yang salah.</p>
      </section>

      <section className={`assessment-due ${totalDue === 0 ? 'assessment-due-empty' : ''}`}>
        <div>
          <span className="eyebrow">JADWAL PENGULANGAN</span>
          <h2>{totalDue > 0 ? `${totalDue} soal menunggu diulang hari ini` : 'Belum ada soal yang jatuh tempo'}</h2>
          <p>{totalDue > 0
            ? 'Soal yang sudah kamu kerjakan dijadwalkan kembali. Jawab benar untuk memperpanjang interval; jawab salah untuk mengulang lebih cepat.'
            : attempted === 0
              ? 'Kerjakan uji modul terlebih dahulu. Setelah itu soal akan muncul kembali sesuai jadwal pengulangan.'
              : attempted < modules.length
                ? 'Modul yang sudah diuji akan dijadwalkan kembali. Selesaikan modul lain untuk melengkapi jadwal pengulanganmu.'
                : 'Semua modul sudah pernah diuji dan tidak ada soal yang jatuh tempo hari ini. Kembali lagi saat jadwal pengulangan tiba.'}</p>
        </div>
        {totalDue > 0 && (
          <div className="assessment-due-links">
            {dueByModule.filter((item) => item.ids.length > 0).map(({ module, ids }) => (
              <Link key={module.id} to={`/asesmen/${module.id}?review=due`}>
                {module.number} · {module.title} ({ids.length}) <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        )}
      </section>

      <div className="assessment-list">
        {modules.map((module) => {
          const result = assessments[module.id];
          const score = result?.bestScore ?? 0;
          const dueCount = dueByModule.find((item) => item.module.id === module.id)?.ids.length ?? 0;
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
              <div className="assessment-card-links">
                <Link to={`/asesmen/${module.id}`} className="button button-primary">
                  {result ? 'Ulangi uji modul' : 'Mulai uji modul'} <ArrowRight size={16} />
                </Link>
                {dueCount > 0 && (
                  <Link to={`/asesmen/${module.id}?review=due`} className="text-link assessment-retry">
                    <Clock3 size={14} /> Review jatuh tempo ({dueCount})
                  </Link>
                )}
                {result && result.wrongIds.length > 0 && (
                  <Link to={`/asesmen/${module.id}?review=wrong`} className="text-link assessment-retry">
                    <RotateCcw size={14} /> Ulangi yang salah ({result.wrongIds.length})
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
