import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Settings, Save, CheckCircle2, Globe, Shield, Film, Mail, MapPin, Phone } from 'lucide-react';

export const AdminSettingsView: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const [saved, setSaved] = useState(false);

  const [companyName, setCompanyName] = useState('MANI SHILAINA FILMS');
  const [tagline, setTagline] = useState('Productora Cinematográfica & Audiovisual');
  const [contactEmail, setContactEmail] = useState('produccion@manishilaina.com');
  const [contactPhone, setContactPhone] = useState('+34 912 345 678');
  const [address, setAddress] = useState('Av. de la Cinematografía 48, Madrid / Ciudad de México');
  const [storageLimit, setStorageLimit] = useState('500');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6 max-w-4xl mx-auto animate-in fade-in duration-200">
      
      <div>
        <h2 className="text-xl font-bold text-white font-cinzel">
          Configuración General de la Plataforma
        </h2>
        <p className="text-xs text-[#7e8496] mt-0.5">
          Ajustes globales de identidad institucional, almacenamiento y canales oficiales
        </p>
      </div>

      <form onSubmit={handleSave} className="p-8 rounded-3xl bg-[#111318] border border-[#1f232e] shadow-xl space-y-6">
        
        {saved && (
          <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-5 h-5" />
            <span>Configuración guardada correctamente en el sistema.</span>
          </div>
        )}

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#d4af37] font-cinzel border-b border-[#1f232e] pb-2">
            Identidad Corporativa
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-[#8e94a4]">Nombre de la Empresa</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-2.5 text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#8e94a4]">Eslogan / Tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-2.5 text-white"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#00d4e7] font-cinzel border-b border-[#1f232e] pb-2">
            Canales de Contacto Oficial
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-[#8e94a4]">Email de Producción</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-2.5 text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#8e94a4]">Teléfono Central</label>
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-2.5 text-white"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="font-bold text-[#8e94a4]">Dirección de los Estudios</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-2.5 text-white"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 font-cinzel border-b border-[#1f232e] pb-2">
            Almacenamiento & Red
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-[#8e94a4]">Límite de Almacenamiento (GB)</label>
              <input
                type="number"
                value={storageLimit}
                onChange={(e) => setStorageLimit(e.target.value)}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-2.5 text-white font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#8e94a4]">Idioma Predeterminado</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'es' | 'en')}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-2.5 text-white"
              >
                <option value="es">Español (ES)</option>
                <option value="en">English (EN)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-lg shadow-[#00d4e7]/20 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Guardar Cambios</span>
          </button>
        </div>

      </form>

    </div>
  );
};
