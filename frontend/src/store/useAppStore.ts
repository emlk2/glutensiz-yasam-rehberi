import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/types";

interface AppState {
  // Scan history
  scanHistory: Product[];
  addToHistory: (product: Product) => void;
  clearHistory: () => void;
  removeFromHistory: (id: string) => void;
  
  // Favorites
  favorites: string[]; // Product IDs
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  
  // UI State
  isScanning: boolean;
  setIsScanning: (value: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Scan history
      scanHistory: [],
      
      addToHistory: (product: Product) => {
        set((state) => {
          // Remove duplicate if exists
          const filtered = state.scanHistory.filter(
            (p) => p.id !== product.id && p.barcode !== product.barcode
          );
          // Add to beginning
          return {
            scanHistory: [product, ...filtered].slice(0, 50), // Keep last 50
          };
        });
      },
      
      clearHistory: () => set({ scanHistory: [] }),
      
      removeFromHistory: (id: string) => {
        set((state) => ({
          scanHistory: state.scanHistory.filter((p) => p.id !== id),
        }));
      },
      
      // Favorites
      favorites: [],
      
      toggleFavorite: (productId: string) => {
        set((state) => {
          if (state.favorites.includes(productId)) {
            return {
              favorites: state.favorites.filter((id) => id !== productId),
            };
          }
          return {
            favorites: [...state.favorites, productId],
          };
        });
      },
      
      isFavorite: (productId: string) => get().favorites.includes(productId),
      
      // UI State
      isScanning: false,
      setIsScanning: (value: boolean) => set({ isScanning: value }),
    }),
    {
      name: "glutensiz-storage",
      partialize: (state) => ({
        scanHistory: state.scanHistory,
        favorites: state.favorites,
      }),
    }
  )
);
