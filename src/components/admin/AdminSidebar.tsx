import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Film, 
  Video, 
  Camera, 
  Compass, 
  Building2, 
  Users, 
  UserCheck, 
  History, 
  Sparkles, 
  Image as ImageIcon, 
  Shield, 
  Settings, 
  LogOut,
  ExternalLink,
  Clapperboard
} from 'lucide-react';

interface AdminSidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onNavigatePublic: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  currentTab,
  onSelectTab,
  onNavigatePublic,
}) => {
  const { t } = useLanguage();
  const { user, logout } = useAuth();

  const navGroups = [
    {
      label: t.admin.sidebar.contentGroup,
      items: [
        { id: 'dashboard', label: t.admin.sidebar.dashboard, icon: LayoutDashboard },
        { id: 'projects', label: t.admin.sidebar.projects, icon: Film },
        { id: 'shortfilms', label: t.admin.sidebar.shortFilms, icon: Clapperboard },
        { id: 'videos', label: t.admin.sidebar.videos, icon: Video },
        { id: 'photos', label: t.admin.sidebar.photos, icon: Camera },
        { id: 'panoramas', label: t.admin.sidebar.panoramas, icon: Compass },
      ]
    },
    {
      label: t.admin.sidebar.companyGroup,
      items: [
        { id: 'companies', label: t.admin.sidebar.companies, icon: Building2 },
        { id: 'founders', label: t.admin.sidebar.founders, icon: Users },
        { id: 'producers', label: t.admin.sidebar.producers, icon: UserCheck },
        { id: 'trajectory', label: t.admin.sidebar.trajectory, icon: History },
        { id: 'services', label: t.admin.sidebar.services, icon: Sparkles },
      ]
    },
    {
      label: t.admin.sidebar.systemGroup,
      items: [
        { id: 'media', label: t.admin.sidebar.media, icon: ImageIcon },
        { id: 'users', label: t.admin.sidebar.users, icon: Shield },
        { id: 'settings', label: t.admin.sidebar.settings, icon: Settings },
      ]
    }
  ];

  return (
    <aside className="w-64 bg-[#0d0e12] border-r border-[#1e222c] flex flex-col h-screen sticky top-0 select-none z-30">
      
      {/* Brand Header - Exact Stitch Image 1 & 3 */}
      <div className="p-6 border-b border-[#1e222c] flex items-center justify-between">
        <div 
          onClick={onNavigatePublic}
          className="flex items-center gap-3 cursor-pointer group"
          title="Ver Sitio Web"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#1b1e28] to-[#12141a] border border-[#d4af37]/50 flex items-center justify-center text-[#d4af37] shadow-md group-hover:border-[#d4af37]">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#d4af37" />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-[0.15em] text-white font-cinzel group-hover:text-[#00d4e7] transition-colors">
              MANISHILAINA
            </h2>
            <p className="text-[9px] tracking-[0.25em] text-[#d4af37] font-semibold uppercase">
              {t.common.adminPanel}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1.5">
            <h4 className="px-3 text-[10px] font-bold tracking-widest text-[#5d6375] uppercase">
              {group.label}
            </h4>
            <div className="space-y-0.5">
              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      isActive
                        ? 'bg-[#00d4e7]/10 text-[#00d4e7] border border-[#00d4e7]/30 shadow-sm shadow-[#00d4e7]/10'
                        : 'text-[#8e94a4] hover:text-white hover:bg-[#151720]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#00d4e7]' : 'text-[#696f82]'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* User Footer Profile & Sign Out - Exact Stitch Image 1 & 3 */}
      <div className="p-4 border-t border-[#1e222c] bg-[#0a0b0e] space-y-3">
        {user && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <img 
                src={user.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80'} 
                alt={user.name} 
                className="w-8 h-8 rounded-full object-cover border border-[#2d3240]" 
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">
                  {user.name}
                </p>
                <p className="text-[10px] text-[#00d4e7] uppercase font-semibold">
                  {user.role}
                </p>
              </div>
            </div>

            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-[#696f82] hover:text-red-400 hover:bg-[#1a1d26] transition-colors"
              title={t.common.logout}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}

        <button
          onClick={onNavigatePublic}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium text-[#8e94a4] hover:text-white bg-[#14161f] border border-[#232734] transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>{t.common.backToSite}</span>
        </button>
      </div>

    </aside>
  );
};
