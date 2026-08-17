import { Founder } from '../types';

export const INITIAL_FOUNDERS: Founder[] = [
  {
    id: 'f-1',
    name: 'Alejandro Silva',
    role: 'Director & Guionista',
    bio: 'Con más de 15 años de experiencia en la industria cinematográfica internacional, Alejandro ha dirigido múltiples cortometrajes y piezas comerciales galardonadas en festivales de renombre mundial. Su visión autoral equilibra la intimidad emocional y la grandiosidad visual.',
    specialty: 'Dirección de Actores, Guión Cinematográfico, Dirección de Fotografía',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
    socials: {
      instagram: 'https://instagram.com',
      vimeo: 'https://vimeo.com',
      imdb: 'https://imdb.com',
      linkedin: 'https://linkedin.com'
    },
    order: 1
  },
  {
    id: 'f-2',
    name: 'Elena Vargas',
    role: 'Productora Ejecutiva',
    bio: 'Especialista en estructuración financiera, coproducciones internacionales y gestión integral de rodajes complejos. Elena ha liderado la producción de proyectos a gran escala en más de 12 países, garantizando la más alta fidelidad técnica y presupuestaria.',
    specialty: 'Producción Ejecutiva, Distribución Internacional, Gestión de Talento',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85',
    socials: {
      instagram: 'https://instagram.com',
      vimeo: 'https://vimeo.com',
      linkedin: 'https://linkedin.com'
    },
    order: 2
  }
];
