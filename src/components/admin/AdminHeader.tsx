import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Search, 
  Bell, 
  Globe, 
  ExternalLink, 
  Plus, 
  CheckCircle2, 
  Clock,
  Sparkles,
  ArrowLeft
} from 'lucide-react';

interface AdminHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  onNewProject?: () => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  onNavigatePublic?: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  onNewProject,
  searchQuery = '',
  onSearchChange,
  onNavigatePublic,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const { user } = useAuth();
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const notifications = [
    { id: 1, text: 'Video "La Sombra del Viento" subido a 4K ProRes', time: '10 min', read: false },
    { id: 2, text: 'Nuevo comentario en sesión de fotos "Luz de Otoño"', time: '1h', read: false },
    { id: 3, text: 'Render de panorámica 360 completado', time: '3h', read: true },
  ];

  return (
    <header className="h-20 bg-[#0d0e12]/80 backdrop-blur-md border-b border-[#1e222c] px-6 flex items-center justify-between sticky top-0 z-20">
      
      {/* Title & Back button */}
      <div className="flex items-center gap-4">
        {showBack && onBack && (
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-[#161821] hover:bg-[#202330] text-[#a2a7b5] hover:text-white border border-[#262b3a] transition-all"
            title="Volver"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <div>
          <h1 className="text-xl font-bold text-white font-cinzel tracking-wide">
            {title || t.common.productionManagement}
          </h1>
          {subtitle && (
            <p className="text-xs text-[#7e8496] mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Center/Right Controls */}
      <div className="flex items-center gap-3">
        
        {/* Search bar */}
        {onSearchChange && (
          <div className="relative hidden md:block w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#696f82]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.common.search}
              className="w-full bg-[#13151c] border border-[#232734] rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-[#5d6375] focus:outline-none focus:border-[#00d4e7] transition-all"
            />
          </div>
        )}

        {/* New Project CTA Button - Matches Stitch Image 3 */}
        {onNewProject && (
          <button
            onClick={onNewProject}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0b0c0e] bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-lg shadow-[#00d4e7]/20 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>{t.admin.newProject}</span>
          </button>
        )}

        {/* Language Switch */}
        <button
          onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
          className="p-2.5 rounded-xl bg-[#14161f] hover:bg-[#1f222d] border border-[#232734] text-xs font-bold text-[#00d4e7] flex items-center gap-1.5 transition-colors"
          title="Cambiar idioma"
        >
          <Globe className="w-4 h-4" />
          <span>{language.toUpperCase()}</span>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="p-2.5 rounded-xl bg-[#14161f] hover:bg-[#1f222d] border border-[#232734] text-[#8e94a4] hover:text-white transition-colors relative"
            title="Notificaciones"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#00d4e7]" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-[#12141a] border border-[#252936] rounded-2xl shadow-2xl p-4 space-y-3 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-[#1f232e]">
                <span className="text-xs font-bold uppercase tracking-wider text-white">Notificaciones</span>
                <span className="text-[10px] text-[#00d4e7] font-semibold">2 nuevas</span>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {notifications.map(n => (
                  <div key={n.id} className="p-2.5 rounded-lg bg-[#181b24] text-xs space-y-1">
                    <p className="text-gray-200">{n.text}</p>
                    <span className="text-[10px] text-gray-500">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

    </header>
  );
};
