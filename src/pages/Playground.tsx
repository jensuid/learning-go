import { useState } from 'react';
import { BookOpen, Check, ChevronDown, CircleAlert, Code2, ExternalLink, LoaderCircle, Play, RotateCcw, Sparkles, TerminalSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import CodeEditor from '../components/CodeEditor';
import { executeGo } from '../components/CodeRunner';
import { allLessons } from '../data/curriculum';

const starter = `package main

import "fmt"

func main() {
\tnama := "pemecah masalah"
\tfmt.Printf("Halo, %s! Selamat datang di Go.\\n", nama)

\tfor i := 1; i <= 3; i++ {
\t\tfmt.Printf("Langkah %d: coba, amati, pahami.\\n", i)
\t}
}`;

export default function Playground() {
  const [code, setCode] = useState(starter);
  const [result, setResult] = useState<{ output: string; error: boolean } | null>(null);
  const [running, setRunning] = useState(false);
  const [exampleOpen, setExampleOpen] = useState(false);

  const run = async () => {
    setRunning(true); setResult(null);
    try { setResult(await executeGo(code)); }
    catch { setResult({ output: 'Tidak dapat terhubung ke Go Playground. Periksa koneksi internet lalu coba lagi.', error: true }); }
    finally { setRunning(false); }
  };

  return (
    <div className="playground-page page-width">
      <section className="page-hero playground-hero"><div><span className="eyebrow">RUANG UNTUK BEREKSPERIMEN</span><h1>Kode. Jalankan. <em>Pahami.</em></h1><p>Tidak perlu instalasi. Ubah kode, lihat hasilnya, dan biarkan rasa penasaran memimpin.</p></div><span className="playground-badge"><i /> Go Playground terhubung</span></section>
      <div className="playground-workspace">
        <div className="playground-main">
          <div className="playground-toolbar"><div className="file-tab"><Code2 size={16} /> main.go <span>●</span></div><div className="playground-actions"><button className="button button-ghost button-small" onClick={() => { setCode(starter); setResult(null); }}><RotateCcw size={15} /> Reset</button><button className="button button-primary button-small" onClick={run} disabled={running}>{running ? <LoaderCircle className="spin" size={16} /> : <Play size={15} fill="currentColor" />}{running ? 'Menjalankan' : 'Jalankan kode'}<kbd>⌘ ↵</kbd></button></div></div>
          <div className="playground-editor" onKeyDown={(event) => { if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') { event.preventDefault(); run(); } }}><CodeEditor value={code} onChange={setCode} minHeight="480px" /></div>
          <div className={`playground-output ${result?.error ? 'has-error' : ''}`}><div className="output-head"><span><TerminalSquare size={15} /> TERMINAL</span>{result && !result.error && <span className="output-success"><Check size={14} /> Program selesai</span>}</div><pre role="status" aria-live="polite">{running ? 'Mengompilasi program di Go Playground…' : result?.output || 'Output program akan muncul di sini.'}</pre>{result?.error && <span className="terminal-error"><CircleAlert size={14} /> Ada yang perlu diperbaiki. Pesan compiler akan membantumu.</span>}</div>
        </div>
        <aside className="playground-aside">
          <div className="playground-tip"><span className="aside-icon"><Sparkles size={21} /></span><h2>Ruang aman untuk salah.</h2><p>Error bukan tanda gagal. Ia petunjuk dari compiler tentang apa yang perlu diperbaiki.</p><div className="tip-example"><span>Coba ini:</span><code>fmt.Println("Aku belajar!")</code></div></div>
          <div className="example-picker"><button onClick={() => setExampleOpen(!exampleOpen)} aria-expanded={exampleOpen} aria-controls="example-options"><span><BookOpen size={17} /> Muat contoh materi</span><ChevronDown className={exampleOpen ? 'rotated' : ''} size={17} /></button>{exampleOpen && <div className="example-options" id="example-options">{allLessons.map((item) => <button key={item.id} onClick={() => { setCode(item.code); setResult(null); setExampleOpen(false); }}><span>{item.title}</span><small>Modul {item.moduleNumber}</small></button>)}</div>}</div>
          <div className="playground-shortcuts"><h3>Yang perlu kamu tahu</h3><ul><li><span>Jalankan program</span><kbd>⌘ / Ctrl + Enter</kbd></li><li><span>Eksekusi kode</span><strong>Go Playground</strong></li><li><span>Penyimpanan</span><strong>Selama halaman terbuka</strong></li></ul><a href="https://go.dev/play/" target="_blank" rel="noreferrer">Buka playground resmi <ExternalLink size={14} /></a></div>
          <Link to="/kurikulum" className="playground-learn-link"><BookOpen size={18} /><span><strong>Butuh penjelasan konsep?</strong><small>Kembali ke kurikulum</small></span></Link>
        </aside>
      </div>
    </div>
  );
}
