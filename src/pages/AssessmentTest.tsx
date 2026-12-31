import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, RotateCcw, X } from 'lucide-react';
import { modules } from '../data/curriculum';
import { localDateKey, useProgress } from '../lib/progress';
import { buildOptionOrders } from '../lib/assessment';

type Result = { correct: number; total: number; score: number; wrongIds: string[]; full: boolean };

export default function AssessmentTest() {
  const { moduleId } = useParams();
  const module = modules.find((item) => item.id === moduleId);
  const [searchParams] = useSearchParams();
  const reviewMode = searchParams.get('review');
  const { assessments, saveAssessment, recordReviews, reviewSchedule } = useProgress();
  const wrongIds = module ? (assessments[module.id]?.wrongIds ?? []) : [];
  const dueIds = module
    ? module.assessment
      .filter((question) => {
        const schedule = reviewSchedule[question.id];
        return schedule !== undefined && schedule.due <= localDateKey();
      })
      .map((question) => question.id)
    : [];
  const initialPracticeIds = reviewMode === 'wrong' ? wrongIds : reviewMode === 'due' ? dueIds : [];
  const isReviewRequest = reviewMode === 'wrong' || reviewMode === 'due';
  const initialQuestionIds = module ? (isReviewRequest ? initialPracticeIds : module.assessment.map((item) => item.id)) : [];
  const [questionIds, setQuestionIds] = useState<string[]>(initialQuestionIds);
  const [optionOrders, setOptionOrders] = useState<Record<string, number[]>>(() =>
    buildOptionOrders(module ? module.assessment.filter((item) => initialQuestionIds.includes(item.id)) : []),
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [practice, setPractice] = useState(isReviewRequest && initialPracticeIds.length > 0);
  const resultRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!module) return;
    const nextWrongIds = assessments[module.id]?.wrongIds ?? [];
    const nextDueIds = module.assessment
      .filter((question) => {
        const schedule = reviewSchedule[question.id];
        return schedule !== undefined && schedule.due <= localDateKey();
      })
      .map((question) => question.id);
    const nextPracticeIds = reviewMode === 'wrong' ? nextWrongIds : reviewMode === 'due' ? nextDueIds : [];
    const nextQuestionIds = isReviewRequest ? nextPracticeIds : module.assessment.map((item) => item.id);
    setQuestionIds(nextQuestionIds);
    setOptionOrders(buildOptionOrders(module.assessment.filter((item) => nextQuestionIds.includes(item.id))));
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    setPractice(isReviewRequest && nextPracticeIds.length > 0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [moduleId, reviewMode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (submitted) resultRef.current?.focus();
  }, [submitted]);

  if (!module) {
    return (
      <div className="assessment-page page-width">
        <div className="assessment-empty">
          <span className="eyebrow">ASESMEN</span>
          <h1>Modul tidak ditemukan.</h1>
          <Link to="/asesmen" className="button button-primary"><ArrowLeft size={16} /> Kembali ke asesmen</Link>
        </div>
      </div>
    );
  }

  const questions = questionIds
    .map((id) => module.assessment.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const answered = questions.filter((item) => answers[item.id] !== undefined).length;
  const allAnswered = questions.length > 0 && answered === questions.length;
  const previousBest = assessments[module.id]?.bestScore ?? 0;
  const bestScore = Math.max(previousBest, result?.full ? result.score : 0);
  const isFullAttempt = !practice;

  const submit = () => {
    if (!allAnswered) return;
    const correct = questions.filter((item) => answers[item.id] === item.answer).length;
    const score = Math.round((correct / questions.length) * 100);
    const sessionWrongIds = questions.filter((item) => answers[item.id] !== item.answer).map((item) => item.id);
    const correctIds = questions.filter((item) => answers[item.id] === item.answer).map((item) => item.id);
    recordReviews(questions.map((item) => ({ questionId: item.id, correct: answers[item.id] === item.answer })));
    saveAssessment({ moduleId: module.id, correct, total: questions.length, score, wrongIds: sessionWrongIds, at: new Date().toISOString(), practice: !isFullAttempt, correctIds });
    setResult({ correct, total: questions.length, score, wrongIds: sessionWrongIds, full: isFullAttempt });
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const retry = (ids: string[], asPractice: boolean) => {
    setQuestionIds(ids);
    setOptionOrders(buildOptionOrders(module.assessment.filter((item) => ids.includes(item.id))));
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    setPractice(asPractice);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.requestAnimationFrame(() => headingRef.current?.focus());
  };

  const scoreMessage = result && result.score >= 80
    ? 'Kuat. Pertahankan.'
    : result && result.score >= 60
      ? 'Cukup. Rapikan yang belum.'
      : 'Perlu diulang.';

  if (questionIds.length === 0) {
    return (
      <div className="assessment-test page-width">
        <div className="assessment-test-top">
          <Link to="/asesmen" className="assessment-back"><ArrowLeft size={16} /> Semua asesmen</Link>
          <span className="assessment-test-meta">Modul {module.number}</span>
        </div>
        <div className="assessment-empty">
          <span className="eyebrow">{reviewMode === 'due' ? 'REVIEW JATUH TEMPO' : 'ULANGI YANG SALAH'}</span>
          <h1>{reviewMode === 'due' ? 'Tidak ada soal yang jatuh tempo.' : 'Belum ada soal yang perlu diulang.'}</h1>
          <p>{reviewMode === 'due' ? 'Jadwal pengulangan hari ini sudah bersih. Kembali lagi saat ada soal yang jatuh tempo.' : 'Kerjakan uji penuh terlebih dahulu, lalu jawab beberapa soal dengan benar untuk mengisi daftar review.'}</p>
          <div className="assessment-empty-actions">
            <button className="button button-primary" onClick={() => retry(module.assessment.map((item) => item.id), false)}>Mulai uji penuh</button>
            <Link to="/asesmen" className="text-link">Kembali ke daftar modul</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="assessment-test page-width">
      <div className="assessment-test-top">
        <Link to="/asesmen" className="assessment-back"><ArrowLeft size={16} /> Semua asesmen</Link>
        <span className="assessment-test-meta">Modul {module.number} · {questions.length} soal{practice ? (reviewMode === 'due' ? ' · review jatuh tempo' : reviewMode === 'wrong' ? ' · latihan soal salah' : ' · latihan') : ''}</span>
      </div>
      <header className="assessment-test-head">
        <span className="eyebrow">UJI MODUL {module.number}</span>
        <h1 ref={headingRef} tabIndex={-1}>{module.title}</h1>
        <p>Jawab semua soal, lalu tekan Kirim jawaban. Setelah dinilai, kamu bisa membaca pembahasan dan mengulang soal yang salah.</p>
        {!submitted && (
          <div className="assessment-progress-row">
            <div className="progress-track"><i style={{ width: `${questions.length ? (answered / questions.length) * 100 : 0}%` }} /></div>
            <span>{answered} / {questions.length} terjawab</span>
          </div>
        )}
      </header>

      {submitted && result && (
        <section ref={resultRef} className="assessment-result" aria-live="polite" tabIndex={-1}>
          <div className="assessment-result-score">
            <span>Skor</span>
            <strong>{result.score}<small>%</small></strong>
          </div>
          <div>
            <span className="eyebrow">HASIL UJI</span>
            <h2>{scoreMessage}</h2>
            <p>{result.correct} dari {result.total} jawaban benar. {result.full ? `Skor terbaikmu ${bestScore}%.` : `Ini sesi latihan; skor terbaik uji penuhmu ${previousBest}%.`}</p>
            <div className="assessment-actions">
              {result.wrongIds.length > 0 && (
                <button className="button button-primary" onClick={() => retry(result.wrongIds, true)}>
                  <RotateCcw size={16} /> Ulangi yang salah ({result.wrongIds.length})
                </button>
              )}
              <button className="button button-ghost" onClick={() => retry(module.assessment.map((item) => item.id), false)}>
                Ulangi semua
              </button>
              <Link to="/asesmen" className="button button-ghost">Semua modul</Link>
            </div>
          </div>
        </section>
      )}

      {submitted && (
        <section className="assessment-review">
          <div className="assessment-review-head">
            <span className="eyebrow">PELAJARI LAGI</span>
            <h2>Pembahasan jawaban</h2>
            <p>Baca alasan di balik setiap jawaban. Gunakan tombol “Ulangi yang salah” untuk fokus pada celahmu.</p>
          </div>
        </section>
      )}

      <div className="assessment-questions">
        {questions.map((question, index) => {
          const chosen = answers[question.id];
          const revealed = submitted;
          const isCorrect = chosen === question.answer;
          const optionOrder = optionOrders[question.id] ?? question.options.map((_, optionIndex) => optionIndex);
          return (
            <section className="assessment-question" key={question.id} aria-labelledby={`q-${question.id}`}>
              <span className="assessment-question-number">Soal {index + 1}</span>
              <h2 id={`q-${question.id}`}>{question.question}</h2>
              <fieldset className="assessment-options">
                <legend className="visually-hidden">Pilih satu jawaban</legend>
                {optionOrder.map((optionIndex, displayIndex) => {
                  const option = question.options[optionIndex];
                  const selected = chosen === optionIndex;
                  const correct = optionIndex === question.answer;
                  const wrong = revealed && selected && !correct;
                  return (
                    <label
                      key={option}
                      className={`assessment-option ${selected && !revealed ? 'chosen' : ''} ${revealed && correct ? 'correct' : ''} ${wrong ? 'wrong' : ''}`}
                    >
                      <input
                        type="radio"
                        name={`answer-${question.id}`}
                        checked={selected}
                        onChange={() => { if (!submitted) setAnswers((current) => ({ ...current, [question.id]: optionIndex })); }}
                        disabled={submitted}
                      />
                      <span className="assessment-option-letter">{String.fromCharCode(65 + displayIndex)}</span>
                      <span className="assessment-option-text">{option}</span>
                      {revealed && correct && <Check size={18} aria-hidden="true" />}
                      {wrong && <X size={18} aria-hidden="true" />}
                    </label>
                  );
                })}
              </fieldset>
              {revealed && (
                <p className={`assessment-explanation ${isCorrect ? 'correct' : 'wrong'}`}>
                  {isCorrect ? <CheckCircle2 size={16} /> : <X size={16} />}
                  <span><strong>{isCorrect ? 'Benar.' : 'Belum tepat.'}</strong> {question.explanation}</span>
                </p>
              )}
            </section>
          );
        })}
      </div>

      {!submitted && (
        <div className="assessment-submit">
          <span>{allAnswered ? 'Semua soal sudah dijawab.' : `Jawab ${questions.length - answered} soal lagi untuk menilai.`}</span>
          <button className="button button-primary button-large" onClick={submit} disabled={!allAnswered}>
            Kirim jawaban <ArrowRight size={17} />
          </button>
        </div>
      )}

    </div>
  );
}
