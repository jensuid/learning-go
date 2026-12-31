import { Link } from 'react-router-dom';

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="brand" aria-label="RuangGo — Beranda">
      <svg className="brand-mark" width="38" height="38" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <path d="M8 12.5h12v6h-5v13H8v-19Z" fill="currentColor" />
        <path d="M24 12.5h7v19h-7v-19Z" fill="currentColor" />
        <circle cx="11" cy="8" r="3" fill="#EAA27E" />
        <path d="M18 25h13" stroke="currentColor" strokeWidth="3" />
      </svg>
      {!compact && <span>ruang<span>go</span><i>.</i></span>}
    </Link>
  );
}
