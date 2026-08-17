import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { DataProvider, useData } from './context/DataContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Project, PanoramaItem } from './types';

// Layout & Common Components
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { VideoPlayerModal } from './components/common/VideoPlayerModal';
import { PanoramaViewerModal } from './components/common/PanoramaViewerModal';
import { PhotoGalleryModal } from './components/common/PhotoGalleryModal';
import { ProjectDetailModal } from './components/common/ProjectDetailModal';
import { LoginModal } from './components/common/LoginModal';

// Admin Components & Views
import { AdminSidebar } from './components/admin/AdminSidebar';
import { AdminHeader } from './components/admin/AdminHeader';
import { ProjectForm } from './components/admin/ProjectForm';
import { AdminDashboardView } from './views/admin/AdminDashboardView';
import { AdminProjectsView } from './views/admin/AdminProjectsView';
import { AdminCompaniesView } from './views/admin/AdminCompaniesView';
import { AdminFoundersView } from './views/admin/AdminFoundersView';
import { AdminTrajectoryView } from './views/admin/AdminTrajectoryView';
import { AdminServicesView } from './views/admin/AdminServicesView';
import { AdminMediaView } from './views/admin/AdminMediaView';
import { AdminUsersView } from './views/admin/AdminUsersView';
import { AdminSettingsView } from './views/admin/AdminSettingsView';

// Public Views
import { HomeView } from './views/public/HomeView';
import { PortfolioView } from './views/public/PortfolioView';
import { MisionVisionView } from './views/public/MisionVisionView';
import { ContactView } from './views/public/ContactView';

function MainApp() {
  const { t } = useLanguage();
  const { projects, addProject, updateProject } = useData();
  const { user } = useAuth();

  // Navigation State
  // public views: 'home' | 'portfolio' | 'about' | 'contact' | 'admin'
  const [currentView, setCurrentView] = useState<string>('home');
  const [adminTab, setAdminTab] = useState<string>('dashboard');

  // Modals & Active Items State
  const [activeVideoProject, setActiveVideoProject] = useState<Project | null>(null);
  const [activePanorama, setActivePanorama] = useState<PanoramaItem | null>(null);
  const [galleryPhotos, setGalleryPhotos] = useState<string[]>([]);
  const [galleryIndex, setGalleryIndex] = useState<number>(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);
  
  const [selectedDetailProject, setSelectedDetailProject] = useState<Project | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  // Admin Project Form State (create / edit)
  const [isEditingProject, setIsEditingProject] = useState<boolean>(false);
  const [editingProjectData, setEditingProjectData] = useState<Project | null>(null);

  // Handlers
  const handleNavigate = (view: string) => {
    if (view === 'admin') {
      if (!user) {
        setIsLoginModalOpen(true);
        return;
      }
      setCurrentView('admin');
      setIsEditingProject(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCurrentView(view);
    setIsEditingProject(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlayVideo = (project: Project) => {
    setActiveVideoProject(project);
  };

  const handleViewPanorama = (panoUrl: string, title: string) => {
    setActivePanorama({
      id: 'active-pano',
      title: title || 'Panorámica 360°',
      imageUrl: panoUrl,
      location: 'Set de Producción',
      featured: true,
    });
  };

  const handleOpenPhotoGallery = (photos: string[], index: number = 0) => {
    setGalleryPhotos(photos);
    setGalleryIndex(index);
    setIsGalleryOpen(true);
  };

  const handleCreateProject = () => {
    setEditingProjectData(null);
    setIsEditingProject(true);
  };

  const handleEditProject = (project: Project) => {
    setEditingProjectData(project);
    setIsEditingProject(true);
  };

  const handleSaveProjectForm = (data: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingProjectData) {
      updateProject(editingProjectData.id, data);
    } else {
      addProject(data);
    }
    setIsEditingProject(false);
    setEditingProjectData(null);
  };

  // Render Admin View
  if (currentView === 'admin') {
    return (
      <div className="min-h-screen bg-[#08090c] text-white flex">
        {/* Admin Left Sidebar */}
        <AdminSidebar
          currentTab={adminTab}
          onSelectTab={(tab) => {
            setAdminTab(tab);
            setIsEditingProject(false);
          }}
          onNavigatePublic={() => setCurrentView('home')}
        />

        {/* Admin Main Viewport */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto max-h-screen">
          <AdminHeader
            title={
              isEditingProject
                ? editingProjectData ? 'Editar Producción' : 'Nueva Producción'
                : adminTab === 'dashboard' ? 'Panel de Control Cinematográfico'
                : adminTab === 'projects' ? 'Gestión de Proyectos & Catálogo'
                : adminTab === 'companies' ? 'Empresas & Clientes'
                : adminTab === 'founders' ? 'Equipo Directivo & Staff'
                : adminTab === 'trajectory' ? 'Hitos & Trayectoria'
                : adminTab === 'services' ? 'Servicios & Capacidades'
                : adminTab === 'media' ? 'Medios 360° & Masters'
                : adminTab === 'users' ? 'Usuarios & Roles'
                : 'Configuración de Plataforma'
            }
            subtitle="MANI SHILAINA FILMS • Sistema de Producción Audiovisual"
            showBack={isEditingProject}
            onBack={() => setIsEditingProject(false)}
            onNewProject={handleCreateProject}
            onNavigatePublic={() => setCurrentView('home')}
          />

          <main className="flex-1 pb-16">
            {isEditingProject ? (
              <ProjectForm
                initialData={editingProjectData}
                onSave={handleSaveProjectForm}
                onCancel={() => {
                  setIsEditingProject(false);
                  setEditingProjectData(null);
                }}
              />
            ) : adminTab === 'dashboard' ? (
              <AdminDashboardView
                onNewProject={handleCreateProject}
                onEditProject={handleEditProject}
                onViewProjectModal={(p) => setSelectedDetailProject(p)}
                onNavigateTab={(tab) => setAdminTab(tab)}
              />
            ) : adminTab === 'projects' ? (
              <AdminProjectsView
                onNewProject={handleCreateProject}
                onEditProject={handleEditProject}
                onViewProjectModal={(p) => setSelectedDetailProject(p)}
              />
            ) : adminTab === 'shortfilms' ? (
              <AdminProjectsView
                filterCategory="cortometraje"
                onNewProject={handleCreateProject}
                onEditProject={handleEditProject}
                onViewProjectModal={(p) => setSelectedDetailProject(p)}
              />
            ) : adminTab === 'videos' ? (
              <AdminProjectsView
                filterCategory="video_musical"
                onNewProject={handleCreateProject}
                onEditProject={handleEditProject}
                onViewProjectModal={(p) => setSelectedDetailProject(p)}
              />
            ) : adminTab === 'photos' ? (
              <AdminProjectsView
                filterCategory="fotografia"
                onNewProject={handleCreateProject}
                onEditProject={handleEditProject}
                onViewProjectModal={(p) => setSelectedDetailProject(p)}
              />
            ) : adminTab === 'panoramas' ? (
              <AdminProjectsView
                filterCategory="panoramica"
                onNewProject={handleCreateProject}
                onEditProject={handleEditProject}
                onViewProjectModal={(p) => setSelectedDetailProject(p)}
              />
            ) : adminTab === 'companies' ? (
              <AdminCompaniesView />
            ) : adminTab === 'founders' || adminTab === 'producers' ? (
              <AdminFoundersView />
            ) : adminTab === 'trajectory' ? (
              <AdminTrajectoryView />
            ) : adminTab === 'services' ? (
              <AdminServicesView />
            ) : adminTab === 'media' ? (
              <AdminMediaView
                onPlayVideoUrl={(url, title) => {
                  setActiveVideoProject({
                    id: 'sample-vid',
                    title,
                    slug: 'video-sample',
                    category: 'comercial',
                    categoryLabel: 'VIDEO MASTER',
                    year: 2024,
                    client: 'Distribución Oficial',
                    director: 'Alejandro Silva',
                    producer: 'Elena Vargas',
                    synopsis: 'Master renderizado en alta resolución.',
                    coverImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1400&q=85',
                    videoUrl: url,
                    videoFormat: 'mp4',
                    featured: true,
                    status: 'published',
                    photos: [],
                    panoramas: [],
                    services: [],
                    tags: ['4K']
                  });
                }}
                onViewPanoramaUrl={(url, title) => handleViewPanorama(url, title)}
                onViewPhoto={(url, title) => handleOpenPhotoGallery([url], 0)}
              />
            ) : adminTab === 'users' ? (
              <AdminUsersView />
            ) : (
              <AdminSettingsView />
            )}
          </main>
        </div>

        {/* Global Modals for Admin */}
        <VideoPlayerModal
          project={activeVideoProject}
          onClose={() => setActiveVideoProject(null)}
        />
        <PanoramaViewerModal
          panorama={activePanorama}
          onClose={() => setActivePanorama(null)}
        />
        <PhotoGalleryModal
          photos={galleryPhotos}
          initialIndex={galleryIndex}
          onClose={() => setIsGalleryOpen(false)}
        />
        <ProjectDetailModal
          project={selectedDetailProject}
          onClose={() => setSelectedDetailProject(null)}
          onPlayVideo={handlePlayVideo}
          onViewPanorama={handleViewPanorama}
          onOpenPhotoGallery={handleOpenPhotoGallery}
        />
      </div>
    );
  }

  // Render Public Site (Home, Portfolio, About, Contact)
  return (
    <div className="min-h-screen bg-[#0b0c0e] text-white flex flex-col selection:bg-[#00d4e7] selection:text-black">
      {/* Top Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
      />

      {/* Main Content Viewport */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            projects={projects}
            onNavigate={handleNavigate}
            onPlayVideo={handlePlayVideo}
            onViewPanorama={handleViewPanorama}
          />
        )}

        {currentView === 'portfolio' && (
          <PortfolioView
            projects={projects}
            onPlayVideo={handlePlayVideo}
            onViewPanorama={handleViewPanorama}
            onSelectProject={(project) => setSelectedDetailProject(project)}
          />
        )}

        {currentView === 'about' && (
          <MisionVisionView
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Modals */}
      <VideoPlayerModal
        project={activeVideoProject}
        onClose={() => setActiveVideoProject(null)}
      />

      <PanoramaViewerModal
        panorama={activePanorama}
        onClose={() => setActivePanorama(null)}
      />

      {isGalleryOpen && (
        <PhotoGalleryModal
          photos={galleryPhotos}
          initialIndex={galleryIndex}
          onClose={() => setIsGalleryOpen(false)}
        />
      )}

      <ProjectDetailModal
        project={selectedDetailProject}
        onClose={() => setSelectedDetailProject(null)}
        onPlayVideo={handlePlayVideo}
        onViewPanorama={handleViewPanorama}
        onOpenPhotoGallery={handleOpenPhotoGallery}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={() => handleNavigate('admin')}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <DataProvider>
        <AuthProvider>
          <MainApp />
        </AuthProvider>
      </DataProvider>
    </LanguageProvider>
  );
}
