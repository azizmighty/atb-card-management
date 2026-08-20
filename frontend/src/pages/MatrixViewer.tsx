import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Grid, Building2, Layers, MoveRight, Printer, Info, Plus, CheckCircle2
} from 'lucide-react';

export const MatrixViewer: React.FC = () => {
  const {
    agencies, selectedAgencyId, setSelectedAgencyId, cabinets, drawers, cards,
    setReceiptModalCard, setMoveModalCard, setShowAddCardModal
  } = useApp();

  const [selectedCabinetCode, setSelectedCabinetCode] = useState<string>('A');
  const [selectedDrawerNum, setSelectedDrawerNum] = useState<number>(2);
  const [selectedCellPos, setSelectedCellPos] = useState<{ row: string; col: number } | null>({ row: 'B', col: 3 });

  const rows = ['A', 'B', 'C', 'D', 'E'];
  const cols = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const agencyCabinets = cabinets.filter(c => c.agencyId === selectedAgencyId);
  const currentCabinet = agencyCabinets.find(c => c.code === selectedCabinetCode) || agencyCabinets[0];

  // Find cards stored in current Drawer
  const drawerCards = cards.filter(c => 
    c.agencyId === selectedAgencyId &&
    c.cabinetCode === (currentCabinet?.code || 'A') &&
    c.drawerNumber === selectedDrawerNum
  );

  // Card in selected cell
  const selectedCard = selectedCellPos
    ? drawerCards.find(c => c.rowLetter === selectedCellPos.row && c.colNumber === selectedCellPos.col)
    : null;

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Matrice de Stockage Physique</h1>
          <p className="text-xs text-slate-500 mt-1">
            Visualisation en temps réel des tiroirs de rangement et des casiers matriciels.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddCardModal(true)}
            className="px-4 py-2.5 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md"
          >
            <Plus className="w-4 h-4" /> Enregistrer Nouvelle Carte
          </button>
        </div>
      </div>

      {/* Control Filters Bar */}
      <div className="atb-card p-5 bg-white space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Agency dropdown */}
          <div>
            <label className="block text-slate-600 font-bold mb-1 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-atb-burgundy" /> Agence bancaire
            </label>
            <select
              value={selectedAgencyId}
              onChange={(e) => {
                setSelectedAgencyId(e.target.value);
                setSelectedCabinetCode('A');
                setSelectedDrawerNum(1);
              }}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
            >
              {agencies.map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>

          {/* Cabinet dropdown */}
          <div>
            <label className="block text-slate-600 font-bold mb-1 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-atb-burgundy" /> Armoire / Cabinet
            </label>
            <select
              value={selectedCabinetCode}
              onChange={(e) => {
                setSelectedCabinetCode(e.target.value);
                setSelectedDrawerNum(1);
              }}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
            >
              {agencyCabinets.map(c => (
                <option key={c.id} value={c.code}>Cabinet {c.code} — {c.name}</option>
              ))}
            </select>
          </div>

          {/* Drawer dropdown */}
          <div>
            <label className="block text-slate-600 font-bold mb-1 flex items-center gap-1">
              <Grid className="w-3.5 h-3.5 text-atb-burgundy" /> Tiroir
            </label>
            <select
              value={selectedDrawerNum}
              onChange={(e) => setSelectedDrawerNum(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
            >
              {[1, 2, 3, 4, 5].map(num => (
                <option key={num} value={num}>Tiroir N° {num}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid View & Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* The 5x10 Matrix Board */}
        <div className="atb-card p-6 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <span>Armoire {selectedCabinetCode}</span>
                <span>→</span>
                <span>Tiroir N° {selectedDrawerNum}</span>
              </h2>
              <p className="text-[11px] text-slate-500">
                Grille de 50 emplacements (5 Lignes A–E × 10 Colonnes 1–10)
              </p>
            </div>

            <div className="flex items-center gap-3 text-[11px]">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-atb-burgundy rounded-sm"></span> Occupé ({drawerCards.length})
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-slate-200 border border-slate-300 rounded-sm"></span> Libre ({50 - drawerCards.length})
              </div>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="overflow-x-auto">
            <div className="min-w-[550px] space-y-2">
              {/* Column Header Numbers */}
              <div className="grid grid-cols-11 text-center font-bold text-slate-400 text-xs py-1">
                <div></div>
                {cols.map(c => (
                  <div key={c}>{c}</div>
                ))}
              </div>

              {/* Rows A to E */}
              {rows.map(row => (
                <div key={row} className="grid grid-cols-11 gap-2 items-center">
                  {/* Row Letter Header */}
                  <div className="font-extrabold text-slate-800 text-xs text-center">{row}</div>

                  {/* 10 Cells */}
                  {cols.map(col => {
                    const occupantCard = drawerCards.find(c => c.rowLetter === row && c.colNumber === col);
                    const isSelected = selectedCellPos?.row === row && selectedCellPos?.col === col;

                    return (
                      <button
                        key={`${row}-${col}`}
                        onClick={() => setSelectedCellPos({ row, col })}
                        className={`h-14 rounded-xl border text-xs font-mono font-bold transition-all relative flex flex-col items-center justify-center p-1 group ${
                          isSelected
                            ? 'ring-4 ring-atb-burgundy/40 border-atb-burgundy shadow-lg scale-105 z-10'
                            : occupantCard
                            ? 'bg-atb-burgundy text-white border-atb-burgundy hover:bg-atb-burgundy-hover shadow-sm'
                            : 'bg-slate-50 text-slate-400 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                        }`}
                      >
                        <span className={`text-[10px] ${occupantCard ? 'text-white/80' : 'text-slate-400'}`}>
                          {row}{col}
                        </span>

                        {occupantCard ? (
                          <div className="text-[9px] font-sans truncate w-full text-center leading-tight px-1 font-bold text-amber-300">
                            {occupantCard.cardNumberMasked.slice(-4)}
                          </div>
                        ) : (
                          <span className="text-[9px] font-normal text-slate-300 font-sans">Vide</span>
                        )}

                        {isSelected && (
                          <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-white"></span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-500 flex items-center justify-between border border-slate-200">
            <div>Total cartes dans ce tiroir: <strong className="text-slate-900 font-bold">{drawerCards.length} / 50</strong></div>
            <div className="text-[11px] text-slate-400">Cliquez sur une cellule pour voir la carte et le client associé.</div>
          </div>
        </div>

        {/* Right Detail Popover Box for Selected Position */}
        <div className="atb-card p-6 space-y-6 flex flex-col justify-between bg-gradient-to-b from-white to-slate-50">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-atb-burgundy mb-1">
              Position Sélectionnée
            </div>

            {selectedCellPos ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div className="text-2xl font-black text-slate-900 font-mono">
                    {selectedCellPos.row}{selectedCellPos.col}
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    selectedCard ? 'bg-atb-burgundy text-white' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {selectedCard ? 'Cellule Occupée' : 'Emplacement Disponible'}
                  </span>
                </div>

                {selectedCard ? (
                  <div className="space-y-4 text-xs">
                    {/* Visual Card Card */}
                    <div className="p-4 bg-gradient-to-br from-atb-burgundy to-rose-900 text-white rounded-xl shadow-md space-y-3">
                      <div className="flex items-center justify-between text-xs opacity-90">
                        <span className="font-bold tracking-widest">ATB BANK</span>
                        <span className="font-bold">{selectedCard.brand}</span>
                      </div>

                      <div className="font-mono text-sm font-bold tracking-widest text-amber-300">
                        {selectedCard.cardNumberMasked}
                      </div>

                      <div className="flex items-center justify-between text-[11px]">
                        <div>
                          <div className="text-[9px] opacity-70">TITULAIRE</div>
                          <div className="font-bold uppercase truncate max-w-[140px]">{selectedCard.clientName}</div>
                        </div>
                        <div>
                          <div className="text-[9px] opacity-70">EXPIRATION</div>
                          <div className="font-mono font-bold">{selectedCard.expiryDate}</div>
                        </div>
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className="space-y-2 p-3 bg-white rounded-xl border border-slate-200">
                      <div className="flex justify-between">
                        <span className="text-slate-500">CIN Client:</span>
                        <strong className="text-slate-900">{selectedCard.cin}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">N° Compte:</span>
                        <strong className="font-mono text-slate-900">{selectedCard.accountNumber}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Date de stockage:</span>
                        <strong className="text-slate-800">{selectedCard.receivedAt}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Agent responsable:</span>
                        <strong className="text-slate-800">{selectedCard.assignedAgentName}</strong>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="space-y-2 pt-2">
                      <button
                        onClick={() => setReceiptModalCard(selectedCard)}
                        className="w-full py-2.5 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm"
                      >
                        <Printer className="w-4 h-4" /> Remettre au client (Imprimer Reçu)
                      </button>

                      <button
                        onClick={() => setMoveModalCard(selectedCard)}
                        className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center justify-center gap-2 border border-slate-300"
                      >
                        <MoveRight className="w-4 h-4 text-slate-600" /> Déplacer la carte
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 text-center text-slate-400 space-y-4">
                    <Info className="w-10 h-10 text-slate-300 mx-auto" />
                    <div className="text-xs font-bold text-slate-700">Cette cellule {selectedCellPos.row}{selectedCellPos.col} est vide.</div>
                    <p className="text-[11px] text-slate-500">
                      Vous pouvez y affecter immédiatement une nouvelle carte reçue du centre d'impression.
                    </p>

                    <button
                      onClick={() => setShowAddCardModal(true)}
                      className="w-full py-2.5 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md"
                    >
                      <Plus className="w-4 h-4" /> Affecter une carte à {selectedCellPos.row}{selectedCellPos.col}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 text-xs">
                Sélectionnez un emplacement dans la grille.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
