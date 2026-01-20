import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Scan, Camera, Leaf, ChevronRight } from "lucide-react";
import { ActionButton } from "@/components/ActionButton";
import { DailyTipCard } from "@/components/DailyTipCard";
import { ProductCard } from "@/components/ProductCard";
import { BarcodeScanner } from "@/components/BarcodeScanner";
import { IngredientAnalyzer } from "@/components/IngredientAnalyzer";
import { ProductResultModal } from "@/components/ProductResultModal";
import { LegalWarning } from "@/components/LegalWarning";
import { SourceSelectionModal } from "@/components/SourceSelectionModal";
import { getDailyTip } from "@/services/api";
import { useAppStore } from "@/store/useAppStore";
import { DailyTip, Product } from "@/types";
import { Link } from "react-router-dom";

export default function Home() {
  const [dailyTip, setDailyTip] = useState<DailyTip | null>(null);
  
  // Modal states
  const [isSelectionModalOpen, setIsSelectionModalOpen] = useState(false);
  const [selectionType, setSelectionType] = useState<"barcode" | "ingredient" | null>(null);
  const [selectedSource, setSelectedSource] = useState<"camera" | "gallery">("camera");

  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isAnalyzerOpen, setIsAnalyzerOpen] = useState(false);
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isResultOpen, setIsResultOpen] = useState(false);
  
  const { scanHistory } = useAppStore();
  const recentScans = scanHistory.slice(0, 4);

  useEffect(() => {
    getDailyTip().then(setDailyTip);
  }, []);

  const handleActionClick = (type: "barcode" | "ingredient") => {
    setSelectionType(type);
    setIsSelectionModalOpen(true);
  };

  const handleSourceSelect = (source: "camera" | "gallery") => {
    setSelectedSource(source);
    setIsSelectionModalOpen(false);

    if (selectionType === "barcode") {
      setIsScannerOpen(true);
    } else {
      setIsAnalyzerOpen(true);
    }
  };

  const handleSwitchToIngredients = () => {
    setIsScannerOpen(false);
    // Küçük bir gecikme ekleyerek geçişin daha yumuşak olmasını sağla
    setTimeout(() => {
        setSelectedSource("camera"); // Varsayılan olarak kamerayı aç
        setIsAnalyzerOpen(true);
    }, 300);
  };

  const handleScanResult = (product: Product) => {
    setSelectedProduct(product);
    setIsResultOpen(true);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsResultOpen(true);
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="container py-4">
          <div className="flex items-center gap-3">
            <motion.div
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center"
            >
              <Leaf className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <h1 className="font-bold text-lg text-foreground">Glutensiz Yaşam</h1>
              <p className="text-xs text-muted-foreground">Güvenle beslenin</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-6 space-y-6">
        {/* Daily Tip */}
        {dailyTip && <DailyTipCard tip={dailyTip} />}

        {/* Action Buttons */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            <ActionButton
              icon={Scan}
              label="Barkod Tara"
              description="Ürünü hızlıca kontrol et"
              onClick={() => handleActionClick("barcode")}
              variant="primary"
            />
            <ActionButton
              icon={Camera}
              label="İçerik Analizi"
              description="Etiketten fotoğraf çek"
              onClick={() => handleActionClick("ingredient")}
              variant="secondary"
            />
          </motion.div>
        </section>

        {/* Recent Scans */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">Son Taramalar</h2>
              {scanHistory.length > 0 && (
                <Link
                  to="/history"
                  className="text-sm text-primary flex items-center gap-1 hover:underline"
                >
                  Tümünü gör
                  <ChevronRight className="w-4 h-4" />
                </Link>
              )}
            </div>

            {recentScans.length > 0 ? (
              <div className="space-y-3">
                {recentScans.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <ProductCard
                      product={product}
                      onClick={() => handleProductClick(product)}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="card-elevated p-8 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                  <Scan className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">
                  Henüz tarama yapmadınız
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Ürün kontrol etmek için yukarıdaki butonları kullanın
                </p>
              </motion.div>
            )}
          </motion.div>
        </section>

        {/* Quick Tips */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="font-semibold text-lg mb-4">Hızlı Bilgiler</h2>
            <div className="grid grid-cols-3 gap-3">
              {[
                { emoji: "✅", label: "Güvenli", desc: "Glutensiz" },
                { emoji: "⚠️", label: "Riskli", desc: "Dikkat" },
                { emoji: "🚫", label: "Tehlikeli", desc: "Gluten var" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="card-elevated p-4 text-center"
                >
                  <span className="text-2xl" role="img" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <p className="font-medium text-sm mt-2">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Legal Warning */}
        <LegalWarning />
      </main>

      {/* Modals */}
      <SourceSelectionModal
        isOpen={isSelectionModalOpen}
        onClose={() => setIsSelectionModalOpen(false)}
        onSelect={handleSourceSelect}
        title={selectionType === "barcode" ? "Barkod Tara" : "İçerik Analizi"}
      />

      <BarcodeScanner
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onResult={handleScanResult}
        defaultSource={selectedSource}
        onSwitchToIngredient={handleSwitchToIngredients}
      />
      
      <IngredientAnalyzer
        isOpen={isAnalyzerOpen}
        onClose={() => setIsAnalyzerOpen(false)}
        onResult={handleScanResult}
        defaultSource={selectedSource}
      />
      
      <ProductResultModal
        product={selectedProduct}
        isOpen={isResultOpen}
        onClose={() => setIsResultOpen(false)}
      />
    </div>
  );
}