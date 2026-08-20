import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CreditCard, X, CheckCircle2, AlertCircle, MapPin, User } from 'lucide-react';
import { CardBrand, CardStatus } from '../../types';
import { ATBCardVisual } from '../common/ATBCardVisual';
import { apiService, toBackendId, toSqlDate } from '../../services/api';

const sha256Hex = async (value: string): Promise<string> => {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
};

interface AddCardModalProps {
  onClose: () => void;
  defaultPosition?: { agencyId: string; cabinetId: string; drawerId: string; row: string; col: number };
}

export const ATB_CARD_TYPES = [
  { name: 'Visa Electron Débit', brand: 'VISA', category: 'Debit' },
  { name: 'VISA Classique Nationale', brand: 'VISA', category: 'Debit' },
  { name: 'VISA Signature', brand: 'VISA', category: 'Credit' },
  { name: 'VISA GOLD', brand: 'VISA', category: 'Credit' },
  { name: 'Mastercard World', brand: 'MASTERCARD', category: 'Credit' },
  { name: 'Carte Technologique ATB', brand: 'VISA', category: 'Debit' },
  { name: 'Carte Lella', brand: 'VISA', category: 'Debit' },
  { name: 'Carte El Khir', brand: 'MASTERCARD', category: 'Credit' },
  { name: 'Carte Moussafer Platinum', brand: 'MASTERCARD', category: 'Credit' },
  { name: 'Carte C\'Jeune', brand: 'VISA', category: 'Debit' },
  { name: 'Carte Amex', brand: 'AMEX', category: 'Credit' },
];

export const AddCardModal: React.FC<AddCardModalProps> = ({ onClose, defaultPosition }) => {
  const { clients, accounts, agencies, cabinets, drawers, cards, addAuditLog, setCards } = useApp();

  // Form Fields
  const [selectedClientId, setSelectedClientId] = useState<string>(clients[0]?.id || '');
  const [cinInput, setCinInput] = useState<string>('');
  const [clientNameInput, setClientNameInput] = useState<string>('');
  const [accountNumberInput, setAccountNumberInput] = useState<string>('');
  
  const [selectedType, setSelectedType] = useState<string>('VISA Classique Nationale');
  const [brand, setBrand] = useState<CardBrand>('VISA');
  const [category, setCategory] = useState<'Debit' | 'Credit'>('Debit');
  const [cardNumberRaw, setCardNumberRaw] = useState<string>('');
  const [issueDate, setIssueDate] = useState<string>('07/2026');
  const [expiryDate, setExpiryDate] = useState<string>('07/2029');

  // Storage Location selection
  const [agencyId, setAgencyId] = useState<string>(defaultPosition?.agencyId || agencies[0]?.id || 'ag-1');
  const [cabinetId, setCabinetId] = useState<string>(defaultPosition?.cabinetId || cabinets[0]?.id || 'cab-1');
  const [drawerId, setDrawerId] = useState<string>(defaultPosition?.drawerId || drawers[0]?.id || 'drw-1');
  const [rowLetter, setRowLetter] = useState<string>(defaultPosition?.row || 'A');
  const [colNumber, setColNumber] = useState<number>(defaultPosition?.col || 1);

  // Validation Error State
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitError, setSubmitError] = useState('');
  const [saving, setSaving] = useState(false);

  const filteredCabinets = cabinets.filter(c => c.agencyId === agencyId);
  const filteredDrawers = drawers.filter(d => d.cabinetId === cabinetId);

  // Auto fill client when selected from dropdown
  const handleClientSelect = (clientId: string) => {
    setSelectedClientId(clientId);
    const client = clients.find(c => c.id === clientId);
    if (client) {
      setCinInput(client.cin);
      setClientNameInput(`${client.firstName} ${client.lastName}`);
      const acc = accounts.find(a => a.clientId === client.id);
      if (acc) setAccountNumberInput(acc.accountNumber);
    }
  };

  const handleTypeChange = (typeName: string) => {
    setSelectedType(typeName);
    const found = ATB_CARD_TYPES.find(t => t.name === typeName);
    if (found) {
      setBrand(found.brand as CardBrand);
      setCategory(found.category as 'Debit' | 'Credit');
    }
  };

  // Check if position is occupied
  const targetAgency = agencies.find(a => a.id === agencyId);
  const targetCabinet = cabinets.find(c => c.id === cabinetId);
  const targetDrawer = drawers.find(d => d.id === drawerId);

  const isPositionOccupied = cards.some(c => 
    c.agencyId === agencyId &&
    c.cabinetId === cabinetId &&
    c.drawerId === drawerId &&
    c.rowLetter === rowLetter &&
    c.colNumber === colNumber
  );

  // Strict Validation Logic
  const validateForm = () => {
    const errs: { [key: string]: string } = {};

    const cinClean = cinInput.trim();
    if (!cinClean) {
      errs.cin = "Le numéro CIN est obligatoire.";
    } else if (!/^\d{8}$/.test(cinClean)) {
      errs.cin = "Le numéro CIN doit comporter exactement 8 chiffres.";
    }

    if (!clientNameInput.trim()) {
      errs.clientName = "Le nom et prénom du titulaire sont obligatoires.";
    }

    if (!accountNumberInput.trim()) {
      errs.accountNumber = "Le numéro de compte (RIB) est obligatoire.";
    }

    const cleanCardNum = cardNumberRaw.replace(/\s+/g, '');
    if (!cleanCardNum) {
      errs.cardNumber = "Le numéro de carte bancaire est obligatoire.";
    } else if (!/^\d{16}$/.test(cleanCardNum)) {
      errs.cardNumber = "Le numéro de carte doit comporter 16 chiffres (ex: 4532 1234 5678 9012).";
    }

    if (!expiryDate || !/^(0[1-9]|1[0-2])\/\d{4}$/.test(expiryDate)) {
      errs.expiryDate = "Format d'expiration invalide. Utilisez MM/AAAA.";
    }

    if (isPositionOccupied) {
      errs.position = `L'emplacement Cabinet ${targetCabinet?.code} / Tiroir ${targetDrawer?.drawerNumber} / Position ${rowLetter}${colNumber} est déjà OCCUPÉ!`;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const cleanCardNum = cardNumberRaw.replace(/\s+/g, '');
    const maskedNum = `**** **** **** ${cleanCardNum.slice(-4)}`;

    const account = accounts.find(a => a.accountNumber === accountNumberInput.trim());
    const clientDbId = toBackendId(selectedClientId);
    const accountDbId = toBackendId(account?.id);

    if (!clientDbId || !accountDbId) {
      setSubmitError("Le client et son compte RIB doivent d'abord être enregistrés en base de données.");
      return;
    }

    setSaving(true);
    setSubmitError('');

    let savedCard;
    try {
      savedCard = await apiService.createCard({
        client_id: clientDbId,
        account_id: accountDbId,
        card_number_masked: maskedNum,
        card_number_hash: await sha256Hex(cleanCardNum),
        brand,
        type: selectedType,
        category,
        issue_date: toSqlDate(issueDate),
        expiry_date: toSqlDate(expiryDate, 'last'),
        status: 'En stock',
        agency_id: toBackendId(agencyId),
        cabinet_id: toBackendId(cabinetId),
        drawer_id: toBackendId(drawerId),
        row_letter: rowLetter,
        col_number: colNumber
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Enregistrement impossible.');
      setSaving(false);
      return;
    }

    const newCard = {
      id: String(savedCard.id),
      clientId: selectedClientId,
      clientName: clientNameInput.trim(),
      cin: cinInput.trim(),
      accountId: String(accountDbId),
      accountNumber: accountNumberInput.trim(),
      cardNumberMasked: maskedNum,
      brand,
      type: selectedType as any,
      category,
      issueDate,
      expiryDate,
      status: 'En stock' as CardStatus,
      agencyId,
      agencyName: targetAgency?.name || 'Tunis Centre',
      cabinetId,
      cabinetCode: targetCabinet?.code || 'A',
      drawerId,
      drawerNumber: targetDrawer?.drawerNumber || 1,
      rowLetter,
      colNumber,
      assignedAgentName: 'Agent Guichet',
      receivedAt: 'À l\'instant'
    };

    setCards(prev => [newCard, ...prev]);

    addAuditLog(
      'CREATE',
      'Réception de Carte',
      `Ajout d'une nouvelle carte ${selectedType} (${maskedNum}) pour le client ${clientNameInput} (CIN: ${cinInput}) rangée en Cabinet ${targetCabinet?.code} / Tiroir ${targetDrawer?.drawerNumber} / Position ${rowLetter}${colNumber}`
    );

    setSaving(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden border border-slate-200 my-6">
        {/* Header */}
        <div className="p-4 bg-atb-burgundy text-white flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm">
            <CreditCard className="w-5 h-5" /> Enregistrement de Carte Bancaire ATB Reçue
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg text-white/80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
          {/* Left / Middle: Form Controls */}
          <div className="lg:col-span-2 space-y-5">
            {/* Section 1: Client Info */}
            <div className="space-y-3 border-b pb-4">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <User className="w-4 h-4 text-atb-burgundy" /> 1. Titulaire Client
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">N° CIN Client (8 Chiffres) *</label>
                  <input
                    type="text"
                    maxLength={8}
                    value={cinInput}
                    onChange={(e) => setCinInput(e.target.value.replace(/\D/g, ''))}
                    placeholder="Ex: 07894561"
                    className={`w-full p-2.5 bg-slate-50 border rounded-xl font-mono font-bold ${
                      errors.cin ? 'border-rose-500 bg-rose-50' : 'border-slate-300'
                    }`}
                  />
                  {errors.cin && <p className="text-rose-600 font-semibold text-[11px] mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.cin}</p>}
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Nom & Prénom Titulaire *</label>
                  <input
                    type="text"
                    value={clientNameInput}
                    onChange={(e) => setClientNameInput(e.target.value)}
                    placeholder="Ex: Mohamed Ben Ali"
                    className={`w-full p-2.5 bg-slate-50 border rounded-xl font-semibold ${
                      errors.clientName ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.clientName && <p className="text-rose-600 font-semibold text-[11px] mt-1">{errors.clientName}</p>}
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">N° Compte / RIB *</label>
                <input
                  type="text"
                  value={accountNumberInput}
                  onChange={(e) => setAccountNumberInput(e.target.value)}
                  placeholder="Ex: TN59 1234 5678 9012 3456 78"
                  className={`w-full p-2.5 bg-slate-50 border rounded-xl font-mono ${
                    errors.accountNumber ? 'border-rose-500' : 'border-slate-300'
                  }`}
                />
                {errors.accountNumber && <p className="text-rose-600 font-semibold text-[11px] mt-1">{errors.accountNumber}</p>}
              </div>
            </div>

            {/* Section 2: Official ATB Card Type Selector */}
            <div className="space-y-3 border-b pb-4">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-atb-burgundy" /> 2. Modèle de Carte Bancaire ATB
              </h3>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Sélectionner la Gamme Officielle ATB</label>
                <select
                  value={selectedType}
                  onChange={(e) => handleTypeChange(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-atb-burgundy"
                >
                  {ATB_CARD_TYPES.map(t => (
                    <option key={t.name} value={t.name}>{t.name} ({t.brand})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">N° Carte (16 Chiffres) *</label>
                  <input
                    type="text"
                    maxLength={19}
                    value={cardNumberRaw}
                    onChange={(e) => setCardNumberRaw(e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())}
                    placeholder="4532 1234 5678 9012"
                    className={`w-full p-2.5 bg-slate-50 border rounded-xl font-mono font-bold ${
                      errors.cardNumber ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.cardNumber && <p className="text-rose-600 font-semibold text-[11px] mt-1">{errors.cardNumber}</p>}
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Date d'Émission</label>
                  <input
                    type="text"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    placeholder="07/2026"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Expiration *</label>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    placeholder="07/2029"
                    className={`w-full p-2.5 bg-slate-50 border rounded-xl font-mono font-bold ${
                      errors.expiryDate ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.expiryDate && <p className="text-rose-600 font-semibold text-[11px] mt-1">{errors.expiryDate}</p>}
                </div>
              </div>
            </div>

            {/* Section 3: Position */}
            <div className="space-y-3">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-atb-burgundy" /> 3. Emplacement dans l'Armoire
              </h3>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Agence</label>
                  <select
                    value={agencyId}
                    onChange={(e) => setAgencyId(e.target.value)}
                    className="w-full p-2 bg-slate-50 border rounded-xl font-bold"
                  >
                    {agencies.map(a => (
                      <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Cabinet</label>
                  <select
                    value={cabinetId}
                    onChange={(e) => setCabinetId(e.target.value)}
                    className="w-full p-2 bg-slate-50 border rounded-xl font-bold"
                  >
                    {filteredCabinets.map(c => (
                      <option key={c.id} value={c.id}>Cab {c.code}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Tiroir</label>
                  <select
                    value={drawerId}
                    onChange={(e) => setDrawerId(e.target.value)}
                    className="w-full p-2 bg-slate-50 border rounded-xl font-bold"
                  >
                    {filteredDrawers.map(d => (
                      <option key={d.id} value={d.id}>N° {d.drawerNumber}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Cellule</label>
                  <div className="flex gap-1">
                    <select value={rowLetter} onChange={(e) => setRowLetter(e.target.value)} className="w-1/2 p-2 bg-slate-50 border rounded-xl font-bold">
                      {['A', 'B', 'C', 'D', 'E'].map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                    <select value={colNumber} onChange={(e) => setColNumber(Number(e.target.value))} className="w-1/2 p-2 bg-slate-50 border rounded-xl font-bold">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {errors.position && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 font-bold text-xs">
                  {errors.position}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Live Visual Card Artwork Preview */}
          <div className="space-y-4 flex flex-col justify-between bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase mb-2">Aperçu Visuel de la Carte ATB</div>
              
              <ATBCardVisual
                brand={brand}
                type={selectedType}
                cardNumberMasked={cardNumberRaw ? `**** **** **** ${cardNumberRaw.slice(-4)}` : '**** **** **** 1234'}
                clientName={clientNameInput || 'NOM PRENOM'}
                expiryDate={expiryDate || '07/2029'}
              />

              <div className="mt-4 p-3 bg-white rounded-xl border border-slate-200 text-slate-600 space-y-1">
                <div className="font-bold text-atb-burgundy">Récapitulatif Emplacement :</div>
                <div className="font-mono font-bold text-slate-900">
                  {targetAgency?.name} → Cabinet {targetCabinet?.code} / Tiroir {targetDrawer?.drawerNumber} / Position {rowLetter}{colNumber}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {submitError && (
                <div className="p-3 bg-rose-50 border border-rose-300 rounded-xl text-rose-700 font-semibold">
                  Enregistrement en base de données refusé : {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={isPositionOccupied || saving}
                className={`w-full py-3 font-bold text-white rounded-xl flex items-center justify-center gap-2 shadow-md transition-all ${
                  isPositionOccupied || saving ? 'bg-slate-400 cursor-not-allowed' : 'bg-atb-burgundy hover:bg-atb-burgundy-hover'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" /> {saving ? 'Enregistrement...' : 'Valider & Stocker la Carte'}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 font-semibold text-slate-600 hover:bg-slate-200 rounded-xl text-center"
              >
                Annuler
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
