import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ShoppingBag, Crown, Zap, Star, Shield, ArrowLeft, Sparkles, Package } from "lucide-react";

type Currency = "PKR" | "INR";

const products = [
  {
    name: "Nimo",
    category: "Ranks",
    pricePKR: 15,
    priceINR: 9,
    originalPricePKR: null as number | null,
    description: "Entry into Flug SMP ranks. Colored name, starter kit, and exclusive Nimo perks.",
    gradient: "from-teal-400 to-cyan-600",
    glow: "rgba(20,184,166,0.2)",
    icon: Crown,
    tag: "Starter",
    tagColor: "text-teal-700 bg-teal-50 border-teal-300",
    perks: ["Colored name [Nimo]", "Nimo Kit (weekly)", "Access Nimo lounge", "5% shop discount"],
  },
  {
    name: "Mumbo",
    category: "Ranks",
    pricePKR: 30,
    priceINR: 18,
    originalPricePKR: 50 as number | null,
    description: "Everything in Nimo, plus fly in spawn, priority queue, and extra kits.",
    gradient: "from-sky-400 to-cyan-600",
    glow: "rgba(14,165,233,0.2)",
    icon: Zap,
    tag: "Popular",
    tagColor: "text-sky-700 bg-sky-50 border-sky-300",
    perks: ["All Nimo perks", "Colored name [Mumbo]", "Fly in spawn", "Priority queue", "10% shop discount"],
  },
  {
    name: "Gumbo",
    category: "Ranks",
    pricePKR: 50,
    priceINR: 30,
    originalPricePKR: 80 as number | null,
    description: "The ultimate Flug SMP rank. Custom join message, particle effects, and max perks.",
    gradient: "from-cyan-500 via-teal-400 to-cyan-600",
    glow: "rgba(6,182,212,0.2)",
    icon: Star,
    tag: "Best Value",
    tagColor: "text-cyan-700 bg-cyan-50 border-cyan-300",
    perks: ["All Mumbo perks", "Colored name [Gumbo]", "Custom join message", "Particle effects", "15% shop discount", "Monthly crate key"],
  },
  {
    name: "Flug Key",
    category: "Keys",
    pricePKR: 30,
    priceINR: 18,
    originalPricePKR: null as number | null,
    description: "Open the exclusive Flug Crate for rare loot, gems, and unique cosmetics.",
    gradient: "from-cyan-400 to-teal-600",
    glow: "rgba(6,182,212,0.2)",
    icon: Package,
    tag: "Crate Key",
    tagColor: "text-cyan-700 bg-cyan-50 border-cyan-300",
    perks: ["1x Flug Crate Key", "Rare loot pool", "Gems & cosmetics", "Stackable"],
  },
  {
    name: "Flug Key x5",
    category: "Keys",
    pricePKR: 120,
    priceINR: 72,
    originalPricePKR: 150 as number | null,
    description: "5 Flug Crate keys bundle — best value for crate openings.",
    gradient: "from-sky-300 to-teal-500",
    glow: "rgba(14,165,233,0.2)",
    icon: Sparkles,
    tag: "Bundle",
    tagColor: "text-sky-700 bg-sky-50 border-sky-300",
    perks: ["5x Flug Crate Keys", "Guaranteed rare+ drop", "Save 20% vs singles"],
  },
  {
    name: "Flug Bundle",
    category: "Bundles",
    pricePKR: 140,
    priceINR: 84,
    originalPricePKR: 200 as number | null,
    description: "Gumbo rank + 5 Flug Keys + exclusive cosmetic set. Limited edition.",
    gradient: "from-cyan-400 via-teal-400 to-cyan-600",
    glow: "rgba(6,182,212,0.25)",
    icon: Shield,
    tag: "Limited",
    tagColor: "text-teal-700 bg-teal-50 border-teal-300",
    perks: ["Gumbo Rank (lifetime)", "5x Flug Crate Keys", "Exclusive cosmetic set", "Flug badge in chat", "Discord VIP role"],
  },
];

const categories = ["All", "Ranks", "Keys", "Bundles"];
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }),
};
const currencySymbol = { PKR: "Rs.", INR: "₹" };

export default function Store() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currency, setCurrency] = useState<Currency>("PKR");

  const filtered = activeCategory === "All" ? products : products.filter(p => p.category === activeCategory);
  const price = (p: typeof products[0]) => currency === "PKR" ? p.pricePKR : p.priceINR;
  const originalPrice = (p: typeof products[0]) => currency === "PKR" ? p.originalPricePKR : (p.originalPricePKR ? Math.round(p.originalPricePKR * 0.6) : null);
  const sym = currencySymbol[currency];

  return (
    <div className="min-h-screen text-slate-900 font-sans relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div className="absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-300/20 blur-[120px]" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 9, repeat: Infinity }} />
        <motion.div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-teal-300/20 blur-[100px]" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 11, repeat: Infinity, delay: 3 }} />
      </div>

      <header className="relative border-b border-cyan-200 z-10 bg-white/70 backdrop-blur-md">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium">
              <ArrowLeft className="w-4 h-4" /> Back
            </Link>
            <div className="w-px h-4 bg-cyan-200" />
            <div className="flex items-center gap-2">
              <img src="/flug-smp-logo.png" alt="Flug SMP" className="h-7 object-contain" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <span className="text-slate-400 font-medium text-sm">Store</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-xl overflow-hidden border border-cyan-200 bg-white shadow-sm">
              {(["PKR", "INR"] as Currency[]).map((c) => (
                <button key={c} onClick={() => setCurrency(c)} className={`px-3 py-1.5 text-xs font-bold transition-all ${currency === c ? "bg-gradient-to-r from-cyan-500 to-teal-600 text-white" : "text-slate-500 hover:text-slate-900"}`}>{c}</button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-cyan-600" />
              <span className="text-sm font-semibold text-slate-600">Flug SMP Shop</span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-10">
        <motion.div className="text-center space-y-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <motion.div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-300 bg-cyan-50 text-cyan-700 text-xs font-semibold mb-2" animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity }}>
            <Sparkles className="w-3 h-3" /> Server Store — Coming Soon
          </motion.div>
          <h1 className="text-4xl font-black text-slate-900">Flug SMP Store</h1>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">Support the server and unlock exclusive perks. Prices in <span className="text-cyan-600 font-semibold">{currency}</span>.</p>
          <div className="flex items-center justify-center gap-2 flex-wrap mt-2">
            {[
              { name: "Nimo", color: "text-teal-700 bg-teal-50 border-teal-300", price: currency === "PKR" ? "Rs.15" : "₹9" },
              { name: "→", color: "", price: "" },
              { name: "Mumbo", color: "text-sky-700 bg-sky-50 border-sky-300", price: currency === "PKR" ? "Rs.30" : "₹18" },
              { name: "→", color: "", price: "" },
              { name: "Gumbo", color: "text-cyan-700 bg-cyan-50 border-cyan-300", price: currency === "PKR" ? "Rs.50" : "₹30" },
            ].map((item, i) =>
              item.name === "→" ? (
                <span key={i} className="text-slate-300 text-sm">→</span>
              ) : (
                <span key={i} className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${item.color}`}>
                  {item.name} · {item.price}
                </span>
              )
            )}
          </div>
        </motion.div>

        <motion.div className="flex flex-wrap gap-2 justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          {categories.map((cat) => (
            <motion.button key={cat} onClick={() => setActiveCategory(cat)} whileTap={{ scale: 0.95 }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? "bg-gradient-to-r from-cyan-500 to-teal-600 text-white shadow-md shadow-cyan-200" : "bg-white text-slate-500 hover:text-slate-900 hover:bg-cyan-50 border border-cyan-100 shadow-sm"}`}
            >{cat}</motion.button>
          ))}
        </motion.div>

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => {
              const Icon = product.icon;
              const p = price(product);
              const op = originalPrice(product);
              return (
                <motion.div key={product.name} layout custom={i} variants={fadeUp} initial="hidden" animate="visible" exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -6, boxShadow: `0 16px 40px ${product.glow}`, transition: { duration: 0.2 } }}
                  className="group relative rounded-2xl border border-cyan-100 bg-white shadow-sm overflow-hidden flex flex-col"
                >
                  <div className={`h-[4px] bg-gradient-to-r ${product.gradient}`} />
                  <div className="p-5 flex flex-col gap-4 flex-1">
                    <div className="flex items-start justify-between">
                      <motion.div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${product.gradient}`} whileHover={{ scale: 1.1, rotate: 8 }} transition={{ duration: 0.2 }}>
                        <Icon className="w-5 h-5 text-white" />
                      </motion.div>
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${product.tagColor}`}>{product.tag}</span>
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="text-base font-bold text-slate-900">{product.name}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{product.description}</p>
                      <ul className="space-y-1 mt-2">
                        {product.perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-2 text-xs text-slate-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 shrink-0" />
                            {perk}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2.5 mt-auto">
                      <div className="flex items-baseline gap-2">
                        <motion.span key={`${product.name}-${currency}`} className={`text-2xl font-black bg-gradient-to-r ${product.gradient} bg-clip-text text-transparent`} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                          {sym}{p}
                        </motion.span>
                        {op && <span className="text-sm text-slate-300 line-through">{sym}{op}</span>}
                        <span className="text-xs text-slate-300 ml-auto">{currency}</span>
                      </div>
                      <motion.button
                        className={`w-full py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r ${product.gradient} hover:opacity-90 transition-all duration-200 relative overflow-hidden group/btn shadow-md`}
                        style={{ boxShadow: `0 4px 16px ${product.glow}` }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <span className="absolute inset-0 bg-white/15 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                        Purchase
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="text-center py-6 rounded-2xl border border-cyan-100 bg-white/60 shadow-sm">
          <p className="text-sm text-slate-500">All purchases are final. By buying you agree to our <a href="#" className="text-cyan-600 underline underline-offset-2">Terms of Service</a>. Prices in {currency}.</p>
          <p className="text-xs text-slate-400 mt-1">Not affiliated with Mojang or Microsoft.</p>
          <p className="text-xs text-slate-300 mt-1">Contact Muzammil_Escobar on Discord for payment help.</p>
        </motion.div>
      </main>

      <footer className="relative z-10 border-t border-cyan-200 bg-white/60 backdrop-blur mt-4">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <img src="/flug-smp-logo.png" alt="Flug SMP" className="h-7 object-contain" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          <p className="text-xs text-slate-400">&copy; 2026 Flug SMP Network</p>
          <Link href="/" className="text-xs text-cyan-600 hover:text-cyan-800 transition-colors font-medium">Back to voting</Link>
        </div>
      </footer>
    </div>
  );
}
