import { motion, AnimatePresence } from "framer-motion";
import { X, Camera, Scan, Loader2 } from "lucide-react";
import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { scanBarcode } from "@/services/api";
import { Product } from "@/types";
import { toast } from "sonner";

interface BarcodeScannerProps {
  isOpen: boolean;
  onClose: () => void;
  onResult: (product: Product) => void;
}

export function BarcodeScanner({ isOpen, onClose, onResult }: BarcodeScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [manualBarcode, setManualBarcode] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleManualScan = useCallback(async () => {
    if (!manualBarcode.trim()) {
      toast.error("Lütfen bir barkod numarası girin");
      return;
    }

    setIsScanning(true);
    try {
      const result = await scanBarcode(manualBarcode);
      if (result.success && result.product) {
        onResult(result.product);
        onClose();
        setManualBarcode("");
      } else {
        toast.error(result.error || "Ürün bulunamadı");
      }
    } catch (error) {
      toast.error("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsScanning(false);
    }
  }, [manualBarcode, onResult, onClose]);

  // Demo scan with predefined barcodes
  const handleDemoScan = async (barcode: string) => {
    setIsScanning(true);
    try {
      const result = await scanBarcode(barcode);
      if (result.success && result.product) {
        onResult(result.product);
        onClose();
      } else {
        toast.error(result.error || "Ürün bulunamadı");
      }
    } catch (error) {
      toast.error("Bir hata oluştu");
    } finally {
      setIsScanning(false);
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
            className="fixed inset-0 bg-black z-50"
          />

          {/* Scanner UI */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-black/50">
              <h2 className="text-white font-semibold text-lg">Barkod Tara</h2>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"
                aria-label="Kapat"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Scanner Area */}
            <div className="flex-1 relative flex items-center justify-center">
              {/* Mock camera view */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20" />
              
              {/* Scanner frame */}
              <div className="relative w-72 h-72">
                <div className="absolute inset-0 scanner-frame">
                  {/* Scanning line animation */}
                  {isScanning && <div className="scan-line" />}
                </div>
                
                {/* Corner indicators */}
                <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-primary rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-primary rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-primary rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-primary rounded-br-lg" />
                
                {isScanning && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  </div>
                )}
              </div>

              <p className="absolute bottom-32 text-white/80 text-sm text-center px-4">
                Barkodu çerçeve içine hizalayın
              </p>
            </div>

            {/* Bottom controls */}
            <div className="bg-card rounded-t-3xl p-6 safe-area-bottom">
              {/* Manual entry */}
              <div className="flex gap-3 mb-4">
                <input
                  ref={inputRef}
                  type="text"
                  value={manualBarcode}
                  onChange={(e) => setManualBarcode(e.target.value)}
                  placeholder="Barkod numarasını girin..."
                  className="flex-1 h-12 px-4 rounded-xl bg-muted border-0 focus:ring-2 focus:ring-primary outline-none"
                  onKeyDown={(e) => e.key === "Enter" && handleManualScan()}
                />
                <Button
                  onClick={handleManualScan}
                  disabled={isScanning}
                  className="h-12 px-6 rounded-xl gradient-hero text-white"
                >
                  {isScanning ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Scan className="w-5 h-5" />
                  )}
                </Button>
              </div>

              {/* Demo buttons */}
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground text-center mb-2">
                  Demo için örnek ürünleri deneyin:
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDemoScan("8690632071022")}
                    disabled={isScanning}
                    className="flex-1 text-xs h-10 rounded-xl border-safe text-safe hover:bg-safe-light"
                  >
                    Güvenli Ürün
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDemoScan("8691234567890")}
                    disabled={isScanning}
                    className="flex-1 text-xs h-10 rounded-xl border-warning text-warning hover:bg-warning-light"
                  >
                    Riskli Ürün
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDemoScan("8690526014821")}
                    disabled={isScanning}
                    className="flex-1 text-xs h-10 rounded-xl border-danger text-danger hover:bg-danger-light"
                  >
                    Tehlikeli Ürün
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
