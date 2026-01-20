import { motion, AnimatePresence } from "framer-motion";
import { X, Scan, Loader2, RefreshCw, Camera } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { scanBarcode } from "@/services/api";
import { Product } from "@/types";
import { toast } from "sonner";
import { Html5Qrcode } from "html5-qrcode";

interface BarcodeScannerProps {
  isOpen: boolean;
  onClose: () => void;
  onResult: (product: Product) => void;
  defaultSource?: "camera" | "gallery";
  onSwitchToIngredient?: () => void;
}

export function BarcodeScanner({ isOpen, onClose, onResult, defaultSource, onSwitchToIngredient }: BarcodeScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [manualBarcode, setManualBarcode] = useState("");
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [notFoundError, setNotFoundError] = useState<boolean>(false); // Yeni state
  
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const scannerRegionId = "html5qr-code-full-region";

  const stopScanner = async () => {
    if (scannerRef.current) {
      try {
        if (scannerRef.current.isScanning) {
          await scannerRef.current.stop();
        }
        scannerRef.current.clear();
      } catch (err) {
        console.error("Scanner stop error:", err);
      }
      scannerRef.current = null;
    }
  };

  useEffect(() => {
    if (isOpen) {
        setNotFoundError(false); // Her açılışta hatayı sıfırla
    }

    if (isOpen && defaultSource === "camera") {
      const timer = setTimeout(() => {
        startCamera();
      }, 500);
      return () => {
        clearTimeout(timer);
        stopScanner();
      };
    } else {
      stopScanner();
    }
  }, [isOpen, defaultSource]);

  const startCamera = async () => {
    setCameraError(null);
    try {
      if (scannerRef.current) {
        await stopScanner();
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
         throw new Error("Tarayıcınız kamera erişimini desteklemiyor.");
      }

      const devices = await Html5Qrcode.getCameras();
      if (!devices || devices.length === 0) {
        throw new Error("Kamera bulunamadı.");
      }

      const html5QrCode = new Html5Qrcode(scannerRegionId);
      scannerRef.current = html5QrCode;

      const config = { 
        fps: 10, 
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0
      };
      
      await html5QrCode.start(
        { facingMode: "environment" },
        config,
        async (decodedText) => {
          await stopScanner();
          handleScanSuccess(decodedText);
        },
        (errorMessage) => {}
      );
    } catch (err: any) {
      console.error("Camera start error:", err);
      let errorMessage = "Kamera başlatılamadı.";
      
      if (window.location.protocol === 'http:' && window.location.hostname !== 'localhost') {
        errorMessage = "Güvenlik nedeniyle, kamera erişimi mobilde sadece HTTPS (güvenli) bağlantılarda çalışır.";
      } else if (err.name === 'NotAllowedError') {
        errorMessage = "Kamera izni reddedildi. Lütfen tarayıcı ayarlarından izin verin.";
      } else if (err.name === 'NotFoundError') {
        errorMessage = "Kamera cihazı bulunamadı.";
      }

      setCameraError(errorMessage);
    }
  };

  const handleScanSuccess = async (barcode: string) => {
    setIsScanning(true);
    setNotFoundError(false);
    try {
      toast.info(`Barkod okundu: ${barcode}`);
      const result = await scanBarcode(barcode);
      if (result.success && result.product) {
        onResult(result.product);
        onClose();
        setManualBarcode("");
      } else {
        // Ürün bulunamadı
        toast.error(result.error || "Ürün bulunamadı");
        setNotFoundError(true); // Hata durumunu aktif et
      }
    } catch (error) {
      toast.error("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsScanning(false);
    }
  };

  const handleManualScan = async () => {
    if (!manualBarcode.trim()) {
      toast.error("Lütfen bir barkod numarası girin");
      return;
    }
    handleScanSuccess(manualBarcode);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-black/50 absolute top-0 left-0 right-0 z-10">
              <h2 className="text-white font-semibold text-lg">Barkod Tara</h2>
              <button
                onClick={() => { stopScanner(); onClose(); }}
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Scanner Area */}
            <div className="flex-1 bg-black flex items-center justify-center relative overflow-hidden">
               {cameraError ? (
                  <div className="text-center p-6 text-white max-w-xs">
                    <p className="mb-4 text-red-300">{cameraError}</p>
                    <Button onClick={startCamera} variant="secondary" className="w-full mb-3">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Tekrar Dene
                    </Button>
                    {/* HTTPS hatasında alternatif öner */}
                    {onSwitchToIngredient && (
                        <Button 
                            onClick={onSwitchToIngredient} 
                            variant="default" 
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                            <Camera className="w-4 h-4 mr-2" />
                            İçerik Fotoğrafı Çek
                        </Button>
                    )}
                  </div>
               ) : notFoundError ? (
                   <div className="text-center p-6 bg-black/80 rounded-xl m-4 backdrop-blur-sm border border-white/10 z-30 max-w-xs">
                       <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                           <Scan className="w-6 h-6 text-orange-400" />
                       </div>
                       <h3 className="text-white font-semibold text-lg mb-1">Ürün Bulunamadı</h3>
                       <p className="text-gray-400 text-sm mb-4">
                           Veritabanımızda bu barkoda ait kayıt yok. Dilerseniz içeriğini analiz edelim.
                       </p>
                       <div className="flex flex-col gap-2">
                           {onSwitchToIngredient && (
                               <Button 
                                   onClick={onSwitchToIngredient}
                                   className="w-full gradient-hero text-white"
                               >
                                   <Camera className="w-4 h-4 mr-2" />
                                   İçerik Analizi Yap
                               </Button>
                           )}
                           <Button 
                               onClick={() => { setNotFoundError(false); startCamera(); }}
                               variant="outline"
                               className="w-full bg-transparent text-white border-white/20 hover:bg-white/10"
                           >
                               Tekrar Tara
                           </Button>
                       </div>
                   </div>
               ) : (
                 <div id={scannerRegionId} className="w-full max-w-md h-full" />
               )}
               
               {/* Loading Overlay */}
               {isScanning && (
                 <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-40">
                   <div className="text-center">
                     <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-2" />
                     <p className="text-white font-medium">Ürün aranıyor...</p>
                   </div>
                 </div>
               )}
            </div>

            {/* Bottom controls */}
            <div className="bg-background rounded-t-3xl p-6 safe-area-bottom z-10">
              <div className="flex gap-3 mb-4">
                <input
                  type="text"
                  value={manualBarcode}
                  onChange={(e) => setManualBarcode(e.target.value)}
                  placeholder="Barkod numarasını girin..."
                  className="flex-1 h-12 px-4 rounded-xl bg-muted border-0 focus:ring-2 focus:ring-primary outline-none"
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
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
