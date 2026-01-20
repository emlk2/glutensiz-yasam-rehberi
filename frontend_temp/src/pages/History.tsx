import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { History as HistoryIcon, Trash2, Filter } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { ProductCard } from "@/components/ProductCard";
import { ProductResultModal } from "@/components/ProductResultModal";
import { Product, ProductStatus } from "@/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type FilterType = "all" | ProductStatus;

const filters: { value: FilterType; label: string }[] = [
  { value: "all", label: "Tümü" },
  { value: "safe", label: "Güvenli" },
  { value: "risky", label: "Riskli" },
  { value: "dangerous", label: "Tehlikeli" },
];

export default function History() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isResultOpen, setIsResultOpen] = useState(false);

  const { scanHistory, clearHistory, removeFromHistory } = useAppStore();

  const filteredHistory =
    activeFilter === "all"
      ? scanHistory
      : scanHistory.filter((p) => p.status === activeFilter);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsResultOpen(true);
  };

  const handleClearHistory = () => {
    if (window.confirm("Tüm geçmişi silmek istediğinize emin misiniz?")) {
      clearHistory();
      toast.success("Geçmiş temizlendi");
    }
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="font-bold text-xl">Tarama Geçmişi</h1>
            {scanHistory.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearHistory}
                className="text-danger hover:text-danger hover:bg-danger-light"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Temizle
              </Button>
            )}
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                  activeFilter === filter.value
                    ? "gradient-hero text-white"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="container py-6">
        <AnimatePresence mode="wait">
          {filteredHistory.length > 0 ? (
            <motion.div
              key="history"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <p className="text-sm text-muted-foreground mb-4">
                {filteredHistory.length} ürün
              </p>
              
              {filteredHistory.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.03 }}
                  layout
                >
                  <ProductCard
                    product={product}
                    onClick={() => handleProductClick(product)}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <HistoryIcon className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium text-foreground">
                {activeFilter === "all"
                  ? "Henüz tarama yok"
                  : "Bu filtrede ürün yok"}
              </p>
              <p className="text-muted-foreground mt-2">
                Taradığınız ürünler burada görünecek
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <ProductResultModal
        product={selectedProduct}
        isOpen={isResultOpen}
        onClose={() => setIsResultOpen(false)}
      />
    </div>
  );
}
