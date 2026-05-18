import { motion } from "framer-motion";
import { Link } from "wouter";
import { ShoppingBag, Crown, Zap, Star, Shield, ArrowLeft, ExternalLink, Sparkles, Package } from "lucide-react";

const categories = [
  { label: "All", active: true },
  { label: "Ranks" },
  { label: "Keys" },
  { label: "Cosmetics" },
  { label: "Bundles" },
];

const products = [
  {
    name: "VIP Rank",
    category: "Ranks",
    price: "$4.99",
    originalPrice: null,
    description: "Access to VIP-only areas, colored name tag, and exclusive VIP kit.",
    gradient: "from-blue-500 to-violet-600",
    glow: "rgba(99,102,241,0.3)",
    icon: Crown,
    tag: "Starter",
    tagColor: "text-blue-300 bg-blue-500/10 border-blue-500/30",
    perks: ["Colored name [VIP]", "VIP Kit (weekly)", "Access VIP lounge", "5% shop discount"],
  },
  {
    name: "MVP Rank",
    category: "Ranks",
    price: "$9.99",
    originalPrice: "$14.99",
    description: "Everything in VIP, plus MVP kit, fly in spawn, and priority queue.",
    gradient: "from-cyan-400 to-blue-600",
    glow: "rgba(34,211,238,0.3)",
    icon: Zap,
    tag: "Popular",
    tagColor: "text-cyan-300 bg-cyan-500/10 border-cyan-500/30",
    perks: ["All VIP perks", "Colored name [MVP]", "Fly in spawn", "Priority queue", "10% shop discount"],
  },
  {
    name: "ELITE Rank",
    category: "Ranks",
    price: "$19.99",
    originalPrice: "$29.99",
    description: "The ultimate rank. Custom join message, particle effects, and max perks.",
    gradient: "from-yellow-400 to-orange-500",
    glow: "rgba(251,191,36,0.3)",
    icon: Star,
    tag: "Best Value",
    tagColor: "text-yellow-300 bg-yellow-500/10 border-yellow-500/30",
    perks: ["All MVP perks", "Colored name [ELITE]", "Custom join message", "Particle effects", "15% shop discount", "Monthly crate key"],
  },
  {
    name: "Vote Key x5",
    category: "Keys",
    price: "$2.99",
    originalPrice: null,
    description: "5 Vote Crate keys. Open for a chance at rare loot, gems, and cosmetics.",
    gradient: "from-emerald-400 to-teal-600",
    glow: "rgba(16,185,129,0.3)",
    icon: Package,
    tag: "Keys",
    tagColor: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30",
    perks: ["5x Vote Crate Keys", "Random rare loot", "Stackable"],
  },
  {
    name: "Rare Key x3",
    category: "Keys",
    price: "$5.99",
    originalPrice: null,
    description: "3 Rare Crate keys with guaranteed rare+ drop including gems and gear.",
    gradient: "from-violet-400 to-purple-600",
    glow: "rgba(139,92,246,0.3)",
    icon: Sparkles,
    tag: "Rare",
    tagColor: "text-violet-300 bg-violet-500/10 border-violet-500/30",
    perks: ["3x Rare Crate Keys", "Guaranteed rare+ drop", "Gems & enchanted gear"],
  },
  {
    name: "Founder Bundle",
    category: "Bundles",
    price: "$24.99",
    originalPrice: "$49.99",
    description: "ELITE rank + 10 Rare Keys + custom cosmetic set. Limited edition.",
    gradient: "from-rose-500 via-pink-500 to-orange-400",
    glow: "rgba(244,63,94,0.3)",
    icon: Shield,
    tag: "Limited",
    tagColor: "text-rose-300 bg-rose-500/10 border-rose-500/30",
    perks: ["ELITE Rank (lifetime)", "10x Rare Crate Keys", "Exclusive cosmetic set", "Founder badge in chat", "Discord VIP role"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08, ease: "easeOut" } }),
};

export default function Store() {
  return (
    <div className="min-h-screen dark bg-[#070b14] text-white font-sans relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-600/8 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/8 blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative border-b border-white/[0.06] z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1224] to-[#070b14]" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-1.5 text-white/40 hover:text-white transition-colors text-sm" data-testid="link-back-home">
              <ArrowLeft className="w-4 h-4" /> Back
            </Link>
            <div className="w-px h-4 bg-white/10" />
            <span className="text-lg font-black">
              <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">Esco</span>
              <span className="text-white">MC</span>
              <span className="text-white/30 font-medium text-sm ml-2">Store</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-semibold text-white/60">EscoMC Shop</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-10">
        {/* Hero */}
        <motion.div
          className="text-center space-y-3"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3 h-3" /> Server Store — Coming Soon
          </div>
          <h1 className="text-4xl font-black text-white">EscoMC Store</h1>
          <p className="text-white/40 max-w-lg mx-auto text-sm">Support the server and unlock exclusive perks, ranks, and cosmetics. All purchases help keep EscoMC running.</p>
        </motion.div>

        {/* Category pills */}
        <motion.div
          className="flex flex-wrap gap-2 justify-center"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat.label}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${cat.active ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white" : "bg-white/[0.04] text-white/40 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]"}`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, i) => {
            const Icon = product.icon;
            return (
              <motion.div
                key={product.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group relative rounded-2xl border border-white/[0.06] bg-[#0e1220] overflow-hidden flex flex-col"
                style={{ willChange: "transform" }}
                data-testid={`card-product-${i}`}
              >
                <div className={`h-[3px] bg-gradient-to-r ${product.gradient}`} />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: `inset 0 0 50px ${product.glow}` }} />

                <div className="p-5 flex flex-col gap-4 flex-1 relative z-10">
                  <div className="flex items-start justify-between">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${product.gradient}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${product.tagColor}`}>{product.tag}</span>
                  </div>

                  <div className="flex-1 space-y-2">
                    <h3 className="text-base font-bold text-white">{product.name}</h3>
                    <p className="text-xs text-white/40 leading-relaxed">{product.description}</p>
                    <ul className="space-y-1 mt-2">
                      {product.perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-2 text-xs text-white/55">
                          <span className={`w-1 h-1 rounded-full bg-gradient-to-br ${product.gradient} shrink-0`} style={{ width: 5, height: 5 }} />
                          {perk}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5 mt-auto">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-2xl font-black bg-gradient-to-r ${product.gradient} bg-clip-text text-transparent`}>{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-white/25 line-through">{product.originalPrice}</span>
                      )}
                    </div>
                    <button
                      className={`w-full py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r ${product.gradient} hover:opacity-90 hover:scale-[1.02] transition-all duration-200`}
                      style={{ boxShadow: `0 4px 16px ${product.glow}` }}
                      data-testid={`button-buy-${i}`}
                    >
                      Purchase
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Note */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible"
          className="text-center py-6 rounded-2xl border border-white/[0.05] bg-white/[0.02]"
        >
          <p className="text-sm text-white/30">All purchases are final. By buying you agree to our <a href="#" className="text-white/50 underline underline-offset-2">Terms of Service</a>. Prices in USD.</p>
          <p className="text-xs text-white/20 mt-1">Not affiliated with Mojang or Microsoft.</p>
        </motion.div>
      </main>

      <footer className="relative z-10 border-t border-white/[0.05] mt-4">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <span className="text-sm font-black">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Esco</span>
            <span className="text-white">MC</span>
          </span>
          <p className="text-xs text-white/20">&copy; 2026 EscoMC Network</p>
          <Link href="/" className="text-xs text-white/25 hover:text-white/50 transition-colors">Back to voting</Link>
        </div>
      </footer>
    </div>
  );
}
