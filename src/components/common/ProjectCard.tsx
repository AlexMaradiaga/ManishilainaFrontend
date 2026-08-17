import React from 'react';
import { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Play, Compass, ArrowRight, Film, Eye } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onPlayVideo?: (project: Project) => void;
  onViewPanorama?: (panoUrl: string, title: string) => void;
  onSelectProject?: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onPlayVideo,
  onViewPanorama,
  onSelectProject,
}) => {
  const { t } = useLanguage();

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'cortometraje':
        return 'bg-[#d4af37]/20 text-[#f5d77f] border-[#d4af37]/40';
      case 'comercial':
        return 'bg-[#00d4e7]/20 text-[#00f0ff] border-[#00d4e7]/40';
      case 'fotografia':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'panoramica':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      default:
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
    }
  };

  return (
    <div 
      className="group relative rounded-2xl bg-[#111318] border border-[#1f232e] overflow-hidden transition-all duration-300 hover:border-[#383e50] hover:shadow-2xl hover:-translate-y-1 flex flex-col"
    >
      
      {/* Cover Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0b0d]">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-black/20 to-black/40 opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Category Pill Tag */}
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border backdrop-blur-md ${getCategoryBadgeClass(project.category)}`}>
            {project.categoryLabel || project.category.toUpperCase()}
          </span>
        </div>

        {/* Quick Action floating buttons on hover */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 backdrop-blur-[2px] bg-black/40">
          {project.videoUrl && onPlayVideo && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPlayVideo(project);
              }}
              className="p-3.5 rounded-full bg-[#00d4e7] hover:bg-[#00f0ff] text-[#0b0c0e] shadow-xl hover:scale-110 active:scale-95 transition-all"
              title="Reproducir trailer"
            >
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </button>
          )}

          {project.panoramas && project.panoramas.length > 0 && onViewPanorama && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewPanorama(project.panoramas[0], project.title);
              }}
              className="p-3.5 rounded-full bg-[#181b24] hover:bg-[#d4af37] text-white hover:text-black border border-[#2e3444] shadow-xl hover:scale-110 active:scale-95 transition-all"
              title="Ver experiencia 360°"
            >
              <Compass className="w-5 h-5" />
            </button>
          )}

          {onSelectProject && (
            <button
              onClick={() => onSelectProject(project)}
              className="p-3.5 rounded-full bg-[#181b24] hover:bg-white text-white hover:text-black border border-[#2e3444] shadow-xl hover:scale-110 active:scale-95 transition-all"
              title="Ficha completa"
            >
              <Eye className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Duration badge if available */}
        {project.videoDuration && (
          <div className="absolute bottom-3 right-3 z-10 px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm text-[10px] font-mono text-gray-300 border border-white/10">
            {project.videoDuration}
          </div>
        )}
      </div>

      {/* Info Content Area */}
      <div 
        className="p-5 flex-1 flex flex-col justify-between cursor-pointer"
        onClick={() => onSelectProject ? onSelectProject(project) : onPlayVideo?.(project)}
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-[#7e8494]">
            <span>{project.director}</span>
            <span className="font-mono text-[#d4af37] font-semibold">{project.year}</span>
          </div>

          <h3 className="text-lg font-bold text-white font-cinzel group-hover:text-[#00d4e7] transition-colors leading-tight line-clamp-1">
            {project.title}
          </h3>

          <p className="text-xs text-[#8e94a4] line-clamp-2 leading-relaxed">
            {project.synopsis}
          </p>
        </div>

        <div className="pt-4 mt-3 border-t border-[#1a1d26] flex items-center justify-between">
          <span className="text-[11px] text-[#696f82] truncate max-w-[180px]">
            {project.client}
          </span>
          <span className="text-xs font-semibold text-[#00d4e7] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

    </div>
  );
};
