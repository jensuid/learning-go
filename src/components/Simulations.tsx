import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Box, Check, ChevronRight, CircleDot, Clock3, Database, Mail, MemoryStick, Pause, Play, Plus, RotateCcw, Server, Zap } from 'lucide-react';

function SimHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return <div className="sim-header"><div><span className="eyebrow">SIMULASI INTERAKTIF</span><h2>{title}</h2><p>{subtitle}</p></div><span className="sim-live"><i /> LIVE MODEL</span></div>;
}

export function SliceSimulation({ embedded = false }: { embedded?: boolean }) {
  const [items, setItems] = useState([10, 20]);
  const [capacity, setCapacity] = useState(2);
  const [address, setAddress] = useState('0x1000');
  const [message, setMessage] = useState('Slice memiliki 2 elemen dan kapasitas 2. Siap bertumbuh.');
  const [moved, setMoved] = useState(false);
  const append = () => {
    const next = items.length + 1;
    const grows = next > capacity;
    setItems((current) => [...current, next * 10]);
    if (grows) {
      setCapacity(Math.max(1, capacity * 2));
      setAddress(`0x${(4096 + next * 256).toString(16)}`);
      setMessage(`Kapasitas penuh! Go mengalokasikan array baru, menyalin ${items.length} elemen, lalu menambahkan ${next * 10}.`);
      setMoved(true);
    } else {
      setMessage(`Masih ada ruang. Elemen ${next * 10} ditulis ke backing array yang sama.`);
      setMoved(false);
    }
  };
  const reset = () => { setItems([10, 20]); setCapacity(2); setAddress('0x1000'); setMessage('Slice memiliki 2 elemen dan kapasitas 2. Siap bertumbuh.'); setMoved(false); };
  return (
    <div className={`simulation ${embedded ? 'embedded' : ''}`}>
      <SimHeader title="Anatomi sebuah slice" subtitle="Amati hubungan slice header dengan backing array saat append dipanggil." />
      <div className="sim-code" tabIndex={0}><span>{'numbers := []int{10, 20}'}</span><span className="active">numbers = append(numbers, {(items.length + 1) * 10}) <i>← coba jalankan</i></span></div>
      <div className="slice-workbench">
        <div className="slice-header-box"><div className="box-label"><MemoryStick size={15} /> SLICE HEADER</div><div className="slice-fields"><span><small>pointer</small><strong>{address}</strong></span><span><small>length</small><strong>{items.length}</strong></span><span><small>capacity</small><strong>{capacity}</strong></span></div></div>
        <div className="slice-pointer-line"><i /><ArrowDown size={18} /><span>menunjuk ke</span></div>
        <div className={`backing-array ${moved ? 'array-moved' : ''}`}><div className="box-label"><Box size={15} /> BACKING ARRAY <span>{address}</span></div><div className="array-grid">{Array.from({ length: capacity }, (_, index) => <div className={`array-cell ${index >= items.length ? 'empty' : ''} ${index === items.length - 1 ? 'latest' : ''}`} key={index}><strong>{items[index] ?? '·'}</strong><small>index {index}</small></div>)}</div></div>
      </div>
      <div className="sim-explanation"><span className="insight-icon">i</span><p>{message}</p></div>
      <div className="sim-controls"><button className="button button-primary button-small" onClick={append} disabled={items.length >= 8}><Plus size={16} /> append({(items.length + 1) * 10})</button><button className="button button-ghost button-small" onClick={reset}><RotateCcw size={15} /> Ulangi</button><span>len = <strong>{items.length}</strong> · cap = <strong>{capacity}</strong></span></div>
    </div>
  );
}

export function PointerSimulation({ embedded = false }: { embedded?: boolean }) {
  const [score, setScore] = useState(80);
  const [changed, setChanged] = useState(false);
  const add = () => { setScore((value) => value + 10); setChanged(true); };
  return (
    <div className={`simulation ${embedded ? 'embedded' : ''}`}>
      <SimHeader title="Pointer: satu nilai, dua akses" subtitle="Lihat bagaimana fungsi mengubah nilai asli melalui alamat memori." />
      <div className="sim-code" tabIndex={0}><span>score := 80</span><span>func addBonus(value *int) {'{'} *value += 10 {'}'}</span><span className="active">addBonus(&score) <i>← kirim alamat, bukan salinan</i></span></div>
      <div className="pointer-workbench">
        <div className="pointer-variable"><div className="box-label">FUNGSI MAIN</div><div className="variable-card"><span>score</span><strong className={changed ? 'value-changed' : ''}>{score}</strong><small>alamat: 0x2000</small></div></div>
        <div className="pointer-path"><span>&score</span><div className="pointer-arrow"><i /><ArrowRight size={21} /></div><small>0x2000</small></div>
        <div className="pointer-variable"><div className="box-label">FUNGSI ADDBONUS</div><div className="variable-card pointer-card"><span>value *int</span><strong>0x2000</strong><small>menunjuk ke score</small></div></div>
      </div>
      <div className="sim-explanation"><span className="insight-icon">i</span><p>{changed ? `*value mengikuti alamat 0x2000 dan mengubah score menjadi ${score}. Tidak ada salinan nilai yang diubah.` : 'Variabel value menyimpan alamat score. Tanda * digunakan untuk mengikuti alamat tersebut.'}</p></div>
      <div className="sim-controls"><button className="button button-primary button-small" onClick={add}><Plus size={16} /> *value += 10</button><button className="button button-ghost button-small" onClick={() => { setScore(80); setChanged(false); }}><RotateCcw size={15} /> Reset</button><span>score = <strong>{score}</strong></span></div>
    </div>
  );
}

type Task = { id: number; label: string; icon: typeof Server; duration: number; color: string };
const tasks: Task[] = [
  { id: 1, label: 'API request', icon: Server, duration: 3, color: '#d9ed9b' },
  { id: 2, label: 'Database', icon: Database, duration: 5, color: '#9dc6d3' },
  { id: 3, label: 'Kirim email', icon: Mail, duration: 4, color: '#e6b18f' },
];

export function GoroutineSimulation({ embedded = false }: { embedded?: boolean }) {
  const [progress, setProgress] = useState([0, 0, 0]);
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);
  const [thread, setThread] = useState(0);
  const [activeTask, setActiveTask] = useState<number | null>(null);
  const progressRef = useRef(progress);
  useEffect(() => { progressRef.current = progress; }, [progress]);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setTick((value) => value + 1);
      setThread((value) => (value + 1) % 2);
      const unfinished = progressRef.current
        .map((value, index) => value < tasks[index].duration ? index : -1)
        .filter((index) => index >= 0);
      if (unfinished.length === 0) return;
      const chosen = unfinished[Math.floor(Math.random() * unfinished.length)];
      setActiveTask(chosen);
      setProgress((current) => current.map((value, index) => index === chosen ? value + 1 : value));
    }, 650);
    return () => window.clearInterval(timer);
  }, [running]);
  useEffect(() => {
    if (running && progress.every((value, index) => value >= tasks[index].duration)) setRunning(false);
  }, [progress, running]);
  const reset = () => { setRunning(false); setProgress([0, 0, 0]); setTick(0); setActiveTask(null); };
  const complete = progress.every((value, index) => value >= tasks[index].duration);
  return (
    <div className={`simulation ${embedded ? 'embedded' : ''}`}>
      <SimHeader title="Di dalam Go scheduler" subtitle="Tiga goroutine, dua thread. Amati runtime membagi pekerjaan selangkah demi selangkah." />
      <div className="scheduler-workbench">
        <div className="scheduler-tasks">{tasks.map((task, index) => { const Icon = task.icon; const done = progress[index] >= task.duration; const active = running && activeTask === index && !done; return <div className={`scheduler-task ${active ? 'active' : ''} ${done ? 'done' : ''}`} key={task.id}><span className="task-icon"><Icon size={18} /></span><div><strong>go task{task.id}()</strong><small>{task.label}</small><div className="task-progress"><i style={{ width: `${(progress[index] / task.duration) * 100}%`, background: task.color }} /></div></div><span className="task-state">{done ? <Check size={15} /> : active ? <Zap size={15} /> : <Clock3 size={15} />}{done ? 'selesai' : active ? 'berjalan' : 'menunggu'}</span></div>; })}</div>
        <div className="scheduler-engine"><div className="engine-ring"><span>Go</span><small>scheduler</small></div><div className="thread-row"><span className={running && thread === 0 ? 'running' : ''}>M0<small>OS thread</small></span><span className={running && thread === 1 ? 'running' : ''}>M1<small>OS thread</small></span></div></div>
      </div>
      <div className="sim-explanation"><span className="insight-icon">i</span><p>{complete ? `Semua goroutine selesai dalam ${tick} langkah simulasi. Program nyata tetap membutuhkan WaitGroup agar main menunggu.` : running ? `Langkah ${tick}: scheduler memilih goroutine yang siap dijalankan. Urutan aktual dapat berbeda setiap eksekusi.` : 'Goroutine bukan thread. Runtime Go menjadwalkan banyak goroutine ke thread OS yang lebih sedikit.'}</p></div>
      <div className="sim-controls"><button className="button button-primary button-small" onClick={() => { if (complete) reset(); setRunning(!running); }} disabled={complete}>{running ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}{running ? 'Jeda' : complete ? 'Selesai' : tick ? 'Lanjutkan' : 'Jalankan scheduler'}</button><button className="button button-ghost button-small" onClick={reset}><RotateCcw size={15} /> Reset</button><span>{progress.filter((value, index) => value >= tasks[index].duration).length} / 3 goroutine selesai</span></div>
    </div>
  );
}

export function ChannelSimulation({ embedded = false }: { embedded?: boolean }) {
  const [sent, setSent] = useState(false);
  const [buffered, setBuffered] = useState(false);
  const [animating, setAnimating] = useState(false);
  const send = () => { setAnimating(true); setSent(false); window.setTimeout(() => { setSent(true); setAnimating(false); }, 900); };
  const reset = () => { setSent(false); setAnimating(false); };
  return (
    <div className={`simulation ${embedded ? 'embedded' : ''}`}>
      <SimHeader title="Channel: bertemu di tengah" subtitle="Kirim pesan antar goroutine dan lihat perbedaan channel unbuffered dan buffered." />
      <div className="channel-mode" role="group" aria-label="Jenis channel"><button className={!buffered ? 'active' : ''} onClick={() => { setBuffered(false); reset(); }} aria-pressed={!buffered}>Unbuffered</button><button className={buffered ? 'active' : ''} onClick={() => { setBuffered(true); reset(); }} aria-pressed={buffered}>Buffered · cap 1</button></div>
      <div className="channel-workbench"><div className={`channel-endpoint ${animating ? 'sending' : ''}`}><span className="go-symbol">go</span><strong>Producer</strong><small>ch ← "halo"</small></div><div className={`channel-pipe ${animating ? 'transmitting' : ''} ${sent ? 'received' : ''}`}><div className="pipe-line"><i /><i /><i /></div><span className="channel-message">halo</span><div className="pipe-label">chan string{buffered && <small>1 slot tersedia</small>}</div></div><div className={`channel-endpoint ${sent ? 'has-message' : ''}`}><span className="go-symbol">go</span><strong>Receiver</strong><small>msg := ←ch</small>{sent && <span className="received-badge"><Check size={12} /> "halo"</span>}</div></div>
      <div className="sim-explanation"><span className="insight-icon">i</span><p>{sent ? buffered ? 'Pesan masuk ke buffer lalu diterima. Pengirim dapat melanjutkan tanpa menunggu rendezvous.' : 'Pengirim dan penerima bertemu. Transfer nilai selesai, keduanya dapat melanjutkan.' : buffered ? 'Dengan satu slot buffer, pengiriman pertama tidak harus menunggu penerima siap.' : 'Tanpa buffer, pengirim memblokir sampai penerima siap. Ini disebut rendezvous.'}</p></div>
      <div className="sim-controls"><button className="button button-primary button-small" onClick={send} disabled={animating}><Play size={15} fill="currentColor" /> Kirim "halo"</button><button className="button button-ghost button-small" onClick={reset}><RotateCcw size={15} /> Reset</button><span>{sent ? 'Pesan diterima ✓' : animating ? 'Pesan berpindah…' : 'Menunggu pengiriman'}</span></div>
    </div>
  );
}

export function HttpSimulation({ embedded = false }: { embedded?: boolean }) {
  const [stage, setStage] = useState(-1);
  const [running, setRunning] = useState(false);
  const stages = [
    { label: 'Request diterima', detail: 'GET /api/notes/42', icon: ArrowRight },
    { label: 'Middleware', detail: 'logging → autentikasi', icon: CircleDot },
    { label: 'Handler', detail: 'GetNote(ctx, 42)', icon: Server },
    { label: 'Response', detail: '200 OK · application/json', icon: Check },
  ];
  useEffect(() => {
    if (!running) return;
    if (stage >= stages.length - 1) { setRunning(false); return; }
    const timer = window.setTimeout(() => setStage((value) => value + 1), 850);
    return () => window.clearTimeout(timer);
  }, [running, stage, stages.length]);
  const run = () => { setStage(-1); setRunning(true); };
  return (
    <div className={`simulation ${embedded ? 'embedded' : ''}`}>
      <SimHeader title="Perjalanan sebuah HTTP request" subtitle="Ikuti request dari client, melalui middleware dan handler, hingga menjadi respons JSON." />
      <div className="http-workbench"><div className="http-client"><span>CLIENT</span><strong>Browser</strong><code>GET /api/notes/42</code></div><div className="http-server"><div className="http-server-title"><Server size={17} /><span>GO HTTP SERVER</span></div>{stages.map((item, index) => { const Icon = item.icon; return <div className={`http-stage ${stage === index ? 'active' : ''} ${stage > index ? 'done' : ''}`} key={item.label}><span><Icon size={16} /></span><div><strong>{item.label}</strong><code>{item.detail}</code></div>{stage > index && <Check size={15} />}</div>; })}</div><div className={`http-response ${stage === 3 ? 'visible' : ''}`}><span>200 OK</span><code>{'{ "id": 42, "title": "Belajar Go" }'}</code></div></div>
      <div className="sim-explanation"><span className="insight-icon">i</span><p>{stage < 0 ? 'Handler tidak bekerja sendirian. Request melewati lapisan yang masing-masing punya tanggung jawab.' : stage === 3 ? 'Respons kembali melalui lapisan middleware. Context request dibatalkan setelah siklus selesai.' : stages[stage].detail}</p></div>
      <div className="sim-controls"><button className="button button-primary button-small" onClick={run} disabled={running}><Play size={15} fill="currentColor" /> {stage >= 0 ? 'Kirim ulang request' : 'Kirim request'}</button><span>{running ? 'Request sedang diproses…' : stage === 3 ? 'Selesai dalam 4 tahap' : 'Server siap di :8080'}</span></div>
    </div>
  );
}

export const simulationTabs = [
  { id: 'slices', label: 'Slice & memori', description: 'Len, cap, dan backing array', icon: Box, component: SliceSimulation },
  { id: 'pointers', label: 'Pointer', description: 'Alamat dan perubahan nilai', icon: MemoryStick, component: PointerSimulation },
  { id: 'goroutines', label: 'Goroutine', description: 'Scheduler dan OS threads', icon: Zap, component: GoroutineSimulation },
  { id: 'channels', label: 'Channel', description: 'Pesan antar goroutine', icon: ChevronRight, component: ChannelSimulation },
  { id: 'http', label: 'HTTP request', description: 'Dari request ke response', icon: Server, component: HttpSimulation },
];
