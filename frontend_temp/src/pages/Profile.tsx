import { motion } from "framer-motion";
import { User, Heart, Bell, HelpCircle, Shield, ChevronRight, Leaf, ExternalLink } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    icon: Heart,
    label: "Favoriler",
    description: "Kaydettiğiniz ürünler",
    color: "text-danger",
  },
  {
    icon: Bell,
    label: "Bildirimler",
    description: "Uyarı ayarları",
    color: "text-primary",
  },
  {
    icon: Shield,
    label: "Gizlilik",
    description: "Veri ve güvenlik",
    color: "text-safe",
  },
  {
    icon: HelpCircle,
    label: "Yardım",
    description: "SSS ve destek",
    color: "text-warning",
  },
];

export default function Profile() {
  const { scanHistory, favorites } = useAppStore();

  const stats = [
    { label: "Tarama", value: scanHistory.length },
    { label: "Güvenli", value: scanHistory.filter((p) => p.status === "safe").length },
    { label: "Favori", value: favorites.length },
  ];

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="bg-gradient-to-br from-primary to-primary-glow text-white">
        <div className="container py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Hoş Geldiniz</h1>
              <p className="text-white/80 text-sm">Glutensiz yaşam yolculuğunuz</p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-3 gap-4 mt-6"
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
              >
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-white/80">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      <main className="container py-6 space-y-6">
        {/* Menu Items */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card-elevated divide-y divide-border"
          >
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors"
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl bg-muted flex items-center justify-center",
                      item.color
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </motion.button>
              );
            })}
          </motion.div>
        </section>

        {/* About Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card-elevated p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Glutensiz Yaşam Rehberi</h3>
                <p className="text-sm text-muted-foreground">Versiyon 1.0.0</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Bu uygulama, çölyak hastalığı veya gluten hassasiyeti olan kişilerin
              güvenle tüketebilecekleri ürünleri kolayca bulmalarına yardımcı olmak
              için tasarlanmıştır.
            </p>

            <div className="mt-4 pt-4 border-t border-border">
              <a
                href="https://www.celiac.org"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
                Çölyak hakkında daha fazla bilgi
              </a>
            </div>
          </motion.div>
        </section>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs text-muted-foreground text-center px-4"
        >
          Bu uygulama bilgilendirme amaçlıdır. Sağlık kararları için her zaman
          doktorunuza danışın.
        </motion.p>
      </main>
    </div>
  );
}
