import React from 'react';
import { Card } from '../../types';
import { Printer, X, CheckCircle, Building, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface ReceiptModalProps {
  card: Card;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ card, onClose }) => {
  const { currentUser, updateCardStatus } = useApp();

  const handlePrintAndConfirm = () => {
    updateCardStatus(card.id, 'Remise');
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 bg-atb-burgundy text-white flex items-center justify-between no-print">
          <div className="flex items-center gap-2 font-bold text-sm">
            <Printer className="w-4 h-4" /> Reçu de Remise de Carte Bancaire
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg text-white/80">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Area */}
        <div id="printable-receipt" className="p-8 space-y-6 overflow-y-auto font-sans text-slate-800">
          {/* Bank Header */}
          <div className="flex items-center justify-between border-b-2 border-atb-burgundy pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-atb-burgundy text-white font-black rounded-lg flex items-center justify-center text-lg shadow-sm">
                ATB
              </div>
              <div>
                <div className="font-black text-xl text-atb-burgundy tracking-tight">ARAB TUNISIAN BANK</div>
                <div className="text-xs text-slate-500 font-semibold">البنك العربي تونس - Banque Centrale de Tunisie</div>
              </div>
            </div>
            <div className="text-right text-xs">
              <div className="font-bold text-slate-900">Agence : {card.agencyName}</div>
              <div className="text-slate-500">Date : {new Date().toLocaleDateString('fr-FR')}</div>
              <div className="text-slate-400 text-[10px]">Réf : REC-{card.id.toUpperCase()}-{Date.now().toString().slice(-4)}</div>
            </div>
          </div>

          <div className="text-center py-2 bg-slate-50 rounded-lg border border-slate-200">
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-wide">
              Bordereau de Remise de Carte Bancaire
            </h2>
            <p className="text-xs text-slate-500">Document interne & décharge client</p>
          </div>

          {/* Client & Card Details Grid */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="font-bold text-atb-burgundy text-xs uppercase border-b pb-1">Titulaire de la carte</div>
              <div><span className="text-slate-500">Nom & Prénom :</span> <strong className="text-slate-900">{card.clientName}</strong></div>
              <div><span className="text-slate-500">N° CIN :</span> <strong className="text-slate-900">{card.cin}</strong></div>
              <div><span className="text-slate-500">N° Compte :</span> <strong className="text-slate-900 font-mono">{card.accountNumber}</strong></div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="font-bold text-atb-burgundy text-xs uppercase border-b pb-1">Caractéristiques de la carte</div>
              <div><span className="text-slate-500">Marque / Type :</span> <strong>{card.brand} {card.type} ({card.category})</strong></div>
              <div><span className="text-slate-500">N° Carte :</span> <strong className="font-mono text-slate-900">{card.cardNumberMasked}</strong></div>
              <div><span className="text-slate-500">Date d'expiration :</span> <strong>{card.expiryDate}</strong></div>
            </div>
          </div>

          {/* Location Reference */}
          <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-amber-700" />
              <span>Emplacement de stockage initial :</span>
            </div>
            <span className="font-mono font-bold text-amber-900">
              {card.agencyName} → Cabinet {card.cabinetCode} / Tiroir {card.drawerNumber} / {card.rowLetter}{card.colNumber}
            </span>
          </div>

          {/* Legal Acknowledgement */}
          <div className="text-[11px] text-slate-600 space-y-2 border-t pt-4">
            <p>
              Je soussigné(e), <strong>{card.clientName}</strong>, titulaire de la CIN N° <strong>{card.cin}</strong>, 
              reconnais avoir reçu ce jour la carte bancaire mentionnée ci-dessus ainsi que le code confidentiel secret 
              sous pli fermé.
            </p>
          </div>

          {/* Signatures */}
          <div className="grid grid-cols-2 gap-8 pt-6 text-xs">
            <div className="border border-slate-200 rounded-xl p-4 h-28 flex flex-col justify-between">
              <div className="font-bold text-slate-700">Signature de l'Agent Guichet :</div>
              <div className="text-[10px] text-slate-400">Agent : {currentUser?.firstName} {currentUser?.lastName}</div>
            </div>
            <div className="border border-slate-200 rounded-xl p-4 h-28 flex flex-col justify-between">
              <div className="font-bold text-slate-700">Signature du Client :</div>
              <div className="text-[10px] text-slate-400">Mention manuscrite "Lu et approuvé"</div>
            </div>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between no-print">
          <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium">
            <ShieldCheck className="w-4 h-4" /> La remise sera automatiquement enregistrée dans le journal d'audit.
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Fermer
            </button>
            <button
              onClick={handlePrintAndConfirm}
              className="px-5 py-2 text-xs font-bold text-white bg-atb-burgundy hover:bg-atb-burgundy-hover rounded-lg flex items-center gap-2 shadow-md transition-all"
            >
              <Printer className="w-4 h-4" /> Imprimer & Confirmer la Remise
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
