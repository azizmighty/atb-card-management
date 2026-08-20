import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Lock, User as UserIcon, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiService } from '../services/api';
import { RoleCode } from '../types';

interface LoginProps {
  onLoginSuccess: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const { users, setCurrentUser } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanUser = username.trim();
    const cleanPass = password.trim();

    if (!cleanUser) {
      setError('Veuillez saisir votre nom d\'utilisateur.');
      return;
    }

    if (!cleanPass) {
      setError('Veuillez saisir votre mot de passe.');
      return;
    }

    // Attempt backend API login first
    try {
      const apiResponse = await apiService.login(cleanUser, cleanPass);
      if (apiResponse && apiResponse.success && apiResponse.user) {
        const u = apiResponse.user;
        const mappedUser = {
          id: String(u.id),
          username: u.username,
          firstName: u.first_name || u.firstName || 'User',
          lastName: u.last_name || u.lastName || '',
          email: u.email,
          role: (u.role?.code === 'ADMIN' ? 'ADMIN' : 'AGENT') as RoleCode,
          roleName: u.role?.name || (u.role_id === 1 ? 'Administrateur' : 'Agent Guichet'),
          agencyId: String(u.agency_id || 'ag-1'),
          agencyName: u.agency?.name || 'Tunis Centre',
          status: 'Active' as const,
          avatar: u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
        };
        setCurrentUser(mappedUser);
        onLoginSuccess();
        return;
      }
    } catch (apiErr) {
      console.warn('Backend API login error, trying fallback:', apiErr);
    }

    // Fallback lookup by username if backend is offline or for demo users
    const foundUser = users.find(u => u.username.toLowerCase() === cleanUser.toLowerCase());

    if (!foundUser) {
      setError('Nom d\'utilisateur introuvable. Utilisez "m.ali" ou "admin".');
      return;
    }

    if (cleanPass.length < 3) {
      setError('Le mot de passe doit comporter au moins 3 caractères.');
      return;
    }

    // Login successful (fallback)
    setCurrentUser(foundUser);
    onLoginSuccess();
  };

  const handleQuickFill = (demoUser: string) => {
    setUsername(demoUser);
    setPassword('atb2026');
    setError('');
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-900 font-sans">
      {/* Left Branding Banner with Bank Imagery */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-atb-burgundy overflow-hidden flex-col justify-between p-12 text-white">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?auto=format&fit=crop&q=80&w=1200')` }}
        />
        
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-2 shadow-xl">
            <div className="w-full h-full border-2 border-atb-burgundy rounded flex items-center justify-center font-black text-atb-burgundy text-lg">
              ATB
            </div>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">ARAB TUNISIAN BANK</h1>
            <p className="text-xs text-white/70">البنك العربي تونس</p>
          </div>
        </div>

        <div className="relative z-10 max-w-md space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold border border-white/20">
            <Shield className="w-3.5 h-3.5 text-amber-400" /> Application Interne Employés
          </div>
          <h2 className="text-4xl font-extrabold leading-tight">
            Système de gestion des cartes bancaires
          </h2>
          <p className="text-sm text-white/80 leading-relaxed">
            Plateforme sécurisée de localisation, gestion et traçabilité en temps réel des cartes Visa et Mastercard stockées dans les agences de la banque.
          </p>

          <div className="pt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Matrice de stockage en tiroir</span>
            </div>
            <div className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Recherche instantanée CIN</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-white/50 border-t border-white/10 pt-4 flex items-center justify-between">
          <span>Direction des Systèmes d'Information © 2026</span>
          <span>Support: +216 71 100 200</span>
        </div>
      </div>

      {/* Right Login Form Container */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-slate-50">
        <div className="w-full max-w-md space-y-6 bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-slate-200">
          <div className="text-center space-y-2">
            <div className="lg:hidden flex justify-center mb-4">
              <div className="w-14 h-14 bg-atb-burgundy text-white rounded-xl flex items-center justify-center font-black text-xl shadow-lg">
                ATB
              </div>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Connexion Agent</h2>
            <p className="text-xs text-slate-500">Veuillez vous identifier avec vos identifiants bancaires.</p>
          </div>

          {error && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            {/* Username */}
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Nom d'utilisateur *</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => { setUsername(e.target.value); setError(''); }}
                  placeholder="Entrez votre nom d'utilisateur (ex: m.ali)"
                  className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-atb-burgundy focus:bg-white focus:outline-none transition-all text-slate-800 font-medium"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-bold text-slate-700">Mot de passe *</label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Veuillez contacter le support informatique DSI au 71 100 200 pour réinitialiser votre mot de passe."); }} className="text-atb-burgundy hover:underline font-semibold text-[11px]">
                  Mot de passe oublié ?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="Entrez votre mot de passe"
                  className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-atb-burgundy focus:bg-white focus:outline-none transition-all text-slate-800 font-medium"
                />
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-atb-burgundy focus:ring-atb-burgundy"
                />
                <span className="text-slate-600 font-medium">Se souvenir de moi</span>
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-atb-burgundy/20 transition-all text-sm"
            >
              <span>Se connecter</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Fill Buttons */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <div className="text-[11px] font-bold text-slate-500 text-center uppercase tracking-wider">
              Remplir automatiquement pour test :
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleQuickFill('m.ali')}
                className="p-2.5 bg-slate-100 hover:bg-atb-burgundy-50 text-slate-800 hover:text-atb-burgundy border rounded-xl font-bold transition-all text-center"
              >
                Agent Guichet (m.ali)
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('admin')}
                className="p-2.5 bg-slate-100 hover:bg-purple-50 text-slate-800 hover:text-purple-700 border rounded-xl font-bold transition-all text-center"
              >
                Administrateur (admin)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
