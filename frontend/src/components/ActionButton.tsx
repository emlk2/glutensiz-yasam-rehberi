import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActionButtonProps {
  icon: LucideIcon;
  label: string;
  description?: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

export function ActionButton({
  icon: Icon,
  label,
  description,
  onClick,
  variant = "primary",
  className,
}: ActionButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "w-full p-6 rounded-2xl flex flex-col items-center gap-3 transition-all duration-300",
        variant === "primary"
          ? "gradient-hero text-white shadow-elevated"
          : "bg-card text-foreground btn-neumorphic",
        className
      )}
      aria-label={label}
    >
      <div
        className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center",
          variant === "primary"
            ? "bg-white/20 backdrop-blur-sm"
            : "bg-primary-light"
        )}
      >
        <Icon
          size={32}
          className={variant === "primary" ? "text-white" : "text-primary"}
        />
      </div>
      <div className="text-center">
        <p className="font-semibold text-lg">{label}</p>
        {description && (
          <p
            className={cn(
              "text-sm mt-1",
              variant === "primary" ? "text-white/80" : "text-muted-foreground"
            )}
          >
            {description}
          </p>
        )}
      </div>
    </motion.button>
  );
}
