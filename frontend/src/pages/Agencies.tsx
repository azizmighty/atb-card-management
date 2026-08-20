import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Building2, MapPin, Phone, User, CreditCard, Layers, Navigation } from 'lucide-react';
import { Agency } from '../types';

export const Agencies: React.FC = () => {
  const { agencies, selectedAgencyId, setSelectedAgencyId, cards } = useApp();
  const [selectedAgencyDetail, setSelectedAgencyDetail] = useState<Agency>(agencies[0]);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Réseau d'Agences ATB</h1>
        <p className="text-xs text-slate-500 mt-1">
          Cartographie des agences bancaires, responsables et volume de cartes en stock.
        </p>
      </div>

      {/* Main Split View: Agency List & Interactive Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Agencies List */}
        <div className="space-y-4 lg:col-span-1">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Liste des Agences ({agencies.length})
          </div>

          <div className="space-y-3">
            {agencies.map(ag => {
              const agencyCards = cards.filter(c => c.agencyId === ag.id);
              const isSelected = selectedAgencyDetail.id === ag.id;

              return (
                <div
                  key={ag.id}
                  onClick={() => { setSelectedAgencyDetail(ag); setSelectedAgencyId(ag.id); }}
                  className={`atb-card p-4 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-atb-burgundy ring-2 ring-atb-burgundy/20 bg-atb-burgundy-50/40'
                      : 'hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-bold text-atb-burgundy font-mono">{ag.code}</div>
                      <h3 className="text-sm font-black text-slate-900">{ag.name}</h3>
                      <div className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-slate-400" /> {ag.city}
                      </div>
                    </div>

                    <span className="atb-badge-burgundy font-mono">
                      {ag.totalCards.toLocaleString()} cartes
                    </span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                    <div className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" /> Chef: {ag.manager}
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[11px]">
                      <Layers className="w-3.5 h-3.5 text-slate-400" /> {ag.cabinetsCount} armoires
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Simulated Map & Detail Panel */}
        <div className="space-y-6 lg:col-span-2">
          {/* Simulated Map Container */}
          <div className="atb-card p-6 relative overflow-hidden bg-slate-900 text-white min-h-[340px] flex flex-col justify-between">
            {/* Map background styling simulation */}
            <div
              className="absolute inset-0 opacity-40 bg-cover bg-center mix-blend-overlay"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200')` }}
            />

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-xs">
                <Navigation className="w-4 h-4 text-amber-400" /> Cartographie des Agences Tunisie
              </div>

              <div className="text-xs text-white/70 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-white/20">
                Coordonnées GPS: {selectedAgencyDetail.latitude}° N, {selectedAgencyDetail.longitude}° E
              </div>
            </div>

            {/* Pins on Map */}
            <div className="relative z-10 my-8 flex items-center justify-around flex-wrap gap-4">
              {agencies.map(ag => {
                const isActive = ag.id === selectedAgencyDetail.id;
                return (
                  <button
                    key={ag.id}
                    onClick={() => { setSelectedAgencyDetail(ag); setSelectedAgencyId(ag.id); }}
                    className={`flex flex-col items-center group transition-transform ${isActive ? 'scale-125 z-20' : 'hover:scale-110'}`}
                  >
                    <div className={`p-2 rounded-full shadow-lg border-2 flex items-center justify-center ${
                      isActive ? 'bg-atb-burgundy text-white border-amber-400 animate-bounce' : 'bg-white text-atb-burgundy border-slate-200'
                    }`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="mt-1 text-[11px] font-bold bg-slate-900/90 text-white px-2 py-0.5 rounded shadow">
                      {ag.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative z-10 text-xs text-white/60 bg-slate-900/80 p-2.5 rounded-xl border border-white/10 flex items-center justify-between">
              <span>Sélectionnée: <strong>{selectedAgencyDetail.name}</strong></span>
              <span>Réseau National ATB</span>
            </div>
          </div>

          {/* Selected Agency Full Information */}
          <div className="atb-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <span className="font-mono text-xs text-atb-burgundy font-bold">{selectedAgencyDetail.code}</span>
                <h2 className="text-xl font-black text-slate-900">{selectedAgencyDetail.name}</h2>
              </div>
              <span className="atb-badge-green font-bold">Agence Opérationnelle</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="text-slate-400 font-bold uppercase text-[10px]">Adresse</div>
                <div className="font-bold text-slate-800">{selectedAgencyDetail.address}</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="text-slate-400 font-bold uppercase text-[10px]">Téléphone Direct</div>
                <div className="font-mono font-bold text-slate-800">{selectedAgencyDetail.phone}</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="text-slate-400 font-bold uppercase text-[10px]">Chef d'agence</div>
                <div className="font-bold text-slate-800">{selectedAgencyDetail.manager}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
