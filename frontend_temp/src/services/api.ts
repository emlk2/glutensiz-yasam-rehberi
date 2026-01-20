// API Service for Gluten-Free Living Guide
// These are placeholder functions ready for backend integration

import { Product, ProductStatus, ScanResult } from "@/types";

// Simulated delay for realistic mock behavior
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock product database
const mockProducts: Record<string, Product> = {
  "8690632071022": {
    id: "1",
    barcode: "8690632071022",
    name: "Glutensiz Ekmek",
    brand: "Schär",
    status: "safe",
    ingredients: ["Mısır nişastası", "Pirinç unu", "Su", "Bitkisel yağ", "Şeker", "Maya", "Tuz"],
    glutenInfo: "Sertifikalı glutensiz ürün. Çölyak hastaları için uygundur.",
    imageUrl: "/placeholder.svg",
    scannedAt: new Date().toISOString(),
  },
  "8690526014821": {
    id: "2",
    barcode: "8690526014821",
    name: "Buğdaylı Bisküvi",
    brand: "Eti",
    status: "dangerous",
    ingredients: ["Buğday unu", "Şeker", "Bitkisel yağ", "Süt tozu", "Kabartma tozu", "Tuz", "Aroma"],
    glutenInfo: "DİKKAT: Bu ürün buğday unu içermektedir ve gluten içerir. Çölyak hastaları için uygun değildir.",
    dangerousIngredients: ["Buğday unu"],
    imageUrl: "/placeholder.svg",
    scannedAt: new Date().toISOString(),
  },
  "8691234567890": {
    id: "3",
    barcode: "8691234567890",
    name: "Yulaf Ezmesi",
    brand: "Quaker",
    status: "risky",
    ingredients: ["Yulaf", "Doğal aroma"],
    glutenInfo: "UYARI: Bu ürün yulaf içermektedir. Bazı çölyak hastaları yulafa hassasiyet gösterebilir. Doktorunuza danışın.",
    riskyIngredients: ["Yulaf"],
    imageUrl: "/placeholder.svg",
    scannedAt: new Date().toISOString(),
  },
};

// Scan a barcode and get product information
export async function scanBarcode(barcode: string): Promise<ScanResult> {
  await delay(1500); // Simulate network request
  
  const product = mockProducts[barcode];
  
  if (product) {
    return {
      success: true,
      product: {
        ...product,
        scannedAt: new Date().toISOString(),
      },
    };
  }
  
  return {
    success: false,
    error: "Ürün bulunamadı. Veritabanımızda bu barkoda ait ürün mevcut değil.",
  };
}

// Analyze ingredients from an image
export async function analyzeIngredients(imageFile: File): Promise<ScanResult> {
  await delay(2000); // Simulate OCR + AI analysis
  
  // Mock analysis - in real app, this would send image to backend for OCR
  const mockAnalysis: Product = {
    id: "analysis-" + Date.now(),
    name: "Analiz Edilen Ürün",
    status: "risky",
    ingredients: ["Buğday nişastası", "Şeker", "Mısır unu", "Kakao", "Emülgatör (soya lesitini)"],
    glutenInfo: "UYARI: Bu üründe buğday nişastası tespit edilmiştir. Gluten içerebilir.",
    riskyIngredients: ["Buğday nişastası"],
    imageUrl: URL.createObjectURL(imageFile),
    scannedAt: new Date().toISOString(),
  };
  
  return {
    success: true,
    product: mockAnalysis,
  };
}

// Search products by name
export async function searchProducts(query: string): Promise<Product[]> {
  await delay(800);
  
  const results = Object.values(mockProducts).filter(
    product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.brand?.toLowerCase().includes(query.toLowerCase())
  );
  
  return results;
}

// Get daily tip
export async function getDailyTip(): Promise<{ title: string; content: string; emoji: string }> {
  const tips = [
    {
      title: "Günün İpucu",
      content: "Doğal olarak glutensiz gıdalar: Pirinç, mısır, patates, quinoa ve baklagiller güvenle tüketilebilir.",
      emoji: "🌾",
    },
    {
      title: "Biliyor muydunuz?",
      content: "Çölyak hastalığı dünya nüfusunun yaklaşık %1'ini etkiler, ancak çoğu kişi teşhis edilmemiştir.",
      emoji: "📊",
    },
    {
      title: "Dikkat!",
      content: "Soya sosu genellikle buğday içerir. Glutensiz soya sosu alternatiflerini tercih edin.",
      emoji: "⚠️",
    },
    {
      title: "Sağlıklı Yaşam",
      content: "Glutensiz diyette lif eksikliği yaşanabilir. Kinoa, karabuğday ve chia tohumu tüketmeyi deneyin.",
      emoji: "💪",
    },
    {
      title: "Restoran İpucu",
      content: "Dışarıda yemek yerken çapraz kontaminasyon riskini mutlaka sorun.",
      emoji: "🍽️",
    },
  ];
  
  const randomIndex = Math.floor(Math.random() * tips.length);
  return tips[randomIndex];
}

// Report an issue with a product
export async function reportProduct(productId: string, issue: string): Promise<boolean> {
  await delay(500);
  console.log("Product reported:", productId, issue);
  return true;
}

// Utility function to determine status color
export function getStatusColor(status: ProductStatus): string {
  switch (status) {
    case "safe":
      return "safe";
    case "risky":
      return "warning";
    case "dangerous":
      return "danger";
    default:
      return "muted";
  }
}

// Utility function to get status label
export function getStatusLabel(status: ProductStatus): string {
  switch (status) {
    case "safe":
      return "Güvenli";
    case "risky":
      return "Riskli";
    case "dangerous":
      return "Tehlikeli";
    default:
      return "Bilinmiyor";
  }
}
