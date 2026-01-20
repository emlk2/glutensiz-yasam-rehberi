import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search as SearchIcon, X, Loader2 } from "lucide-react";
import { searchProducts } from "@/services/api";
import { Product } from "@/types";
import { ProductCard } from "@/components/ProductCard";
import { ProductResultModal } from "@/components/ProductResultModal";
import { useAppStore } from "@/store/useAppStore";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isResultOpen, setIsResultOpen] = useState(false);

  const { scanHistory } = useAppStore();
  const recentSearches = scanHistory.slice(0, 3);

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const data = await searchProducts(query);
      setResults(data);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsResultOpen(true);
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setHasSearched(false);
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header with search */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="container py-4">
          <h1 className="font-bold text-xl mb-4">Ürün Ara</h1>
          
          <div className="relative flex gap-2">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Ürün adı veya marka ara..."
                className="w-full h-12 pl-12 pr-12 rounded-xl bg-muted border-0 focus:ring-2 focus:ring-primary outline-none"
              />
              {query && (
                <button
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                  aria-label="Temizle"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              )}
            </div>
            <button
              onClick={handleSearch}
              disabled={isSearching || !query.trim()}
              className="h-12 px-5 rounded-xl gradient-hero text-white font-medium disabled:opacity-50"
            >
              {isSearching ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Ara"
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="container py-6">
        <AnimatePresence mode="wait">
          {hasSearched ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-sm text-muted-foreground mb-4">
                {results.length} sonuç bulundu
              </p>
              
              {results.length > 0 ? (
                <div className="space-y-3">
                  {results.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ProductCard
                        product={product}
                        onClick={() => handleProductClick(product)}
                      />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                    <SearchIcon className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">
                    "{query}" için sonuç bulunamadı
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Farklı anahtar kelimeler deneyin
                  </p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="suggestions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Recent from history */}
              {recentSearches.length > 0 && (
                <section className="mb-8">
                  <h2 className="font-semibold mb-3">Son Görüntülenen</h2>
                  <div className="space-y-3">
                    {recentSearches.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        compact
                        onClick={() => handleProductClick(product)}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Popular searches */}
              <section>
                <h2 className="font-semibold mb-3">Popüler Aramalar</h2>
                <div className="flex flex-wrap gap-2">
                  {["Ekmek", "Bisküvi", "Makarna", "Un", "Soya Sosu", "Çikolata"].map(
                    (term) => (
                      <button
                        key={term}
                        onClick={() => {
                          setQuery(term);
                          handleSearch();
                        }}
                        className="px-4 py-2 rounded-full bg-muted hover:bg-primary-light hover:text-primary transition-colors text-sm"
                      >
                        {term}
                      </button>
                    )
                  )}
                </div>
              </section>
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
