import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MoveRight, History, Search, User, MapPin, Calendar, FileText } from 'lucide-react';

export const Movements: React.FC = () => {
  const { movements } = useApp();
  const [filterQuery, setFilterQuery] = useState('');

  const filteredMovements = movements.filter(m => 
    m.clientName.toLowerCase().includes(filterQuery.toLowerCase()) ||
    m.cin.includes(filterQuery) ||
    m.cardNumberMasked.includes(filterQuery) ||
    m.reason.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Historique des Déplacements de Cartes</h1>
        <p className="text-xs text-slate-500 mt-1">
          Traçabilité complète des réorganisations, transferts entre armoires, tiroirs et agences.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="atb-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filtrer par CIN, client, carte, motif..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
          />
        </div>

        <div className="text-xs font-semibold text-slate-500">
          Total déplacements enregistrés: <strong className="text-atb-burgundy">{filteredMovements.length}</strong>
        </div>
      </div>

      {/* Movements Table */}
      <div className="atb-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 border-b border-slate-200 font-bold text-slate-700 uppercase text-[10px]">
              <tr>
                <th className="p-3.5">Client & Carte</th>
                <th className="p-3.5">Origine (De)</th>
                <th className="p-3.5">Destination (Vers)</th>
                <th className="p-3.5">Motif</th>
                <th className="p-3.5">Agent Guichet</th>
                <th className="p-3.5">Horodatage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMovements.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    Aucun déplacement enregistré.
                  </td>
                </tr>
              ) : (
                filteredMovements.map(mov => (
                  <tr key={mov.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3.5">
                      <div className="font-bold text-slate-900">{mov.clientName}</div>
                      <div className="text-slate-500 text-[11px] font-mono">CIN: {mov.cin} • {mov.cardNumberMasked}</div>
                    </td>

                    <td className="p-3.5">
                      <div className="font-semibold text-slate-800">{mov.fromAgencyName}</div>
                      <span className="font-mono text-[11px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                        {mov.fromLocation}
                      </span>
                    </td>

                    <td className="p-3.5">
                      <div className="font-bold text-emerald-800">{mov.toAgencyName}</div>
                      <span className="font-mono text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded font-semibold">
                        {mov.toLocation}
                      </span>
                    </td>

                    <td className="p-3.5 text-slate-600 max-w-xs truncate">
                      {mov.reason}
                    </td>

                    <td className="p-3.5">
                      <div className="font-medium text-slate-900">{mov.movedByName}</div>
                    </td>

                    <td className="p-3.5 font-mono text-slate-500 text-[11px]">
                      {mov.movedAt}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
