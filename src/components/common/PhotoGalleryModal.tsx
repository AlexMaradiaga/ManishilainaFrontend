import React, { useState } from 'react';
import { MediaPhotoItem } from '../../types';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  ZoomIn, 
  Maximize2 
} from 'lucide-react';

interface PhotoGalleryModalProps {
  photos: (MediaPhotoItem | string)[];
  initialIndex?: number;
  onClose: () => void;
}

export const PhotoGalleryModal: React.FC<PhotoGalleryModalProps> = ({ 
  photos, 
  initialIndex = 0, 
  onClose 
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  if (!photos || photos.length === 0) return null;

  const currentPhoto = photos[currentIndex];
  const photoUrl = typeof currentPhoto === 'string' ? currentPhoto : currentPhoto.url;
  const photoTitle = typeof currentPhoto === 'string' ? `Fotografía ${currentIndex + 1}` : currentPhoto.title;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex(prev => (prev > 0 ? prev - 1 : photos.length - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex(prev => (prev < photos.length - 1 ? prev + 1 : 0));
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl h-[85vh] flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 py-3 text-white z-10">
          <div>
            <h4 className="text-sm font-bold font-cinzel text-gray-200">
              {photoTitle}
            </h4>
            <span className="text-xs text-gray-400">
              {currentIndex + 1} de {photos.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a 
              href={photoUrl} 
              target="_blank" 
              rel="noreferrer"
              download
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Abrir imagen original"
            >
              <Download className="w-4 h-4" />
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white/10 hover:bg-red-500/30 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Image Stage */}
        <div className="relative flex-1 flex items-center justify-center overflow-hidden my-2">
          <img 
            src={photoUrl} 
            alt={photoTitle} 
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl transition-all duration-200"
          />

          {/* Navigation Arrows */}
          {photos.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:left-4 p-3 rounded-full bg-black/60 hover:bg-[#00d4e7] hover:text-black text-white backdrop-blur-md border border-white/10 transition-all shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-2 sm:right-4 p-3 rounded-full bg-black/60 hover:bg-[#00d4e7] hover:text-black text-white backdrop-blur-md border border-white/10 transition-all shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnails strip */}
        {photos.length > 1 && (
          <div className="flex items-center justify-center gap-2 py-3 overflow-x-auto px-4">
            {photos.map((item, idx) => {
              const thumbUrl = typeof item === 'string' ? item : item.thumbnail || item.url;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                    idx === currentIndex 
                      ? 'border-[#00d4e7] scale-105 shadow-md shadow-[#00d4e7]/20' 
                      : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={thumbUrl} alt="" className="w-full h-full object-cover" />
                </button>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
