import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Instagram, Video, Youtube, Linkedin, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07080a] border-t border-[#1a1c22] text-[#8e94a4] pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#181a20]">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#121318] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#d4af37" />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-[0.2em] text-white font-cinzel">
                MANISHILAINA
              </span>
            </div>
            <p className="text-sm text-[#7e8494] max-w-md leading-relaxed">
              {t.home.heroSubtitle}
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#12141a] border border-[#232732] flex items-center justify-center text-[#a2a7b5] hover:text-[#d4af37] hover:border-[#d4af37]/40 transition-all"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://vimeo.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#12141a] border border-[#232732] flex items-center justify-center text-[#a2a7b5] hover:text-[#00d4e7] hover:border-[#00d4e7]/40 transition-all"
                title="Vimeo"
              >
                <Video className="w-4 h-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#12141a] border border-[#232732] flex items-center justify-center text-[#a2a7b5] hover:text-red-400 hover:border-red-400/40 transition-all"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#12141a] border border-[#232732] flex items-center justify-center text-[#a2a7b5] hover:text-blue-400 hover:border-blue-400/40 transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase font-cinzel">
              {t.nav.portfolio}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => onNavigate('portfolio')} 
                  className="hover:text-[#00d4e7] transition-colors"
                >
                  {t.nav.shortFilms}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('portfolio')} 
                  className="hover:text-[#00d4e7] transition-colors"
                >
                  {t.nav.commercials}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('portfolio')} 
                  className="hover:text-[#00d4e7] transition-colors"
                >
                  {t.nav.photography}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('portfolio')} 
                  className="hover:text-[#00d4e7] transition-colors"
                >
                  {t.nav.panoramas}
                </button>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase font-cinzel">
              {t.common.brandName}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => onNavigate('about')} 
                  className="hover:text-[#00d4e7] transition-colors"
                >
                  {t.nav.missionVision}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('about')} 
                  className="hover:text-[#00d4e7] transition-colors"
                >
                  {t.nav.founders}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('about')} 
                  className="hover:text-[#00d4e7] transition-colors"
                >
                  {t.nav.trajectory}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('contact')} 
                  className="hover:text-[#00d4e7] transition-colors"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5d6374]">
          <div>
            {t.common.copyright}
          </div>
          <div className="flex items-center space-x-6">
            <span className="hover:text-[#a2a7b5] cursor-pointer">{t.common.privacy}</span>
            <span className="hover:text-[#a2a7b5] cursor-pointer">{t.common.terms}</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#d4af37] hover:text-white transition-colors"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
