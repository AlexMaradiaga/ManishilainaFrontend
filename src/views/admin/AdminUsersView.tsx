import React, { useState } from 'react';
import { User } from '../../types';
import { INITIAL_USERS } from '../../mock/companies.mock';
import { useAuth } from '../../context/AuthContext';
import { Shield, Plus, Edit3, Trash2, CheckCircle2, UserCheck, ShieldCheck, Mail } from 'lucide-react';

export const AdminUsersView: React.FC = () => {
  const { user: currentUser, switchUser } = useAuth();
  const [usersList, setUsersList] = useState<User[]>(INITIAL_USERS);

  return (
    <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-cinzel">
            Gestión de Usuarios & Roles de Staff
          </h2>
          <p className="text-xs text-[#7e8496] mt-0.5">
            Control de acceso y permisos de administración para el equipo de producción
          </p>
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-2xl bg-[#111318] border border-[#1f232e] shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1b1e27] bg-[#0e1015]/60 text-[10px] font-bold text-[#696f82] uppercase tracking-wider">
                <th className="py-3.5 px-6">USUARIO</th>
                <th className="py-3.5 px-6">ROL</th>
                <th className="py-3.5 px-6">ESTADO</th>
                <th className="py-3.5 px-6">ÚLTIMO ACCESO</th>
                <th className="py-3.5 px-6 text-right">SESIÓN ACTIVA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#181a22] text-xs text-[#a2a7b5]">
              {usersList.map((u) => {
                const isCurrent = currentUser?.id === u.id;
                return (
                  <tr key={u.id} className="hover:bg-[#14161f]/80 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img 
                          src={u.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80'} 
                          alt={u.name} 
                          className="w-10 h-10 rounded-full object-cover border border-[#2d3240]"
                        />
                        <div>
                          <p className="font-bold text-white flex items-center gap-1.5">
                            <span>{u.name}</span>
                            {isCurrent && (
                              <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#00d4e7]/20 text-[#00d4e7]">
                                TÚ
                              </span>
                            )}
                          </p>
                          <span className="text-[11px] text-gray-500">{u.email}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        u.role === 'admin'
                          ? 'bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30'
                          : 'bg-[#00d4e7]/15 text-[#00d4e7] border border-[#00d4e7]/30'
                      }`}>
                        {u.role}
                      </span>
                    </td>

                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Activo</span>
                      </span>
                    </td>

                    <td className="py-4 px-6 font-mono text-[11px] text-[#8e94a4]">
                      {u.lastLogin || 'Hoy, 10:30 AM'}
                    </td>

                    <td className="py-4 px-6 text-right">
                      {!isCurrent ? (
                        <button
                          onClick={() => switchUser(u.id)}
                          className="px-3 py-1 rounded-lg text-xs font-semibold text-[#00d4e7] hover:bg-[#00d4e7]/10 border border-[#00d4e7]/30 transition-colors"
                        >
                          Cambiar a este usuario
                        </button>
                      ) : (
                        <span className="text-xs text-gray-500 font-medium">Sesión en uso</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
