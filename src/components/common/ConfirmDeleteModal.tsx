import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { AlertTriangle, Trash2, X } from 'lucide-react';

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  title?: string;
  message?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="w-full max-w-md bg-[#13151b] border border-[#2c303e] rounded-2xl p-6 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400 flex-shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white font-cinzel">
              {title || t.admin.confirmDelete.title}
            </h3>
            <p className="text-xs text-[#8e94a4] mt-1 leading-relaxed">
              {message || t.admin.confirmDelete.message}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={onCancel}
            className="px-4 py-2.5 rounded-lg text-xs font-semibold text-[#a2a7b5] hover:text-white bg-[#1a1d26] hover:bg-[#232734] border border-[#2b3040] transition-colors"
          >
            {t.admin.confirmDelete.cancel}
          </button>
          <button
            onClick={onConfirm}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold text-white bg-red-600 hover:bg-red-500 shadow-lg shadow-red-600/30 transition-all active:scale-95"
          >
            <Trash2 className="w-4 h-4" />
            <span>{t.admin.confirmDelete.confirm}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
