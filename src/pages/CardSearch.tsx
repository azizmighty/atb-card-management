import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Search, Grid, Printer, MoveRight, User as UserIcon, CreditCard, Landmark, MapPin, CheckCircle
} from 'lucide-react';
import { Card } from '../types';

interface CardSearchProps {
  setActiveTab: (tab: string) => void;
}

export const CardSearch: React.FC<CardSearchProps> = ({ setActiveTab }) => {
  const {
    cards, globalSearchQuery, setGlobalSearchQuery, setReceiptModalCard, setMoveModalCard, addAuditLog
  } = useApp();

  const [activeSearchTab, setActiveSearchTab] = useState<'cin' | 'account' | 'card' | 'name'>('cin');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    if (globalSearchQuery.trim()) {
      addAuditLog('SEARCH', 'Recherche de carte', `Recherche effectueé (${activeSearchTab}): "${globalSearchQuery}"`);
    }
  };

  const filteredCards = cards.filter(c => {
    if (!globalSearchQuery.trim()) return true;
    const query = globalSearchQuery.toLowerCase().trim();

    if (activeSearchTab === 'cin') {
      return c.cin.toLowerCase().includes(query);
    } else if (activeSearchTab === 'account') {
      return c.accountNumber.toLowerCase().includes(query);
    } else if (activeSearchTab === 'card') {
      return c.cardNumberMasked.toLowerCase().includes(query) || c.id.toLowerCase().includes(query);
    } else if (activeSearchTab === 'name') {
      return c.clientName.toLowerCase().includes(query);
    }
    return c.clientName.toLowerCase().includes(query) || c.cin.includes(query) || c.cardNumberMasked.includes(query);
  });

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Recherche de Carte Bancaire</h1>
        <p className="text-xs text-slate-500 mt-1">
          Trouvez la position exacte en armoire et tiroir d'une carte client en quelques secondes.
        </p>
      </div>

      {/* Search Filter Card */}
      <div className="atb-card p-6 space-y-4">
        {/* Tabs */}
        <div className="flex border-b border-slate-200 gap-6 text-xs font-bold">
          <button
            onClick={() => setActiveSearchTab('cin')}
            className={`pb-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeSearchTab === 'cin'
                ? 'border-atb-burgundy text-atb-burgundy'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <UserIcon className="w-4 h-4" /> Par CIN Client
          </button>

          <button
            onClick={() => setActiveSearchTab('account')}
            className={`pb-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeSearchTab === 'account'
                ? 'border-atb-burgundy text-atb-burgundy'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Landmark className="w-4 h-4" /> Par N° de Compte
          </button>

          <button
            onClick={() => setActiveSearchTab('card')}
            className={`pb-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeSearchTab === 'card'
                ? 'border-atb-burgundy text-atb-burgundy'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <CreditCard className="w-4 h-4" /> Par N° de Carte
          </button>

          <button
            onClick={() => setActiveSearchTab('name')}
            className={`pb-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeSearchTab === 'name'
                ? 'border-atb-burgundy text-atb-burgundy'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <UserIcon className="w-4 h-4" /> Par Nom Client
          </button>
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSearchSubmit} className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              placeholder={
                activeSearchTab === 'cin' ? "Entrez le CIN client (ex: 12345678)" :
                activeSearchTab === 'account' ? "Entrez le numéro de compte / RIB (ex: TN59...)" :
                activeSearchTab === 'card' ? "Entrez le numéro de carte (ex: 1234)" :
                "Entrez le nom ou prénom du client (ex: Ahmed)"
              }
              className="w-full pl-9 pr-4 py-3 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-atb-burgundy focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md shrink-0"
          >
            <Search className="w-4 h-4" /> Rechercher
          </button>
        </form>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-800">
          Résultats de recherche ({filteredCards.length} carte(s) trouvée(s))
        </h2>
        {globalSearchQuery && (
          <button
            onClick={() => setGlobalSearchQuery('')}
            className="text-xs text-atb-burgundy hover:underline font-semibold"
          >
            Effacer les filtres
          </button>
        )}
      </div>

      {/* Results Cards List */}
      <div className="space-y-4">
        {filteredCards.length === 0 ? (
          <div className="atb-card p-12 text-center text-slate-400 space-y-3">
            <CreditCard className="w-12 h-12 text-slate-300 mx-auto" />
            <div className="text-sm font-bold text-slate-700">Aucune carte trouvée pour cette recherche.</div>
            <p className="text-xs text-slate-500">Vérifiez l'orthographe ou le numéro CIN saisi.</p>
          </div>
        ) : (
          filteredCards.map((card: Card) => (
            <div
              key={card.id}
              className="atb-card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-atb-burgundy/40"
            >
              {/* Client & Account details */}
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 overflow-hidden border border-slate-200 shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250"
                    alt={card.clientName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-black text-slate-900">{card.clientName}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      card.status === 'En stock' ? 'bg-amber-100 text-amber-800' :
                      card.status === 'À remettre' ? 'bg-emerald-100 text-emerald-800' :
                      card.status === 'Remise' ? 'bg-blue-100 text-blue-800' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {card.status}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 flex flex-wrap items-center gap-3">
                    <div>CIN : <strong className="text-slate-900">{card.cin}</strong></div>
                    <span>•</span>
                    <div>Compte : <strong className="font-mono text-slate-900">{card.accountNumber}</strong></div>
                  </div>

                  <div className="text-xs text-slate-500 flex items-center gap-2 pt-1">
                    <CreditCard className="w-3.5 h-3.5 text-atb-burgundy" />
                    <span className="font-bold text-slate-800">{card.brand} {card.type}</span>
                    <span className="font-mono text-slate-600">({card.cardNumberMasked})</span>
                    <span>Exp: {card.expiryDate}</span>
                  </div>
                </div>
              </div>

              {/* Position Highlight Box */}
              <div className="p-4 bg-atb-burgundy-50 border border-atb-burgundy/20 rounded-xl space-y-1 text-xs shrink-0 w-full md:w-auto">
                <div className="text-[10px] font-bold text-atb-burgundy uppercase flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Position exacte en agence
                </div>
                <div className="font-extrabold text-slate-900 text-sm">{card.agencyName}</div>
                <div className="font-mono font-bold text-atb-burgundy text-xs bg-white px-2.5 py-1 rounded-md border border-atb-burgundy/20 inline-block shadow-sm">
                  Cabinet {card.cabinetCode} / Tiroir {card.drawerNumber} / Position {card.rowLetter}{card.colNumber}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap md:flex-col gap-2 shrink-0 w-full md:w-auto">
                <button
                  onClick={() => setActiveTab('matrix')}
                  className="px-3.5 py-2 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
                >
                  <Grid className="w-3.5 h-3.5" /> Voir dans la matrice
                </button>

                <button
                  onClick={() => setReceiptModalCard(card)}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 border border-slate-300 transition-all"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-600" /> Imprimer reçu
                </button>

                <button
                  onClick={() => setMoveModalCard(card)}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 border border-slate-300 transition-all"
                >
                  <MoveRight className="w-3.5 h-3.5 text-slate-500" /> Déplacer
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
