import { NavLink } from 'react-router-dom';
import { FileText, FilePlus, Archive } from 'lucide-react';

const links = [
  { to: '/', label: 'Modelos', icon: FileText },
  { to: '/gerar', label: 'Gerar Contrato', icon: FilePlus },
  { to: '/contratos', label: 'Contratos Gerados', icon: Archive },
];

export function Navbar() {
  return (
    <nav className="bg-[#161830] border-b border-[#2A2D4A]">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#7C5CFC] rounded-lg flex items-center justify-center">
            <FileText size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold text-[#E8E8F0]">
            ContractGen
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#0D0F1A] rounded-xl p-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#7C5CFC] text-white shadow-lg shadow-[#7C5CFC]/20'
                    : 'text-[#8B8DA3] hover:text-[#E8E8F0] hover:bg-[#1C1F3A]'
                }`
              }
            >
              <link.icon size={16} />
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="w-8 h-8 rounded-full bg-[#7C5CFC]/20 flex items-center justify-center">
          <span className="text-xs font-bold text-[#7C5CFC]">U</span>
        </div>
      </div>
    </nav>
  );
}
