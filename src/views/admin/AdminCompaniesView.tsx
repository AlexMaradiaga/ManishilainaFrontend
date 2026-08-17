import React, { useState } from 'react';
import { Company } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { ConfirmDeleteModal } from '../../components/common/ConfirmDeleteModal';
import { 
  Building2, 
  Plus, 
  Edit3, 
  Trash2, 
  ExternalLink, 
  Mail, 
  X, 
  Check, 
  CheckCircle2 
} from 'lucide-react';

export const AdminCompaniesView: React.FC = () => {
  const { t } = useLanguage();
  const { companies, addCompany, updateCompany, deleteCompany } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [logo, setLogo] = useState('');
  const [industry, setIndustry] = useState('');
  const [description, setDescription] = useState('');
  const [website, setWebsite] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  const handleOpenCreate = () => {
    setEditingId(null);
    setName('');
    setLogo('https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=200&q=80');
    setIndustry('');
    setDescription('');
    setWebsite('https://');
    setContactEmail('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (comp: Company) => {
    setEditingId(comp.id);
    setName(comp.name);
    setLogo(comp.logo);
    setIndustry(comp.industry);
    setDescription(comp.description);
    setWebsite(comp.website);
    setContactEmail(comp.contactEmail);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingId) {
      updateCompany(editingId, {
        name,
        logo,
        industry,
        description,
        website,
        contactEmail,
      });
    } else {
      addCompany({
        name,
        logo,
        industry,
        description,
        website,
        contactEmail,
        active: true,
        projectsCount: 1,
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-cinzel">
            Empresas & Clientes Corporativos
          </h2>
          <p className="text-xs text-[#7e8496] mt-0.5">
            Marcas aliadas, distribuidoras y casas de moda para producciones comerciales
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0b0c0e] bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-lg shadow-[#00d4e7]/20 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Nueva Empresa</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((comp) => (
          <div 
            key={comp.id}
            className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] hover:border-[#2f3546] transition-all shadow-xl space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#181b24] border border-[#272c3d] p-1">
                  <img src={comp.logo} alt={comp.name} className="w-full h-full object-cover rounded-lg" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  {comp.projectsCount || 1} Proyectos
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white font-cinzel">
                  {comp.name}
                </h3>
                <p className="text-xs text-[#00d4e7] font-semibold">
                  {comp.industry}
                </p>
              </div>

              <p className="text-xs text-[#8e94a4] leading-relaxed line-clamp-2">
                {comp.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#1a1d26] flex items-center justify-between text-xs">
              <span className="text-[#696f82] truncate max-w-[140px]">
                {comp.contactEmail}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(comp)}
                  className="p-2 rounded-lg text-[#8e94a4] hover:text-[#d4af37] hover:bg-[#181b24]"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteId(comp.id)}
                  className="p-2 rounded-lg text-[#8e94a4] hover:text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Edit/Create Company */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-lg bg-[#111318] border border-[#252936] rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#1f232e]">
              <h3 className="text-base font-bold text-white font-cinzel">
                {editingId ? 'Editar Empresa' : 'Nueva Empresa'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Nombre de la Empresa *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Industria</label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="Ej: Automotriz"
                    className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Email de Contacto</label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="contacto@empresa.com"
                    className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Sitio Web</label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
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

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#1a1d26] text-gray-300"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl font-bold text-black bg-[#00d4e7] shadow-lg shadow-[#00d4e7]/20"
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
            deleteCompany(deleteId);
            setDeleteId(null);
          }
        }}
        onCancel={() => setDeleteId(null)}
      />

    </div>
  );
};
