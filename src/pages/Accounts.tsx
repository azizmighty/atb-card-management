import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Landmark, Search, CreditCard, User } from 'lucide-react';

export const Accounts: React.FC = () => {
  const { accounts, clients, cards } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAccounts = accounts.filter(a => {
    const client = clients.find(c => c.id === a.clientId);
    return a.accountNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client?.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client?.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client?.cin.includes(searchQuery);
  });

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Gestion des Comptes Clients</h1>
        <p className="text-xs text-slate-500 mt-1">
          Comptes bancaires rattachés aux cartes stockées dans le réseau d'agences ATB.
        </p>
      </div>

      <div className="atb-card p-4 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par N° Compte (RIB), CIN, Nom..."
            className="w-full pl-9 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
          />
        </div>
      </div>

      <div className="atb-card overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 border-b border-slate-200 font-bold text-slate-700 uppercase text-[10px]">
            <tr>
              <th className="p-3.5">Numéro de Compte / RIB</th>
              <th className="p-3.5">Titulaire du Compte</th>
              <th className="p-3.5">Devise</th>
              <th className="p-3.5">Date d'Ouverture</th>
              <th className="p-3.5">Statut</th>
              <th className="p-3.5">Cartes Rattachées</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredAccounts.map(acc => {
              const client = clients.find(c => c.id === acc.clientId);
              const linkedCards = cards.filter(c => c.accountId === acc.id);

              return (
                <tr key={acc.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-mono font-bold text-atb-burgundy">
                    {acc.accountNumber}
                  </td>
                  <td className="p-3.5">
                    <div className="font-bold text-slate-900">{client ? `${client.firstName} ${client.lastName}` : 'Client inconnu'}</div>
                    <div className="text-slate-500 font-mono text-[11px]">CIN: {client?.cin}</div>
                  </td>
                  <td className="p-3.5 font-bold text-slate-700">{acc.currency}</td>
                  <td className="p-3.5 text-slate-600">{acc.openingDate}</td>
                  <td className="p-3.5">
                    <span className="atb-badge-green">{acc.status}</span>
                  </td>
                  <td className="p-3.5">
                    {linkedCards.map(c => (
                      <span key={c.id} className="inline-block bg-slate-100 text-slate-800 font-mono text-[11px] px-2 py-0.5 rounded border border-slate-200 mr-1">
                        {c.brand} ({c.cardNumberMasked.slice(-4)})
                      </span>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
