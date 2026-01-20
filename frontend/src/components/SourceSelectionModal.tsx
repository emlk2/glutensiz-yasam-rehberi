import { Camera, Image as ImageIcon, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SourceSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (source: "camera" | "gallery") => void;
  title: string;
}

export function SourceSelectionModal({
  isOpen,
  onClose,
  onSelect,
  title,
}: SourceSelectionModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-4 right-4 bottom-8 md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 bg-white rounded-2xl shadow-xl p-6 max-w-sm mx-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              <button
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => onSelect("camera")}
                className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-green-50 hover:bg-green-100 border-2 border-green-100 hover:border-green-200 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Camera className="w-6 h-6" />
                </div>
                <span className="font-medium text-gray-700">Kamera</span>
              </button>

              <button
                onClick={() => onSelect("gallery")}
                className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-blue-50 hover:bg-blue-100 border-2 border-blue-100 hover:border-blue-200 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <span className="font-medium text-gray-700">Galeri</span>
              </button>
            </div>
            
            <p className="text-xs text-center text-gray-400 mt-4">
              Fotoğraf çekin veya galeriden seçin
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
