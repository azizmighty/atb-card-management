import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart3, TrendingUp, Calendar, CreditCard, Building2, Download } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';

export const Statistics: React.FC = () => {
  const { agencies } = useApp();

  const agencyDistributionData = agencies.map(a => ({
    name: a.name.replace('Ville', '').replace('Centre', ''),
    Cards: a.totalCards,
    Deliveries: Math.floor(a.totalCards * 0.28)
  }));

  const cardTypeData = [
    { type: 'VISA Classic', count: 12450 },
    { type: 'VISA Gold', count: 5210 },
    { type: 'Mastercard Gold', count: 4120 },
    { type: 'Mastercard Platinum', count: 1980 },
    { type: 'VISA Business', count: 1116 },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Statistiques & Analyse Décisionnelle</h1>
          <p className="text-xs text-slate-500 mt-1">
            Indicateurs clés de performance (KPI), vitesse de délivrance et distribution par agence.
          </p>
        </div>

        <button
          onClick={() => alert("Génération du rapport d'analyse statistique complet au format PDF...")}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow"
        >
          <Download className="w-4 h-4" /> Exporter PDF
        </button>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="atb-card p-5 space-y-2">
          <div className="text-[11px] font-bold text-slate-400 uppercase">Taux d'occupation tiroirs</div>
          <div className="text-2xl font-black text-slate-900">74,8%</div>
          <div className="text-[11px] text-emerald-600 font-bold">Capacité optimale agences</div>
        </div>

        <div className="atb-card p-5 space-y-2">
          <div className="text-[11px] font-bold text-slate-400 uppercase">Délai moyen de remise</div>
          <div className="text-2xl font-black text-atb-burgundy">3,4 Jours</div>
          <div className="text-[11px] text-emerald-600 font-bold">-18% par rapport à 2025</div>
        </div>

        <div className="atb-card p-5 space-y-2">
          <div className="text-[11px] font-bold text-slate-400 uppercase">Cartes délivrées ce mois</div>
          <div className="text-2xl font-black text-emerald-700">1 245</div>
          <div className="text-[11px] text-emerald-600 font-bold">+11,7% de hausse</div>
        </div>

        <div className="atb-card p-5 space-y-2">
          <div className="text-[11px] font-bold text-slate-400 uppercase">Recherches par jour</div>
          <div className="text-2xl font-black text-blue-700">2 456</div>
          <div className="text-[11px] text-slate-500 font-medium">Temps moyen: 4,2 secondes</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart Cards per Agency */}
        <div className="atb-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Volume de cartes par agence bancaire</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agencyDistributionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Cards" name="Cartes en stock" fill="#7B001C" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Deliveries" name="Remises effectuées" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart by Card Type */}
        <div className="atb-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Répartition par gamme de carte (Visa / Mastercard)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cardTypeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="type" type="category" tick={{ fontSize: 11 }} width={120} />
                <Tooltip />
                <Bar dataKey="count" name="Nombre de cartes" fill="#D4AF37" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
