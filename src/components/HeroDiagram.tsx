import { useEffect, useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';

const tasks = ['Request API', 'Baca database', 'Kirim email'];

export default function HeroDiagram() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % 3), 1800);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="hero-visual" aria-label="Simulasi scheduler goroutine">
      <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
      <div className="mental-card">
        <div className="mental-card-header"><span><i /> SIMULASI LANGSUNG</span><button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Jeda simulasi' : 'Putar simulasi'}>{playing ? <Pause size={14} /> : <Play size={14} />}</button></div>
        <div className="mental-title"><span>MENTAL MODEL · 04</span><h2>Banyak pekerjaan.<br />Satu orkestrasi.</h2></div>
        <div className="scheduler-diagram">
          <div className="goroutine-list">
            {tasks.map((task, index) => <div key={task} className={`goroutine-node ${active === index ? 'active' : ''}`}><span className="go-symbol">go</span><span>{task}<small>goroutine {index + 1}</small></span><i /></div>)}
          </div>
          <div className="diagram-connectors" aria-hidden="true"><svg viewBox="0 0 70 160" preserveAspectRatio="none"><path d="M0 25 C60 25 10 80 70 80 M0 80 L70 80 M0 135 C60 135 10 80 70 80" /></svg><span className="moving-packet" style={{ top: `${18 + active * 43}%` }} /></div>
          <div className="scheduler-core"><div className="core-ring"><span>Go</span><small>scheduler</small></div><ArrowDown size={17} /><div className="thread-stack"><i /><i /><i /></div><small>CPU threads</small></div>
        </div>
        <div className="mental-insight"><span>“</span><p>Goroutine itu ringan.<br /><strong>Scheduler Go yang mengatur gilirannya.</strong></p></div>
      </div>
      <div className="floating-note"><span className="note-check">✓</span><div><strong>Konsep jadi terlihat.</strong><small>Coba, amati, lalu pahami.</small></div></div>
      <span className="visual-code-tag">go func()</span>
    </div>
  );
}
