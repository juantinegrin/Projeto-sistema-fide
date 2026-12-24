import React from 'react';
import {
  Calendar,
  Users,
  BookOpen,
  DollarSign,
  GraduationCap,
  Code2,
} from 'lucide-react';

export type ActiveTab =
  | 'SCHEDULE'
  | 'PEOPLE'
  | 'PEDAGOGICAL'
  | 'FINANCIAL'
  | 'STUDENT_PORTAL'
  | 'ARCHITECTURE';

export type UserViewRole = 'ADMIN' | 'STUDENT';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  userRole: UserViewRole;
  setUserRole: (role: UserViewRole) => void;
  overdueInvoicesCount?: number;
  availableCreditsCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  overdueInvoicesCount = 0,
  availableCreditsCount = 0,
}) => {
  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'SCHEDULE', label: 'Grade & Agenda', icon: <Calendar className="w-4 h-4" /> },
    { id: 'PEOPLE', label: 'Pessoas & Matrículas', icon: <Users className="w-4 h-4" /> },
    { id: 'PEDAGOGICAL', label: 'Diário Pedagógico', icon: <BookOpen className="w-4 h-4" /> },
    {
      id: 'FINANCIAL',
      label: 'Financeiro & Repasses',
      icon: <DollarSign className="w-4 h-4" />,
      badge: overdueInvoicesCount > 0 ? overdueInvoicesCount : undefined,
    },
    {
      id: 'STUDENT_PORTAL',
      label: 'Portal do Aluno',
      icon: <GraduationCap className="w-4 h-4" />,
      badge: availableCreditsCount > 0 ? availableCreditsCount : undefined,
    },
    { id: 'ARCHITECTURE', label: 'Especificações & DDL', icon: <Code2 className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#7c7e80]/25 bg-[#141515]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Linha superior: Logo Proj. Fide + Seletor de perfil */}
        <div className="flex items-center justify-between gap-4 py-3.5">
          <button
            type="button"
            onClick={() => setActiveTab('SCHEDULE')}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            {/* Logo Proj. Fide em elemento SVG (não depende de PNG) */}
            <div className="h-10 w-10 rounded-xl fide-teal-surface border border-[#2aa3b0]/50 flex items-center justify-center shadow-md transition group-hover:scale-105">
              <svg
                viewBox="0 0 64 64"
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="32" cy="32" r="24" />
                <ellipse cx="32" cy="32" rx="11" ry="24" />
                <line x1="8" y1="32" x2="56" y2="32" />
                <line x1="32" y1="8" x2="32" y2="56" />
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-tight text-white">
                  Proj. <span className="italic font-serif font-bold text-[#2aa3b0]">Fide</span>
                </span>
                <span className="hidden sm:inline-flex items-center rounded-full bg-[#1b8c98]/20 border border-[#1b8c98]/40 px-2 py-0.5 text-[10px] font-bold text-[#2aa3b0]">
                  ESCOLA DE MÚSICA
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Gestão Escolar Musical
              </p>
            </div>
          </button>

          {/* Alternador Coordenação / Portal Aluno */}
          <div className="flex items-center bg-[#1c1e1f] p-1 rounded-xl border border-[#7c7e80]/30 text-xs">
            <button
              type="button"
              onClick={() => {
                setUserRole('ADMIN');
                if (activeTab === 'STUDENT_PORTAL') setActiveTab('SCHEDULE');
              }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                userRole === 'ADMIN'
                  ? 'fide-teal-surface text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Coordenação / Admin
            </button>
            <button
              type="button"
              onClick={() => {
                setUserRole('STUDENT');
                setActiveTab('STUDENT_PORTAL');
              }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                userRole === 'STUDENT'
                  ? 'fide-teal-surface text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Portal Aluno
            </button>
          </div>
        </div>

        {/* Navegação por abas */}
        <nav className="flex items-center gap-1.5 overflow-x-auto pb-2.5 -mx-1 px-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setUserRole(item.id === 'STUDENT_PORTAL' ? 'STUDENT' : 'ADMIN');
                }}
                className={`flex items-center gap-2 whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#1b8c98]/20 text-[#2aa3b0] border-[#1b8c98]/50 shadow-sm'
                    : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="ml-0.5 rounded-full bg-[#1b8c98] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};