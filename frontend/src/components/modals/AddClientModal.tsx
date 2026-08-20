import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserPlus, X, CheckCircle2 } from 'lucide-react';
import { apiService, toBackendId } from '../../services/api';

interface AddClientModalProps {
  onClose: () => void;
}

export const AddClientModal: React.FC<AddClientModalProps> = ({ onClose }) => {
  const { agencies, addAuditLog, clients, setClients, setAccounts } = useApp();

  const [cin, setCin] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [agencyId, setAgencyId] = useState(agencies[0]?.id || 'ag-1');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [saving, setSaving] = useState(false);

  const validateForm = () => {
    const errs: { [key: string]: string } = {};

    // CIN validation (8 digits)
    if (!cin.trim()) {
      errs.cin = "Le numéro CIN est obligatoire.";
    } else if (!/^\d{8}$/.test(cin.trim())) {
      errs.cin = "Le CIN doit comporter exactement 8 chiffres.";
    } else if (clients.some(c => c.cin === cin.trim())) {
      errs.cin = "Ce CIN est déjà enregistré pour un autre client!";
    }

    if (!firstName.trim()) errs.firstName = "Le prénom est obligatoire.";
    if (!lastName.trim()) errs.lastName = "Le nom est obligatoire.";

    if (!phone.trim()) {
      errs.phone = "Le numéro de téléphone est obligatoire.";
    } else if (!/^(\+216\s?)?[2579]\d{7}$/.test(phone.trim().replace(/\s/g, ''))) {
      errs.phone = "Numéro de téléphone tunisien invalide (ex: 98 765 432 ou 55 123 987).";
    }

    if (!email.trim() || !email.includes('@')) {
      errs.email = "Adresse email invalide.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const targetAgency = agencies.find(a => a.id === agencyId);

    // Auto-generate RIB account for client
    const randomRibNumber = `TN59 ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(10 + Math.random() * 90)}`;
    const openingDate = new Date().toISOString().slice(0, 10);

    setSaving(true);
    setSubmitError('');

    let savedClient;
    let savedAccount;
    try {
      // Store the client in MySQL first, then its RIB account, so both rows really exist.
      savedClient = await apiService.createClient({
        cin: cin.trim(),
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim() || 'Tunis, Tunisie',
        agency_id: toBackendId(agencyId) ?? 1,
        status: 'Actif'
      });

      savedAccount = await apiService.createAccount({
        client_id: savedClient.id,
        account_number: randomRibNumber,
        currency: 'TND',
        opening_date: openingDate,
        status: 'Actif'
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Enregistrement impossible.');
      setSaving(false);
      return;
    }

    const clientId = String(savedClient.id);

    const newClient = {
      id: clientId,
      cin: cin.trim(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim() || 'Tunis, Tunisie',
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      agencyId,
      agencyName: targetAgency?.name || 'Tunis Centre',
      status: 'Actif' as const,
      createdAt: 'À l\'instant'
    };

    const newAccount = {
      id: String(savedAccount.id),
      clientId: clientId,
      accountNumber: randomRibNumber,
      currency: 'TND',
      openingDate: openingDate,
      status: 'Actif' as const
    };

    setClients(prev => [...prev, newClient]);
    setAccounts(prev => [...prev, newAccount]);

    addAuditLog('CREATE', 'Gestion Clients & Comptes', `Création du nouveau client ${firstName} ${lastName} (CIN: ${cin}) avec Compte RIB: ${randomRibNumber}`);

    setSaving(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-200">
        <div className="p-4 bg-atb-burgundy text-white flex items-center justify-between font-bold text-sm">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5" /> Enregistrement Nouveau Client ATB
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg text-white/80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-bold mb-1">N° CIN Client (8 Chiffres) *</label>
            <input
              type="text"
              maxLength={8}
              value={cin}
              onChange={(e) => setCin(e.target.value.replace(/\D/g, ''))}
              placeholder="Ex: 07894561"
              className={`w-full p-2.5 bg-slate-50 border rounded-xl font-mono font-bold ${
                errors.cin ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
              }`}
            />
            {errors.cin && <p className="text-rose-600 font-semibold text-[11px] mt-1">{errors.cin}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 font-bold mb-1">Prénom *</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Ex: Ahmed"
                className={`w-full p-2.5 bg-slate-50 border rounded-xl ${errors.firstName ? 'border-rose-500' : 'border-slate-300'}`}
              />
              {errors.firstName && <p className="text-rose-600 font-semibold text-[11px] mt-1">{errors.firstName}</p>}
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Nom *</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Ex: Ben Ali"
                className={`w-full p-2.5 bg-slate-50 border rounded-xl ${errors.lastName ? 'border-rose-500' : 'border-slate-300'}`}
              />
              {errors.lastName && <p className="text-rose-600 font-semibold text-[11px] mt-1">{errors.lastName}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 font-bold mb-1">N° Téléphone *</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ex: 98 765 432"
                className={`w-full p-2.5 bg-slate-50 border rounded-xl ${errors.phone ? 'border-rose-500' : 'border-slate-300'}`}
              />
              {errors.phone && <p className="text-rose-600 font-semibold text-[11px] mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Adresse Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ahmed.benali@email.tn"
                className={`w-full p-2.5 bg-slate-50 border rounded-xl ${errors.email ? 'border-rose-500' : 'border-slate-300'}`}
              />
              {errors.email && <p className="text-rose-600 font-semibold text-[11px] mt-1">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1">Adresse Résidence</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Ex: Avenue Habib Bourguiba, Tunis"
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1">Agence de Rattachement</label>
            <select
              value={agencyId}
              onChange={(e) => setAgencyId(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
            >
              {agencies.map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>

          {submitError && (
            <div className="p-3 bg-rose-50 border border-rose-300 rounded-xl text-rose-700 font-semibold">
              Enregistrement en base de données refusé : {submitError}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 font-bold text-white bg-atb-burgundy hover:bg-atb-burgundy-hover rounded-xl shadow flex items-center gap-1.5 disabled:opacity-60"
            >
              <CheckCircle2 className="w-4 h-4" /> {saving ? 'Enregistrement...' : 'Enregistrer le Client & Compte RIB'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
