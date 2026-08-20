import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search, Bell, Shield, User as UserIcon, Building2, ChevronDown, Check, LogOut, FileText
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab: _activeTab, setActiveTab }) => {
  const {
    currentUser, switchUserRole, agencies, selectedAgencyId, setSelectedAgencyId,
    notifications, markNotificationAsRead, globalSearchQuery, setGlobalSearchQuery, setCurrentUser
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const selectedAgency = agencies.find(a => a.id === selectedAgencyId);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearchQuery.trim()) {
      setActiveTab('search');
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 px-4 md:px-6 flex items-center justify-between shadow-sm">
      {/* Search Input */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            placeholder="Rechercher par CIN, nom, compte, carte..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-100/80 border border-transparent rounded-lg focus:bg-white focus:border-atb-burgundy focus:outline-none transition-all"
          />
        </form>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Agency Dropdown */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700">
          <Building2 className="w-3.5 h-3.5 text-atb-burgundy" />
          <select
            value={selectedAgencyId}
            onChange={(e) => setSelectedAgencyId(e.target.value)}
            className="bg-transparent focus:outline-none font-semibold cursor-pointer text-slate-800"
          >
            {agencies.map(ag => (
              <option key={ag.id} value={ag.id}>{ag.name}</option>
            ))}
          </select>
        </div>

        {/* Role Switcher Demo Badge */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              currentUser?.role === 'ADMIN'
                ? 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100'
                : 'bg-atb-burgundy-50 text-atb-burgundy border-atb-burgundy/20 hover:bg-atb-burgundy-100'
            }`}
            title="Cliquez pour changer de rôle (Mode démonstration)"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>{currentUser?.roleName}</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-1 text-xs">
              <div className="px-3 py-2 text-[10px] uppercase font-bold text-slate-400 tracking-wider">Changer de profil</div>
              <button
                onClick={() => { switchUserRole('AGENT'); setShowRoleMenu(false); }}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between ${currentUser?.role === 'AGENT' ? 'bg-atb-burgundy-50 text-atb-burgundy font-semibold' : 'hover:bg-slate-50 text-slate-700'}`}
              >
                <span>Agent Guichet (Mohamed Ali)</span>
                {currentUser?.role === 'AGENT' && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => { switchUserRole('ADMIN'); setShowRoleMenu(false); }}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between ${currentUser?.role === 'ADMIN' ? 'bg-purple-50 text-purple-700 font-semibold' : 'hover:bg-slate-50 text-slate-700'}`}
              >
                <span>Administrateur (Admin)</span>
                {currentUser?.role === 'ADMIN' && <Check className="w-3.5 h-3.5" />}
              </button>
            </div>
          )}
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-600 hover:text-atb-burgundy hover:bg-slate-100 rounded-lg relative transition-all"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-atb-burgundy rounded-full ring-2 ring-white"></span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
              <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="font-semibold text-xs text-slate-800">Notifications ({unreadCount} non lues)</span>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-400">Aucune notification</div>
                ) : (
                  notifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationAsRead(n.id)}
                      className={`p-3 text-xs cursor-pointer hover:bg-slate-50 transition-colors ${!n.isRead ? 'bg-amber-50/40' : ''}`}
                    >
                      <div className="font-semibold text-slate-800 flex items-center justify-between">
                        <span>{n.title}</span>
                        <span className="text-[10px] text-slate-400">{n.createdAt}</span>
                      </div>
                      <p className="text-slate-600 mt-0.5">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative pl-2 border-l border-slate-200">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2.5 hover:opacity-85 transition-opacity"
          >
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
              alt={currentUser?.firstName}
              className="w-9 h-9 rounded-full object-cover border-2 border-atb-burgundy/20"
            />
            <div className="hidden md:block text-left">
              <div className="text-xs font-bold text-slate-900 leading-tight">
                {currentUser?.firstName} {currentUser?.lastName}
              </div>
              <div className="text-[10px] text-slate-500">{selectedAgency?.name || currentUser?.agencyName}</div>
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-1 text-xs">
              <div className="p-3 border-b border-slate-100 bg-slate-50 rounded-t-lg">
                <div className="font-bold text-slate-900">{currentUser?.firstName} {currentUser?.lastName}</div>
                <div className="text-[10px] text-slate-500">{currentUser?.email}</div>
              </div>
              <div className="py-1">
                <button
                  onClick={() => { setActiveTab('profile'); setShowUserMenu(false); }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2 rounded-md"
                >
                  <UserIcon className="w-4 h-4 text-slate-400" /> Mon Profil
                </button>
                <button
                  onClick={() => { setActiveTab('audit'); setShowUserMenu(false); }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2 rounded-md"
                >
                  <FileText className="w-4 h-4 text-slate-400" /> Journal d'activités
                </button>
              </div>
              <div className="border-t border-slate-100 pt-1">
                <button
                  onClick={() => setCurrentUser(null)}
                  className="w-full text-left px-3 py-2 hover:bg-rose-50 text-rose-600 flex items-center gap-2 rounded-md font-medium"
                >
                  <LogOut className="w-4 h-4" /> Se déconnecter
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
