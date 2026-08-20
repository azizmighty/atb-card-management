import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, Search, Phone, Mail, MapPin, CreditCard, Landmark, Grid, Printer, UserPlus } from 'lucide-react';
import { Client, Card, Account } from '../types';

interface ClientsProps {
  setActiveTab: (tab: string) => void;
}

export const Clients: React.FC<ClientsProps> = ({ setActiveTab }) => {
  const { clients, cards, accounts, setReceiptModalCard, setShowAddClientModal } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const filteredClients = clients.filter(c => 
    c.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.cin.includes(searchQuery) ||
    c.phone.includes(searchQuery)
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Répertoire des Clients ATB</h1>
          <p className="text-xs text-slate-500 mt-1">
            Consultation des dossiers clients, de leurs comptes associés et de l'emplacement de leurs cartes bancaires.
          </p>
        </div>

        <button
          onClick={() => setShowAddClientModal(true)}
          className="px-4 py-2.5 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md shrink-0"
        >
          <UserPlus className="w-4 h-4" /> Enregistrer Nouveau Client
        </button>
      </div>

      {/* Filter Bar */}
      <div className="atb-card p-4 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher un client par CIN, Nom, Téléphone..."
            className="w-full pl-9 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
          />
        </div>

        <div className="text-xs text-slate-500 font-semibold">
          Total clients: <strong className="text-slate-900">{filteredClients.length}</strong>
        </div>
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.length === 0 ? (
          <div className="lg:col-span-3 atb-card p-12 text-center text-slate-400 space-y-3">
            <Users className="w-12 h-12 text-slate-300 mx-auto" />
            <div className="text-sm font-bold text-slate-700">Aucun client trouvé dans la base de données.</div>
            <p className="text-xs text-slate-500">Cliquez sur "+ Enregistrer Nouveau Client" pour créer un nouveau dossier client.</p>
          </div>
        ) : (
          filteredClients.map(cli => {
            const clientCards = cards.filter(c => c.clientId === cli.id);
            const clientAccounts = accounts.filter(a => a.clientId === cli.id);

            return (
              <div
                key={cli.id}
                className="atb-card p-5 space-y-4 flex flex-col justify-between hover:border-atb-burgundy/40"
              >
                <div className="space-y-3">
                  {/* Client Avatar & Name */}
                  <div className="flex items-center gap-3">
                    <img
                      src={cli.photoUrl}
                      alt={cli.firstName}
                      className="w-12 h-12 rounded-full object-cover border-2 border-atb-burgundy/20 shadow-sm"
                    />
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">{cli.firstName} {cli.lastName}</h3>
                      <div className="text-xs text-slate-500 font-semibold">CIN : {cli.cin}</div>
                    </div>
                  </div>

                  {/* Contacts */}
                  <div className="space-y-1.5 text-xs text-slate-600 border-t pt-3 border-slate-100">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-atb-burgundy shrink-0" />
                      <span>{cli.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{cli.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{cli.address}</span>
                    </div>
                  </div>

                  {/* Accounts & Cards Summary */}
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
                    <div className="text-[10px] uppercase font-bold text-slate-400">Comptes Rattachés ({clientAccounts.length})</div>
                    {clientAccounts.map(acc => (
                      <div key={acc.id} className="text-[11px] font-mono font-semibold text-slate-800">
                        {acc.accountNumber} ({acc.currency})
                      </div>
                    ))}

                    <div className="text-[10px] uppercase font-bold text-slate-400 pt-1">Cartes ({clientCards.length})</div>
                    {clientCards.map(c => (
                      <div key={c.id} className="flex items-center justify-between text-[11px] font-mono">
                        <span>{c.brand} ({c.cardNumberMasked.slice(-4)})</span>
                        <span className="font-bold text-atb-burgundy">
                          Cab {c.cabinetCode} / Tir {c.drawerNumber} / {c.rowLetter}{c.colNumber}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action */}
                <button
                  onClick={() => setSelectedClient(cli)}
                  className="w-full py-2 bg-slate-100 hover:bg-atb-burgundy hover:text-white text-slate-800 font-bold rounded-lg text-xs transition-colors"
                >
                  Voir le dossier complet
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Client Detail Modal */}
      {selectedClient && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 p-6 space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={selectedClient.photoUrl}
                  alt={selectedClient.firstName}
                  className="w-14 h-14 rounded-full object-cover border-2 border-atb-burgundy"
                />
                <div>
                  <h2 className="text-lg font-black text-slate-900">{selectedClient.firstName} {selectedClient.lastName}</h2>
                  <div className="text-xs text-slate-500 font-mono">CIN: {selectedClient.cin} • Agence: {selectedClient.agencyName}</div>
                </div>
              </div>
              <button onClick={() => setSelectedClient(null)} className="text-slate-400 hover:text-slate-700 font-bold">✕</button>
            </div>

            {/* Linked Accounts */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-700 uppercase">Comptes Bancaires</h4>
              {accounts.filter(a => a.clientId === selectedClient.id).map(acc => (
                <div key={acc.id} className="p-3 bg-slate-50 border rounded-xl text-xs flex justify-between font-mono">
                  <span className="font-bold text-slate-900">{acc.accountNumber}</span>
                  <span className="atb-badge-green">{acc.status}</span>
                </div>
              ))}
            </div>

            {/* Linked Cards */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-700 uppercase">Cartes bancaires actives</h4>
              {cards.filter(c => c.clientId === selectedClient.id).map(card => (
                <div key={card.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                  <div className="space-y-1">
                    <div className="font-bold text-slate-900">{card.brand} {card.type}</div>
                    <div className="font-mono text-slate-600">{card.cardNumberMasked} (Exp: {card.expiryDate})</div>
                    <div className="font-mono text-atb-burgundy font-bold">
                      Localisation : Cabinet {card.cabinetCode} / Tiroir {card.drawerNumber} / Cellule {card.rowLetter}{card.colNumber}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => { setSelectedClient(null); setActiveTab('matrix'); }}
                      className="px-3 py-1.5 bg-atb-burgundy text-white font-bold rounded-lg text-xs flex items-center gap-1"
                    >
                      <Grid className="w-3.5 h-3.5" /> Voir Matrice
                    </button>
                    <button
                      onClick={() => { setSelectedClient(null); setReceiptModalCard(card); }}
                      className="px-3 py-1.5 bg-slate-200 text-slate-800 font-bold rounded-lg text-xs flex items-center gap-1"
                    >
                      <Printer className="w-3.5 h-3.5" /> Reçu
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-right">
              <button
                onClick={() => setSelectedClient(null)}
                className="px-4 py-2 bg-slate-200 font-bold text-xs rounded-lg text-slate-700 hover:bg-slate-300"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
