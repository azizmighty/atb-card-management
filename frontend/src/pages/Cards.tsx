import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CreditCard, Search, Filter, Printer, MoveRight, Grid, Plus, Mail, Trash2 } from 'lucide-react';
import { CardStatus, Card } from '../types';
import { SendEmailModal } from '../components/modals/SendEmailModal';

interface CardsProps {
  setActiveTab: (tab: string) => void;
}

export const Cards: React.FC<CardsProps> = ({ setActiveTab }) => {
  const { cards, updateCardStatus, setReceiptModalCard, setMoveModalCard, setShowAddCardModal, clearAllData, resetDemoData } = useApp();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [emailModalCard, setEmailModalCard] = useState<Card | null>(null);

  const filteredCards = cards.filter(c => {
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesSearch = 
      c.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.cin.includes(searchQuery) ||
      c.cardNumberMasked.includes(searchQuery);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Gestion de l'Inventaire des Cartes</h1>
          <p className="text-xs text-slate-500 mt-1">
            Inventaire global des cartes bancaires stockées au guichet, prêtes à être délivrées.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddCardModal(true)}
            className="px-4 py-2.5 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md transition-all"
          >
            <Plus className="w-4 h-4" /> Enregistrer Nouvelle Carte
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="atb-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par CIN, client, numéro..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
          />
        </div>

        {/* Status Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {['all', 'En stock', 'À remettre', 'Remise', 'Expirée'].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-full transition-all ${
                statusFilter === status
                  ? 'bg-atb-burgundy text-white shadow-sm font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status === 'all' ? 'Toutes' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Data Clear / Reset Controls */}
      <div className="flex items-center justify-between text-xs text-slate-500 bg-slate-100/70 p-3 rounded-xl border border-slate-200">
        <div>Total cartes enregistrées: <strong className="text-slate-900 font-bold">{cards.length}</strong></div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => resetDemoData()}
            className="text-atb-burgundy hover:underline font-semibold"
          >
            Recharger données de démo
          </button>
          <span>•</span>
          <button
            onClick={() => { if (confirm("Voulez-vous réinitialiser l'inventaire pour démarrer à vide ?")) clearAllData(); }}
            className="text-rose-600 hover:underline font-semibold"
          >
            Vider inventaire (Démarrage à vide)
          </button>
        </div>
      </div>

      {/* Cards Table */}
      <div className="atb-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 border-b border-slate-200 font-bold text-slate-700 uppercase text-[10px]">
              <tr>
                <th className="p-3.5">N° Carte & Marque</th>
                <th className="p-3.5">Titulaire (CIN)</th>
                <th className="p-3.5">Expiration</th>
                <th className="p-3.5">Statut</th>
                <th className="p-3.5">Emplacement (Cabinet / Tiroir)</th>
                <th className="p-3.5 text-right">Actions & Convocation Email</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCards.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-slate-400 space-y-2">
                    <CreditCard className="w-10 h-10 text-slate-300 mx-auto" />
                    <div className="font-bold text-slate-700">Aucune carte enregistrée dans l'inventaire.</div>
                    <p className="text-xs text-slate-500">Cliquez sur "+ Enregistrer Nouvelle Carte" pour ajouter une carte reçue.</p>
                  </td>
                </tr>
              ) : (
                filteredCards.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3.5">
                      <div className="font-bold text-slate-900 font-mono">{c.cardNumberMasked}</div>
                      <div className="text-[11px] text-slate-500">{c.brand} {c.type} ({c.category})</div>
                    </td>

                    <td className="p-3.5">
                      <div className="font-bold text-slate-900">{c.clientName}</div>
                      <div className="text-slate-500 font-mono text-[11px]">CIN: {c.cin}</div>
                    </td>

                    <td className="p-3.5 font-mono text-slate-700">
                      {c.expiryDate}
                    </td>

                    <td className="p-3.5">
                      <select
                        value={c.status}
                        onChange={(e) => updateCardStatus(c.id, e.target.value as CardStatus)}
                        className={`text-xs font-bold px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none ${
                          c.status === 'En stock' ? 'bg-amber-50 text-amber-800 border-amber-300' :
                          c.status === 'À remettre' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                          c.status === 'Remise' ? 'bg-blue-50 text-blue-800 border-blue-300' :
                          'bg-rose-50 text-rose-800 border-rose-300'
                        }`}
                      >
                        <option value="En stock">En stock</option>
                        <option value="À remettre">À remettre</option>
                        <option value="Remise">Remise</option>
                        <option value="Bloquée">Bloquée</option>
                        <option value="Expirée">Expirée</option>
                      </select>
                    </td>

                    <td className="p-3.5">
                      <div className="font-semibold text-slate-800">{c.agencyName}</div>
                      <span className="font-mono text-atb-burgundy font-bold text-[11px] bg-atb-burgundy-50 px-2 py-0.5 rounded border border-atb-burgundy/20 inline-block mt-0.5">
                        Cab {c.cabinetCode} / Tir {c.drawerNumber} / {c.rowLetter}{c.colNumber}
                      </span>
                    </td>

                    <td className="p-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setEmailModalCard(c)}
                          className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-lg text-[11px] font-bold flex items-center gap-1 shadow-sm transition-all"
                          title="Envoyer une convocation par Email"
                        >
                          <Mail className="w-3.5 h-3.5 text-amber-700" /> Notifier Client
                        </button>
                        <button
                          onClick={() => { setActiveTab('matrix'); }}
                          className="p-1.5 hover:bg-slate-100 rounded text-slate-600"
                          title="Voir dans la matrice"
                        >
                          <Grid className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setReceiptModalCard(c)}
                          className="p-1.5 hover:bg-slate-100 rounded text-atb-burgundy font-bold"
                          title="Imprimer le reçu"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setMoveModalCard(c)}
                          className="p-1.5 hover:bg-slate-100 rounded text-slate-600"
                          title="Déplacer"
                        >
                          <MoveRight className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Email Convocation Modal */}
      {emailModalCard && (
        <SendEmailModal
          card={emailModalCard}
          onClose={() => setEmailModalCard(null)}
        />
      )}
    </div>
  );
};
