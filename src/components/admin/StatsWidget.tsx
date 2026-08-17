import React from 'react';
import { DashboardStats } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Film, 
  Video, 
  Camera, 
  Building2, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight,
  HardDrive
} from 'lucide-react';

interface StatsWidgetProps {
  stats: DashboardStats;
}

export const StatsWidget: React.FC<StatsWidgetProps> = ({ stats }) => {
  const { t } = useLanguage();

  const cards = [
    {
      id: 'projects',
      title: t.admin.totalProjects,
      value: stats.totalProjects,
      change: stats.totalProjectsChange,
      changeLabel: '+12% vs mes anterior',
      icon: Film,
      isPositive: true,
      accentColor: 'text-[#00d4e7]',
      bgAccent: 'bg-[#00d4e7]/10 border-[#00d4e7]/30',
    },
    {
      id: 'videos',
      title: t.admin.videosDelivered,
      value: stats.videosDelivered,
      change: stats.videosDeliveredChange,
      changeLabel: '+5% vs mes anterior',
      icon: Video,
      isPositive: true,
      accentColor: 'text-[#d4af37]',
      bgAccent: 'bg-[#d4af37]/10 border-[#d4af37]/30',
    },
    {
      id: 'photos',
      title: t.admin.photoSessions,
      value: stats.photoSessions,
      change: stats.photoSessionsChange,
      changeLabel: '-2% vs mes anterior',
      icon: Camera,
      isPositive: false,
      accentColor: 'text-purple-400',
      bgAccent: 'bg-purple-500/10 border-purple-500/30',
    },
    {
      id: 'clients',
      title: t.admin.activeClients,
      value: stats.activeClients,
      change: stats.activeClientsChange,
      changeLabel: '+3 nuevos',
      icon: Building2,
      isPositive: true,
      accentColor: 'text-emerald-400',
      bgAccent: 'bg-emerald-500/10 border-emerald-500/30',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="p-5 rounded-2xl bg-[#111318] border border-[#1f232e] hover:border-[#2f3546] transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold tracking-wider text-[#696f82] uppercase">
                  {card.title}
                </span>
                <h3 className="text-3xl font-extrabold text-white mt-1 font-mono tracking-tight">
                  {card.value}
                </h3>
              </div>
              <div className={`p-3 rounded-xl border ${card.bgAccent} ${card.accentColor}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#181a22] flex items-center justify-between text-xs">
              <span className={`flex items-center gap-1 font-semibold ${
                card.isPositive ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {card.isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                <span>{card.changeLabel}</span>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
