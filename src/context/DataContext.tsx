import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Project, 
  Company, 
  Founder, 
  Producer, 
  TrajectoryMilestone, 
  ServiceItem, 
  User, 
  DashboardStats,
  PanoramaItem,
  MediaPhotoItem
} from '../types';
import { INITIAL_PROJECTS } from '../mock/projects.mock';
import { INITIAL_FOUNDERS } from '../mock/founders.mock';
import { INITIAL_TRAJECTORY } from '../mock/trajectory.mock';
import { 
  INITIAL_COMPANIES, 
  INITIAL_SERVICES, 
  INITIAL_PRODUCERS, 
  INITIAL_USERS,
  INITIAL_PHOTOS,
  INITIAL_PANORAMAS
} from '../mock/companies.mock';

interface DataContextType {
  projects: Project[];
  companies: Company[];
  founders: Founder[];
  producers: Producer[];
  trajectory: TrajectoryMilestone[];
  services: ServiceItem[];
  users: User[];
  photos: MediaPhotoItem[];
  panoramas: PanoramaItem[];
  stats: DashboardStats;
  
  // Project actions
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => Project;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  toggleProjectStatus: (id: string) => void;

  // Company actions
  addCompany: (company: Omit<Company, 'id'>) => Company;
  updateCompany: (id: string, company: Partial<Company>) => void;
  deleteCompany: (id: string) => void;

  // Founder actions
  addFounder: (founder: Omit<Founder, 'id'>) => Founder;
  updateFounder: (id: string, founder: Partial<Founder>) => void;
  deleteFounder: (id: string) => void;

  // Producer actions
  addProducer: (producer: Omit<Producer, 'id'>) => Producer;
  updateProducer: (id: string, producer: Partial<Producer>) => void;
  deleteProducer: (id: string) => void;

  // Trajectory actions
  addTrajectory: (item: Omit<TrajectoryMilestone, 'id'>) => TrajectoryMilestone;
  updateTrajectory: (id: string, item: Partial<TrajectoryMilestone>) => void;
  deleteTrajectory: (id: string) => void;

  // Service actions
  addService: (srv: Omit<ServiceItem, 'id'>) => ServiceItem;
  updateService: (id: string, srv: Partial<ServiceItem>) => void;
  deleteService: (id: string) => void;

  // Media actions
  addPhoto: (photo: Omit<MediaPhotoItem, 'id'>) => MediaPhotoItem;
  deletePhoto: (id: string) => void;
  addPanorama: (pano: Omit<PanoramaItem, 'id' | 'createdAt'>) => PanoramaItem;
  deletePanorama: (id: string) => void;

  // User actions
  addUser: (usr: Omit<User, 'id'>) => User;
  updateUser: (id: string, usr: Partial<User>) => void;
  deleteUser: (id: string) => void;

  // Utility
  resetAllData: () => void;
  exportJSON: () => string;
  importJSON: (jsonStr: string) => boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('manishilaina_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [companies, setCompanies] = useState<Company[]>(() => {
    const saved = localStorage.getItem('manishilaina_companies');
    return saved ? JSON.parse(saved) : INITIAL_COMPANIES;
  });

  const [founders, setFounders] = useState<Founder[]>(() => {
    const saved = localStorage.getItem('manishilaina_founders');
    return saved ? JSON.parse(saved) : INITIAL_FOUNDERS;
  });

  const [producers, setProducers] = useState<Producer[]>(() => {
    const saved = localStorage.getItem('manishilaina_producers');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCERS;
  });

  const [trajectory, setTrajectory] = useState<TrajectoryMilestone[]>(() => {
    const saved = localStorage.getItem('manishilaina_trajectory');
    return saved ? JSON.parse(saved) : INITIAL_TRAJECTORY;
  });

  const [services, setServices] = useState<ServiceItem[]>(() => {
    const saved = localStorage.getItem('manishilaina_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('manishilaina_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [photos, setPhotos] = useState<MediaPhotoItem[]>(() => {
    const saved = localStorage.getItem('manishilaina_photos');
    return saved ? JSON.parse(saved) : INITIAL_PHOTOS;
  });

  const [panoramas, setPanoramas] = useState<PanoramaItem[]>(() => {
    const saved = localStorage.getItem('manishilaina_panoramas');
    return saved ? JSON.parse(saved) : INITIAL_PANORAMAS;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('manishilaina_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('manishilaina_companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem('manishilaina_founders', JSON.stringify(founders));
  }, [founders]);

  useEffect(() => {
    localStorage.setItem('manishilaina_producers', JSON.stringify(producers));
  }, [producers]);

  useEffect(() => {
    localStorage.setItem('manishilaina_trajectory', JSON.stringify(trajectory));
  }, [trajectory]);

  useEffect(() => {
    localStorage.setItem('manishilaina_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('manishilaina_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('manishilaina_photos', JSON.stringify(photos));
  }, [photos]);

  useEffect(() => {
    localStorage.setItem('manishilaina_panoramas', JSON.stringify(panoramas));
  }, [panoramas]);

  // Derived Dashboard Stats
  const stats: DashboardStats = {
    totalProjects: projects.length + 118, // Reflecting ~124 projects as in Stitch mock
    totalProjectsChange: 12,
    videosDelivered: projects.filter(p => p.status === 'published').length + 82, // ~86
    videosDeliveredChange: 5,
    photoSessions: photos.length + 36, // ~42
    photoSessionsChange: -2,
    activeClients: companies.length + 14, // ~18
    activeClientsChange: 3,
    storageUsedGB: 342.6,
    storageLimitGB: 1000,
  };

  // Projects CRUD
  const addProject = (item: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project => {
    const newProject: Project = {
      ...item,
      id: 'proj-' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProjects(prev => [newProject, ...prev]);
    return newProject;
  };

  const updateProject = (id: string, partial: Partial<Project>) => {
    setProjects(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          ...partial,
          updatedAt: new Date().toISOString(),
        };
      }
      return p;
    }));
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  const toggleProjectStatus = (id: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === id) {
        const nextStatus = p.status === 'published' ? 'draft' : 'published';
        return { ...p, status: nextStatus, updatedAt: new Date().toISOString() };
      }
      return p;
    }));
  };

  // Companies CRUD
  const addCompany = (item: Omit<Company, 'id'>): Company => {
    const newComp: Company = { ...item, id: 'c-' + Date.now() };
    setCompanies(prev => [newComp, ...prev]);
    return newComp;
  };

  const updateCompany = (id: string, partial: Partial<Company>) => {
    setCompanies(prev => prev.map(c => c.id === id ? { ...c, ...partial } : c));
  };

  const deleteCompany = (id: string) => {
    setCompanies(prev => prev.filter(c => c.id !== id));
  };

  // Founders CRUD
  const addFounder = (item: Omit<Founder, 'id'>): Founder => {
    const newF: Founder = { ...item, id: 'f-' + Date.now() };
    setFounders(prev => [...prev, newF]);
    return newF;
  };

  const updateFounder = (id: string, partial: Partial<Founder>) => {
    setFounders(prev => prev.map(f => f.id === id ? { ...f, ...partial } : f));
  };

  const deleteFounder = (id: string) => {
    setFounders(prev => prev.filter(f => f.id !== id));
  };

  // Producers CRUD
  const addProducer = (item: Omit<Producer, 'id'>): Producer => {
    const newP: Producer = { ...item, id: 'p-' + Date.now() };
    setProducers(prev => [...prev, newP]);
    return newP;
  };

  const updateProducer = (id: string, partial: Partial<Producer>) => {
    setProducers(prev => prev.map(p => p.id === id ? { ...p, ...partial } : p));
  };

  const deleteProducer = (id: string) => {
    setProducers(prev => prev.filter(p => p.id !== id));
  };

  // Trajectory CRUD
  const addTrajectory = (item: Omit<TrajectoryMilestone, 'id'>): TrajectoryMilestone => {
    const newT: TrajectoryMilestone = { ...item, id: 't-' + Date.now() };
    setTrajectory(prev => [...prev, newT]);
    return newT;
  };

  const updateTrajectory = (id: string, partial: Partial<TrajectoryMilestone>) => {
    setTrajectory(prev => prev.map(t => t.id === id ? { ...t, ...partial } : t));
  };

  const deleteTrajectory = (id: string) => {
    setTrajectory(prev => prev.filter(t => t.id !== id));
  };

  // Services CRUD
  const addService = (srv: Omit<ServiceItem, 'id'>): ServiceItem => {
    const newS: ServiceItem = { ...srv, id: 'srv-' + Date.now() };
    setServices(prev => [...prev, newS]);
    return newS;
  };

  const updateService = (id: string, partial: Partial<ServiceItem>) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...partial } : s));
  };

  const deleteService = (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
  };

  // Media CRUD
  const addPhoto = (photo: Omit<MediaPhotoItem, 'id'>): MediaPhotoItem => {
    const newP: MediaPhotoItem = { ...photo, id: 'ph-' + Date.now() };
    setPhotos(prev => [newP, ...prev]);
    return newP;
  };

  const deletePhoto = (id: string) => {
    setPhotos(prev => prev.filter(p => p.id !== id));
  };

  const addPanorama = (pano: Omit<PanoramaItem, 'id' | 'createdAt'>): PanoramaItem => {
    const newP: PanoramaItem = {
      ...pano,
      id: 'pano-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setPanoramas(prev => [newP, ...prev]);
    return newP;
  };

  const deletePanorama = (id: string) => {
    setPanoramas(prev => prev.filter(p => p.id !== id));
  };

  // User actions
  const addUser = (usr: Omit<User, 'id'>): User => {
    const newU: User = { ...usr, id: 'u-' + Date.now() };
    setUsers(prev => [...prev, newU]);
    return newU;
  };

  const updateUser = (id: string, partial: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...partial } : u));
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  // Reset to initial
  const resetAllData = () => {
    setProjects(INITIAL_PROJECTS);
    setCompanies(INITIAL_COMPANIES);
    setFounders(INITIAL_FOUNDERS);
    setProducers(INITIAL_PRODUCERS);
    setTrajectory(INITIAL_TRAJECTORY);
    setServices(INITIAL_SERVICES);
    setUsers(INITIAL_USERS);
    setPhotos(INITIAL_PHOTOS);
    setPanoramas(INITIAL_PANORAMAS);
    localStorage.clear();
  };

  const exportJSON = (): string => {
    const exportData = {
      projects,
      companies,
      founders,
      producers,
      trajectory,
      services,
      users,
      photos,
      panoramas,
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(exportData, null, 2);
  };

  const importJSON = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed.projects) setProjects(parsed.projects);
      if (parsed.companies) setCompanies(parsed.companies);
      if (parsed.founders) setFounders(parsed.founders);
      if (parsed.producers) setProducers(parsed.producers);
      if (parsed.trajectory) setTrajectory(parsed.trajectory);
      if (parsed.services) setServices(parsed.services);
      if (parsed.photos) setPhotos(parsed.photos);
      if (parsed.panoramas) setPanoramas(parsed.panoramas);
      return true;
    } catch (e) {
      console.error('Failed to import JSON', e);
      return false;
    }
  };

  return (
    <DataContext.Provider value={{
      projects,
      companies,
      founders,
      producers,
      trajectory,
      services,
      users,
      photos,
      panoramas,
      stats,
      addProject,
      updateProject,
      deleteProject,
      toggleProjectStatus,
      addCompany,
      updateCompany,
      deleteCompany,
      addFounder,
      updateFounder,
      deleteFounder,
      addProducer,
      updateProducer,
      deleteProducer,
      addTrajectory,
      updateTrajectory,
      deleteTrajectory,
      addService,
      updateService,
      deleteService,
      addPhoto,
      deletePhoto,
      addPanorama,
      deletePanorama,
      addUser,
      updateUser,
      deleteUser,
      resetAllData,
      exportJSON,
      importJSON
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
