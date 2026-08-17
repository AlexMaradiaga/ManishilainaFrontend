import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { INITIAL_USERS } from '../../mock/companies.mock';
import { ShieldCheck, X, ArrowRight, Lock, Mail, UserCheck } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { login, switchUser } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState('alejandro.silva@manishilaina.com');
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await login(email, password);
    if (ok) {
      onSuccess();
      onClose();
    } else {
      setError(true);
    }
  };

  const handleQuickLogin = (userId: string) => {
    switchUser(userId);
    onSuccess();
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-md bg-[#111318] border border-[#262b3a] rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-[#1f232e] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-cinzel">
                {t.nav.staffAccess}
              </h3>
              <p className="text-[11px] text-[#7e8496]">Panel de Administración Cinematográfica</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Demo Fast Login Buttons */}
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#d4af37] font-cinzel">
            Acceso Rápido de Demostración
          </span>
          <div className="grid grid-cols-1 gap-2">
            {INITIAL_USERS.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => handleQuickLogin(u.id)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#161821] hover:bg-[#202330] border border-[#272d3e] hover:border-[#00d4e7]/40 text-left transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <img src={u.avatar} alt={u.name} className="w-7 h-7 rounded-full object-cover" />
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-[#00d4e7] transition-colors">{u.name}</p>
                    <p className="text-[10px] text-gray-500 uppercase">{u.role}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-[#00d4e7] group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>

        {/* Manual Login form */}
        <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-[#1f232e]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
            O Ingresa tus Credenciales
          </span>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
              Credenciales inválidas. Por favor verifique e intente nuevamente.
            </div>
          )}

          <div className="space-y-1.5 text-xs">
            <label className="font-bold text-[#8e94a4]">Correo Electrónico</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl pl-9 pr-3 py-2.5 text-white focus:outline-none focus:border-[#00d4e7]"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            <label className="font-bold text-[#8e94a4]">Contraseña</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl pl-9 pr-3 py-2.5 text-white focus:outline-none focus:border-[#00d4e7]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-lg shadow-[#00d4e7]/20 transition-all"
          >
            Iniciar Sesión
          </button>
        </form>

      </div>
    </div>
  );
};
