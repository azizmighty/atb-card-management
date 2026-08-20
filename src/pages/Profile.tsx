import React from 'react';
import { useApp } from '../context/AppContext';
import { User as UserIcon, Shield, Mail, Building2, Key, CheckCircle } from 'lucide-react';

export const Profile: React.FC = () => {
  const { currentUser } = useApp();

  return (
    <div className="space-y-6 pb-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Profil Agent Guichet</h1>
        <p className="text-xs text-slate-500 mt-1">
          Informations personnelles, droits d'habilitation et paramètres de sécurité du compte.
        </p>
      </div>

      <div className="atb-card p-6 space-y-6">
        <div className="flex items-center gap-4 border-b pb-6">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.firstName}
            className="w-20 h-20 rounded-full object-cover border-4 border-atb-burgundy/20 shadow-md"
          />
          <div>
            <h2 className="text-xl font-black text-slate-900">{currentUser?.firstName} {currentUser?.lastName}</h2>
            <div className="text-xs text-slate-500 font-mono">Nom d'utilisateur: {currentUser?.username}</div>
            <div className="mt-2 flex items-center gap-2">
              <span className="atb-badge-burgundy font-bold">{currentUser?.roleName}</span>
              <span className="atb-badge-green font-bold">Session Active</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <div className="text-slate-400 font-bold uppercase text-[10px]">Email Professionnel</div>
            <div className="font-bold text-slate-800">{currentUser?.email}</div>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <div className="text-slate-400 font-bold uppercase text-[10px]">Agence de Rattachement</div>
            <div className="font-bold text-slate-800">{currentUser?.agencyName}</div>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <div className="text-slate-400 font-bold uppercase text-[10px]">Dernière Connexion</div>
            <div className="font-mono text-slate-800">{currentUser?.lastLogin || 'En cours'}</div>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <div className="text-slate-400 font-bold uppercase text-[10px]">Statut Sécurité</div>
            <div className="font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" /> Authentification 2FA Active
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
