import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard, Search, Grid, MoveHorizontal, Users, CreditCard,
  Building2, BarChart3, FileSpreadsheet, ShieldAlert, UserCheck, Settings,
  Landmark
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { currentUser } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard, roles: ['ADMIN', 'AGENT'] },
    { id: 'search', label: 'Recherche carte', icon: Search, roles: ['ADMIN', 'AGENT'] },
    { id: 'matrix', label: 'Matrice de stockage', icon: Grid, roles: ['ADMIN', 'AGENT'] },
    { id: 'movements', label: 'Déplacements', icon: MoveHorizontal, roles: ['ADMIN', 'AGENT'] },
    { id: 'clients', label: 'Clients', icon: Users, roles: ['ADMIN', 'AGENT'] },
    { id: 'cards', label: 'Gestion Cartes', icon: CreditCard, roles: ['ADMIN', 'AGENT'] },
    { id: 'accounts', label: 'Comptes', icon: Landmark, roles: ['ADMIN', 'AGENT'] },
    { id: 'agencies', label: 'Agences', icon: Building2, roles: ['ADMIN', 'AGENT'] },
    { id: 'statistics', label: 'Statistiques', icon: BarChart3, roles: ['ADMIN', 'AGENT'] },
    { id: 'reports', label: 'Rapports', icon: FileSpreadsheet, roles: ['ADMIN', 'AGENT'] },
    { id: 'audit', label: 'Journaux d\'audit', icon: ShieldAlert, roles: ['ADMIN', 'AGENT'] },
    { id: 'users', label: 'Utilisateurs & Rôles', icon: UserCheck, roles: ['ADMIN'] },
    { id: 'settings', label: 'Paramètres', icon: Settings, roles: ['ADMIN', 'AGENT'] },
  ];

  const filteredNavItems = navItems.filter(item => 
    currentUser ? item.roles.includes(currentUser.role) : true
  );

  return (
    <aside className="w-64 bg-atb-burgundy text-white flex flex-col shrink-0 shadow-lg z-40 select-none">
      {/* Brand Header */}
      <div className="h-16 px-6 flex items-center gap-3 bg-atb-burgundy-hover border-b border-white/10">
        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center p-1.5 shadow-md">
          <div className="w-full h-full border-2 border-atb-burgundy rounded flex items-center justify-center font-black text-atb-burgundy text-sm tracking-tighter">
            ATB
          </div>
        </div>
        <div>
          <div className="font-extrabold tracking-wide text-sm text-white leading-tight">
            ATB TUNISIA
          </div>
          <div className="text-[10px] text-white/70 font-medium">
            Gestion Cartes Bancaires
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/50">
          Menu Principal
        </div>

        {filteredNavItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                isActive
                  ? 'bg-white text-atb-burgundy shadow-md translate-x-1'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-atb-burgundy' : 'text-white/70'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sidebar Footer info */}
      <div className="p-4 border-t border-white/10 text-center bg-atb-burgundy-hover text-[11px] text-white/60">
        <div>Système interne v2.4</div>
        <div className="text-[9px] text-white/40 mt-0.5">Arab Tunisian Bank © 2026</div>
      </div>
    </aside>
  );
};
