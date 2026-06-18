import { useState, useEffect } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { Link } from "wouter";
import {
  ExternalLink, Users, Crown, Star, Zap, Search,
  Shield, Copy, Check, MessageCircle, ShoppingBag,
  BookOpen, Server, Sword, Wrench, UserPlus, Youtube
} from "lucide-react";
import { useServerStatus } from "@/hooks/useServerStatus";

const PRIMARY_IP = "flug.qzz.io";
const SECONDARY_IP = "Flug.aternos.me";
const SECONDARY_PORT = "42408";

// ── Data ──────────────────────────────────────────────────────────────

const votingSites = [
  {
    id: 1,
    name: "TopMinecraft.net",
    description: "Vote every 24 hours",
    reward: "1x Flug Key + Rs.500 In-Game",
    url: "https://topminecraft.net/vote",
    gradient: "from-cyan-400 via-teal-400 to-cyan-600",
    glowColor: "rgba(6,182,212,0.35)",
    borderGlow: "rgba(6,182,212,0.5)",
    icon: Star,
    tag: "Popular",
    tagColor: "text-cyan-300 bg-cyan-500/10 border-cyan-500/30",
    btnGradient: "from-cyan-500 to-teal-600",
  },
  {
    id: 2,
    name: "MinecraftServers.org",
    description: "Vote every 12 hours",
    reward: "2x Flug Keys + Rare Cosmetic",
    url: "https://minecraftservers.org/vote",
    gradient: "from-sky-400 via-cyan-400 to-blue-500",
    glowColor: "rgba(14,165,233,0.35)",
    borderGlow: "rgba(14,165,233,0.5)",
    icon: Zap,
    tag: "Fast Reset",
    tagColor: "text-sky-300 bg-sky-500/10 border-sky-500/30",
    btnGradient: "from-sky-500 to-blue-600",
  },
  {
    id: 3,
    name: "Planet Minecraft",
    description: "Vote once per day",
    reward: "Monthly Flug Crate Entry",
    url: "https://planetminecraft.com/vote",
    gradient: "from-cyan-300 via-white/20 to-cyan-500",
    glowColor: "rgba(34,211,238,0.35)",
    borderGlow: "rgba(34,211,238,0.5)",
    icon: Crown,
    tag: "Top Reward",
    tagColor: "text-white bg-white/10 border-white/30",
    btnGradient: "from-cyan-400 to-cyan-600",
  },
];

const portals = [
  {
    label: "Discord",
    desc: "Join our community",
    href: "https://discord.gg/tGd3Y7vz8w",
    internal: false,
    icon: MessageCircle,
    gradient: "from-indigo-500 to-blue-600",
    glow: "rgba(99,102,241,0.4)",
  },
  {
    label: "YouTube",
    desc: "Official Flug SMP channel",
    href: "https://www.youtube.com/channel/UCJarFdyTqzIs72dFwPhDVyA",
    internal: false,
    icon: Youtube,
    gradient: "from-red-500 to-rose-600",
    glow: "rgba(239,68,68,0.4)",
  },
  {
    label: "Store",
    desc: "Ranks, keys & cosmetics",
    href: "/store",
    internal: true,
    icon: ShoppingBag,
    gradient: "from-teal-500 to-cyan-600",
    glow: "rgba(20,184,166,0.4)",
  },
  {
    label: "Forums",
    desc: "Ban appeals & reports",
    href: "/forums",
    internal: true,
    icon: BookOpen,
    gradient: "from-sky-500 to-cyan-600",
    glow: "rgba(14,165,233,0.4)",
  },
  {
    label: "Staff Portal",
    desc: "Staff-only dashboard",
    href: "/staff-login",
    internal: true,
    icon: Shield,
    gradient: "from-cyan-600 to-teal-700",
    glow: "rgba(6,182,212,0.4)",
  },
  {
    label: "Server Status",
    desc: "Check if we're online",
    href: `https://mcsrvstat.us/server/${PRIMARY_IP}`,
    internal: false,
    icon: Server,
    gradient: "from-teal-400 to-cyan-600",
    glow: "rgba(20,184,166,0.4)",
  },
];

const staffMembers = [
  { name: "Muzammil_Escobar", role: "Owner", roleColor: "from-yellow-400 to-orange-500", badge: "bg-yellow-400/10 border-yellow-400/30 text-yellow-300", icon: Crown, real: true },
  { name: "Fluger", role: "Co-Owner", roleColor: "from-cyan-400 to-blue-500", badge: "bg-cyan-400/10 border-cyan-400/30 text-cyan-300", icon: Sword, real: true },
  { name: "Itz_Swiftness", role: "Admin", roleColor: "from-teal-400 to-cyan-600", badge: "bg-teal-400/10 border-teal-400/30 text-teal-300", icon: Shield, real: true },
  { name: "Pvp_Carl", role: "Moderator", roleColor: "from-sky-400 to-blue-500", badge: "bg-sky-400/10 border-sky-400/30 text-sky-300", icon: Wrench, real: true },
  { name: "SirVenn", role: "Helper", roleColor: "from-cyan-300 to-teal-500", badge: "bg-cyan-300/10 border-cyan-300/30 text-cyan-200", icon: UserPlus, real: true },
];

// ── Helpers ──────────────────────────────────────────────────────────

const rankStyle = (rank: number) => {
  if (rank === 1) return "bg-yellow-400/15 text-yellow-300";
  if (rank === 2) return "bg-slate-400/15 text-slate-300";
  if (rank === 3) return "bg-orange-500/15 text-orange-400";
  return "bg-white/5 text-white/25";
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const scrollTo = (id: string) => {
  if (id === "top") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

// ── Lightning Watermark ──────────────────────────────────────────────

function LightningWatermark() {
  const controls = useAnimation();

  useEffect(() => {
    let running = true;
    async function loop() {
      while (running) {
        await new Promise(r => setTimeout(r, 4000));
        if (!running) break;
        await controls.start({
          opacity: [0, 0.6, 0.1, 0.7, 0.05, 0.55, 0.03],
          textShadow: [
            "0 0 0px transparent",
            "0 0 40px #22d3ee, 0 0 80px #06b6d4",
            "0 0 10px #06b6d4",
            "0 0 60px #22d3ee, 0 0 120px #06b6d4",
            "0 0 5px #06b6d4",
            "0 0 30px #22d3ee",
            "0 0 0px transparent",
          ],
          transition: { duration: 1.6, ease: "easeInOut" },
        });
        await controls.start({ opacity: 0, transition: { duration: 0.5 } });
      }
    }
    loop();
    return () => { running = false; };
  }, [controls]);

  return (
    <motion.div
      animate={controls}
      initial={{ opacity: 0 }}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[35deg] text-[9vw] font-black text-cyan-400 pointer-events-none select-none whitespace-nowrap z-0"
      style={{ fontFamily: "monospace", letterSpacing: "0.1em" }}
    >
      Muzammil_Escobar
    </motion.div>
  );
}

// ── Server Status Badge ──────────────────────────────────────────────

function ServerStatusBadge({ ip }: { ip: string }) {
  const status = useServerStatus(ip);
  if (status.loading) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
        <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-pulse" />
        <span className="text-xs font-semibold text-white/40">Checking…</span>
      </div>
    );
  }
  if (status.online) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        <span className="text-xs font-semibold text-cyan-400">
          Online{status.players ? ` · ${status.players.online}/${status.players.max}` : ""}
        </span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20">
      <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
      <span className="text-xs font-semibold text-red-400">Offline</span>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────

export default function Home() {
  const [username, setUsername] = useState("");
  const [copied, setCopied] = useState(false);
  const [copiedSecondary, setCopiedSecondary] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);

  const copyIp = (text: string, secondary = false) => {
    navigator.clipboard.writeText(text).then(() => {
      if (secondary) {
        setCopiedSecondary(true);
        setTimeout(() => setCopiedSecondary(false), 2000);
      } else {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    });
  };

  const buildVoteUrl = (base: string) =>
    username.trim() ? `${base}?username=${encodeURIComponent(username.trim())}` : base;

  return (
    <div className="min-h-screen dark bg-[#050d0f] text-white font-sans relative overflow-x-hidden">

      {/* Animated bg blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full bg-cyan-600/6 blur-[160px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-teal-500/[0.06] blur-[130px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-sky-500/[0.05] blur-[110px]"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      </div>

      {/* Lightning Watermark */}
      <LightningWatermark />

      {/* ── HEADER ──────────────────────────────────────────── */}
      <header className="relative overflow-hidden border-b border-cyan-500/10 z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#071419] to-[#050d0f]" />
        {/* Animated top shimmer */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: "linear-gradient(90deg, #06b6d4, #22d3ee, #0ea5e9, #06b6d4)" }}
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-10 flex flex-col items-center text-center gap-5">

          {/* Logo + Brand */}
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Logo */}
            <motion.div
              className="relative"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 bg-cyan-400/20 blur-2xl scale-150 rounded-full" />
              <img
                src="/flug-smp-logo.png"
                alt="Flug SMP Logo"
                className="relative w-[140px] sm:w-[170px] object-contain drop-shadow-[0_0_40px_rgba(6,182,212,0.6)]"
                onLoad={() => setLogoLoaded(true)}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </motion.div>

            <div className="text-left">
              <motion.p
                className="text-white/40 text-sm tracking-widest uppercase font-medium"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              >
                Vote daily — earn exclusive rewards
              </motion.p>
              <motion.p className="text-xs mt-2 font-semibold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                <span className="text-white/30">Owner: </span>
                <span className="bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent font-bold">Muzammil_Escobar</span>
              </motion.p>
              <motion.div className="flex gap-2 mt-2 flex-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                <span className="text-[11px] px-2 py-0.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 font-semibold">Gumbo · Mumbo · Nimo</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            className="flex flex-wrap justify-center items-center gap-5"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-2 text-sm text-white/45">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Be the <span className="text-white font-semibold">first</span> to vote!</span>
            </div>
            <div className="w-px h-4 bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2 text-sm text-white/45">
              <Crown className="w-4 h-4 text-yellow-400" />
              <span>Owner: <span className="text-white font-semibold">Muzammil_Escobar</span></span>
            </div>
            <div className="w-px h-4 bg-white/10 hidden sm:block" />
            <ServerStatusBadge ip={PRIMARY_IP} />
          </motion.div>

          {/* Nav */}
          <motion.nav
            className="flex flex-wrap justify-center items-center gap-1 bg-white/[0.04] border border-cyan-500/10 rounded-full px-2 py-1 backdrop-blur"
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }}
          >
            {[
              { label: "Home", id: "top" },
              { label: "Vote", id: "vote" },
              { label: "Portals", id: "portals" },
              { label: "Staff", id: "staff" },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${link.label === "Vote" ? "bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-lg shadow-cyan-500/20" : "text-white/50 hover:text-white hover:bg-white/5"}`}
              >
                {link.label}
              </button>
            ))}
            <Link
              href="/staff-login"
              className="ml-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-cyan-500 to-teal-600 text-white hover:from-cyan-400 hover:to-teal-500 transition-all shadow-lg shadow-cyan-500/20"
            >
              Staff Portal
            </Link>
          </motion.nav>
        </div>
      </header>

      {/* ── MAIN ─────────────────────────────────────────────── */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-14 space-y-16">

        {/* Server IP Banners */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="space-y-3">
          {/* Primary IP */}
          <motion.div
            className="relative rounded-2xl overflow-hidden border border-cyan-500/20 bg-[#071419]"
            whileHover={{ scale: 1.01, borderColor: "rgba(6,182,212,0.4)" }}
            transition={{ duration: 0.2 }}
          >
            <div className="h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400" />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4">
              <div className="flex items-center gap-3">
                <motion.div
                  className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0"
                  animate={{ boxShadow: ["0 0 0px rgba(6,182,212,0)", "0 0 20px rgba(6,182,212,0.3)", "0 0 0px rgba(6,182,212,0)"] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Server className="w-5 h-5 text-cyan-400" />
                </motion.div>
                <div>
                  <p className="text-[11px] text-white/30 font-medium uppercase tracking-widest">Primary IP (Java)</p>
                  <p className="text-base font-bold text-white tracking-wide font-mono">{PRIMARY_IP}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ServerStatusBadge ip={PRIMARY_IP} />
                <motion.button
                  onClick={() => copyIp(PRIMARY_IP)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/30 text-sm font-medium text-white/70 hover:text-cyan-300 transition-all"
                  whileTap={{ scale: 0.95 }}
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-cyan-400" /> Copied!
                      </motion.span>
                    ) : (
                      <motion.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-2">
                        <Copy className="w-4 h-4" /> Copy IP
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Secondary IP */}
          <motion.div
            className="relative rounded-2xl overflow-hidden border border-teal-500/15 bg-[#071419]"
            whileHover={{ scale: 1.01, borderColor: "rgba(20,184,166,0.35)" }}
            transition={{ duration: 0.2 }}
          >
            <div className="h-[2px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400" />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0">
                  <Server className="w-5 h-5 text-teal-400" />
                </div>
                <div>
                  <p className="text-[11px] text-white/30 font-medium uppercase tracking-widest">Secondary IP (Aternos)</p>
                  <p className="text-base font-bold text-white tracking-wide font-mono">{SECONDARY_IP} <span className="text-white/40 text-sm">:{SECONDARY_PORT}</span></p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ServerStatusBadge ip={`${SECONDARY_IP}:${SECONDARY_PORT}`} />
                <motion.button
                  onClick={() => copyIp(`${SECONDARY_IP}:${SECONDARY_PORT}`, true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-teal-500/10 border border-white/10 hover:border-teal-500/30 text-sm font-medium text-white/70 hover:text-teal-300 transition-all"
                  whileTap={{ scale: 0.95 }}
                >
                  {copiedSecondary ? <Check className="w-4 h-4 text-teal-400" /> : <Copy className="w-4 h-4" />}
                  {copiedSecondary ? "Copied!" : "Copy IP"}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Username Input */}
        <motion.section variants={fadeUp} initial="hidden" animate="visible" className="flex flex-col items-center gap-3" id="vote">
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            Voting System — Coming Soon
          </motion.div>
          <p className="text-sm text-white/40 font-medium">Enter your Minecraft username — vote links will be pre-filled when live</p>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Your Minecraft username…"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/25 text-sm font-medium focus:outline-none focus:border-cyan-500/60 focus:bg-white/[0.07] transition-all duration-200"
            />
            <AnimatePresence>
              {username && (
                <motion.div
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }}
                >
                  <span className="text-[11px] font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">Ready</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Vote Cards */}
        <section>
          <motion.div className="text-center mb-8 space-y-2" variants={fadeUp} initial="hidden" animate="visible">
            <h2 className="text-2xl font-bold text-white tracking-tight">Cast Your Vote</h2>
            <p className="text-white/35 text-sm">Voting helps Flug SMP grow and earns you in-game rewards.</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 text-xs font-semibold mt-1">
              <Star className="w-3 h-3" /> Voting links live soon — register your username now!
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {votingSites.map((site, i) => {
              const Icon = site.icon;
              return (
                <motion.div
                  key={site.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ y: -8, transition: { duration: 0.2, ease: "easeOut" } }}
                  className="group relative rounded-2xl overflow-hidden border border-white/[0.06] bg-[#071419] flex flex-col"
                  style={{ willChange: "transform" }}
                >
                  <motion.div
                    className={`h-[3px] w-full bg-gradient-to-r ${site.gradient}`}
                    whileHover={{ scaleX: [1, 1.05, 1] }}
                  />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: `inset 0 0 60px ${site.glowColor}` }} />
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ border: `1px solid ${site.borderGlow}` }} />

                  <div className="p-6 flex flex-col gap-5 flex-1 relative z-10">
                    <div className="flex items-start justify-between">
                      <motion.div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${site.gradient}`}
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </motion.div>
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${site.tagColor}`}>{site.tag}</span>
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <h3 className="text-base font-bold text-white">{site.name}</h3>
                      <p className="text-xs text-white/35 font-medium">{site.description}</p>
                      <div className={`inline-flex items-center gap-1.5 mt-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-gradient-to-r ${site.gradient} text-white/90`}>
                        <Crown className="w-3 h-3" />
                        {site.reward}
                      </div>
                    </div>
                    <a
                      href={buildVoteUrl(site.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r ${site.btnGradient} hover:opacity-90 active:scale-[0.98] transition-all duration-200 relative overflow-hidden group/btn`}
                      style={{ boxShadow: `0 4px 20px ${site.glowColor}` }}
                    >
                      <motion.span
                        className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 skew-x-12"
                      />
                      VOTE NOW <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Leaderboard + Recent */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Top Voters — Reset */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-2xl border border-white/[0.06] bg-[#071419] overflow-hidden">
            <div className="h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400" />
            <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
              <Crown className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">Top Voters</h3>
              <span className="ml-auto text-[11px] text-white/25 font-medium">All Time</span>
            </div>
            <ul className="divide-y divide-white/[0.04]">
              {[1, 2, 3, 4, 5].map((rank) => (
                <li key={rank} className="flex items-center gap-3 px-5 py-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${rankStyle(rank)}`}>{rank}</span>
                  <div className="w-6 h-6 rounded shrink-0 bg-white/5 border border-white/10 flex items-center justify-center">
                    <span className="text-white/20 text-[8px]">?</span>
                  </div>
                  <span className="text-sm font-medium flex-1 truncate text-white/20 italic">—</span>
                  <span className="text-sm font-bold shrink-0 text-white/15">—</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Recent Voters */}
          <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-2xl border border-white/[0.06] bg-[#071419] overflow-hidden">
            <div className="h-[2px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400" />
            <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
              <Zap className="w-4 h-4 text-teal-400" />
              <h3 className="text-sm font-bold text-white">Recent Voters</h3>
              <span className="ml-auto flex items-center gap-1.5 text-[11px] text-white/25 font-medium">
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                Live
              </span>
            </div>
            <div className="px-5 py-8 flex flex-col items-center gap-3 text-center">
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Star className="w-8 h-8 text-cyan-400/40 mx-auto" />
              </motion.div>
              <p className="text-sm text-white/30 italic">No votes yet</p>
              <p className="text-xs text-white/20">Be the first to vote for Flug SMP!</p>
            </div>
          </motion.div>
        </section>

        {/* Portals */}
        <section id="portals">
          <motion.div className="text-center mb-8 space-y-1" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-white tracking-tight">Quick Portals</h2>
            <p className="text-white/35 text-sm">Everything you need in one place.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {portals.map((portal, i) => {
              const Icon = portal.icon;
              const inner = (
                <>
                  <motion.div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${portal.gradient} shadow-lg mb-3`}
                    style={{ boxShadow: `0 4px 20px ${portal.glow}` }}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <p className="text-sm font-bold text-white">{portal.label}</p>
                  <p className="text-[11px] text-white/35 mt-0.5">{portal.desc}</p>
                </>
              );
              return (
                <motion.div
                  key={portal.label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -5, transition: { duration: 0.15 } }}
                >
                  {portal.internal ? (
                    <Link href={portal.href} className="flex flex-col items-center text-center p-5 rounded-2xl border border-white/[0.06] bg-[#071419] hover:border-cyan-500/25 hover:bg-[#0a1e23] transition-all group h-full">
                      {inner}
                    </Link>
                  ) : (
                    <a href={portal.href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center p-5 rounded-2xl border border-white/[0.06] bg-[#071419] hover:border-cyan-500/25 hover:bg-[#0a1e23] transition-all group h-full">
                      {inner}
                    </a>
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Staff */}
        <section id="staff">
          <motion.div className="text-center mb-8 space-y-1" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-white tracking-tight">Staff Team</h2>
            <p className="text-white/35 text-sm">The people keeping Flug SMP running.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {staffMembers.map((member, i) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={member.name}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -4, transition: { duration: 0.15 } }}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.06] bg-[#071419] hover:border-cyan-500/20 transition-all"
                >
                  <div className="relative shrink-0">
                    <img
                      src={`https://crafatar.com/avatars/${member.name}?overlay&size=40`}
                      alt={member.name}
                      className="w-10 h-10 rounded-xl"
                      onError={(e) => { e.currentTarget.src = `https://minotar.net/avatar/${member.name}/40`; }}
                    />
                    <motion.div
                      className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center bg-gradient-to-br ${member.roleColor} shadow-lg`}
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    >
                      <Icon className="w-2.5 h-2.5 text-white" />
                    </motion.div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate">{member.name}</p>
                    <span className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full border mt-0.5 ${member.badge}`}>{member.role}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-cyan-500/10 mt-4">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <img src="/flug-smp-logo.png" alt="Flug SMP" className="h-8 object-contain" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          <p className="text-xs text-white/20">&copy; 2026 Flug SMP Network · Owner: Muzammil_Escobar</p>
          <div className="flex items-center gap-4">
            <a href="https://discord.gg/tGd3Y7vz8w" target="_blank" rel="noopener noreferrer" className="text-xs text-cyan-400/50 hover:text-cyan-400 transition-colors">Discord ↗</a>
            <a href="https://www.youtube.com/channel/UCJarFdyTqzIs72dFwPhDVyA" target="_blank" rel="noopener noreferrer" className="text-xs text-red-400/50 hover:text-red-400 transition-colors">YouTube ↗</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
