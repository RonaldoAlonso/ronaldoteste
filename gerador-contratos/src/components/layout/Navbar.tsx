import { NavLink } from 'react-router-dom';
import { FileText, FilePlus, Archive } from 'lucide-react';

const links = [
  { to: '/', label: 'Modelos', icon: FileText },
  { to: '/gerar', label: 'Gerar Contrato', icon: FilePlus },
  { to: '/contratos', label: 'Contratos Gerados', icon: Archive },
];

export function Navbar() {
  return (
    <nav className="border-b border-[var(--border)] bg-[var(--bg-surface)]/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[var(--accent)] rounded-lg flex items-center justify-center shadow-md shadow-[var(--accent)]/10">
            <FileText size={17} className="text-[#0A0908]" />
          </div>
          <span className="text-lg font-display text-[var(--text-primary)] tracking-wide">
            ContractGen
          </span>
        </div>

        <div className="flex items-center gap-0.5 bg-[var(--bg-base)] rounded-xl p-1 border border-[var(--border)]">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[var(--accent)] text-[#0A0908] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`
              }
            >
              <link.icon size={15} />
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="w-9 h-9 rounded-full bg-[var(--accent-dim)] border border-[var(--accent)]/20 flex items-center justify-center">
          <span className="text-xs font-bold text-[var(--accent)]">U</span>
        </div>
      </div>
    </nav>
  );
}
