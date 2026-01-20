import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, Camera, Image, Loader2 } from "lucide-react";
import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { analyzeIngredients } from "@/services/api";
import { Product } from "@/types";
import { toast } from "sonner";

interface IngredientAnalyzerProps {
  isOpen: boolean;
  onClose: () => void;
  onResult: (product: Product) => void;
  defaultSource?: "camera" | "gallery";
}

export function IngredientAnalyzer({ isOpen, onClose, onResult, defaultSource }: IngredientAnalyzerProps) {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Removed auto-click useEffect due to browser security restrictions on mobile

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Lütfen bir görsel dosyası seçin");
      return;
    }
    setSelectedImage(file);
    setPreviewUrl(URL.createObjectURL(file));
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      toast.error("Lütfen önce bir görsel seçin");
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeIngredients(selectedImage);
      if (result.success && result.product) {
        onResult(result.product);
        onClose();
        resetState();
      } else {
        toast.error(result.error || "Analiz başarısız");
      }
    } catch (error) {
      toast.error("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetState = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-card rounded-t-3xl p-6 pb-8 safe-area-bottom">
              {/* Handle */}
              <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mb-6" />

              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-muted flex items-center justify-center"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-xl font-bold mb-6">İçerik Analizi</h2>

              {/* Upload area */}
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className="relative mb-6"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture={defaultSource === "camera" ? "environment" : undefined}
                  onChange={handleInputChange}
                  className="hidden"
                />

                {previewUrl ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative rounded-2xl overflow-hidden"
                  >
                    <img
                      src={previewUrl}
                      alt="Seçilen görsel"
                      className="w-full h-64 object-cover"
                    />
                    <button
                      onClick={resetState}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-64 rounded-2xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-4 bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center">
                      {defaultSource === "camera" ? (
                        <Camera className="w-8 h-8 text-primary" />
                      ) : (
                        <Image className="w-8 h-8 text-primary" />
                      )}
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-lg">
                        {defaultSource === "camera" ? "Kamerayı Başlat" : "Galeriden Seç"}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Devam etmek için dokunun
                      </p>
                    </div>
                  </motion.button>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isAnalyzing}
                  className="flex-1 h-12 rounded-xl"
                >
                  {defaultSource === "camera" ? (
                     <Camera className="w-5 h-5 mr-2" />
                  ) : (
                     <Image className="w-5 h-5 mr-2" />
                  )}
                  {previewUrl ? "Değiştir" : (defaultSource === "camera" ? "Kamera" : "Galeri")}
                </Button>
                <Button
                  onClick={handleAnalyze}
                  disabled={!selectedImage || isAnalyzing}
                  className="flex-1 h-12 rounded-xl gradient-hero text-white"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Analiz ediliyor...
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5 mr-2" />
                      Analiz Et
                    </>
                  )}
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Ürün etiketindeki içerik listesinin net bir fotoğrafını çekin.
                Yapay zeka içerikleri analiz edecek.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
