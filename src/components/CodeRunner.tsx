import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, CircleAlert, Code2, LoaderCircle, Play, RotateCcw, TerminalSquare } from 'lucide-react';
import CodeEditor from './CodeEditor';

type RunResult = { output: string; error: boolean };

export async function executeGo(code: string): Promise<RunResult> {
  const response = await fetch('/api/execute', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }) });
  const data = await response.json();
  if (!response.ok || data.Errors) return { output: data.Errors || data.error || 'Program tidak dapat dijalankan.', error: true };
  const events = data.Events as { Message: string; Kind: string }[] | null;
  if (!events) return { output: 'Program selesai tanpa output.', error: false };
  return { output: events.map((event) => event.Message).join(''), error: events.some((event) => event.Kind === 'stderr') };
}

export default function CodeRunner({ initialCode, compact = false }: { initialCode: string; compact?: boolean }) {
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [open, setOpen] = useState(!compact);

  const run = async () => {
    setRunning(true); setResult(null);
    try { setResult(await executeGo(code)); }
    catch { setResult({ output: 'Tidak dapat terhubung ke Go Playground. Periksa koneksi internet lalu coba lagi.', error: true }); }
    finally { setRunning(false); }
  };

  return (
    <div className={`code-runner ${compact ? 'compact' : ''}`}>
      <div className="code-runner-head"><div><Code2 size={16} /><span>main.go</span><i>COBA SENDIRI</i></div><div><button onClick={() => { setCode(initialCode); setResult(null); }} title="Kembalikan kode awal"><RotateCcw size={14} /> Reset</button>{compact && <button onClick={() => setOpen(!open)}>{open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}{open ? 'Tutup' : 'Coba kode'}</button>}<button className="run-button" onClick={run} disabled={running}>{running ? <LoaderCircle className="spin" size={15} /> : <Play size={14} fill="currentColor" />}{running ? 'Menjalankan...' : 'Jalankan'}<kbd>⌘↵</kbd></button></div></div>
      {open && <><div className="editor-wrap" onKeyDown={(event) => { if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') { event.preventDefault(); run(); } }}><CodeEditor value={code} onChange={setCode} minHeight={compact ? '260px' : '400px'} /></div><div className={`code-output ${result?.error ? 'has-error' : ''}`}><div className="output-head"><span><TerminalSquare size={14} /> OUTPUT</span>{result && !result.error && <span className="output-success"><Check size={13} /> selesai</span>}</div><pre className={running ? 'is-loading' : ''} role="status" aria-live="polite">{running ? 'Mengompilasi dan menjalankan program…' : result?.output || 'Tekan “Jalankan” untuk melihat hasil program.'}</pre>{result?.error && <div className="error-hint"><CircleAlert size={14} /> Baca pesan dari compiler, perbaiki kode, lalu coba lagi.</div>}</div></>}
    </div>
  );
}
