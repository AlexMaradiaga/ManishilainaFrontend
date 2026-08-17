import React, { useState, useRef, useEffect } from 'react';
import { PanoramaItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { 
  X, 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  Compass, 
  Maximize2,
  Layers,
  MapPin
} from 'lucide-react';

interface PanoramaViewerModalProps {
  panorama: PanoramaItem | null;
  onClose: () => void;
}

export const PanoramaViewerModal: React.FC<PanoramaViewerModalProps> = ({ panorama, onClose }) => {
  const { t } = useLanguage();
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const startPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let animationFrameId: number;
    if (autoRotate && !isDragging) {
      const step = () => {
        setRotation(prev => ({ ...prev, x: (prev.x + 0.15) % 360 }));
        animationFrameId = requestAnimationFrame(step);
      };
      animationFrameId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animationFrameId);
  }, [autoRotate, isDragging]);

  if (!panorama) return null;

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startPos.current.x;
    const deltaY = e.clientY - startPos.current.y;
    startPos.current = { x: e.clientX, y: e.clientY };

    setRotation(prev => ({
      x: (prev.x + deltaX * 0.4) % 360,
      y: Math.max(-45, Math.min(45, prev.y - deltaY * 0.2))
    }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => setZoom(prev => Math.min(2.5, prev + 0.25));
  const handleZoomOut = () => setZoom(prev => Math.max(0.75, prev - 0.25));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/95 backdrop-blur-xl animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-6xl h-[85vh] bg-[#0c0d11] border border-[#252936] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#111319] border-b border-[#20232c] z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#00d4e7]/10 border border-[#00d4e7]/30 flex items-center justify-center text-[#00d4e7]">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-cinzel">
                {panorama.title}
              </h3>
              <p className="text-xs text-[#8e94a4] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#d4af37]" />
                {panorama.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                autoRotate 
                  ? 'bg-[#00d4e7]/15 text-[#00d4e7] border-[#00d4e7]/40' 
                  : 'bg-[#181b24] text-[#8e94a4] border-[#292e3d]'
              }`}
              title="Giro automático"
            >
              <RotateCw className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }} />
              <span className="hidden sm:inline">360° Auto</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-[#8e94a4] hover:text-white bg-[#181b24] hover:bg-red-500/20 border border-[#292e3d] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 360 Canvas Viewport */}
        <div 
          className="relative flex-1 bg-[#050608] overflow-hidden cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Simulated 360 spherical environment */}
          <div 
            className="w-full h-full relative flex items-center justify-center transition-transform duration-75 ease-out"
            style={{
              transform: `scale(${zoom})`,
            }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${panorama.imageUrl})`,
                backgroundPosition: `${rotation.x}% ${50 + rotation.y}%`,
                backgroundSize: '220% 120%',
                filter: 'brightness(1.05) contrast(1.02)'
              }}
            />
            
            {/* Subtle Vignette & Cinema grading */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30 pointer-events-none" />
            
            {/* Interactive Hotspot / Compass HUD */}
            <div className="absolute bottom-6 left-6 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-mono text-[#00d4e7] flex items-center gap-2 pointer-events-none">
              <Compass className="w-3.5 h-3.5" />
              <span>AZIMUTH: {Math.round(rotation.x)}° | ELEVATION: {Math.round(rotation.y)}°</span>
            </div>
          </div>

          {/* Controls overlay */}
          <div className="absolute bottom-6 right-6 flex items-center gap-2 bg-black/70 backdrop-blur-md p-1.5 rounded-xl border border-white/10 shadow-xl">
            <button
              onClick={handleZoomIn}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Acercar (+)"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-gray-300 px-1">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomOut}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Alejar (-)"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive drag hint */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-xs text-gray-300 pointer-events-none">
            Arrastra para navegar en 360°
          </div>
        </div>

      </div>
    </div>
  );
};
