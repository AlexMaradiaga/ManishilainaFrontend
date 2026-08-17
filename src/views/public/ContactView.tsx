import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Send, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Sparkles,
  Film,
  Camera,
  Compass
} from 'lucide-react';

export const ContactView: React.FC = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceType, setServiceType] = useState('Producción Audiovisual');
  const [budget, setBudget] = useState('10k - 25k USD');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#d4af37] font-cinzel">
          PRODUCCIÓN & BRIEFING
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-cinzel">
          {t.contact.title}
        </h1>
        <p className="text-sm sm:text-base text-[#8e94a4] leading-relaxed">
          {t.contact.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
        
        {/* Contact Info Sidebar */}
        <div className="space-y-8">
          
          <div className="p-8 rounded-3xl bg-[#111318] border border-[#1f232e] space-y-6 shadow-xl">
            <h3 className="text-base font-bold text-white font-cinzel tracking-wider uppercase border-b border-[#1f232e] pb-3">
              Estudios Centrales
            </h3>

            <div className="space-y-4 text-xs text-[#a2a7b5]">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#181b24] text-[#d4af37] border border-[#272c3b] flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-white font-bold block mb-0.5">Ubicación</span>
                  <span>Av. de la Cinematografía 48, Madrid / Ciudad de México</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#181b24] text-[#00d4e7] border border-[#272c3b] flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-white font-bold block mb-0.5">Correo Directo</span>
                  <span>produccion@manishilaina.com</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#181b24] text-purple-400 border border-[#272c3b] flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-white font-bold block mb-0.5">Línea de Producción</span>
                  <span>+34 912 345 678</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#181b24] text-emerald-400 border border-[#272c3b] flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-white font-bold block mb-0.5">Horario de Atención</span>
                  <span>Lun - Vie: 09:00 - 19:00 (GMT+1)</span>
                </div>
              </div>
            </div>

          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#12141a] to-[#0c0d11] border border-[#d4af37]/30 space-y-2">
            <span className="text-[11px] font-bold text-[#d4af37] tracking-wider uppercase font-cinzel">
              Garantía de Confidencialidad
            </span>
            <p className="text-xs text-[#7e8496] leading-relaxed">
              Todos los proyectos y guiones compartidos están amparados bajo estrictos acuerdos de no divulgación (NDA).
            </p>
          </div>

        </div>

        {/* Form Container */}
        <div className="lg:col-span-2">
          <div className="p-8 sm:p-10 rounded-3xl bg-[#111318] border border-[#1f232e] shadow-2xl space-y-6">
            
            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white font-cinzel">
                  {t.contact.successTitle}
                </h3>
                <p className="text-sm text-[#8e94a4] max-w-md mx-auto leading-relaxed">
                  {t.contact.successDesc}
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                    setName('');
                    setEmail('');
                  }}
                  className="mt-4 px-6 py-2.5 rounded-xl text-xs font-bold uppercase text-[#0b0c0e] bg-[#00d4e7]"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                      {t.contact.name} *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej: Sofia Morales"
                      className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-xs text-white placeholder-[#525768] focus:outline-none focus:border-[#00d4e7] transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                      {t.contact.email} *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sofia@empresa.com"
                      className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-xs text-white placeholder-[#525768] focus:outline-none focus:border-[#00d4e7] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                      {t.contact.company}
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ej: Marca o Distribuidora"
                      className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-xs text-white placeholder-[#525768] focus:outline-none focus:border-[#00d4e7] transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                      {t.contact.serviceType}
                    </label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#00d4e7] transition-all"
                    >
                      <option>Producción Audiovisual (Cine / Comerciales)</option>
                      <option>Cortometraje / Largometraje</option>
                      <option>Fotografía Editorial de Alta Gama</option>
                      <option>Panorámicas 360° & Realidad Virtual</option>
                      <option>Desarrollo de Marca & Storytelling</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                    {t.contact.budget}
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#00d4e7] transition-all"
                  >
                    <option>&lt; 10,000 USD</option>
                    <option>10,000 - 25,000 USD</option>
                    <option>25,000 - 60,000 USD</option>
                    <option>&gt; 60,000 USD (Gran Producción)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                    {t.contact.message} *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe los objetivos, locaciones tentativas, fechas límite y visión del proyecto..."
                    className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-xs text-white placeholder-[#525768] focus:outline-none focus:border-[#00d4e7] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl text-xs font-bold uppercase tracking-[0.2em] text-[#0b0c0e] bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-xl shadow-[#00d4e7]/25 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? t.contact.sending : t.contact.send}</span>
                </button>

              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
