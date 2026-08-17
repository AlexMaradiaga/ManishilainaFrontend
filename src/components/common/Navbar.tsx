import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Film, 
  Menu, 
  X, 
  Globe, 
  ShieldCheck, 
  ArrowRight,
  Camera,
  Layers,
  Phone
} from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, param?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { language, setLanguage, t } = useLanguage();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'es' ? 'en' : 'es');
  };

  const handleNav = (view: string, param?: string) => {
    onNavigate(view, param);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-40 bg-[#0b0c0e]/90 backdrop-blur-md border-b border-[#22252c] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo - Exact styling from Stitch Screens */}
          <div 
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1a1c23] to-[#121318] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] shadow-lg group-hover:border-[#d4af37] transition-all">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#d4af37" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold tracking-[0.2em] text-white font-cinzel group-hover:text-[#00d4e7] transition-colors">
                MANISHILAINA
              </span>
              <span className="block text-[9px] tracking-[0.35em] text-[#d4af37] font-semibold uppercase -mt-0.5">
                {t.common.brandSub}
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNav('portfolio')}
              className={`text-sm font-medium tracking-wider uppercase transition-colors hover:text-[#00d4e7] ${
                currentView === 'portfolio' ? 'text-[#00d4e7] font-semibold' : 'text-[#a2a7b5]'
              }`}
            >
              {t.nav.projects}
            </button>

            <button
              onClick={() => handleNav('about')}
              className={`text-sm font-medium tracking-wider uppercase transition-colors hover:text-[#00d4e7] ${
                currentView === 'about' ? 'text-[#00d4e7] font-semibold' : 'text-[#a2a7b5]'
              }`}
            >
              {t.nav.missionVision}
            </button>

            <button
              onClick={() => handleNav('contact')}
              className={`text-sm font-medium tracking-wider uppercase transition-colors hover:text-[#00d4e7] ${
                currentView === 'contact' ? 'text-[#00d4e7] font-semibold' : 'text-[#a2a7b5]'
              }`}
            >
              {t.nav.contact}
            </button>
          </div>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold tracking-wider uppercase bg-[#16181f] text-[#a2a7b5] hover:text-white hover:bg-[#20232c] border border-[#2a2e39] transition-all"
              title="Cambiar idioma / Change language"
            >
              <Globe className="w-3.5 h-3.5 text-[#00d4e7]" />
              <span>{language.toUpperCase()}</span>
            </button>

            {/* Staff Access Link - Matches "Acceso Staff ->" in Stitch Screen 7 */}
            <button
              onClick={() => handleNav('admin')}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase text-[#d4af37] bg-[#16181f] hover:bg-[#d4af37]/15 border border-[#d4af37]/40 hover:border-[#d4af37] transition-all group shadow-sm"
            >
              <ShieldCheck className="w-4 h-4 text-[#d4af37] group-hover:rotate-12 transition-transform" />
              <span>{t.nav.staffAccess}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-md bg-[#16181f] text-xs font-semibold text-[#00d4e7] border border-[#2a2e39]"
            >
              {language.toUpperCase()}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#16181f] text-[#a2a7b5] hover:text-white border border-[#2a2e39]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0e1014] border-b border-[#22252c] px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => handleNav('home')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium tracking-wider uppercase ${
              currentView === 'home' ? 'text-[#00d4e7] bg-[#16181f]' : 'text-[#a2a7b5]'
            }`}
          >
            {t.nav.home}
          </button>
          <button
            onClick={() => handleNav('portfolio')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium tracking-wider uppercase ${
              currentView === 'portfolio' ? 'text-[#00d4e7] bg-[#16181f]' : 'text-[#a2a7b5]'
            }`}
          >
            {t.nav.projects}
          </button>
          <button
            onClick={() => handleNav('about')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium tracking-wider uppercase ${
              currentView === 'about' ? 'text-[#00d4e7] bg-[#16181f]' : 'text-[#a2a7b5]'
            }`}
          >
            {t.nav.missionVision}
          </button>
          <button
            onClick={() => handleNav('contact')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium tracking-wider uppercase ${
              currentView === 'contact' ? 'text-[#00d4e7] bg-[#16181f]' : 'text-[#a2a7b5]'
            }`}
          >
            {t.nav.contact}
          </button>
          <div className="pt-2 border-t border-[#22252c]">
            <button
              onClick={() => handleNav('admin')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold tracking-wider uppercase text-[#d4af37] bg-[#16181f] border border-[#d4af37]/40"
            >
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              <span>{t.nav.staffAccess}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
