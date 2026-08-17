import React, { useState, useMemo } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { ConfirmDeleteModal } from '../../components/common/ConfirmDeleteModal';
import { 
  Image as ImageIcon, 
  Film, 
  Video, 
  Compass, 
  Upload, 
  Plus, 
  Trash2, 
  Eye, 
  Search, 
  Filter, 
  HardDrive, 
  CheckCircle2,
  X,
  ExternalLink
} from 'lucide-react';

interface AdminMediaViewProps {
  onPlayVideoUrl?: (url: string, title: string) => void;
  onViewPanoramaUrl?: (url: string, title: string) => void;
  onViewPhoto?: (url: string, title: string) => void;
}

export const AdminMediaView: React.FC<AdminMediaViewProps> = ({
  onPlayVideoUrl,
  onViewPanoramaUrl,
  onViewPhoto,
}) => {
  const { t } = useLanguage();
  const { mediaPhotos, panoramas, stats, addPanorama, addMediaPhoto, deletePanorama, deleteMediaPhoto } = useData();

  const [activeType, setActiveType] = useState<'all' | 'photo' | 'panorama' | 'video'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; type: 'photo' | 'panorama' } | null>(null);

  // New media state
  const [newTitle, setNewTitle] = useState('');
  const [newMediaType, setNewMediaType] = useState<'photo' | 'panorama'>('photo');
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newLocation, setNewLocation] = useState('');

  // Collect all media items into a unified list
  const allMediaItems = useMemo(() => {
    const photoItems = mediaPhotos.map(p => ({
      id: p.id,
      title: p.title,
      type: 'photo' as const,
      url: p.url,
      thumbnail: p.thumbnail || p.url,
      category: p.category,
      dimensions: p.dimensions || '4000x2667',
      fileSize: p.fileSize || '8.4 MB',
      createdAt: p.createdAt
    }));

    const panoItems = panoramas.map(p => ({
      id: p.id,
      title: p.title,
      type: 'panorama' as const,
      url: p.imageUrl,
      thumbnail: p.imageUrl,
      category: '360° Spherical',
      dimensions: '8192x4096',
      fileSize: '24.1 MB',
      createdAt: '2024-03-10'
    }));

    const videoSampleItems = [
      {
        id: 'vid-1',
        title: 'Master Render ProRes - La Sombra del Viento',
        type: 'video' as const,
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
        category: 'ProRes 422 HQ',
        dimensions: '3840x2160 (4K)',
        fileSize: '14.2 GB',
        createdAt: '2024-04-12'
      },
      {
        id: 'vid-2',
        title: 'Spot Comercial - Cronos Watches',
        type: 'video' as const,
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?auto=format&fit=crop&w=800&q=80',
        category: 'H.265 Master',
        dimensions: '3840x2160 (4K)',
        fileSize: '4.8 GB',
        createdAt: '2024-04-05'
      }
    ];

    return [...photoItems, ...panoItems, ...videoSampleItems];
  }, [mediaPhotos, panoramas]);

  const filteredMedia = useMemo(() => {
    return allMediaItems.filter(item => {
      const matchType = activeType === 'all' || item.type === activeType;
      const matchQuery = !searchQuery.trim() || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchType && matchQuery;
    });
  }, [allMediaItems, activeType, searchQuery]);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMediaUrl.trim()) return;

    if (newMediaType === 'panorama') {
      addPanorama({
        title: newTitle,
        imageUrl: newMediaUrl,
        location: newLocation || 'Estudio / Set Principal',
        featured: true,
      });
    } else {
      addMediaPhoto({
        title: newTitle,
        url: newMediaUrl,
        thumbnail: newMediaUrl,
        category: 'Producción',
        fileSize: '6.5 MB',
        dimensions: '3840x2160'
      });
    }

    setNewTitle('');
    setNewMediaUrl('');
    setNewLocation('');
    setIsUploadModalOpen(false);
  };

  const handlePreview = (item: typeof allMediaItems[0]) => {
    if (item.type === 'video' && onPlayVideoUrl) {
      onPlayVideoUrl(item.url, item.title);
    } else if (item.type === 'panorama' && onViewPanoramaUrl) {
      onViewPanoramaUrl(item.url, item.title);
    } else if (item.type === 'photo' && onViewPhoto) {
      onViewPhoto(item.url, item.title);
    }
  };

  return (
    <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      
      {/* Top Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-cinzel">
            {t.admin.mediaLibrary}
          </h2>
          <p className="text-xs text-[#7e8496] mt-0.5">
            Almacenamiento de masters en ProRes, texturas esféricas 360 y fotografías de producción
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0b0c0e] bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-lg shadow-[#00d4e7]/20 active:scale-95 transition-all"
        >
          <Upload className="w-4 h-4 stroke-[2.5]" />
          <span>Subir Archivo</span>
        </button>
      </div>

      {/* Storage and Filter Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        
        {/* Storage Bar Card */}
        <div className="p-4 rounded-2xl bg-[#111318] border border-[#1f232e] flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-white flex items-center gap-1.5 font-cinzel">
              <HardDrive className="w-3.5 h-3.5 text-[#00d4e7]" />
              <span>{t.admin.storageUsed}</span>
            </span>
            <span className="font-mono text-[#00d4e7] font-bold">
              {stats.storageUsedGB} GB / {stats.storageLimitGB} GB
            </span>
          </div>
          <div className="w-full h-2 bg-[#1b1e27] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] rounded-full" 
              style={{ width: `${(stats.storageUsedGB / stats.storageLimitGB) * 100}%` }}
            />
          </div>
        </div>

        {/* Filter and Search */}
        <div className="lg:col-span-3 p-4 rounded-2xl bg-[#111318] border border-[#1f232e] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            {[
              { id: 'all', label: 'Todos', icon: Filter },
              { id: 'video', label: 'Videos & Masters', icon: Film },
              { id: 'photo', label: 'Fotografías', icon: ImageIcon },
              { id: 'panorama', label: 'Panorámicas 360°', icon: Compass },
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveType(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    activeType === tab.id
                      ? 'bg-[#00d4e7] text-[#0b0c0e] shadow-md'
                      : 'bg-[#161821] text-[#8e94a4] hover:text-white border border-[#232734]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#696f82]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar archivo..."
              className="w-full bg-[#161821] border border-[#232734] rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-[#5d6375] focus:outline-none focus:border-[#00d4e7]"
            />
          </div>
        </div>

      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredMedia.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-[#111318] border border-[#1f232e] hover:border-[#2f3546] transition-all shadow-xl overflow-hidden group flex flex-col justify-between"
          >
            {/* Thumbnail Box */}
            <div 
              onClick={() => handlePreview(item)}
              className="relative aspect-video bg-black overflow-hidden cursor-pointer"
            >
              <img 
                src={item.thumbnail} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Type Badge */}
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] font-bold text-white border border-white/10 uppercase flex items-center gap-1">
                {item.type === 'video' && <Film className="w-3 h-3 text-[#00d4e7]" />}
                {item.type === 'photo' && <ImageIcon className="w-3 h-3 text-[#d4af37]" />}
                {item.type === 'panorama' && <Compass className="w-3 h-3 text-purple-400" />}
                <span>{item.type}</span>
              </div>

              {/* Quick Play/View Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="p-3 rounded-full bg-[#00d4e7] text-black shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                  <Eye className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Media Information */}
            <div className="p-4 space-y-2">
              <h3 className="text-xs font-bold text-white font-cinzel line-clamp-1 group-hover:text-[#00d4e7] transition-colors">
                {item.title}
              </h3>
              
              <div className="flex items-center justify-between text-[11px] text-[#696f82]">
                <span className="font-mono">{item.dimensions}</span>
                <span className="font-mono text-[#00d4e7]">{item.fileSize}</span>
              </div>

              <div className="pt-2 border-t border-[#1a1d26] flex items-center justify-between">
                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">
                  {item.category}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handlePreview(item)}
                    className="p-1.5 rounded-lg text-[#8e94a4] hover:text-[#00d4e7] hover:bg-[#181b24]"
                    title="Previsualizar"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  {item.type !== 'video' && (
                    <button
                      onClick={() => setDeleteTarget({ id: item.id, type: item.type as any })}
                      className="p-1.5 rounded-lg text-[#8e94a4] hover:text-red-400 hover:bg-red-500/10"
                      title="Eliminar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Media Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-lg bg-[#111318] border border-[#252936] rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#1f232e]">
              <h3 className="text-base font-bold text-white font-cinzel">
                Subir o Registrar Recurso Multimedia
              </h3>
              <button onClick={() => setIsUploadModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Tipo de Recurso</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setNewMediaType('photo')}
                    className={`py-2 rounded-xl font-bold border transition-all ${
                      newMediaType === 'photo'
                        ? 'bg-[#00d4e7] text-black border-[#00d4e7]'
                        : 'bg-[#161821] text-gray-400 border-[#262b3a]'
                    }`}
                  >
                    Fotografía Editorial
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewMediaType('panorama')}
                    className={`py-2 rounded-xl font-bold border transition-all ${
                      newMediaType === 'panorama'
                        ? 'bg-[#00d4e7] text-black border-[#00d4e7]'
                        : 'bg-[#161821] text-gray-400 border-[#262b3a]'
                    }`}
                  >
                    Panorámica 360°
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Título del Archivo *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ej: Lookbook París - Toma 04"
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#8e94a4]">URL del Medio (Imagen / Textura) *</label>
                <input
                  type="url"
                  required
                  value={newMediaUrl}
                  onChange={(e) => setNewMediaUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              {newMediaType === 'panorama' && (
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-[#8e94a4]">Locación / Set</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="Ej: Set Principal - Madrid"
                    className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2.5 text-white"
                  />
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#1a1d26] text-gray-300"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl font-bold text-black bg-[#00d4e7]"
                >
                  Guardar Recurso
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDeleteModal
        isOpen={!!deleteTarget}
        onConfirm={() => {
          if (deleteTarget) {
            if (deleteTarget.type === 'panorama') {
              deletePanorama(deleteTarget.id);
            } else {
              deleteMediaPhoto(deleteTarget.id);
            }
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />

    </div>
  );
};
