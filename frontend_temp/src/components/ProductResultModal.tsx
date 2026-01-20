import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Flag, Share2 } from "lucide-react";
import { Product } from "@/types";
import { StatusIcon } from "./StatusIcon";
import { getStatusLabel, getStatusColor } from "@/services/api";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ProductResultModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductResultModal({ product, isOpen, onClose }: ProductResultModalProps) {
  const { addToHistory, toggleFavorite, isFavorite } = useAppStore();

  if (!product) return null;

  const handleSave = () => {
    addToHistory(product);
    toast.success("Geçmişe kaydedildi!");
  };

  const handleFavorite = () => {
    toggleFavorite(product.id);
    toast.success(isFavorite(product.id) ? "Favorilerden çıkarıldı" : "Favorilere eklendi");
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `${product.name} - ${getStatusLabel(product.status)}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      toast.info("Paylaşım bu cihazda desteklenmiyor");
    }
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
            onClick={onClose}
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
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-muted flex items-center justify-center"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Status Icon & Header */}
              <div className="flex flex-col items-center mb-6">
                <StatusIcon status={product.status} size="xl" animated />
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl font-bold mt-4 text-center"
                >
                  {getStatusLabel(product.status)}
                </motion.h2>
              </div>

              {/* Product Info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-muted rounded-2xl p-4 mb-4"
              >
                <h3 className="font-semibold text-lg">{product.name}</h3>
                {product.brand && (
                  <p className="text-muted-foreground">{product.brand}</p>
                )}
                {product.barcode && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Barkod: {product.barcode}
                  </p>
                )}
              </motion.div>

              {/* Gluten Info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className={cn(
                  "rounded-2xl p-4 mb-4",
                  product.status === "safe" && "bg-safe-light",
                  product.status === "risky" && "bg-warning-light",
                  product.status === "dangerous" && "bg-danger-light"
                )}
              >
                <p className="text-sm leading-relaxed">{product.glutenInfo}</p>
              </motion.div>

              {/* Ingredients */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-6"
              >
                <h4 className="font-semibold mb-2">İçindekiler</h4>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient, index) => {
                    const isDangerous = product.dangerousIngredients?.includes(ingredient);
                    const isRisky = product.riskyIngredients?.includes(ingredient);
                    
                    return (
                      <span
                        key={index}
                        className={cn(
                          "px-3 py-1 rounded-full text-sm",
                          isDangerous
                            ? "bg-danger text-danger-foreground"
                            : isRisky
                            ? "bg-warning text-warning-foreground"
                            : "bg-muted text-foreground"
                        )}
                      >
                        {ingredient}
                      </span>
                    );
                  })}
                </div>
              </motion.div>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex gap-3"
              >
                <Button
                  onClick={handleSave}
                  className="flex-1 h-12 rounded-xl gradient-hero text-white"
                >
                  Kaydet
                </Button>
                <Button
                  variant="outline"
                  onClick={handleFavorite}
                  className={cn(
                    "h-12 w-12 rounded-xl p-0",
                    isFavorite(product.id) && "text-danger border-danger"
                  )}
                >
                  <Heart
                    className="w-5 h-5"
                    fill={isFavorite(product.id) ? "currentColor" : "none"}
                  />
                </Button>
                <Button
                  variant="outline"
                  onClick={handleShare}
                  className="h-12 w-12 rounded-xl p-0"
                >
                  <Share2 className="w-5 h-5" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
