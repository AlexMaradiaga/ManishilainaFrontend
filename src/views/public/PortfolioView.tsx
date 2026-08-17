import React, { useState, useMemo } from 'react';
import { Project, ProjectCategory } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { ProjectCard } from '../../components/common/ProjectCard';
import { 
  Search, 
  Film, 
  Video, 
  Camera, 
  Compass, 
  Palette, 
  Sparkles, 
  Clapperboard,
  SlidersHorizontal,
  X
} from 'lucide-react';

interface PortfolioViewProps {
  projects: Project[];
  onPlayVideo: (project: Project) => void;
  onViewPanorama: (panoUrl: string, title: string) => void;
  onSelectProject: (project: Project) => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  projects,
  onPlayVideo,
  onViewPanorama,
  onSelectProject,
}) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = [
    { id: 'all', label: t.portfolio.filterAll, icon: Sparkles },
    { id: 'cortometraje', label: t.portfolio.filterShorts, icon: Clapperboard },
    { id: 'comercial', label: t.portfolio.filterCommercials, icon: Film },
    { id: 'video_musical', label: t.portfolio.filterVideos, icon: Video },
    { id: 'fotografia', label: t.portfolio.filterPhotography, icon: Camera },
    { id: 'branding', label: t.portfolio.filterBranding, icon: Palette },
    { id: 'panoramica', label: t.portfolio.filterPanoramas, icon: Compass },
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchSearch = !searchQuery.trim() || 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.director.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-in fade-in duration-200">
      
      {/* Portfolio Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#d4af37] font-cinzel">
          CATÁLOGO CINEMATOGRÁFICO
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-cinzel">
          {t.portfolio.title}
        </h1>
        <p className="text-sm sm:text-base text-[#8e94a4] leading-relaxed">
          {t.portfolio.subtitle}
        </p>
      </div>

      {/* Controls: Category Filter Tabs & Search Bar */}
      <div className="space-y-6">
        
        {/* Search Bar */}
        <div className="max-w-md mx-auto relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#696f82]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por título, director, cliente..."
            className="w-full bg-[#111318] border border-[#232734] rounded-2xl pl-10 pr-10 py-3 text-xs sm:text-sm text-white placeholder-[#5d6375] focus:outline-none focus:border-[#00d4e7] transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#696f82] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Tabs Chips */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#00d4e7] text-[#0b0c0e] shadow-lg shadow-[#00d4e7]/20 scale-105'
                    : 'bg-[#111318] text-[#8e94a4] hover:text-white hover:bg-[#181b24] border border-[#1f232e]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onPlayVideo={onPlayVideo}
              onViewPanorama={onViewPanorama}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      ) : (
        <div className="p-16 text-center rounded-3xl bg-[#111318] border border-[#1f232e] space-y-4 max-w-md mx-auto">
          <Film className="w-12 h-12 text-[#696f82] mx-auto" />
          <h3 className="text-lg font-bold text-white font-cinzel">
            {t.portfolio.emptyTitle}
          </h3>
          <p className="text-xs text-[#8e94a4]">
            {t.portfolio.emptyDesc}
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold text-[#00d4e7] bg-[#00d4e7]/10 border border-[#00d4e7]/30"
          >
            Restablecer Filtros
          </button>
        </div>
      )}

    </div>
  );
};
