import React, { useState, useMemo } from 'react';
import { Project, ProjectCategory } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { ConfirmDeleteModal } from '../../components/common/ConfirmDeleteModal';
import { 
  Film, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Eye, 
  ToggleLeft, 
  ToggleRight, 
  CheckCircle2, 
  Filter,
  Layers,
  Compass
} from 'lucide-react';

interface AdminProjectsViewProps {
  onNewProject: () => void;
  onEditProject: (project: Project) => void;
  onViewProjectModal: (project: Project) => void;
  filterCategory?: string;
}

export const AdminProjectsView: React.FC<AdminProjectsViewProps> = ({
  onNewProject,
  onEditProject,
  onViewProjectModal,
  filterCategory,
}) => {
  const { t } = useLanguage();
  const { projects, deleteProject, toggleProjectStatus } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>(filterCategory || 'all');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return projects.filter(p => {
      const matchCat = selectedCat === 'all' || p.category === selectedCat;
      const matchSearch = !searchQuery.trim() || 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.director.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.client.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [projects, selectedCat, searchQuery]);

  return (
    <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-cinzel">
            Gestión de Producciones & Catálogo
          </h2>
          <p className="text-xs text-[#7e8496] mt-0.5">
            Administra cortometrajes, comerciales, fotografía y tours 360
          </p>
        </div>

        <button
          onClick={onNewProject}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0b0c0e] bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-lg shadow-[#00d4e7]/20 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>{t.admin.newProject}</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#111318] p-4 rounded-2xl border border-[#1f232e]">
        
        {/* Category Pill Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {[
            { id: 'all', label: 'Todos' },
            { id: 'cortometraje', label: 'Cortometrajes' },
            { id: 'comercial', label: 'Comerciales' },
            { id: 'video_musical', label: 'Videos' },
            { id: 'fotografia', label: 'Fotografía' },
            { id: 'panoramica', label: 'Panorámicas 360' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedCat(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCat === tab.id
                  ? 'bg-[#00d4e7] text-[#0b0c0e] shadow-md'
                  : 'bg-[#161821] text-[#8e94a4] hover:text-white border border-[#232734]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#696f82]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar..."
            className="w-full bg-[#161821] border border-[#232734] rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-[#5d6375] focus:outline-none focus:border-[#00d4e7]"
          />
        </div>

      </div>

      {/* Projects Table */}
      <div className="rounded-2xl bg-[#111318] border border-[#1f232e] shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1b1e27] bg-[#0e1015]/60 text-[10px] font-bold text-[#696f82] uppercase tracking-wider">
                <th className="py-3.5 px-6">PROYECTO</th>
                <th className="py-3.5 px-6">CATEGORÍA</th>
                <th className="py-3.5 px-6">DIRECTOR / EQUIPO</th>
                <th className="py-3.5 px-6">CLIENTE</th>
                <th className="py-3.5 px-6">ESTADO</th>
                <th className="py-3.5 px-6 text-right">ACCIONES</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#181a22] text-xs text-[#a2a7b5]">
              {filtered.map((project) => (
                <tr key={project.id} className="hover:bg-[#14161f]/80 transition-colors group">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-9 rounded-lg overflow-hidden border border-[#252a38] flex-shrink-0 bg-black">
                        <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-white group-hover:text-[#00d4e7] transition-colors truncate max-w-xs">
                          {project.title}
                        </p>
                        <span className="font-mono text-[10px] text-[#696f82]">{project.year}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-6">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#181b24] text-gray-300 border border-[#282d3e]">
                      {project.category}
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    <span className="text-white block font-medium">{project.director}</span>
                    <span className="text-[10px] text-gray-500">{project.producer}</span>
                  </td>

                  <td className="py-4 px-6 font-medium text-gray-300">
                    {project.client}
                  </td>

                  <td className="py-4 px-6">
                    <button
                      onClick={() => toggleProjectStatus(project.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase transition-all ${
                        project.status === 'published'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      }`}
                      title="Click para cambiar estado"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'published' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                      <span>{project.status === 'published' ? 'Publicado' : 'Borrador'}</span>
                    </button>
                  </td>

                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onViewProjectModal(project)}
                        className="p-2 rounded-lg text-[#8e94a4] hover:text-[#00d4e7] hover:bg-[#1c202c]"
                        title="Ver detalle"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onEditProject(project)}
                        className="p-2 rounded-lg text-[#8e94a4] hover:text-[#d4af37] hover:bg-[#1c202c]"
                        title="Editar"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteId(project.id)}
                        className="p-2 rounded-lg text-[#8e94a4] hover:text-red-400 hover:bg-red-500/10"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDeleteModal
        isOpen={!!deleteId}
        onConfirm={() => {
          if (deleteId) {
            deleteProject(deleteId);
            setDeleteId(null);
          }
        }}
        onCancel={() => setDeleteId(null)}
      />

    </div>
  );
};
