import React, { useState } from 'react';
import { Founder, Producer } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { ConfirmDeleteModal } from '../../components/common/ConfirmDeleteModal';
import { 
  Users, 
  UserCheck, 
  Plus, 
  Edit3, 
  Trash2, 
  Instagram, 
  Video, 
  Linkedin, 
  X, 
  Check 
} from 'lucide-react';

export const AdminFoundersView: React.FC = () => {
  const { t } = useLanguage();
  const { 
    founders, 
    producers, 
    addFounder, 
    updateFounder, 
    deleteFounder,
    addProducer,
    updateProducer,
    deleteProducer
  } = useData();

  const [activeTab, setActiveTab] = useState<'founders' | 'producers'>('founders');
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; type: 'founder' | 'producer' } | null>(null);

  // Modal states for Founder
  const [isFounderModalOpen, setIsFounderModalOpen] = useState(false);
  const [editingFounderId, setEditingFounderId] = useState<string | null>(null);
  const [fName, setFName] = useState('');
  const [fRole, setFRole] = useState('');
  const [fBio, setFBio] = useState('');
  const [fSpecialty, setFSpecialty] = useState('');
  const [fPhoto, setFPhoto] = useState('');

  const openEditFounder = (f: Founder) => {
    setEditingFounderId(f.id);
    setFName(f.name);
    setFRole(f.role);
    setFBio(f.bio);
    setFSpecialty(f.specialty);
    setFPhoto(f.photo);
    setIsFounderModalOpen(true);
  };

  const openNewFounder = () => {
    setEditingFounderId(null);
    setFName('');
    setFRole('Director / Productor');
    setFBio('');
    setFSpecialty('Dirección Cinematográfica');
    setFPhoto('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85');
    setIsFounderModalOpen(true);
  };

  const handleSaveFounder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fName.trim()) return;

    if (editingFounderId) {
      updateFounder(editingFounderId, {
        name: fName,
        role: fRole,
        bio: fBio,
        specialty: fSpecialty,
        photo: fPhoto,
      });
    } else {
      addFounder({
        name: fName,
        role: fRole,
        bio: fBio,
        specialty: fSpecialty,
        photo: fPhoto,
        order: founders.length + 1,
        socials: { instagram: 'https://instagram.com', vimeo: 'https://vimeo.com' }
      });
    }
    setIsFounderModalOpen(false);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-cinzel">
            Equipo Directivo & Productores
          </h2>
          <p className="text-xs text-[#7e8496] mt-0.5">
            Liderazgo creativo, biografía institucional y staff de producción
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#111318] p-1 rounded-xl border border-[#202432] flex items-center">
            <button
              onClick={() => setActiveTab('founders')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'founders' ? 'bg-[#00d4e7] text-black shadow-md' : 'text-gray-400'
              }`}
            >
              Fundadores
            </button>
            <button
              onClick={() => setActiveTab('producers')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'producers' ? 'bg-[#00d4e7] text-black shadow-md' : 'text-gray-400'
              }`}
            >
              Productores
            </button>
          </div>

          <button
            onClick={openNewFounder}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0b0c0e] bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-lg shadow-[#00d4e7]/20 transition-all"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Nuevo Miembro</span>
          </button>
        </div>
      </div>

      {/* Grid of Founders / Producers */}
      {activeTab === 'founders' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {founders.map((founder) => (
            <div
              key={founder.id}
              className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] hover:border-[#2f3546] transition-all shadow-xl flex flex-col sm:flex-row gap-5 group"
            >
              <div className="w-28 h-36 rounded-xl overflow-hidden bg-black flex-shrink-0 border border-[#272c3d]">
                <img src={founder.photo} alt={founder.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white font-cinzel">{founder.name}</h3>
                    <p className="text-xs font-bold text-[#d4af37] uppercase">{founder.role}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditFounder(founder)}
                      className="p-1.5 rounded-lg text-[#8e94a4] hover:text-[#d4af37] hover:bg-[#1c202c]"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget({ id: founder.id, type: 'founder' })}
                      className="p-1.5 rounded-lg text-[#8e94a4] hover:text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[#8e94a4] line-clamp-3 leading-relaxed">
                  {founder.bio}
                </p>

                <div className="pt-2 text-[11px] text-[#696f82]">
                  <span className="font-semibold text-gray-400">Especialidad: </span>
                  <span>{founder.specialty}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {producers.map((producer) => (
            <div
              key={producer.id}
              className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] hover:border-[#2f3546] transition-all shadow-xl flex gap-5"
            >
              <div className="w-24 h-28 rounded-xl overflow-hidden bg-black flex-shrink-0 border border-[#272c3d]">
                <img src={producer.photo} alt={producer.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white font-cinzel">{producer.name}</h3>
                    <p className="text-xs font-bold text-[#00d4e7]">{producer.role}</p>
                  </div>
                  <button
                    onClick={() => setDeleteTarget({ id: producer.id, type: 'producer' })}
                    className="p-1.5 rounded-lg text-[#8e94a4] hover:text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-[#8e94a4] line-clamp-2">{producer.bio}</p>
                <div className="text-[10px] text-gray-500">{producer.specialty}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Founder Edit */}
      {isFounderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-lg bg-[#111318] border border-[#252936] rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1f232e]">
              <h3 className="text-base font-bold text-white font-cinzel">
                {editingFounderId ? 'Editar Fundador' : 'Nuevo Fundador'}
              </h3>
              <button onClick={() => setIsFounderModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFounder} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Nombre Completo *</label>
                <input
                  type="text"
                  required
                  value={fName}
                  onChange={(e) => setFName(e.target.value)}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Cargo / Rol *</label>
                <input
                  type="text"
                  required
                  value={fRole}
                  onChange={(e) => setFRole(e.target.value)}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">URL de Fotografía</label>
                <input
                  type="text"
                  value={fPhoto}
                  onChange={(e) => setFPhoto(e.target.value)}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Especialidad Técnica</label>
                <input
                  type="text"
                  value={fSpecialty}
                  onChange={(e) => setFSpecialty(e.target.value)}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Biografía</label>
                <textarea
                  rows={3}
                  value={fBio}
                  onChange={(e) => setFBio(e.target.value)}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFounderModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#1a1d26] text-gray-300"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl font-bold text-black bg-[#00d4e7]"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDeleteModal
        isOpen={!!deleteTarget}
        onConfirm={() => {
          if (deleteTarget) {
            if (deleteTarget.type === 'founder') {
              deleteFounder(deleteTarget.id);
            } else {
              deleteProducer(deleteTarget.id);
            }
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />

    </div>
  );
};
