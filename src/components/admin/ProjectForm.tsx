import React, { useState } from 'react';
import { Project, ProjectCategory, ProjectStatus } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Film, 
  Users, 
  Upload, 
  Image as ImageIcon, 
  FileVideo, 
  Plus, 
  X, 
  Check, 
  Compass, 
  Calendar,
  Sparkles,
  ArrowLeft,
  Eye,
  CheckCircle2,
  Trash2
} from 'lucide-react';

interface ProjectFormProps {
  initialData?: Project | null;
  onSave: (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({
  initialData,
  onSave,
  onCancel,
}) => {
  const { t } = useLanguage();

  const [title, setTitle] = useState(initialData?.title || '');
  const [category, setCategory] = useState<ProjectCategory>(initialData?.category || 'cortometraje');
  const [year, setYear] = useState<number>(initialData?.year || new Date().getFullYear());
  const [client, setClient] = useState(initialData?.client || '');
  const [director, setDirector] = useState(initialData?.director || 'Alejandro Silva');
  const [producer, setProducer] = useState(initialData?.producer || 'Elena Vargas');
  const [cinematographer, setCinematographer] = useState(initialData?.cinematographer || 'Carlos Mendoza');
  const [synopsis, setSynopsis] = useState(initialData?.synopsis || '');
  const [coverImage, setCoverImage] = useState(initialData?.coverImage || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1400&q=85');
  const [videoUrl, setVideoUrl] = useState(initialData?.videoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4');
  const [videoFormat, setVideoFormat] = useState<'mp4' | 'mov' | 'prores' | 'youtube' | 'vimeo'>(initialData?.videoFormat || 'mp4');
  const [videoDuration, setVideoDuration] = useState(initialData?.videoDuration || '18 min');
  const [status, setStatus] = useState<ProjectStatus>(initialData?.status || 'published');
  const [deadline, setDeadline] = useState(initialData?.deadline || '15 Oct, 2024');
  const [featured, setFeatured] = useState<boolean>(initialData?.featured ?? true);
  
  const [photos, setPhotos] = useState<string[]>(initialData?.photos || [
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
  ]);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');

  const [panoramas, setPanoramas] = useState<string[]>(initialData?.panoramas || [
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
  ]);
  const [newPanoUrl, setNewPanoUrl] = useState('');

  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(100);

  const handleAddPhoto = () => {
    if (newPhotoUrl.trim()) {
      setPhotos([...photos, newPhotoUrl.trim()]);
      setNewPhotoUrl('');
    }
  };

  const handleRemovePhoto = (idx: number) => {
    setPhotos(photos.filter((_, i) => i !== idx));
  };

  const handleAddPanorama = () => {
    if (newPanoUrl.trim()) {
      setPanoramas([...panoramas, newPanoUrl.trim()]);
      setNewPanoUrl('');
    }
  };

  const handleRemovePanorama = (idx: number) => {
    setPanoramas(panoramas.filter((_, i) => i !== idx));
  };

  const simulateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setIsUploading(true);
      setUploadProgress(20);
      setTimeout(() => setUploadProgress(65), 400);
      setTimeout(() => {
        setUploadProgress(100);
        setIsUploading(false);
        setVideoUrl('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4');
      }, 900);
    }
  };

  const handleSubmit = (targetStatus: ProjectStatus) => {
    if (!title.trim()) {
      alert('Por favor ingrese el título del proyecto');
      return;
    }

    const slug = title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    onSave({
      title,
      slug,
      category,
      categoryLabel: category.toUpperCase(),
      year,
      client: client || 'Distribución Oficial',
      director,
      producer,
      cinematographer,
      synopsis: synopsis || 'Producción cinematográfica de alta calidad.',
      coverImage,
      videoUrl,
      videoFormat,
      videoDuration,
      featured,
      status: targetStatus,
      deadline,
      photos,
      panoramas,
      services: ['Dirección de Cine', 'Post-producción 4K', 'Color Grading'],
      tags: [category, '4K', 'Cinema'],
    });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-200">
      
      {/* Top Breadcrumb & Status Header - Exact Stitch Image 1 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1f232e]">
        <div className="flex items-center gap-4">
          <button
            onClick={onCancel}
            className="p-2.5 rounded-xl bg-[#14161f] hover:bg-[#1f232e] text-[#8e94a4] hover:text-white border border-[#262b3a] transition-all"
            title="Volver"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-white font-cinzel tracking-wide">
              {initialData ? t.admin.projectForm.titleEdit : t.admin.projectForm.titleNew}
            </h2>
            <p className="text-xs text-[#7e8496] mt-0.5">
              {t.admin.projectForm.subtitle}
            </p>
          </div>
        </div>

        {/* Status Selector Switch - Exact Stitch Image 1 */}
        <div className="flex items-center gap-3 bg-[#111318] p-1.5 rounded-xl border border-[#222634]">
          <span className="text-[11px] font-bold text-[#696f82] uppercase px-2">
            {t.admin.projectForm.statusLabel}
          </span>
          <button
            type="button"
            onClick={() => setStatus('draft')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
              status === 'draft'
                ? 'bg-[#222734] text-white shadow-sm'
                : 'text-[#696f82] hover:text-white'
            }`}
          >
            {t.admin.projectForm.statusDraft}
          </button>
          <button
            type="button"
            onClick={() => setStatus('published')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
              status === 'published'
                ? 'bg-[#00d4e7] text-[#0b0c0e] shadow-md shadow-[#00d4e7]/20'
                : 'text-[#696f82] hover:text-white'
            }`}
          >
            {t.admin.projectForm.statusPublished}
          </button>
        </div>
      </div>

      {/* Main Two-Column Layout - Exact Stitch Image 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Span 2): General Info + Team + Material */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card: Información General */}
          <div className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] shadow-xl space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#1b1e27]">
              <Film className="w-4 h-4 text-[#00d4e7]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white font-cinzel">
                {t.admin.projectForm.generalInfo}
              </h3>
            </div>

            {/* Project Title */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                {t.admin.projectForm.projectTitleLabel} *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.admin.projectForm.projectTitlePlaceholder}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#525768] focus:outline-none focus:border-[#00d4e7] transition-all"
              />
            </div>

            {/* Category & Year */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                  {t.admin.projectForm.categoryLabel}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00d4e7] transition-all"
                >
                  <option value="cortometraje">Cortometraje</option>
                  <option value="comercial">Comercial</option>
                  <option value="video_musical">Video Musical</option>
                  <option value="documental">Documental</option>
                  <option value="fotografia">Fotografía Editorial</option>
                  <option value="branding">Desarrollo de Marca</option>
                  <option value="panoramica">Panorámica 360°</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                  {t.admin.projectForm.yearLabel}
                </label>
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(parseInt(e.target.value) || new Date().getFullYear())}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00d4e7] transition-all font-mono"
                />
              </div>
            </div>

            {/* Client / Distributor */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                {t.admin.projectForm.clientLabel}
              </label>
              <input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder={t.admin.projectForm.clientPlaceholder}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#525768] focus:outline-none focus:border-[#00d4e7] transition-all"
              />
            </div>

            {/* Synopsis */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                {t.admin.projectForm.synopsisLabel}
              </label>
              <textarea
                value={synopsis}
                onChange={(e) => setSynopsis(e.target.value)}
                rows={4}
                placeholder={t.admin.projectForm.synopsisPlaceholder}
                className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#525768] focus:outline-none focus:border-[#00d4e7] transition-all resize-none leading-relaxed"
              />
            </div>

          </div>

          {/* Card: Equipo Principal */}
          <div className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] shadow-xl space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#1b1e27]">
              <Users className="w-4 h-4 text-[#d4af37]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white font-cinzel">
                {t.admin.projectForm.mainTeam}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                  {t.admin.projectForm.directorLabel}
                </label>
                <input
                  type="text"
                  value={director}
                  onChange={(e) => setDirector(e.target.value)}
                  placeholder={t.admin.projectForm.directorPlaceholder}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00d4e7] transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4]">
                  {t.admin.projectForm.producerLabel}
                </label>
                <input
                  type="text"
                  value={producer}
                  onChange={(e) => setProducer(e.target.value)}
                  placeholder={t.admin.projectForm.producerPlaceholder}
                  className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00d4e7] transition-all"
                />
              </div>
            </div>
          </div>

          {/* Card: Material Adicional (Galería & Panorámicas) */}
          <div className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] shadow-xl space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#1b1e27]">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white font-cinzel">
                {t.admin.projectForm.additionalMaterial}
              </h3>
            </div>

            {/* Photo Gallery sub-section */}
            <div className="space-y-3">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4] flex items-center justify-between">
                <span>{t.admin.projectForm.photoGallery}</span>
                <span className="text-xs text-[#00d4e7]">{photos.length} fotos</span>
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newPhotoUrl}
                  onChange={(e) => setNewPhotoUrl(e.target.value)}
                  placeholder="URL de fotografía adicional..."
                  className="flex-1 bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2 text-xs text-white placeholder-[#525768] focus:outline-none focus:border-[#00d4e7]"
                />
                <button
                  type="button"
                  onClick={handleAddPhoto}
                  className="px-4 py-2 rounded-xl bg-[#1d212d] hover:bg-[#282d3e] text-xs font-semibold text-white border border-[#2e3446] transition-colors"
                >
                  {t.common.create}
                </button>
              </div>

              {/* Thumbnails grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-2">
                {photos.map((photo, idx) => (
                  <div key={idx} className="relative aspect-video rounded-lg overflow-hidden border border-[#262a36] group">
                    <img src={photo} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(idx)}
                      className="absolute top-1 right-1 p-1 rounded-full bg-red-600/80 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Panoramas 360 sub-section */}
            <div className="space-y-3 pt-3 border-t border-[#1b1e27]">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#8e94a4] flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#00d4e7]" />
                  <span>{t.admin.projectForm.panoramas360}</span>
                </span>
                <span className="text-xs text-[#00d4e7]">{panoramas.length} 360°</span>
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newPanoUrl}
                  onChange={(e) => setNewPanoUrl(e.target.value)}
                  placeholder="URL imagen esférica 360..."
                  className="flex-1 bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2 text-xs text-white placeholder-[#525768] focus:outline-none focus:border-[#00d4e7]"
                />
                <button
                  type="button"
                  onClick={handleAddPanorama}
                  className="px-4 py-2 rounded-xl bg-[#1d212d] hover:bg-[#282d3e] text-xs font-semibold text-white border border-[#2e3446] transition-colors"
                >
                  {t.common.create}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {panoramas.map((pano, idx) => (
                  <div key={idx} className="relative aspect-video rounded-lg overflow-hidden border border-[#262a36] group">
                    <img src={pano} alt="" className="w-full h-full object-cover" />
                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/70 text-[9px] font-bold text-[#00d4e7]">
                      360°
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemovePanorama(idx)}
                      className="absolute top-1 right-1 p-1 rounded-full bg-red-600/80 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Actions - Exact Stitch Image 1 */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => handleSubmit('published')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0b0c0e] bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] hover:brightness-110 shadow-xl shadow-[#00d4e7]/25 active:scale-95 transition-all"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>{t.admin.projectForm.publishProject}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSubmit('draft')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#a2a7b5] hover:text-white bg-[#161821] hover:bg-[#202330] border border-[#272d3e] transition-all"
            >
              {t.admin.projectForm.saveAsDraft}
            </button>
          </div>

        </div>

        {/* Right Column (Span 1): Master File Drag Zone & Cover Image */}
        <div className="space-y-6">
          
          {/* Card: Archivo Maestro - Exact Stitch Image 1 */}
          <div className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] shadow-xl space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-[#1b1e27]">
              <FileVideo className="w-4 h-4 text-[#00d4e7]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white font-cinzel">
                {t.admin.projectForm.masterFile}
              </h3>
            </div>

            {/* Video File Dropzone */}
            <div className="relative border-2 border-dashed border-[#2b3042] hover:border-[#00d4e7]/60 rounded-2xl p-6 flex flex-col items-center justify-center text-center bg-[#0d0e12]/60 transition-colors group cursor-pointer">
              <input
                type="file"
                accept="video/*"
                onChange={simulateUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div className="w-12 h-12 rounded-2xl bg-[#171a24] border border-[#272c3d] flex items-center justify-center text-[#00d4e7] group-hover:scale-110 transition-transform mb-3">
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">
                {t.admin.projectForm.dragVideoText}
              </p>
              <p className="text-[10px] text-[#696f82] mt-1 tracking-widest uppercase">
                {t.admin.projectForm.dragVideoFormats}
              </p>
              
              <button
                type="button"
                className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#1d212d] border border-[#2b3142] group-hover:border-[#00d4e7]/40 pointer-events-none"
              >
                {t.admin.projectForm.selectFileBtn}
              </button>
            </div>

            {/* Upload progress & Master details */}
            {isUploading ? (
              <div className="p-4 rounded-xl bg-[#161821] border border-[#262b3a] space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-[#00d4e7]">{t.admin.projectForm.uploadProgress}</span>
                  <span className="text-white font-mono">{uploadProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#202432] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#00d4e7] to-[#00f0ff] transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            ) : videoUrl ? (
              <div className="p-4 rounded-xl bg-[#14161f] border border-[#202534] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00d4e7]" />
                    <span>master_render_v04_prores.mov</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#696f82]">14.2 GB</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#00d4e7]/15 text-[#00d4e7] border border-[#00d4e7]/30 font-mono">
                    PRORES 422 HQ
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 font-mono">
                    4K DCI (4096x2160)
                  </span>
                </div>
              </div>
            ) : null}

          </div>

          {/* Card: Imagen de Portada */}
          <div className="p-6 rounded-2xl bg-[#111318] border border-[#1f232e] shadow-xl space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-[#1b1e27]">
              <ImageIcon className="w-4 h-4 text-[#d4af37]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white font-cinzel">
                {t.admin.projectForm.coverImage}
              </h3>
            </div>

            {/* Cover image preview */}
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#262a38] bg-black">
              {coverImage ? (
                <img src={coverImage} alt="Cover Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-gray-500">
                  Sin portada
                </div>
              )}
            </div>

            {/* URL input */}
            <input
              type="text"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://..."
              className="w-full bg-[#161821] border border-[#262b3a] rounded-xl px-3 py-2 text-xs text-white placeholder-[#525768] focus:outline-none focus:border-[#00d4e7]"
            />
          </div>

        </div>

      </div>

    </div>
  );
};
