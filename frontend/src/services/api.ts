// API Service for Gluten-Free Living Guide
import { Product, ProductStatus, ScanResult } from "@/types";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Helper for API calls
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${API_URL}/api/v1${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

// Convert backend response to frontend Product type
function mapBackendToProduct(data: any): Product {
  if (!data) {
      // Fallback for empty data
      return {
          id: Date.now().toString(),
          barcode: "",
          name: "Hata",
          brand: "",
          status: "unknown",
          ingredients: [],
          glutenInfo: "Veri alınamadı",
          imageUrl: "/placeholder.svg",
          scannedAt: new Date().toISOString()
      };
  }

  // Determine status based on risk_level
  let status: ProductStatus = "unknown";
  if (data.risk_level === "safe") status = "safe";
  else if (data.risk_level === "risky") status = "risky";
  else if (data.risk_level === "dangerous") status = "dangerous";

  // Handle ingredients: could be a string (DB) or an array of objects (AI Analysis)
  let ingredientsList: string[] = [];
  
  if (Array.isArray(data.detected_ingredients)) {
    // AI Analysis format: [{name: "Sugar", ...}, {name: "Wheat", ...}]
    ingredientsList = data.detected_ingredients
        .filter((i: any) => i) // Filter out null/undefined
        .map((i: any) => i.name || i.ingredient || String(i));
  } else if (typeof data.ingredients === 'string') {
    // DB format: "Sugar, Water, Wheat"
    ingredientsList = data.ingredients.split(",").map((i: string) => i.trim());
  } else if (Array.isArray(data.ingredients)) {
     ingredientsList = data.ingredients.filter((i: any) => i).map(String);
  }

  // Handle explanation/info
  let glutenInfo = "Bilgi yok";
  if (data.explanation) {
    glutenInfo = data.explanation;
  } else if (data.gluten_free_certified) {
    glutenInfo = "Glutensiz Sertifikalı";
  } else if (data.risk_reason) {
    glutenInfo = data.risk_reason;
  }

  // Handle risky ingredients safely
  const riskyIngredients = Array.isArray(data.detected_ingredients) 
        ? data.detected_ingredients
            .filter((i: any) => i && (i.risk === 'dangerous' || i.risk_level === 'dangerous'))
            .map((i: any) => i.name || i.ingredient || String(i))
        : [];

  return {
    id: data.id || data.barcode || Date.now().toString(),
    barcode: data.barcode,
    name: data.product_name || "Analiz Edilen Ürün",
    brand: data.brand,
    status: status,
    ingredients: ingredientsList,
    glutenInfo: glutenInfo,
    riskyIngredients: riskyIngredients,
    imageUrl: data.image_url || "/placeholder.svg",
    scannedAt: new Date().toISOString(),
  };
}

// Scan a barcode and get product information
export async function scanBarcode(barcode: string): Promise<ScanResult> {
  try {
    const data = await fetchAPI("/scan/barcode", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ barcode }),
    });

    if (data.status === "error") {
      return {
        success: false,
        error: data.message || "Ürün bulunamadı.",
      };
    }

    return {
      success: true,
      product: mapBackendToProduct(data),
    };
  } catch (error) {
    console.error("Scan error:", error);
    return {
      success: false,
      error: "Bağlantı hatası. Lütfen tekrar deneyin.",
    };
  }
}

// Analyze ingredients from an image
export async function analyzeIngredients(imageFile: File): Promise<ScanResult> {
  try {
    const formData = new FormData();
    formData.append("image", imageFile);

    const data = await fetchAPI("/analyze/ingredients", {
      method: "POST",
      body: formData,
    });

    if (data.status === "error") {
      return {
        success: false,
        error: data.message || "Analiz yapılamadı.",
      };
    }

    // Backend response structure for analysis might be slightly different
    // Assuming it returns similar product structure in 'analysis' or root
    const resultData = data.analysis || data;

    return {
      success: true,
      product: mapBackendToProduct(resultData),
    };
  } catch (error: any) {
    console.error("Analysis error:", error);
    return {
      success: false,
      error: error.message || "Görüntü yüklenirken hata oluştu.",
    };
  }
}

// Search products by name
export async function searchProducts(query: string): Promise<Product[]> {
  try {
    const data = await fetchAPI(`/products/search?q=${encodeURIComponent(query)}&limit=10`);
    
    if (data.products && Array.isArray(data.products)) {
      return data.products.map(mapBackendToProduct);
    }
    return [];
  } catch (error) {
    console.error("Search error:", error);
    return [];
  }
}

// Get daily tip (Mock for now, or implement backend endpoint)
export async function getDailyTip(): Promise<{ title: string; content: string; emoji: string }> {
  // If backend has an endpoint, call it here. Otherwise keep mock.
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
  ];
  
  const randomIndex = Math.floor(Math.random() * tips.length);
  return tips[randomIndex];
}

// Report an issue with a product
export async function reportProduct(productId: string, issue: string): Promise<boolean> {
  // TODO: Implement backend endpoint for reporting
  console.log("Product reported:", productId, issue);
  return true;
}

// Utility function to determine status color (Frontend helper)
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
