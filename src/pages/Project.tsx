import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Copy, Download, Folder, TerminalSquare } from 'lucide-react';
import { starterProjects } from '../data/project';
import { useProgress } from '../lib/progress';

function copyFallback(text: string) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  textarea.remove();
  return ok;
}

export default function Project() {
  const { projectChecks, toggleProjectCheck } = useProgress();
  const [projectId, setProjectId] = useState(starterProjects[0].id);
  const project = starterProjects.find((item) => item.id === projectId) ?? starterProjects[0];
  const [selectedPath, setSelectedPath] = useState(project.files[0].path);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const selectedFile = project.files.find((file) => file.path === selectedPath) ?? project.files[0];
  const doneCount = project.checklist.filter((item) => projectChecks[item.id]).length;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetch(`${project.baseUrl}/${selectedPath}`)
      .then((response) => {
        if (!response.ok) throw new Error('Gagal memuat file');
        return response.text();
      })
      .then((text) => {
        if (!active) return;
        setContent(text);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError('File starter tidak dapat dimuat. Coba unduh ZIP-nya.');
        setLoading(false);
      });
    return () => { active = false; };
  }, [selectedPath, project.baseUrl]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    if (!content) return;
    let ok = false;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(content);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) ok = copyFallback(content);
    setCopied(ok);
    if (!ok) setError('Browser menolak akses clipboard. Gunakan tombol Unduh file.');
  };

  return (
    <div className="project-page page-width">
      <section className="page-hero project-hero">
        <div>
          <span className="eyebrow">PROYEK MULTI-FILE</span>
          <h1>Dari contoh kecil,<br /><em>ke proyek yang nyata.</em></h1>
          <p>Unduh starter, baca tiap file, jalankan test, lalu selesaikan checklist di mesinmu sendiri. Ini jembatan antara materi dan proyek nyata.</p>
        </div>
        <div className="project-actions">
          <a href={project.downloadUrl} download className="button button-primary button-large"><Download size={18} /> Unduh ZIP starter</a>
          <small>{project.requirement}</small>
        </div>
      </section>

      <section className="project-switcher" role="group" aria-label="Pilih proyek starter">
        {starterProjects.map((item) => (
          <button
            key={item.id}
            className={item.id === project.id ? 'active' : ''}
            onClick={() => { setProjectId(item.id); setSelectedPath(item.files[0].path); setCopied(false); }}
            aria-pressed={item.id === project.id}
          >
            <span>{item.shortTitle}</span>
            <small>{item.files.length} file · {item.id === 'catatan-sqlite' ? 'SQLite' : 'in-memory'}</small>
          </button>
        ))}
      </section>

      <section className="project-overview">
        <div className="project-summary">
          <span className="eyebrow">TENTANG PROYEK</span>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <ul className="project-goals">
            {project.goals.map((goal) => <li key={goal}><CheckCircle2 size={16} /> {goal}</li>)}
          </ul>
        </div>
        <div className="project-meta">
          <span><Folder size={17} /> {project.files.length} file terstruktur</span>
          <span><TerminalSquare size={17} /> go test ./... · go run {project.id === 'catatan-sqlite' ? './cmd/catatan-sqlite' : './cmd/catatan'}</span>
          <span><CheckCircle2 size={17} /> {project.checklist.length} langkah checklist</span>
          <Link to="/kurikulum#proyek" className="text-link">Lihat modul proyek terkait <ArrowRight size={15} /></Link>
        </div>
      </section>

      <div className="project-layout">
        <aside className="project-sidebar">
          <span className="eyebrow">FILE PROYEK</span>
          <nav className="project-file-list" aria-label="Daftar file starter">
            {project.files.map((file) => (
              <button key={file.path} className={file.path === selectedPath ? 'active' : ''} onClick={() => setSelectedPath(file.path)} aria-pressed={file.path === selectedPath}>
                <span>{file.label}</span>
                <small>{file.description}</small>
              </button>
            ))}
          </nav>
          <a href={`${project.baseUrl}/${selectedFile.path}`} download className="text-link"><Download size={14} /> Unduh file ini</a>
        </aside>

        <section className="project-main">
          <div className="project-code-head">
            <div>
              <span className="eyebrow">STARTER CODE</span>
              <h2>{selectedFile.label}</h2>
              <p>{selectedFile.description}</p>
            </div>
            <div className="project-code-actions">
              <button className="button button-ghost button-small" onClick={copy} disabled={loading || !!error}>
                <Copy size={15} /> {copied ? 'Tersalin' : 'Salin kode'}
              </button>
            </div>
          </div>
          {loading && <div className="project-code-error">Memuat file…</div>}
          {!loading && error && <div className="project-code-error">{error}</div>}
          {!loading && !error && <pre className="project-code" tabIndex={0}><code>{content}</code></pre>}
        </section>
      </div>

      <section className="project-checklist">
        <div className="project-checklist-head">
          <div>
            <span className="eyebrow">CHECKLIST LOKAL</span>
            <h2>Kriteria selesai</h2>
            <p>Centang langkah di mesinmu. Progres checklist tersimpan di browser ini, jadi kamu bisa kembali kapan saja.</p>
          </div>
          <div className="project-check-progress">
            <strong>{doneCount}<small> / {project.checklist.length}</small></strong>
            <span>langkah selesai</span>
          </div>
        </div>
        <div className="project-check-list">
          {project.checklist.map((item) => {
            const done = !!projectChecks[item.id];
            return (
              <label key={item.id} className={`project-check ${done ? 'done' : ''}`}>
                <input type="checkbox" checked={done} onChange={() => toggleProjectCheck(item.id)} />
                <span className="project-check-box">{done && <Check size={14} />}</span>
                <span>{item.label}</span>
              </label>
            );
          })}
        </div>
      </section>
    </div>
  );
}
