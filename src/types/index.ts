export type ProjectCategory = 
  | 'cortometraje'
  | 'comercial'
  | 'video_musical'
  | 'documental'
  | 'fotografia'
  | 'branding'
  | 'panoramica';

export type ProjectStatus = 
  | 'draft'
  | 'published'
  | 'archived'
  | 'en_post_produccion'
  | 'rodaje'
  | 'planificacion';

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  categoryLabel?: string;
  year: number;
  client: string;
  director: string;
  producer: string;
  cinematographer?: string;
  synopsis: string;
  coverImage: string;
  videoUrl?: string;
  videoFormat?: 'mp4' | 'mov' | 'prores' | 'youtube' | 'vimeo';
  videoDuration?: string;
  featured: boolean;
  status: ProjectStatus;
  deadline?: string;
  photos: string[];
  panoramas: string[];
  services: string[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  description: string;
  website: string;
  contactEmail: string;
  active: boolean;
  projectsCount?: number;
}

export interface Founder {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialty: string;
  photo: string;
  socials: {
    instagram?: string;
    vimeo?: string;
    linkedin?: string;
    imdb?: string;
  };
  order: number;
}

export interface Producer {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialty: string;
  photo: string;
  associatedProjects: string[];
}

export interface TrajectoryMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
  image?: string;
  order: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: 'video' | 'camera' | 'palette' | 'film' | 'sparkles' | 'globe';
  features: string[];
  image?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  avatar?: string;
  status: 'active' | 'inactive';
  lastLogin?: string;
}

export interface DashboardStats {
  totalProjects: number;
  totalProjectsChange: number;
  videosDelivered: number;
  videosDeliveredChange: number;
  photoSessions: number;
  photoSessionsChange: number;
  activeClients: number;
  activeClientsChange: number;
  storageUsedGB: number;
  storageLimitGB: number;
}

export interface PanoramaItem {
  id: string;
  title: string;
  location: string;
  projectId?: string;
  imageUrl: string;
  thumbnailUrl: string;
  fov?: number;
  createdAt: string;
}

export interface MediaPhotoItem {
  id: string;
  title: string;
  category: string;
  url: string;
  thumbnail: string;
  projectId?: string;
  aspectRatio: 'square' | 'portrait' | 'landscape' | 'panoramic';
  width: number;
  height: number;
}
