import React, { useState } from 'react';
import { ServiceItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { ConfirmDeleteModal } from '../../components/common/ConfirmDeleteModal';
import { Film, Camera, Palette, Compass, Plus, Edit3, Trash2, CheckCircle2, X } from 'lucide-react';

export const AdminServicesView: React.FC = () => {
  const { services, addService, updateService, deleteService } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');

  const openNew = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setFeaturesText('Cámaras 8K\nColor Grading\nMezcla Dolby Atmos');
    setIsModalOpen(true);
  };

  const openEdit = (s: ServiceItem) => {
    setEditingId(s.id);
    setTitle(s.title);
    setDescription(s.description);
    setFeaturesText(s.features.join('\n'));
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const features = featuresText
      .split('\n')
      .map(f => f.trim())
      .filter(Boolean);

    if (editingId) {
      updateService(editingId, { title, description, features });
    } else {
      addService({
        title,
        description,
        features,
        icon: 'Film',
        order: services.length + 1,
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-cinzel">
            Catálogo de Servicios & Capacidades
          </h2>
          <p className="text-xs text-[#7e8496] mt-0.5">
            Oferta técnica, equipamiento y paquetes de producción cinematográfica
          </p>
        </div>

        <button
          onClick={openNew}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0b0c0e] bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-lg shadow-[#00d4e7]/20 transition-all"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Nuevo Servicio</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] hover:border-[#2f3546] transition-all shadow-xl space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#00d4e7]/10 border border-[#00d4e7]/30 flex items-center justify-center text-[#00d4e7]">
                  <Film className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEdit(service)}
                    className="p-1.5 rounded-lg text-[#8e94a4] hover:text-[#d4af37] hover:bg-[#181b24]"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteId(service.id)}
                    className="p-1.5 rounded-lg text-[#8e94a4] hover:text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-base font-bold text-white font-cinzel">
                {service.title}
              </h3>
              <p className="text-xs text-[#8e94a4] leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-1.5 pt-2 border-t border-[#1a1d26]">
                {service.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00d4e7] flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-[#111318] border border-[#252936] rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1f232e]">
              <h3 className="text-base font-bold text-white font-cinzel">
                {editingId ? 'Editar Servicio' : 'Nuevo Servicio'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Título del Servicio *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Descripción</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Características (Una por línea)</label>
                <textarea
                  rows={4}
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white resize-none font-mono"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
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
        isOpen={!!deleteId}
        onConfirm={() => {
          if (deleteId) {
            deleteService(deleteId);
            setDeleteId(null);
          }
        }}
        onCancel={() => setDeleteId(null)}
      />

    </div>
  );
};
