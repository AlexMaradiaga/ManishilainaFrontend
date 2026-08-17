import React from 'react';
import { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { 
  X, 
  Play, 
  Compass, 
  Calendar, 
  User, 
  Film, 
  Share2, 
  Camera, 
  Sparkles,
  Layers,
  Award
} from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onPlayVideo: (project: Project) => void;
  onViewPanorama: (panoUrl: string, title: string) => void;
  onOpenPhotoGallery: (photos: string[], index: number) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onPlayVideo,
  onViewPanorama,
  onOpenPhotoGallery,
}) => {
  const { t } = useLanguage();

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0e1014] border border-[#252936] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Hero Banner with Play Action */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-black flex-shrink-0">
          <img 
            src={project.coverImage} 
            alt={project.title} 
            className="w-full h-full object-cover opacity-80 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1014] via-[#0e1014]/40 to-transparent" />
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Quick Play Trigger */}
          {project.videoUrl && (
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={() => onPlayVideo(project)}
                className="w-16 h-16 rounded-full bg-[#00d4e7] hover:bg-[#00f0ff] text-black flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95 group"
              >
                <Play className="w-7 h-7 fill-current ml-1 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          )}

          {/* Bottom Title inside banner */}
          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <div>
              <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 rounded-lg">
                {project.categoryLabel || project.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-cinzel mt-2">
                {project.title}
              </h2>
            </div>
            <span className="text-xs font-mono text-gray-400 bg-black/60 px-3 py-1.5 rounded-lg">
              {project.year}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          
          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3">
            {project.videoUrl && (
              <button
                onClick={() => onPlayVideo(project)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-black bg-[#00d4e7] hover:bg-[#00f0ff] shadow-lg shadow-[#00d4e7]/20 transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Reproducir Video</span>
              </button>
            )}

            {project.panoramas && project.panoramas.length > 0 && (
              <button
                onClick={() => onViewPanorama(project.panoramas![0], `${project.title} - Set 360°`)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#1a1d28] hover:bg-[#252938] border border-[#d4af37]/40 transition-all"
              >
                <Compass className="w-4 h-4 text-[#d4af37]" />
                <span>Explorar Set 360°</span>
              </button>
            )}
          </div>

          {/* Synopsis */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37] font-cinzel">
              {t.portfolio.synopsis}
            </h4>
            <p className="text-sm sm:text-base text-[#b4b9c8] leading-relaxed font-normal">
              {project.synopsis}
            </p>
          </div>

          {/* Technical Specs Card */}
          <div className="p-6 rounded-2xl bg-[#12141a] border border-[#1f222c] space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-cinzel border-b border-[#1e222c] pb-3">
              {t.portfolio.technicalSpecs}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-[#696f82] block">{t.portfolio.director}</span>
                <span className="font-bold text-white text-sm">{project.director}</span>
              </div>
              <div>
                <span className="text-[#696f82] block">{t.portfolio.producer}</span>
                <span className="font-bold text-white text-sm">{project.producer}</span>
              </div>
              {project.cinematographer && (
                <div>
                  <span className="text-[#696f82] block">Dirección de Fotografía</span>
                  <span className="font-bold text-white text-sm">{project.cinematographer}</span>
                </div>
              )}
              <div>
                <span className="text-[#696f82] block">{t.portfolio.client}</span>
                <span className="font-bold text-white text-sm">{project.client}</span>
              </div>
            </div>
          </div>

          {/* Photo Gallery Strip */}
          {project.photos && project.photos.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white font-cinzel flex items-center gap-2">
                <Camera className="w-4 h-4 text-[#00d4e7]" />
                <span>Galería de Rodaje ({project.photos.length} fotos)</span>
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.photos.map((photo, idx) => (
                  <div
                    key={idx}
                    onClick={() => onOpenPhotoGallery(project.photos!, idx)}
                    className="relative aspect-video rounded-xl overflow-hidden border border-[#242836] cursor-pointer group"
                  >
                    <img src={photo} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold">
                      Ver foto
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#1a1d26]">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="text-xs px-3 py-1 rounded-full bg-[#161821] text-[#8e94a4] border border-[#252936]">
                #{tag}
              </span>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
