import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Lock, Globe, Shield, Save } from 'lucide-react';

export const Settings: React.FC = () => {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [autoLock, setAutoLock] = useState('15');
  const [language, setLanguage] = useState('fr');

  return (
    <div className="space-y-6 pb-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Paramètres du Système</h1>
        <p className="text-xs text-slate-500 mt-1">
          Configuration des préférences d'affichage, alertes de péremption et sécurité de session.
        </p>
      </div>

      <div className="atb-card p-6 space-y-6 text-xs">
        {/* Notifications config */}
        <div className="space-y-3 border-b pb-4">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Bell className="w-4 h-4 text-atb-burgundy" /> Notifications & Alertes
          </h3>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="rounded text-atb-burgundy focus:ring-atb-burgundy"
            />
            <span className="font-medium text-slate-700">Alerte automatique par email lorsqu'une carte atteint l'expiration dans 30 jours.</span>
          </label>
        </div>

        {/* Security config */}
        <div className="space-y-3 border-b pb-4">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Lock className="w-4 h-4 text-atb-burgundy" /> Sécurité de session
          </h3>
          <div>
            <label className="block text-slate-600 font-medium mb-1">Verrouillage automatique d'inactivité</label>
            <select
              value={autoLock}
              onChange={(e) => setAutoLock(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg font-bold"
            >
              <option value="5">Après 5 minutes d'inactivité</option>
              <option value="15">Après 15 minutes d'inactivité</option>
              <option value="30">Après 30 minutes d'inactivité</option>
            </select>
          </div>
        </div>

        {/* Language config */}
        <div className="space-y-3">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Globe className="w-4 h-4 text-atb-burgundy" /> Langue de l'interface
          </h3>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 font-bold text-slate-800">
              <input type="radio" name="lang" value="fr" checked={language === 'fr'} onChange={() => setLanguage('fr')} />
              Français (Standard ATB)
            </label>
            <label className="flex items-center gap-2 font-bold text-slate-800">
              <input type="radio" name="lang" value="ar" checked={language === 'ar'} onChange={() => setLanguage('ar')} />
              العربية (Arabe)
            </label>
          </div>
        </div>

        <div className="pt-4 border-t flex justify-end">
          <button
            onClick={() => alert("Paramètres enregistrés avec succès.")}
            className="px-5 py-2.5 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-xl flex items-center gap-2 shadow"
          >
            <Save className="w-4 h-4" /> Enregistrer les modifications
          </button>
        </div>
      </div>
    </div>
  );
};
