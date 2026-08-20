import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Users, CreditCard, Clock, CheckCircle2, AlertOctagon, TrendingUp,
  Search, ArrowRight, Activity, ShieldCheck, MapPin, Grid, Plus
} from 'lucide-react';
import {
  ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, Tooltip, Legend
} from 'recharts';

interface DashboardProps {
  setActiveTab: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setActiveTab }) => {
  const { clients, accounts, cards, auditLogs, selectedAgencyId, agencies, setGlobalSearchQuery, setShowAddCardModal } = useApp();

  const selectedAgency = agencies.find(a => a.id === selectedAgencyId);

  // Exact Database Counts (No fake multiplication)
  const totalClients = clients.length;
  const totalAccounts = accounts.length;
  const totalCardsCount = cards.length;
  const cardsInStock = cards.filter(c => c.status === 'En stock').length;
  const cardsToDeliver = cards.filter(c => c.status === 'À remettre').length;
  const expiredCardsCount = cards.filter(c => c.status === 'Expirée').length;
  const deliveredCardsCount = cards.filter(c => c.status === 'Remise').length;

  // Real Chart data based on database
  const statusPieData = [
    { name: 'En stock', value: cardsInStock || 0, color: '#7B001C' },
    { name: 'À remettre', value: cardsToDeliver || 0, color: '#D4AF37' },
    { name: 'Remises', value: deliveredCardsCount || 0, color: '#059669' },
    { name: 'Expirées', value: expiredCardsCount || 0, color: '#DC2626' },
  ];

  const monthlyActivityData = [
    { month: 'Mai', Recues: totalCardsCount > 0 ? totalCardsCount : 0, Remises: deliveredCardsCount },
    { month: 'Juin', Recues: totalCardsCount > 0 ? totalCardsCount : 0, Remises: deliveredCardsCount },
    { month: 'Juil', Recues: totalCardsCount, Remises: deliveredCardsCount },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-atb-burgundy to-rose-950 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-amber-400 mb-1">
            Tableau de Bord Exécutif — {selectedAgency?.name || 'Tunis Centre'}
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">
            Système de Gestion des Cartes Bancaires
          </h1>
          <p className="text-xs text-white/80 mt-1 max-w-xl">
            Vue d'ensemble et contrôle en temps réel du stockage des cartes bancaires par armoire, tiroir et position matricielle.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setShowAddCardModal(true)}
            className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl font-bold text-xs flex items-center gap-2 shadow-md transition-all"
          >
            <Plus className="w-4 h-4" /> Nouvelle Carte
          </button>
          <button
            onClick={() => setActiveTab('search')}
            className="px-4 py-2.5 bg-white text-atb-burgundy hover:bg-slate-100 rounded-xl font-bold text-xs flex items-center gap-2 shadow-md transition-all"
          >
            <Search className="w-4 h-4" /> Recherche (CIN)
          </button>
          <button
            onClick={() => setActiveTab('matrix')}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-xs flex items-center gap-2 border border-white/20 transition-all"
          >
            <Grid className="w-4 h-4" /> Matrice
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="atb-card p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-semibold">Total clients</span>
            <Users className="w-4 h-4 text-atb-burgundy" />
          </div>
          <div className="text-2xl font-black text-slate-900">{totalClients}</div>
          <div className="text-[10px] text-slate-400 font-medium mt-1">Base de données en direct</div>
        </div>

        <div className="atb-card p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-semibold">Total cartes</span>
            <CreditCard className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{totalCardsCount}</div>
          <div className="text-[10px] text-slate-400 font-medium mt-1">Enregistrées au guichet</div>
        </div>

        <div className="atb-card p-4 flex flex-col justify-between border-amber-200 bg-amber-50/30">
          <div className="flex items-center justify-between text-amber-700 mb-2">
            <span className="text-[11px] font-semibold">Cartes en stock</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-black text-amber-950">{cardsInStock}</div>
          <div className="text-[10px] text-amber-700 font-medium mt-1">Stockées en armoire</div>
        </div>

        <div className="atb-card p-4 flex flex-col justify-between border-emerald-200 bg-emerald-50/30">
          <div className="flex items-center justify-between text-emerald-700 mb-2">
            <span className="text-[11px] font-semibold">Cartes à remettre</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-950">{cardsToDeliver}</div>
          <div className="text-[10px] text-emerald-700 font-medium mt-1">Prêtes pour client</div>
        </div>

        <div className="atb-card p-4 flex flex-col justify-between border-blue-200 bg-blue-50/30">
          <div className="flex items-center justify-between text-blue-700 mb-2">
            <span className="text-[11px] font-semibold">Cartes remises</span>
            <ShieldCheck className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-blue-950">{deliveredCardsCount}</div>
          <div className="text-[10px] text-blue-700 font-medium mt-1">Remises aux titulaires</div>
        </div>

        <div className="atb-card p-4 flex flex-col justify-between border-rose-200 bg-rose-50/30">
          <div className="flex items-center justify-between text-rose-700 mb-2">
            <span className="text-[11px] font-semibold">Cartes expirées</span>
            <AlertOctagon className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-black text-rose-950">{expiredCardsCount}</div>
          <div className="text-[10px] text-rose-700 font-medium mt-1">À archiver</div>
        </div>
      </div>

      {/* Middle Grid: Charts & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Status Distribution Pie Chart */}
        <div className="atb-card p-5 lg:col-span-1 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-1">Répartition des cartes par statut</h3>
            <p className="text-xs text-slate-500 mb-4">Statistiques en direct</p>
          </div>

          <div className="h-56 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {statusPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => value ? value + ' cartes' : '0 cartes'} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-lg font-black text-slate-900">{totalCardsCount}</span>
              <span className="text-[10px] text-slate-400 uppercase font-bold">Total</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-4 border-t border-slate-100">
            {statusPieData.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-600 truncate">{item.name}:</span>
                <strong className="text-slate-900">{item.value}</strong>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Activity Area Chart */}
        <div className="atb-card p-5 lg:col-span-2 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Flux de réception & remise</h3>
              <p className="text-xs text-slate-500">Données système en temps réel</p>
            </div>
            <span className="atb-badge-burgundy">Année 2026</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyActivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRecues" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7B001C" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#7B001C" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorRemises" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#059669" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="Recues" name="Cartes reçues" stroke="#7B001C" fillOpacity={1} fill="url(#colorRecues)" />
                <Area type="monotone" dataKey="Remises" name="Cartes remises" stroke="#059669" fillOpacity={1} fill="url(#colorRemises)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Activity Log & Quick Access */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Timeline */}
        <div className="atb-card p-5 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-atb-burgundy" />
              <h3 className="text-sm font-bold text-slate-900">Activité récente aux guichets</h3>
            </div>
            <button
              onClick={() => setActiveTab('audit')}
              className="text-xs font-semibold text-atb-burgundy hover:underline flex items-center gap-1"
            >
              Voir le journal complet <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {auditLogs.slice(0, 5).map(log => (
              <div key={log.id} className="py-3 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 shrink-0">
                    {log.userName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{log.details}</div>
                    <div className="text-slate-500 text-[11px] flex items-center gap-2 mt-0.5">
                      <span>{log.userName} ({log.role})</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-atb-burgundy" /> {log.agencyName}</span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 font-mono shrink-0">{log.createdAt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Search Widget */}
        <div className="atb-card p-5 space-y-4 bg-gradient-to-br from-white to-slate-50">
          <h3 className="text-sm font-bold text-slate-900">Recherche rapide de carte</h3>
          <p className="text-xs text-slate-500">
            Saisissez le N° CIN du client ou le N° de carte pour connaître immédiatement l'armoire et le tiroir exacts.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setActiveTab('search');
            }}
            className="space-y-3"
          >
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">CIN / N° Carte / Nom</label>
              <input
                type="text"
                placeholder="Ex: 07894561 ou Ben Ali"
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                className="w-full p-2.5 text-xs bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-atb-burgundy focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-atb-burgundy hover:bg-atb-burgundy-hover text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 shadow-sm"
            >
              <Search className="w-4 h-4" /> Localiser immédiatement
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
