export type ProductStatus = "safe" | "risky" | "dangerous" | "unknown";

export interface Product {
  id: string;
  barcode?: string;
  name: string;
  brand?: string;
  status: ProductStatus;
  ingredients: string[];
  glutenInfo: string;
  dangerousIngredients?: string[];
  riskyIngredients?: string[];
  imageUrl?: string;
  scannedAt: string;
}

export interface ScanResult {
  success: boolean;
  product?: Product;
  error?: string;
}

export interface DailyTip {
  title: string;
  content: string;
  emoji: string;
}
