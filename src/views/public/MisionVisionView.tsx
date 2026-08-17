import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { 
  Compass, 
  Eye, 
  Target, 
  Sparkles, 
  Instagram, 
  Video, 
  Linkedin, 
  Award,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';

interface MisionVisionViewProps {
  onNavigate: (view: string) => void;
}

export const MisionVisionView: React.FC<MisionVisionViewProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { founders, trajectory } = useData();

  return (
    <div className="space-y-24 pb-20 animate-in fade-in duration-300">
      
      {/* HERO SECTION - Exact replica of Stitch Image 5 */}
      <section className="relative pt-16 pb-12 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto space-y-6">
        
        {/* Golden Emblem from Image 5 */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a1c24] to-[#0f1015] border border-[#d4af37]/60 flex items-center justify-center text-[#d4af37] shadow-xl">
          <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#d4af37" />
          </svg>
        </div>

        {/* Brand Tag & Title */}
        <div className="space-y-2">
          <span className="text-xs font-bold tracking-[0.35em] text-[#d4af37] uppercase font-cinzel">
            {t.common.brandName} • {t.common.brandSub}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-cinzel">
            {t.about.pageTitle}
          </h1>
          <p className="text-sm font-semibold tracking-[0.2em] text-[#00d4e7] uppercase">
            {t.about.tagline}
          </p>
        </div>

        <p className="max-w-2xl text-sm sm:text-base text-[#9fa5b5] leading-relaxed">
          {t.about.headerDesc}
        </p>

      </section>

      {/* MISSION & VISION CARDS - Exact layout and golden borders from Stitch Image 5 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card: Misión */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#101217] border border-[#d4af37]/35 hover:border-[#d4af37]/60 transition-all duration-300 shadow-2xl space-y-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-2xl" />
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white font-cinzel tracking-wide">
                {t.about.missionTitle}
              </h2>
            </div>

            <div className="border-l-2 border-[#d4af37]/50 pl-4 py-1">
              <p className="text-sm sm:text-base text-[#c3c8d6] leading-relaxed italic font-playfair">
                "{t.about.missionText}"
              </p>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#d4af37] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="tracking-widest uppercase">Excelencia & Pasión por el Cine</span>
            </div>
          </div>

          {/* Card: Visión */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#101217] border border-[#00d4e7]/35 hover:border-[#00d4e7]/60 transition-all duration-300 shadow-2xl space-y-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00d4e7]/5 rounded-full blur-2xl" />
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#00d4e7]/15 border border-[#00d4e7]/40 flex items-center justify-center text-[#00d4e7]">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white font-cinzel tracking-wide">
                {t.about.visionTitle}
              </h2>
            </div>

            <div className="border-l-2 border-[#00d4e7]/50 pl-4 py-1">
              <p className="text-sm sm:text-base text-[#c3c8d6] leading-relaxed italic font-playfair">
                "{t.about.visionText}"
              </p>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#00d4e7] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="tracking-widest uppercase">Liderazgo Internacional & Innovación</span>
            </div>
          </div>

        </div>
      </section>

      {/* LOS FUNDADORES SECTION - Exact replica of Stitch Image 5 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#d4af37] font-cinzel">
            EQUIPO DIRECTIVO
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-cinzel">
            {t.about.foundersTitle}
          </h2>
          <p className="text-sm text-[#7e8496]">
            {t.about.foundersSubtitle}
          </p>
        </div>

        {/* Founders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {founders.map((founder) => (
            <div
              key={founder.id}
              className="p-6 sm:p-8 rounded-3xl bg-[#111318] border border-[#1f232e] hover:border-[#343a4d] transition-all duration-300 shadow-2xl flex flex-col sm:flex-row gap-6 items-center sm:items-start group"
            >
              {/* Photo */}
              <div className="w-36 h-44 sm:w-40 sm:h-52 rounded-2xl overflow-hidden flex-shrink-0 border border-[#272c3d] shadow-lg">
                <img
                  src={founder.photo}
                  alt={founder.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Bio & Details */}
              <div className="flex-1 space-y-3 text-center sm:text-left">
                <div>
                  <h3 className="text-2xl font-bold text-white font-cinzel">
                    {founder.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#d4af37] mt-0.5 font-cinzel">
                    {founder.role}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#8e94a4] leading-relaxed">
                  {founder.bio}
                </p>

                <div className="pt-2">
                  <span className="text-[11px] text-[#696f82] block font-semibold">Especialidad:</span>
                  <span className="text-xs text-[#b2b7c6]">{founder.specialty}</span>
                </div>

                {/* Socials */}
                <div className="flex items-center justify-center sm:justify-start gap-2 pt-2">
                  {founder.socials.instagram && (
                    <a href={founder.socials.instagram} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#181b24] text-[#8e94a4] hover:text-[#d4af37] border border-[#272c3b]">
                      <Instagram className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {founder.socials.vimeo && (
                    <a href={founder.socials.vimeo} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#181b24] text-[#8e94a4] hover:text-[#00d4e7] border border-[#272c3b]">
                      <Video className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {founder.socials.linkedin && (
                    <a href={founder.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#181b24] text-[#8e94a4] hover:text-blue-400 border border-[#272c3b]">
                      <Linkedin className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* NUESTRA TRAYECTORIA TIMELINE - Exact replica of Stitch Image 5 */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#d4af37] font-cinzel">
            HISTORIA
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-cinzel">
            {t.about.trajectoryTitle}
          </h2>
          <p className="text-sm text-[#7e8496]">
            {t.about.trajectorySubtitle}
          </p>
        </div>

        {/* Timeline Items */}
        <div className="relative border-l-2 border-[#202534] ml-4 sm:ml-32 space-y-10 py-4">
          {trajectory.map((item, index) => (
            <div key={item.id} className="relative pl-8 sm:pl-10 group">
              
              {/* Year marker on left */}
              <div className="absolute -left-3 sm:-left-[108px] top-1 sm:top-1.5 flex items-center">
                <span className="hidden sm:inline text-base font-extrabold font-mono text-[#d4af37] tracking-wider pr-4">
                  {item.year}
                </span>
                <div className="w-6 h-6 rounded-full bg-[#111318] border-2 border-[#00d4e7] flex items-center justify-center group-hover:scale-125 group-hover:bg-[#00d4e7] transition-all shadow-md">
                  <div className="w-2 h-2 rounded-full bg-[#00d4e7] group-hover:bg-black" />
                </div>
              </div>

              {/* Milestone Card */}
              <div className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] hover:border-[#2f3546] transition-all shadow-lg space-y-2">
                <span className="sm:hidden text-xs font-bold font-mono text-[#d4af37] block">
                  {item.year}
                </span>
                <h3 className="text-lg font-bold text-white font-cinzel">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#8e94a4] leading-relaxed">
                  {item.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </section>

    </div>
  );
};
