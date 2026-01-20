import { motion } from "framer-motion";
import { DailyTip } from "@/types";
import { Lightbulb } from "lucide-react";

interface DailyTipCardProps {
  tip: DailyTip;
}

export function DailyTipCard({ tip }: DailyTipCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card-elevated p-5 relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary-light rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" />
      
      <div className="relative flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center flex-shrink-0">
          <span className="text-2xl" role="img" aria-hidden="true">
            {tip.emoji}
          </span>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Lightbulb className="w-4 h-4 text-primary" />
            <h3 className="font-semibold text-foreground">{tip.title}</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {tip.content}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
