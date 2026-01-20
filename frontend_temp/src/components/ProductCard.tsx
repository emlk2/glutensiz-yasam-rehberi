import { motion } from "framer-motion";
import { Product, ProductStatus } from "@/types";
import { StatusIcon } from "./StatusIcon";
import { ChevronRight, Clock } from "lucide-react";
import { getStatusLabel } from "@/services/api";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
  compact?: boolean;
}

const statusBorderColors: Record<ProductStatus, string> = {
  safe: "border-l-safe",
  risky: "border-l-warning",
  dangerous: "border-l-danger",
  unknown: "border-l-muted",
};

export function ProductCard({ product, onClick, compact = false }: ProductCardProps) {
  const timeAgo = formatDistanceToNow(new Date(product.scannedAt), {
    addSuffix: true,
    locale: tr,
  });

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={cn(
        "w-full text-left card-elevated border-l-4 transition-all duration-200",
        statusBorderColors[product.status],
        compact ? "p-3" : "p-4"
      )}
    >
      <div className="flex items-center gap-3">
        <StatusIcon status={product.status} size="sm" animated={false} />
        
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground truncate">{product.name}</p>
          {product.brand && (
            <p className="text-sm text-muted-foreground truncate">{product.brand}</p>
          )}
          {!compact && (
            <div className="flex items-center gap-2 mt-1">
              <span
                className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  product.status === "safe" && "status-safe",
                  product.status === "risky" && "status-warning",
                  product.status === "dangerous" && "status-danger"
                )}
              >
                {getStatusLabel(product.status)}
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {timeAgo}
              </span>
            </div>
          )}
        </div>
        
        <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
      </div>
    </motion.button>
  );
}
