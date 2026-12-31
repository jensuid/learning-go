import { useState } from 'react';
import { ArrowRight, BookOpen, FlaskConical, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import { simulationTabs } from '../components/Simulations';

export default function Lab() {
  const [active, setActive] = useState('slices');
  const selected = simulationTabs.find((item) => item.id === active) ?? simulationTabs[0];
  const Simulation = selected.component;
  return (
    <div className="lab-page page-width">
      <section className="page-hero lab-hero"><div><span className="eyebrow">LAB VISUAL RUANGGO</span><h1>Jangan hanya dibayangkan.<br /><em>Lihat cara kerjanya.</em></h1><p>Model mental yang kuat lahir dari mengamati sebab dan akibat. Gerakkan konsep Go sesuai ritmemu.</p></div><div className="lab-hero-icon"><FlaskConical size={48} strokeWidth={1.2} /><span>5 eksperimen<br />tanpa instalasi</span></div></section>
      <div className="lab-layout">
        <aside className="lab-sidebar"><span className="eyebrow">PILIH EKSPERIMEN</span>{simulationTabs.map((item, index) => { const Icon = item.icon; return <button key={item.id} className={active === item.id ? 'active' : ''} onClick={() => setActive(item.id)} aria-pressed={active === item.id}><span className="lab-tab-number">0{index + 1}</span><span className="lab-tab-icon"><Icon size={19} /></span><span><strong>{item.label}</strong><small>{item.description}</small></span><ArrowRight size={16} /></button>; })}<div className="lab-tip"><Lightbulb size={18} /><p><strong>Cara belajar di lab</strong>Buat prediksi dahulu, jalankan simulasi, lalu jelaskan hasilnya dengan bahasamu sendiri.</p></div></aside>
        <div className="lab-stage"><Simulation key={active} /><div className="lab-related"><BookOpen size={18} /><span>Ingin memahami teori di balik simulasi ini?</span><Link to={`/belajar/${active === 'http' ? 'http-server' : active}`}>Baca materi lengkap <ArrowRight size={15} /></Link></div></div>
      </div>
    </div>
  );
}
