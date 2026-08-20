import React, { useState } from 'react';
import { Card } from '../../types';
import { useApp } from '../../context/AppContext';
import { X, MoveRight, Building, CheckCircle2, AlertTriangle } from 'lucide-react';

interface MoveCardModalProps {
  card: Card;
  onClose: () => void;
}

export const MoveCardModal: React.FC<MoveCardModalProps> = ({ card, onClose }) => {
  const { agencies, cabinets, drawers, moveCard } = useApp();

  const [toAgencyId, setToAgencyId] = useState<string>(card.agencyId);
  const [toCabinetId, setToCabinetId] = useState<string>(card.cabinetId);
  const [toDrawerId, setToDrawerId] = useState<string>(card.drawerId);
  const [toRow, setToRow] = useState<string>(card.rowLetter);
  const [toCol, setToCol] = useState<number>(card.colNumber);
  const [reason, setReason] = useState<string>('Réorganisation interne des tiroirs');

  const filteredCabinets = cabinets.filter(c => c.agencyId === toAgencyId);
  const filteredDrawers = drawers.filter(d => d.cabinetId === toCabinetId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = moveCard(card.id, toAgencyId, toCabinetId, toDrawerId, toRow, toCol, reason);
    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="p-4 bg-atb-burgundy text-white flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm">
            <MoveRight className="w-4 h-4" /> Déplacer la carte bancaire
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg text-white/80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Card Details Summary */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-4">
            <div className="w-12 h-8 bg-gradient-to-tr from-atb-burgundy to-rose-800 rounded-md text-white font-mono font-bold text-[10px] flex items-center justify-center shadow-sm">
              {card.brand}
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">{card.clientName} (CIN: {card.cin})</div>
              <div className="text-[11px] text-slate-500 font-mono">{card.cardNumberMasked} — {card.type}</div>
            </div>
          </div>

          {/* Current vs New Location Flow */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            {/* From */}
            <div className="p-3 bg-slate-100 rounded-xl border border-slate-200 space-y-1">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Emplacement Actuel</div>
              <div className="font-bold text-slate-800">{card.agencyName}</div>
              <div className="font-mono text-atb-burgundy font-semibold">
                Cabinet {card.cabinetCode} / Tiroir {card.drawerNumber} / {card.rowLetter}{card.colNumber}
              </div>
            </div>

            {/* Target indicator */}
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1">
              <div className="text-[10px] font-bold text-emerald-600 uppercase">Nouvel Emplacement</div>
              <div className="font-bold text-emerald-950">
                {agencies.find(a => a.id === toAgencyId)?.name}
              </div>
              <div className="font-mono text-emerald-800 font-bold">
                Cabinet {cabinets.find(c => c.id === toCabinetId)?.code || 'A'} / Tiroir {drawers.find(d => d.id === toDrawerId)?.drawerNumber || 1} / {toRow}{toCol}
              </div>
            </div>
          </div>

          {/* Destination Controls */}
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Agence cible</label>
                <select
                  value={toAgencyId}
                  onChange={(e) => {
                    const newAgId = e.target.value;
                    setToAgencyId(newAgId);
                    const firstCab = cabinets.find(c => c.agencyId === newAgId);
                    if (firstCab) {
                      setToCabinetId(firstCab.id);
                      const firstDrw = drawers.find(d => d.cabinetId === firstCab.id);
                      if (firstDrw) setToDrawerId(firstDrw.id);
                    }
                  }}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
                >
                  {agencies.map(a => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Armoire / Cabinet</label>
                <select
                  value={toCabinetId}
                  onChange={(e) => {
                    const cabId = e.target.value;
                    setToCabinetId(cabId);
                    const firstDrw = drawers.find(d => d.cabinetId === cabId);
                    if (firstDrw) setToDrawerId(firstDrw.id);
                  }}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
                >
                  {filteredCabinets.map(c => (
                    <option key={c.id} value={c.id}>Cabinet {c.code} ({c.name})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Tiroir</label>
                <select
                  value={toDrawerId}
                  onChange={(e) => setToDrawerId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
                >
                  {filteredDrawers.map(d => (
                    <option key={d.id} value={d.id}>Tiroir N° {d.drawerNumber}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Ligne (A-E)</label>
                <select
                  value={toRow}
                  onChange={(e) => setToRow(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-atb-burgundy focus:outline-none font-bold"
                >
                  {['A', 'B', 'C', 'D', 'E'].map(r => (
                    <option key={r} value={r}>Ligne {r}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Colonne (1-10)</label>
                <select
                  value={toCol}
                  onChange={(e) => setToCol(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-atb-burgundy focus:outline-none font-bold"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(c => (
                    <option key={c} value={c}>Colonne {c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">Motif du déplacement</label>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Ex: Demande client, réorganisation, etc."
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-atb-burgundy hover:bg-atb-burgundy-hover rounded-lg flex items-center gap-2 shadow-md"
            >
              <CheckCircle2 className="w-4 h-4" /> Valider le Déplacement
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
