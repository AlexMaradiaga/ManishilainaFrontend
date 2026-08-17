import React, { useState } from 'react';
import { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { StatsWidget } from '../../components/admin/StatsWidget';
import { ConfirmDeleteModal } from '../../components/common/ConfirmDeleteModal';
import { 
  Film, 
  Edit3, 
  Trash2, 
  Eye, 
  Plus, 
  Sparkles, 
  HardDrive, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  ExternalLink,
  Filter
} from 'lucide-react';

interface AdminDashboardViewProps {
  onNewProject: () => void;
  onEditProject: (project: Project) => void;
  onViewProjectModal: (project: Project) => void;
  onNavigateTab: (tab: string) => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  onNewProject,
  onEditProject,
  onViewProjectModal,
  onNavigateTab,
}) => {
  const { t } = useLanguage();
  const { projects, stats, deleteProject } = useData();
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'en_post_produccion':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            {t.admin.statusTags.postProduction}
          </span>
        );
      case 'rodaje':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            {t.admin.statusTags.shooting}
          </span>
        );
      case 'planificacion':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            {t.admin.statusTags.planning}
          </span>
        );
      case 'published':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            {t.admin.statusTags.published}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-gray-500/15 text-gray-400 border border-gray-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
            {t.admin.statusTags.draft}
          </span>
        );
    }
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      deleteProject(deleteTargetId);
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="p-6 sm:p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-200">
      
      {/* 4 Stats Cards - Exact Stitch Image 3 */}
      <StatsWidget stats={stats} />

      {/* Main Table: Proyectos Recientes - Exact Stitch Image 3 */}
      <div className="rounded-2xl bg-[#111318] border border-[#1f232e] shadow-xl overflow-hidden">
        
        {/* Table Header Controls */}
        <div className="p-6 border-b border-[#1f232e] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white font-cinzel tracking-wide">
              {t.admin.recentProjects}
            </h2>
            <p className="text-xs text-[#7e8496] mt-0.5">
              Gestión y estado operativo de las producciones activas
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigateTab('projects')}
              className="text-xs font-bold text-[#00d4e7] hover:underline flex items-center gap-1"
            >
              <span>Ver Todos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1b1e27] bg-[#0e1015]/60 text-[10px] font-bold text-[#696f82] uppercase tracking-wider">
                <th className="py-3.5 px-6">{t.admin.projectColumn}</th>
                <th className="py-3.5 px-6">{t.admin.clientColumn}</th>
                <th className="py-3.5 px-6">{t.admin.statusColumn}</th>
                <th className="py-3.5 px-6">{t.admin.deadlineColumn}</th>
                <th className="py-3.5 px-6 text-right">{t.admin.actionsColumn}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#181a22] text-xs text-[#a2a7b5]">
              {projects.slice(0, 6).map((project) => (
                <tr 
                  key={project.id}
                  className="hover:bg-[#14161f]/80 transition-colors group"
                >
                  {/* Thumbnail + Title + Category */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-9 rounded-lg overflow-hidden border border-[#252a38] flex-shrink-0 bg-black">
                        <img 
                          src={project.coverImage} 
                          alt={project.title} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-white group-hover:text-[#00d4e7] transition-colors truncate">
                          {project.title}
                        </p>
                        <p className="text-[10px] text-[#696f82] uppercase tracking-wider">
                          {project.categoryLabel || project.category} • {project.year}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Client */}
                  <td className="py-4 px-6 font-medium text-gray-300">
                    {project.client}
                  </td>

                  {/* Status Pill */}
                  <td className="py-4 px-6">
                    {getStatusBadge(project.status)}
                  </td>

                  {/* Deadline */}
                  <td className="py-4 px-6 font-mono text-[11px] text-[#8e94a4]">
                    {project.deadline || 'Pendiente'}
                  </td>

                  {/* Actions (Edit, View, Delete) */}
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onViewProjectModal(project)}
                        className="p-2 rounded-lg text-[#8e94a4] hover:text-[#00d4e7] hover:bg-[#1c202c] transition-colors"
                        title="Ver detalle"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onEditProject(project)}
                        className="p-2 rounded-lg text-[#8e94a4] hover:text-[#d4af37] hover:bg-[#1c202c] transition-colors"
                        title="Editar"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(project.id)}
                        className="p-2 rounded-lg text-[#8e94a4] hover:text-red-400 hover:bg-red-500/10 transition-colors"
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

      {/* Bottom Row: Storage Meter & Quick Shortcuts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Storage card */}
        <div className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-white font-cinzel flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-[#00d4e7]" />
              <span>{t.admin.storageUsed}</span>
            </span>
            <span className="text-xs font-mono font-bold text-[#00d4e7]">
              {stats.storageUsedGB} GB / {stats.storageLimitGB} GB
            </span>
          </div>
          <div className="w-full h-2 bg-[#1b1e27] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] rounded-full"
              style={{ width: `${(stats.storageUsedGB / stats.storageLimitGB) * 100}%` }}
            />
          </div>
          <p className="text-[11px] text-[#696f82]">
            Servidor de medios ProRes & RAW 8K funcionando al 34% de capacidad.
          </p>
        </div>

        {/* Quick actions card 1 */}
        <div 
          onClick={onNewProject}
          className="p-6 rounded-2xl bg-gradient-to-br from-[#13151c] to-[#0e1014] border border-[#202534] hover:border-[#00d4e7]/50 transition-all cursor-pointer space-y-2 group shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-[#00d4e7]/15 border border-[#00d4e7]/30 flex items-center justify-center text-[#00d4e7] group-hover:scale-110 transition-transform">
            <Plus className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white group-hover:text-[#00d4e7] transition-colors font-cinzel">
            Crear Nueva Producción
          </h4>
          <p className="text-xs text-[#7e8496]">
            Sube un archivo maestro, asigna equipo y publica en el catálogo oficial.
          </p>
        </div>

        {/* Quick actions card 2 */}
        <div 
          onClick={() => onNavigateTab('media')}
          className="p-6 rounded-2xl bg-gradient-to-br from-[#13151c] to-[#0e1014] border border-[#202534] hover:border-[#d4af37]/50 transition-all cursor-pointer space-y-2 group shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform">
            <Film className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white group-hover:text-[#d4af37] transition-colors font-cinzel">
            Explorador de Medios 360°
          </h4>
          <p className="text-xs text-[#7e8496]">
            Gestiona texturas esféricas, fotos de moda y grabaciones multipista.
          </p>
        </div>

      </div>

      {/* Confirm Delete Dialog */}
      <ConfirmDeleteModal
        isOpen={!!deleteTargetId}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />

    </div>
  );
};
