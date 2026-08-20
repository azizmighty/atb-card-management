import React from 'react';
import { CardBrand } from '../../types';

interface ATBCardVisualProps {
  brand: CardBrand | string;
  type: string;
  cardNumberMasked: string;
  clientName: string;
  expiryDate: string;
  compact?: boolean;
}

export const ATBCardVisual: React.FC<ATBCardVisualProps> = ({
  brand,
  type,
  cardNumberMasked,
  clientName,
  expiryDate,
  compact = false
}) => {
  // Determine card style based on type
  const getCardStyle = () => {
    const t = type.toLowerCase();
    if (t.includes('signature')) {
      return 'bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 text-white border-slate-600 shadow-xl';
    } else if (t.includes('paylater') || t.includes('bnpl')) {
      return 'bg-gradient-to-tr from-emerald-800 via-teal-700 to-emerald-900 text-white border-emerald-500 shadow-lg';
    } else if (t.includes('e-pay') || t.includes('virtuelle')) {
      return 'bg-gradient-to-tr from-purple-700 via-pink-600 to-rose-600 text-white border-pink-400 shadow-lg';
    } else if (t.includes('electron') || t.includes('débit')) {
      return 'bg-gradient-to-br from-atb-burgundy via-rose-900 to-atb-burgundy-hover text-white border-rose-700 shadow-xl';
    } else if (t.includes('classique') || t.includes('national')) {
      return 'bg-gradient-to-tr from-blue-950 via-blue-900 to-slate-900 text-white border-blue-700 shadow-lg';
    } else if (t.includes('technologique')) {
      return 'bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-700 text-white border-cyan-400 shadow-lg';
    } else if (t.includes('lella')) {
      return 'bg-gradient-to-tr from-pink-600 via-rose-400 to-pink-500 text-white border-pink-300 shadow-lg';
    } else if (t.includes('khir')) {
      return 'bg-gradient-to-tr from-amber-700 via-yellow-600 to-amber-800 text-white border-amber-400 shadow-xl';
    } else if (t.includes('moussafer') || t.includes('platinum')) {
      return 'bg-gradient-to-r from-slate-300 via-slate-100 to-slate-400 text-slate-900 border-slate-400 shadow-xl';
    } else if (t.includes('world') || t.includes('black')) {
      return 'bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white border-slate-700 shadow-2xl';
    } else if (t.includes('jeune')) {
      return 'bg-gradient-to-r from-purple-600 via-amber-500 to-pink-600 text-white border-amber-300 shadow-lg';
    } else if (t.includes('gold')) {
      return 'bg-gradient-to-br from-amber-500 via-yellow-400 to-amber-600 text-slate-950 border-amber-300 shadow-xl';
    } else if (t.includes('amex')) {
      return 'bg-gradient-to-tr from-emerald-900 via-green-800 to-emerald-950 text-white border-emerald-600 shadow-xl';
    }

    // Default ATB Burgundy
    return 'bg-gradient-to-br from-atb-burgundy to-rose-950 text-white border-atb-burgundy/40 shadow-xl';
  };

  const cardStyle = getCardStyle();
  const isLightBackground = type.toLowerCase().includes('moussafer') || type.toLowerCase().includes('gold') && !type.toLowerCase().includes('electron');

  return (
    <div
      className={`relative rounded-2xl p-5 border overflow-hidden flex flex-col justify-between select-none transition-transform hover:scale-[1.02] ${cardStyle} ${
        compact ? 'h-36 w-full max-w-xs' : 'h-48 w-full max-w-sm'
      }`}
    >
      {/* Decorative Metallic Wave / Pattern Overlay */}
      <div className="absolute inset-0 opacity-15 bg-cover bg-center pointer-events-none mix-blend-overlay" />

      {/* Top Header Row: Bank Logo & Brand */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs shadow ${
            isLightBackground ? 'bg-atb-burgundy text-white' : 'bg-white text-atb-burgundy'
          }`}>
            ATB
          </div>
          <div>
            <div className={`font-black text-xs tracking-wider ${isLightBackground ? 'text-slate-900' : 'text-white'}`}>
              ARAB TUNISIAN BANK
            </div>
            <div className={`text-[9px] uppercase tracking-widest ${isLightBackground ? 'text-slate-600' : 'text-white/70'}`}>
              {type}
            </div>
          </div>
        </div>

        {/* Brand Badge */}
        <div className={`font-black text-xs tracking-widest uppercase italic px-2 py-0.5 rounded ${
          isLightBackground ? 'bg-slate-900 text-white' : 'bg-white/20 text-white backdrop-blur-sm'
        }`}>
          {brand}
        </div>
      </div>

      {/* EMV Chip & Contactless Signal */}
      <div className="flex items-center justify-between my-2 z-10">
        <div className="w-10 h-7 rounded-md bg-gradient-to-tr from-amber-300 via-yellow-200 to-amber-400 border border-amber-500/50 shadow-inner flex items-center justify-center">
          <div className="w-7 h-5 border border-amber-600/40 rounded-sm grid grid-cols-2 gap-0.5 p-0.5">
            <div className="border-r border-b border-amber-600/40"></div>
            <div className="border-b border-amber-600/40"></div>
            <div className="border-r border-amber-600/40"></div>
            <div></div>
          </div>
        </div>

        {/* Contactless Signal Icon */}
        <svg className={`w-6 h-6 opacity-70 ${isLightBackground ? 'text-slate-800' : 'text-white'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8.5 14.5A5 5 0 0 1 8.5 9.5" />
          <path d="M12 17a8.5 8.5 0 0 0 0-10" />
          <path d="M15.5 19.5a12 12 0 0 0 0-15" />
        </svg>
      </div>

      {/* Card Number */}
      <div className="z-10">
        <div className={`font-mono text-sm md:text-base font-extrabold tracking-widest drop-shadow ${
          isLightBackground ? 'text-slate-900' : 'text-amber-300'
        }`}>
          {cardNumberMasked || '**** **** **** ****'}
        </div>
      </div>

      {/* Footer Row: Cardholder Name & Expiry */}
      <div className="flex items-end justify-between z-10 text-[11px]">
        <div>
          <div className={`text-[8px] uppercase tracking-wider font-semibold ${isLightBackground ? 'text-slate-600' : 'text-white/60'}`}>
            TITULAIRE DE LA CARTE
          </div>
          <div className={`font-bold uppercase tracking-wide truncate max-w-[170px] ${isLightBackground ? 'text-slate-900' : 'text-white'}`}>
            {clientName || 'TITULAIRE CLIENT'}
          </div>
        </div>

        <div className="text-right">
          <div className={`text-[8px] uppercase tracking-wider font-semibold ${isLightBackground ? 'text-slate-600' : 'text-white/60'}`}>
            EXPIRE FIN
          </div>
          <div className={`font-mono font-bold ${isLightBackground ? 'text-slate-900' : 'text-white'}`}>
            {expiryDate || 'MM/AA'}
          </div>
        </div>
      </div>
    </div>
  );
};
