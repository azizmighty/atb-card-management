import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, Search, Filter, Terminal, User, MapPin } from 'lucide-react';

export const AuditLogs: React.FC = () => {
  const { auditLogs } = useApp();
  const [filterQuery, setFilterQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  const filteredLogs = auditLogs.filter(log => {
    const matchesAction = actionFilter === 'all' || log.action === actionFilter;
    const matchesQuery = 
      log.userName.toLowerCase().includes(filterQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(filterQuery.toLowerCase()) ||
      log.module.toLowerCase().includes(filterQuery.toLowerCase()) ||
      log.ipAddress.includes(filterQuery);
    return matchesAction && matchesQuery;
  });

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Journaux d'Audit & Sécurité (Audit Trail)</h1>
        <p className="text-xs text-slate-500 mt-1">
          Traçabilité inaltérable de l'ensemble des accès, recherches, créations et mouvements effectués par les agents.
        </p>
      </div>

      {/* Filters */}
      <div className="atb-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filtrer par utilisateur, IP, détails..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          {['all', 'LOGIN', 'SEARCH', 'MOVE', 'CREATE', 'UPDATE', 'DELETE'].map(act => (
            <button
              key={act}
              onClick={() => setActionFilter(act)}
              className={`px-3 py-1.5 rounded-full transition-all ${
                actionFilter === act
                  ? 'bg-atb-burgundy text-white shadow-sm font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {act === 'all' ? 'Toutes les actions' : act}
            </button>
          ))}
        </div>
      </div>

      {/* Logs Table */}
      <div className="atb-card overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 border-b border-slate-200 font-bold text-slate-700 uppercase text-[10px]">
            <tr>
              <th className="p-3.5">Action & Module</th>
              <th className="p-3.5">Description de l'événement</th>
              <th className="p-3.5">Utilisateur & Rôle</th>
              <th className="p-3.5">Adresse IP</th>
              <th className="p-3.5">Agence</th>
              <th className="p-3.5 font-mono">Horodatage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-sans">
            {filteredLogs.map(log => (
              <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-3.5">
                  <span className={`inline-block font-mono font-bold text-[10px] px-2 py-0.5 rounded border mr-2 ${
                    log.action === 'LOGIN' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                    log.action === 'MOVE' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                    log.action === 'SEARCH' ? 'bg-purple-50 text-purple-800 border-purple-200' :
                    log.action === 'DELETE' ? 'bg-rose-50 text-rose-800 border-rose-200' :
                    'bg-slate-100 text-slate-800 border-slate-200'
                  }`}>
                    {log.action}
                  </span>
                  <span className="font-bold text-slate-900">{log.module}</span>
                </td>

                <td className="p-3.5 text-slate-800 font-medium">
                  {log.details}
                </td>

                <td className="p-3.5">
                  <div className="font-bold text-slate-900">{log.userName}</div>
                  <div className="text-[10px] text-slate-500">{log.role}</div>
                </td>

                <td className="p-3.5 font-mono text-slate-600 text-[11px]">
                  {log.ipAddress}
                </td>

                <td className="p-3.5 text-slate-700 font-semibold">
                  {log.agencyName}
                </td>

                <td className="p-3.5 font-mono text-slate-400 text-[11px]">
                  {log.createdAt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
