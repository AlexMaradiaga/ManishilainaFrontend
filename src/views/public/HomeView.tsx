import React from 'react';
import { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { ProjectCard } from '../../components/common/ProjectCard';
import { 
  Play, 
  ArrowRight, 
  Film, 
  Camera, 
  Palette, 
  Sparkles, 
  CheckCircle2, 
  Award, 
  Compass, 
  Clapperboard,
  Video
} from 'lucide-react';

interface HomeViewProps {
  projects: Project[];
  onNavigate: (view: string, param?: string) => void;
  onPlayVideo: (project: Project) => void;
  onViewPanorama: (panoUrl: string, title: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  projects,
  onNavigate,
  onPlayVideo,
  onViewPanorama,
}) => {
  const { t } = useLanguage();

  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="space-y-24 pb-20">
      
      {/* HERO SECTION - Exact layout and typography from Stitch Image 7 */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        
        {/* Cinematic Backdrop with atmospheric lighting */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=2000&q=90"
            alt="Hero Cinematic Background"
            className="w-full h-full object-cover opacity-30 scale-105 transform filter brightness-90 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0e] via-[#0b0c0e]/80 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0b0c0e]/60 to-[#0b0c0e]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 pt-12">
          
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161820]/90 border border-[#d4af37]/40 text-[#d4af37] text-xs font-semibold tracking-[0.25em] uppercase shadow-lg backdrop-blur-md animate-in fade-in duration-500">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>{t.home.heroTag}</span>
          </div>

          {/* Hero Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-cinzel">
            {t.home.heroTitle}{' '}
            <span className="block text-gold-gradient font-playfair italic font-normal mt-2">
              {t.home.heroTitleHighlight}
            </span>
          </h1>

          {/* Hero Subtitle */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#9fa5b5] font-normal leading-relaxed">
            {t.home.heroSubtitle}
          </p>

          {/* Action CTAs - Exact Stitch Image 7 */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('portfolio')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-bold tracking-[0.2em] uppercase text-[#0b0c0e] bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-lg shadow-[#00d4e7]/25 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>{t.home.btnProjects}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              onClick={() => onNavigate('about')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-bold tracking-[0.2em] uppercase text-white bg-[#14161f]/80 hover:bg-[#1f222d] border border-[#2b3040] hover:border-[#d4af37]/50 active:scale-95 transition-all flex items-center justify-center gap-2 backdrop-blur-md"
            >
              <span>{t.home.btnAbout}</span>
            </button>
          </div>

        </div>
      </section>

      {/* FEATURED PROJECTS SECTION - Exact 3-Card Grid from Stitch Image 7 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#1b1e27]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#d4af37] font-cinzel">
              SHOWCASE
            </span>
            <h2 className="text-3xl font-bold text-white font-cinzel mt-1">
              {t.home.featuredProjectsTitle}
            </h2>
            <p className="text-sm text-[#7e8496] mt-1 max-w-xl">
              {t.home.featuredProjectsSubtitle}
            </p>
          </div>

          <button
            onClick={() => onNavigate('portfolio')}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#00d4e7] hover:text-[#00f0ff] transition-colors"
          >
            <span>{t.home.viewFullGallery}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Featured Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onPlayVideo={onPlayVideo}
              onViewPanorama={onViewPanorama}
              onSelectProject={() => onNavigate('portfolio')}
            />
          ))}
        </div>

      </section>

      {/* SERVICES SECTION - Matches Stitch Image 7 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#d4af37] font-cinzel">
            CAPACIDADES
          </span>
          <h2 className="text-3xl font-bold text-white font-cinzel">
            {t.home.ourServicesTitle}
          </h2>
          <p className="text-sm text-[#7e8496]">
            {t.home.ourServicesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Producción Audiovisual */}
          <div className="p-8 rounded-2xl bg-[#111318] border border-[#1f232e] hover:border-[#00d4e7]/40 transition-all duration-300 shadow-xl space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#00d4e7]/10 border border-[#00d4e7]/30 flex items-center justify-center text-[#00d4e7] group-hover:scale-110 transition-transform">
              <Film className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-cinzel">
              {t.services.audiovisualProduction}
            </h3>
            <p className="text-sm text-[#8e94a4] leading-relaxed">
              {t.services.audiovisualDesc}
            </p>
            <ul className="space-y-2 text-xs text-[#b2b7c6] pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00d4e7]" />
                <span>Cámaras de Cine Digital 8K HDR</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00d4e7]" />
                <span>Dirección y Guión Especializado</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00d4e7]" />
                <span>Color Grading & Masterización Dolby</span>
              </li>
            </ul>
          </div>

          {/* Card 2: Fotografía Editorial */}
          <div className="p-8 rounded-2xl bg-[#111318] border border-[#1f232e] hover:border-[#d4af37]/40 transition-all duration-300 shadow-xl space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform">
              <Camera className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-cinzel">
              {t.services.editorialPhotography}
            </h3>
            <p className="text-sm text-[#8e94a4] leading-relaxed">
              {t.services.editorialDesc}
            </p>
            <ul className="space-y-2 text-xs text-[#b2b7c6] pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Campañas de Moda y Lookbooks</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Retoque Digital High-End</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Iluminación Dramática de Set</span>
              </li>
            </ul>
          </div>

          {/* Card 3: Branding Visual */}
          <div className="p-8 rounded-2xl bg-[#111318] border border-[#1f232e] hover:border-purple-500/40 transition-all duration-300 shadow-xl space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
              <Palette className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-cinzel">
              {t.services.visualBranding}
            </h3>
            <p className="text-sm text-[#8e94a4] leading-relaxed">
              {t.services.brandingDesc}
            </p>
            <ul className="space-y-2 text-xs text-[#b2b7c6] pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                <span>Narrativa Visual & Concept Boards</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                <span>Manifiestos Audiovisuales de Marca</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                <span>Experiencias Inmersivas 360°</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#141722] via-[#0f1118] to-[#141722] border border-[#d4af37]/30 p-10 sm:p-14 text-center space-y-6 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d4e7]/5 rounded-full blur-3xl pointer-events-none" />
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-cinzel">
            {t.home.ctaTitle}
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#9fa5b5] leading-relaxed">
            {t.home.ctaSubtitle}
          </p>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 rounded-xl text-xs font-bold tracking-[0.2em] uppercase text-[#0b0c0e] bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-lg shadow-[#00d4e7]/25 active:scale-95 transition-all inline-flex items-center gap-2"
            >
              <span>{t.home.ctaButton}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
