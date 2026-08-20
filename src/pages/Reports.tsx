import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FileSpreadsheet, FileText, Download, Printer, Filter, CheckCircle2 } from 'lucide-react';

export const Reports: React.FC = () => {
  const { agencies, cards } = useApp();
  const [selectedAgency, setSelectedAgency] = useState('all');
  const [reportType, setReportType] = useState('inventory');
  const [period, setPeriod] = useState('month');

  const handleExportCSV = () => {
    const headers = "CIN;Client;Type;NumeroCarte;Agence;Cabinet;Tiroir;Position;Statut\n";
    const rows = cards.map(c => 
      `${c.cin};${c.clientName};${c.brand} ${c.type};${c.cardNumberMasked};${c.agencyName};${c.cabinetCode};${c.drawerNumber};${c.rowLetter}${c.colNumber};${c.status}`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Rapport_Cartes_ATB_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Générateur de Rapports & Exports</h1>
        <p className="text-xs text-slate-500 mt-1">
          Exportation de fichiers Excel/CSV et génération de synthèses PDF pour les audits internes.
        </p>
      </div>

      {/* Report Generator Controls */}
      <div className="atb-card p-6 space-y-6">
        <h3 className="text-sm font-bold text-slate-900">Paramètres du rapport</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-slate-600 font-bold mb-1">Type de rapport</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border rounded-xl font-semibold"
            >
              <option value="inventory">Inventaire complet des cartes en stock</option>
              <option value="deliveries">Rapport des remises effectuées</option>
              <option value="movements">Historique des déplacements de cartes</option>
              <option value="expired">Cartes expirées à détruire</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-600 font-bold mb-1">Périmètre Agence</label>
            <select
              value={selectedAgency}
              onChange={(e) => setSelectedAgency(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border rounded-xl font-semibold"
            >
              <option value="all">Toutes les agences (Réseau National)</option>
              {agencies.map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-600 font-bold mb-1">Période d'analyse</label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border rounded-xl font-semibold"
            >
              <option value="month">Ce mois-ci (Juillet 2026)</option>
              <option value="quarter">Trimestre en cours</option>
              <option value="year">Année 2026</option>
            </select>
          </div>
        </div>

        {/* Export Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
          <button
            onClick={handleExportCSV}
            className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow"
          >
            <FileSpreadsheet className="w-4 h-4" /> Exporter en Excel / CSV
          </button>

          <button
            onClick={() => window.print()}
            className="px-5 py-2.5 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow"
          >
            <Printer className="w-4 h-4" /> Générer Rapport Imprimable (PDF)
          </button>
        </div>
      </div>

      {/* Preview Table */}
      <div className="atb-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">Aperçu des données exportées ({cards.length} lignes)</h3>
          <span className="atb-badge-burgundy font-mono">Format Standard DSI</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 font-bold text-slate-700 uppercase text-[10px]">
              <tr>
                <th className="p-3">CIN</th>
                <th className="p-3">Nom Client</th>
                <th className="p-3">Gamme Carte</th>
                <th className="p-3">N° Carte</th>
                <th className="p-3">Agence</th>
                <th className="p-3">Emplacement</th>
                <th className="p-3">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {cards.map(c => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="p-3 font-mono font-bold">{c.cin}</td>
                  <td className="p-3 font-bold text-slate-900">{c.clientName}</td>
                  <td className="p-3">{c.brand} {c.type}</td>
                  <td className="p-3 font-mono">{c.cardNumberMasked}</td>
                  <td className="p-3">{c.agencyName}</td>
                  <td className="p-3 font-mono font-bold text-atb-burgundy">
                    Cab {c.cabinetCode} / Tir {c.drawerNumber} / {c.rowLetter}{c.colNumber}
                  </td>
                  <td className="p-3"><span className="atb-badge-slate">{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
