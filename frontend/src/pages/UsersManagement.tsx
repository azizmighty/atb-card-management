import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserCheck, Plus, Trash2, Edit3, Shield, KeyRound, CheckCircle2, Upload, Camera } from 'lucide-react';
import { User } from '../types';

export const UsersManagement: React.FC = () => {
  const { users, addUser, updateUser, deleteUser, agencies } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [formUsername, setFormUsername] = useState('');
  const [formFirstName, setFormFirstName] = useState('');
  const [formLastName, setFormLastName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState<'ADMIN' | 'AGENT'>('AGENT');
  const [formAgencyId, setFormAgencyId] = useState('ag-1');
  const [formAvatar, setFormAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250');
  const [submitError, setSubmitError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetAgency = agencies.find(a => a.id === formAgencyId);
    setSaving(true);
    setSubmitError('');
    try {
      await addUser({
        username: formUsername,
        firstName: formFirstName,
        lastName: formLastName,
        email: formEmail,
        role: formRole,
        roleName: formRole === 'ADMIN' ? 'Administrateur' : 'Agent Guichet',
        agencyId: formAgencyId,
        agencyName: targetAgency?.name || 'Tunis Centre',
        status: 'Active',
        avatar: formAvatar
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Enregistrement impossible.');
      return;
    } finally {
      setSaving(false);
    }
    setShowAddModal(false);
    resetForm();
  };

  const handleDeleteUser = async (id: string) => {
    try {
      await deleteUser(id);
    } catch (err) {
      alert(err instanceof Error ? err.message : "La suppression a échoué.");
    }
  };

  const resetForm = () => {
    setFormUsername('');
    setFormFirstName('');
    setFormLastName('');
    setFormEmail('');
    setFormRole('AGENT');
    setFormAvatar('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250');
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Gestion des Utilisateurs & Habilitations</h1>
          <p className="text-xs text-slate-500 mt-1">
            Administration des comptes d'agents de guichet, administrateurs et affectations par agence.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" /> Nouvel Agent / Utilisateur
        </button>
      </div>

      {/* Users Table */}
      <div className="atb-card overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 border-b border-slate-200 font-bold text-slate-700 uppercase text-[10px]">
            <tr>
              <th className="p-3.5">Photo & Agent</th>
              <th className="p-3.5">Identifiant (Username)</th>
              <th className="p-3.5">Rôle & Droits</th>
              <th className="p-3.5">Agence Affectée</th>
              <th className="p-3.5">Statut</th>
              <th className="p-3.5">Dernière Connexion</th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-3.5">
                  <div className="flex items-center gap-3">
                    <img src={u.avatar} alt={u.firstName} className="w-10 h-10 rounded-full object-cover border-2 border-atb-burgundy/30 shadow-sm" />
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{u.firstName} {u.lastName}</div>
                      <div className="text-slate-500 text-[11px]">{u.email}</div>
                    </div>
                  </div>
                </td>

                <td className="p-3.5 font-mono font-bold text-atb-burgundy">
                  {u.username}
                </td>

                <td className="p-3.5">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    u.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' : 'bg-atb-burgundy-50 text-atb-burgundy'
                  }`}>
                    {u.roleName}
                  </span>
                </td>

                <td className="p-3.5 font-semibold text-slate-800">
                  {u.agencyName}
                </td>

                <td className="p-3.5">
                  <span className="atb-badge-green">{u.status}</span>
                </td>

                <td className="p-3.5 text-slate-500 font-mono text-[11px]">
                  {u.lastLogin || 'En cours'}
                </td>

                <td className="p-3.5 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => alert(`Mot de passe réinitialisé pour ${u.username}.`)}
                      className="p-1.5 hover:bg-slate-100 rounded text-slate-600"
                      title="Réinitialiser le mot de passe"
                    >
                      <KeyRound className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteUser(u.id)}
                      className="p-1.5 hover:bg-rose-50 rounded text-rose-600"
                      title="Supprimer l'utilisateur"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl p-6 space-y-4">
            <h2 className="text-lg font-black text-slate-900">Créer un nouvel agent / utilisateur</h2>

            <form onSubmit={handleCreateUser} className="space-y-3 text-xs">
              {/* Photo Upload Box */}
              <div className="flex items-center gap-4 p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <img src={formAvatar} alt="Aperçu" className="w-14 h-14 rounded-full object-cover border-2 border-atb-burgundy" />
                <div className="space-y-1">
                  <label className="block font-bold text-slate-700">Photo de l'agent</label>
                  <label className="cursor-pointer px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-700 font-semibold hover:bg-slate-100 flex items-center gap-1.5 text-[11px] inline-block">
                    <Camera className="w-3.5 h-3.5 text-atb-burgundy" /> Importer une photo
                    <input type="file" accept="image/*" onChange={handleImageFileUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nom d'utilisateur (Username) *</label>
                <input
                  type="text"
                  required
                  value={formUsername}
                  onChange={(e) => setFormUsername(e.target.value)}
                  placeholder="ex: m.benali"
                  className="w-full p-2.5 bg-slate-50 border rounded-lg font-bold text-atb-burgundy"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Prénom *</label>
                  <input
                    type="text"
                    required
                    value={formFirstName}
                    onChange={(e) => setFormFirstName(e.target.value)}
                    placeholder="Prénom"
                    className="w-full p-2.5 bg-slate-50 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nom *</label>
                  <input
                    type="text"
                    required
                    value={formLastName}
                    onChange={(e) => setFormLastName(e.target.value)}
                    placeholder="Nom"
                    className="w-full p-2.5 bg-slate-50 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Adresse Email Pro *</label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="agent@atb.tn"
                  className="w-full p-2.5 bg-slate-50 border rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Rôle</label>
                  <select
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value as 'ADMIN' | 'AGENT')}
                    className="w-full p-2.5 bg-slate-50 border rounded-lg font-bold"
                  >
                    <option value="AGENT">Agent Guichet</option>
                    <option value="ADMIN">Administrateur</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Agence</label>
                  <select
                    value={formAgencyId}
                    onChange={(e) => setFormAgencyId(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border rounded-lg font-semibold"
                  >
                    {agencies.map(a => (
                      <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {submitError && (
                <div className="p-3 bg-rose-50 border border-rose-300 rounded-lg text-rose-700 font-semibold">
                  Enregistrement en base de données refusé : {submitError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 font-bold text-white bg-atb-burgundy hover:bg-atb-burgundy-hover rounded-lg shadow disabled:opacity-60"
                >
                  {saving ? 'Enregistrement...' : "Créer l'agent"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
