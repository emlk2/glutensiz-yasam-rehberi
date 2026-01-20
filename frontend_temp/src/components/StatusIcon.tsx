import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, XCircle, HelpCircle } from "lucide-react";
import { ProductStatus } from "@/types";
import { cn } from "@/lib/utils";

interface StatusIconProps {
  status: ProductStatus;
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
  xl: "w-24 h-24",
};

const iconSizes = {
  sm: 20,
  md: 28,
  lg: 40,
  xl: 56,
};

export function StatusIcon({ status, size = "md", animated = true, className }: StatusIconProps) {
  const getStatusConfig = () => {
    switch (status) {
      case "safe":
        return {
          Icon: CheckCircle2,
          bgClass: "gradient-safe",
          pulseClass: "pulse-safe",
          label: "Güvenli",
        };
      case "risky":
        return {
          Icon: AlertTriangle,
          bgClass: "gradient-warning",
          pulseClass: "pulse-warning",
          label: "Riskli",
        };
      case "dangerous":
        return {
          Icon: XCircle,
          bgClass: "gradient-danger",
          pulseClass: "pulse-danger",
          label: "Tehlikeli",
        };
      default:
        return {
          Icon: HelpCircle,
          bgClass: "bg-muted",
          pulseClass: "",
          label: "Bilinmiyor",
        };
    }
  };

  const { Icon, bgClass, pulseClass, label } = getStatusConfig();

  return (
    <motion.div
      initial={animated ? { scale: 0, opacity: 0 } : false}
      animate={animated ? { scale: 1, opacity: 1 } : false}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={cn(
        "rounded-full flex items-center justify-center text-white",
        sizeClasses[size],
        bgClass,
        animated && pulseClass,
        className
      )}
      role="img"
      aria-label={label}
    >
      <Icon size={iconSizes[size]} strokeWidth={2.5} />
    </motion.div>
  );
}
