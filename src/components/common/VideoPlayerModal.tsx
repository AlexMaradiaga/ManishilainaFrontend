import React, { useState, useRef } from 'react';
import { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { 
  X, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Film, 
  Calendar, 
  User, 
  Briefcase,
  Share2,
  Sparkles
} from 'lucide-react';

interface VideoPlayerModalProps {
  project: Project | null;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ project, onClose }) => {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [copied, setCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!project) return null;

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-5xl bg-[#0e1014] border border-[#262a36] rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[95vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1f222c] bg-[#12141a]">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 rounded-md">
              {project.categoryLabel || project.category}
            </span>
            <h3 className="text-lg font-bold text-white font-cinzel truncate max-w-md">
              {project.title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-lg text-[#8e94a4] hover:text-white bg-[#191c24] hover:bg-[#252936] border border-[#2b3040] transition-colors"
              title="Compartir enlace"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-[#8e94a4] hover:text-white bg-[#191c24] hover:bg-red-500/20 hover:border-red-500/40 border border-[#2b3040] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player Area */}
        <div className="relative bg-black aspect-video w-full flex items-center justify-center overflow-hidden group">
          {project.videoUrl ? (
            <video
              ref={videoRef}
              src={project.videoUrl}
              poster={project.coverImage}
              autoPlay
              playsInline
              className="w-full h-full object-contain"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          ) : (
            <img 
              src={project.coverImage} 
              alt={project.title} 
              className="w-full h-full object-cover opacity-80" 
            />
          )}

          {/* Player overlay controls */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-[#00d4e7] hover:bg-[#00e5f9] text-[#0b0c0e] flex items-center justify-center shadow-lg transition-transform active:scale-95"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
              </button>
              <button
                onClick={toggleMute}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              {project.videoDuration && (
                <span className="text-xs font-mono text-gray-300">
                  {project.videoDuration}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleFullscreen}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Technical Sheet & Synopsis */}
        <div className="p-6 overflow-y-auto space-y-6 bg-[#0e1014]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Synopsis */}
            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37] font-cinzel">
                {t.portfolio.synopsis}
              </h4>
              <p className="text-sm text-[#b0b5c4] leading-relaxed">
                {project.synopsis}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-1 rounded bg-[#181a22] text-[#8e94a4] border border-[#262a36]">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Ficha Técnica */}
            <div className="bg-[#13151b] p-4 rounded-xl border border-[#20232c] space-y-3 text-xs">
              <h4 className="font-bold uppercase tracking-wider text-white font-cinzel border-b border-[#252936] pb-2">
                {t.portfolio.technicalSpecs}
              </h4>
              <div className="space-y-2 text-[#9da3b4]">
                <div className="flex justify-between">
                  <span className="text-[#696f82]">{t.portfolio.director}:</span>
                  <span className="font-medium text-white">{project.director}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#696f82]">{t.portfolio.producer}:</span>
                  <span className="font-medium text-white">{project.producer}</span>
                </div>
                {project.cinematographer && (
                  <div className="flex justify-between">
                    <span className="text-[#696f82]">Fotografía:</span>
                    <span className="font-medium text-white">{project.cinematographer}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#696f82]">{t.portfolio.client}:</span>
                  <span className="font-medium text-white">{project.client}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#696f82]">{t.portfolio.year}:</span>
                  <span className="font-medium text-white">{project.year}</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
