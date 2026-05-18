import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ExternalLink, Users, Crown, Star, Zap, Search,
  Shield, Copy, Check, MessageCircle, ShoppingBag,
  Globe, BookOpen, Server, ChevronRight, Sword, Wrench, UserPlus
} from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────

const votingSites = [
  {
    id: 1,
    name: "TopMinecraft.net",
    description: "Vote every 24 hours",
    reward: "1x Vote Key + $1,000 In-Game",
    url: "https://staffs.vote/site1",
    gradient: "from-blue-500 via-violet-500 to-purple-600",
    glowColor: "rgba(139,92,246,0.35)",
    borderGlow: "rgba(139,92,246,0.5)",
    icon: Star,
    tag: "Popular",
    tagColor: "text-violet-300 bg-violet-500/10 border-violet-500/30",
    btnGradient: "from-blue-500 via-violet-500 to-purple-600",
  },
  {
    id: 2,
    name: "MinecraftServers.org",
    description: "Vote every 12 hours",
    reward: "2x Vote Keys + Rare Cosmetic",
    url: "https://staffs.vote/site2",
    gradient: "from-cyan-400 via-teal-400 to-emerald-500",
    glowColor: "rgba(20,184,166,0.35)",
    borderGlow: "rgba(20,184,166,0.5)",
    icon: Zap,
    tag: "Fast Reset",
    tagColor: "text-teal-300 bg-teal-500/10 border-teal-500/30",
    btnGradient: "from-cyan-400 via-teal-400 to-emerald-500",
  },
  {
    id: 3,
    name: "Planet Minecraft",
    description: "Vote once per day",
    reward: "Monthly Reward Crate Entry",
    url: "https://staffs.vote/site3",
    gradient: "from-rose-500 via-pink-500 to-orange-400",
    glowColor: "rgba(244,63,94,0.35)",
    borderGlow: "rgba(244,63,94,0.5)",
    icon: Crown,
    tag: "Top Reward",
    tagColor: "text-pink-300 bg-pink-500/10 border-pink-500/30",
    btnGradient: "from-rose-500 via-pink-500 to-orange-400",
  },
];

const portals = [
  {
    label: "Discord",
    desc: "Join our community server",
    href: "https://discord.gg/escomc",
    internal: false,
    icon: MessageCircle,
    gradient: "from-indigo-500 to-blue-600",
    glow: "rgba(99,102,241,0.3)",
  },
  {
    label: "Store",
    desc: "Ranks, keys & cosmetics",
    href: "/store",
    internal: true,
    icon: ShoppingBag,
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.3)",
  },
  {
    label: "Website",
    desc: "News, updates & more",
    href: "https://escomc.net",
    internal: false,
    icon: Globe,
    gradient: "from-blue-500 to-cyan-600",
    glow: "rgba(59,130,246,0.3)",
  },
  {
    label: "Forums",
    desc: "Ban appeals & reports",
    href: "/forums",
    internal: true,
    icon: BookOpen,
    gradient: "from-amber-500 to-orange-600",
    glow: "rgba(245,158,11,0.3)",
  },
  {
    label: "Staff Portal",
    desc: "Staff-only dashboard",
    href: "/staff-login",
    internal: true,
    icon: Shield,
    gradient: "from-violet-500 to-purple-700",
    glow: "rgba(139,92,246,0.3)",
  },
  {
    label: "Server Status",
    desc: "Check if we're online",
    href: "https://mcsrvstat.us/server/play.escomc.net",
    internal: false,
    icon: Server,
    gradient: "from-rose-500 to-pink-700",
    glow: "rgba(244,63,94,0.3)",
  },
];

const staffMembers = [
  { name: "Muzammil_Escobar", role: "Founder", roleColor: "from-yellow-400 to-orange-500", badge: "bg-yellow-400/10 border-yellow-400/30 text-yellow-300", icon: Crown, real: true },
  { name: "Recruiting…", role: "Co-Owner", roleColor: "from-rose-400 to-pink-600", badge: "bg-rose-400/10 border-rose-400/30 text-rose-300", icon: Sword, real: false },
  { name: "Recruiting…", role: "Admin", roleColor: "from-violet-400 to-purple-600", badge: "bg-violet-400/10 border-violet-400/30 text-violet-300", icon: Shield, real: false },
  { name: "Recruiting…", role: "Moderator", roleColor: "from-cyan-400 to-blue-600", badge: "bg-cyan-400/10 border-cyan-400/30 text-cyan-300", icon: Wrench, real: false },
  { name: "Recruiting…", role: "Moderator", roleColor: "from-cyan-400 to-blue-600", badge: "bg-cyan-400/10 border-cyan-400/30 text-cyan-300", icon: Wrench, real: false },
  { name: "Recruiting…", role: "Helper", roleColor: "from-green-400 to-emerald-600", badge: "bg-green-400/10 border-green-400/30 text-green-300", icon: UserPlus, real: false },
];

const topVoters = [
  { rank: 1, name: "Muzammil_Escobar", votes: 1, real: true },
  { rank: 2, name: "—", votes: 0, real: false },
  { rank: 3, name: "—", votes: 0, real: false },
  { rank: 4, name: "—", votes: 0, real: false },
  { rank: 5, name: "—", votes: 0, real: false },
];

const recentVoters = [
  { name: "Muzammil_Escobar", site: "TopMinecraft.net", time: "Just now", real: true },
  { name: "Be the first to vote!", site: "", time: "", real: false },
];

// ── Helpers ──────────────────────────────────────────────────────────

const rankStyle = (rank: number) => {
  if (rank === 1) return "bg-yellow-400/15 text-yellow-300";
  if (rank === 2) return "bg-slate-400/15 text-slate-300";
  if (rank === 3) return "bg-orange-500/15 text-orange-400";
  return "bg-white/5 text-white/25";
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

const scrollTo = (id: string) => {
  if (id === "top") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

// ── Component ────────────────────────────────────────────────────────

export default function Home() {
  const [username, setUsername] = useState("");
  const [copied, setCopied] = useState(false);

  const serverIp = "play.escomc.net";

  const copyIp = () => {
    navigator.clipboard.writeText(serverIp).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const buildVoteUrl = (base: string) =>
    username.trim() ? `${base}?username=${encodeURIComponent(username.trim())}` : base;

  return (
    <div className="min-h-screen dark bg-[#070b14] text-white font-sans relative overflow-x-hidden">

      {/* Animated bg blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[120px] animate-pulse-slow" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/[0.08] blur-[100px] animate-pulse-slow2" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-rose-500/[0.08] blur-[90px] animate-pulse-slow" />
      </div>

      {/* Watermark */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[35deg] text-[10vw] font-black text-white opacity-[0.018] pointer-events-none select-none whitespace-nowrap z-0">
        Muzammil_Escobar
      </div>

      {/* ── HEADER ──────────────────────────────────────────── */}
      <header className="relative overflow-hidden border-b border-white/[0.06] z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1224] to-[#070b14]" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-violet-500 via-pink-500 via-orange-400 to-cyan-400 animate-shimmer" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-10 flex flex-col items-center text-center gap-5">
          {/* Skin + Brand */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <motion.div
              className="relative w-[90px] h-[180px] shrink-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/25 to-orange-500/15 blur-2xl scale-150 rounded-full" />
              <img
                src="https://visage.surgeplay.com/full/256/NotMoonXD"
                alt="EscoMC character"
                className="relative w-full h-full object-contain drop-shadow-[0_0_28px_rgba(251,191,36,0.4)] animate-float"
                onError={(e) => { e.currentTarget.src = "https://crafatar.com/renders/body/MHF_Steve?overlay&scale=8"; }}
                data-testid="img-3d-skin"
              />
            </motion.div>

            <div className="text-left">
              <motion.h1
                className="text-5xl sm:text-6xl font-black tracking-tight leading-none"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-shift">Esco</span>
                <span className="text-white">MC</span>
              </motion.h1>
              <motion.p className="text-white/40 text-sm mt-1 tracking-widest uppercase font-medium" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                Vote daily — earn exclusive rewards
              </motion.p>
              <motion.p className="text-xs mt-2 font-semibold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <span className="text-white/30">Founder: </span>
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Muzammil_Escobar</span>
              </motion.p>
            </div>
          </div>

          {/* Stats */}
          <motion.div className="flex flex-wrap justify-center items-center gap-5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <div className="flex items-center gap-2 text-sm text-white/45">
              <Users className="w-4 h-4 text-blue-400" />
              <span><span className="text-white font-semibold">1</span> vote so far</span>
            </div>
            <div className="w-px h-4 bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2 text-sm text-white/45">
              <Crown className="w-4 h-4 text-yellow-400" />
              <span>Founder: <span className="text-white font-semibold">Muzammil_Escobar</span></span>
            </div>
            <div className="w-px h-4 bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2 text-sm text-white/45">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              <span className="text-yellow-400 font-semibold">Coming Soon</span>
            </div>
          </motion.div>

          {/* Nav */}
          <motion.nav className="flex flex-wrap justify-center items-center gap-1 bg-white/[0.04] border border-white/[0.06] rounded-full px-2 py-1 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
            {[
              { label: "Home", id: "top" },
              { label: "Vote", id: "vote" },
              { label: "Portals", id: "portals" },
              { label: "Staff", id: "staff" },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${link.label === "Vote" ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-violet-500/20" : "text-white/50 hover:text-white hover:bg-white/5"}`}
                data-testid={`link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="https://staffs.vote"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-rose-500 to-orange-500 text-white hover:from-rose-400 hover:to-orange-400 transition-all shadow-lg shadow-rose-500/20"
              data-testid="link-staff-portal"
            >
              Staff Portal
            </a>
          </motion.nav>
        </div>
      </header>

      {/* ── MAIN ─────────────────────────────────────────────── */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-14 space-y-16">

        {/* Server IP Banner */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible"
          className="relative rounded-2xl overflow-hidden border border-white/[0.06] bg-[#0e1220]"
        >
          <div className="h-[2px] bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0">
                <Server className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-[11px] text-white/30 font-medium uppercase tracking-widest">Server IP</p>
                <p className="text-base font-bold text-white tracking-wide font-mono">{serverIp}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                <span className="text-xs font-semibold text-yellow-400">Coming Soon</span>
              </div>
              <button
                onClick={copyIp}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-white/70 hover:text-white transition-all"
                data-testid="button-copy-ip"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy IP"}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Username Input */}
        <motion.section
          variants={fadeUp} initial="hidden" animate="visible"
          className="flex flex-col items-center gap-3"
          id="vote"
        >
          <p className="text-sm text-white/40 font-medium">Enter your Minecraft username — all vote links will be pre-filled</p>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Your Minecraft username…"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/25 text-sm font-medium focus:outline-none focus:border-violet-500/60 focus:bg-white/[0.07] transition-all duration-200"
              data-testid="input-username"
            />
            {username && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <span className="text-[11px] font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full">Ready</span>
              </div>
            )}
          </div>
        </motion.section>

        {/* Vote Cards */}
        <section>
          <motion.div className="text-center mb-8 space-y-1" variants={fadeUp} initial="hidden" animate="visible">
            <h2 className="text-2xl font-bold text-white tracking-tight">Cast Your Vote</h2>
            <p className="text-white/35 text-sm">Voting helps EscoMC grow and earns you in-game rewards.</p>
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
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="group relative rounded-2xl overflow-hidden border border-white/[0.06] bg-[#0e1220] flex flex-col"
                  style={{ willChange: "transform", transform: "translateZ(0)" }}
                  data-testid={`card-vote-${i}`}
                >
                  <div className={`h-[3px] w-full bg-gradient-to-r ${site.gradient}`} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: `inset 0 0 50px ${site.glowColor}` }} />
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ border: `1px solid ${site.borderGlow}` }} />

                  <div className="p-6 flex flex-col gap-5 flex-1 relative z-10">
                    <div className="flex items-start justify-between">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${site.gradient}`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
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
                      className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r ${site.btnGradient} hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200`}
                      style={{ boxShadow: `0 4px 20px ${site.glowColor}` }}
                      data-testid={`button-vote-${i}`}
                    >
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
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-2xl border border-white/[0.06] bg-[#0e1220] overflow-hidden">
            <div className="h-[2px] bg-gradient-to-r from-yellow-400 via-orange-400 to-rose-400" />
            <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
              <Crown className="w-4 h-4 text-yellow-400" />
              <h3 className="text-sm font-bold text-white">Top Voters</h3>
              <span className="ml-auto text-[11px] text-white/25 font-medium">All Time</span>
            </div>
            <ul className="divide-y divide-white/[0.04]">
              {topVoters.map((voter) => (
                <li key={voter.rank} className="flex items-center gap-3 px-5 py-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${rankStyle(voter.rank)}`}>{voter.rank}</span>
                  {voter.real ? (
                    <img src={`https://crafatar.com/avatars/${voter.name}?overlay&size=24`} alt={voter.name} className="w-6 h-6 rounded shrink-0" onError={(e) => { e.currentTarget.src = `https://minotar.net/avatar/${voter.name}/24`; }} />
                  ) : (
                    <div className="w-6 h-6 rounded shrink-0 bg-white/5 border border-white/10 flex items-center justify-center">
                      <span className="text-white/20 text-[8px]">?</span>
                    </div>
                  )}
                  <span className={`text-sm font-medium flex-1 truncate ${voter.real ? "text-white/75" : "text-white/20 italic"}`}>{voter.name}</span>
                  <span className={`text-sm font-bold shrink-0 ${voter.real ? "bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent" : "text-white/15"}`}>
                    {voter.votes > 0 ? voter.votes : "—"}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-2xl border border-white/[0.06] bg-[#0e1220] overflow-hidden">
            <div className="h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400" />
            <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">Recent Voters</h3>
              <span className="ml-auto flex items-center gap-1.5 text-[11px] text-white/25 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                Live
              </span>
            </div>
            <ul className="divide-y divide-white/[0.04]">
              {recentVoters.map((voter, i) => (
                <li key={i} className="flex items-center gap-3 px-5 py-4">
                  {voter.real ? (
                    <img src={`https://crafatar.com/avatars/${voter.name}?overlay&size=24`} alt={voter.name} className="w-6 h-6 rounded shrink-0" onError={(e) => { e.currentTarget.src = `https://minotar.net/avatar/${voter.name}/24`; }} />
                  ) : (
                    <div className="w-6 h-6 rounded shrink-0 bg-white/5 border border-dashed border-white/10 flex items-center justify-center">
                      <Star className="w-3 h-3 text-white/15" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${voter.real ? "text-white/75" : "text-white/25 italic"}`}>{voter.name}</p>
                    {voter.site && <p className="text-[11px] text-white/25 truncate">{voter.site}</p>}
                  </div>
                  {voter.time && <span className="text-[11px] text-white/20 shrink-0">{voter.time}</span>}
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        {/* ── PORTALS ─────────────────────────────────────────── */}
        <section id="portals">
          <motion.div className="text-center mb-8 space-y-1" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-white tracking-tight">Quick Portals</h2>
            <p className="text-white/35 text-sm">Everything you need in one place.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {portals.map((portal, i) => {
              const Icon = portal.icon;
              const inner = (
                <>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" style={{ background: `radial-gradient(ellipse at top left, ${portal.glow}, transparent 70%)` }} />
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${portal.gradient} shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white">{portal.label}</p>
                    <p className="text-xs text-white/35 mt-0.5">{portal.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/50 group-hover:translate-x-1 transition-all duration-200" />
                </>
              );
              const sharedClass = "group relative rounded-2xl border border-white/[0.06] bg-[#0e1220] p-5 flex flex-col gap-3 overflow-hidden hover:border-white/[0.12] transition-all duration-200";
              const testId = `link-portal-${portal.label.toLowerCase().replace(" ", "-")}`;
              return portal.internal ? (
                <motion.div
                  key={portal.label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  style={{ willChange: "transform" }}
                >
                  <Link href={portal.href} className={sharedClass} data-testid={testId}>
                    {inner}
                  </Link>
                </motion.div>
              ) : (
                <motion.a
                  key={portal.label}
                  href={portal.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={sharedClass}
                  style={{ willChange: "transform" }}
                  data-testid={testId}
                >
                  {inner}
                </motion.a>
              );
            })}
          </div>
        </section>

        {/* ── STAFF TEAM ───────────────────────────────────────── */}
        <section id="staff">
          <motion.div className="text-center mb-8 space-y-1" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-white tracking-tight">Meet the Staff</h2>
            <p className="text-white/35 text-sm">EscoMC is just getting started — more staff coming soon.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {staffMembers.map((member, i) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={`${member.name}-${i}`}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`group relative rounded-2xl border bg-[#0e1220] p-5 flex flex-col items-center text-center gap-3 overflow-hidden ${member.real ? "border-yellow-500/20" : "border-white/[0.04] border-dashed"}`}
                  data-testid={`card-staff-${i}`}
                >
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${member.roleColor}`} />

                  {/* Avatar */}
                  <div className="relative">
                    {member.real ? (
                      <>
                        <div className={`absolute inset-0 rounded-full blur-md opacity-50 bg-gradient-to-br ${member.roleColor}`} />
                        <img
                          src={`https://crafatar.com/avatars/${member.name}?overlay&size=64`}
                          alt={member.name}
                          className="relative w-14 h-14 rounded-xl border-2 border-white/10"
                          onError={(e) => { e.currentTarget.src = `https://minotar.net/avatar/${member.name}/64`; }}
                        />
                      </>
                    ) : (
                      <div className="w-14 h-14 rounded-xl border-2 border-dashed border-white/10 bg-white/[0.03] flex items-center justify-center">
                        <UserPlus className="w-6 h-6 text-white/15" />
                      </div>
                    )}
                  </div>

                  {/* Name + role */}
                  <div className="space-y-1.5">
                    <p className={`text-sm font-bold truncate max-w-full ${member.real ? "text-white" : "text-white/25 italic"}`}>{member.name}</p>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${member.badge}`}>
                      <Icon className="w-3 h-3" />
                      {member.role}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Staff CTA */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="mt-6 relative rounded-2xl overflow-hidden border border-violet-500/20"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-violet-950/80 via-[#0e1220]/90 to-[#070b14]/95" />
            <div className="absolute left-0 inset-y-0 w-[3px] bg-gradient-to-b from-violet-400 via-pink-500 to-orange-400" />
            <div className="relative px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold text-violet-400 uppercase tracking-widest mb-1">Staff Access</p>
                <h3 className="text-lg font-bold text-white">Are you a Staff Member?</h3>
                <p className="text-sm text-white/35 mt-0.5">Access the internal EscoMC staff dashboard via staffs.vote</p>
              </div>
              <a
                href="https://staffs.vote"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 transition-all shadow-lg shadow-violet-500/20"
                data-testid="button-staff-login"
              >
                Staff Login <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </section>

        {/* Server Info Row */}
        <motion.section
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            { label: "Game Mode", value: "Survival SMP", icon: Sword, color: "text-blue-400" },
            { label: "Version", value: "Java 1.20+", icon: Server, color: "text-violet-400" },
            { label: "Status", value: "Launching Soon", icon: Globe, color: "text-yellow-400" },
          ].map((info, i) => {
            const Icon = info.icon;
            return (
              <div key={i} className="rounded-2xl border border-white/[0.06] bg-[#0e1220] px-5 py-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  <Icon className={`w-5 h-5 ${info.color}`} />
                </div>
                <div>
                  <p className="text-[11px] text-white/30 uppercase tracking-widest font-medium">{info.label}</p>
                  <p className="text-sm font-bold text-white mt-0.5">{info.value}</p>
                </div>
              </div>
            );
          })}
        </motion.section>

      </main>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-white/[0.05] mt-4">
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-10">
            <div>
              <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-3">Server</p>
              <ul className="space-y-2">
                {[
                  { label: "Vote", action: () => scrollTo("vote") },
                  { label: "Portals", action: () => scrollTo("portals") },
                  { label: "Staff", action: () => scrollTo("staff") },
                  { label: "Back to Top", action: () => scrollTo("top") },
                ].map((l) => (
                  <li key={l.label}><button onClick={l.action} className="text-sm text-white/40 hover:text-white transition-colors cursor-pointer">{l.label}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-3">Community</p>
              <ul className="space-y-2">
                {[
                  { label: "Discord", href: "https://discord.gg/escomc" },
                  { label: "Forums", href: "https://forums.escomc.net" },
                  { label: "Store", href: "https://store.escomc.net" },
                  { label: "Website", href: "https://escomc.net" },
                ].map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/40 hover:text-white transition-colors inline-flex items-center gap-1">
                      {l.label} <ExternalLink className="w-3 h-3 opacity-50" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-3">Staff</p>
              <ul className="space-y-2">
                {[
                  { label: "Staff Portal", href: "https://staffs.vote" },
                  { label: "Apply for Staff", href: "https://staffs.vote/apply" },
                  { label: "Report a Player", href: "https://staffs.vote/report" },
                  { label: "Ban Appeal", href: "https://staffs.vote/appeal" },
                ].map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/40 hover:text-white transition-colors inline-flex items-center gap-1">
                      {l.label} <ExternalLink className="w-3 h-3 opacity-50" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-3">Legal</p>
              <ul className="space-y-2">
                {[
                  { label: "Rules", href: "https://staffs.vote/rules" },
                  { label: "Privacy Policy", href: "https://staffs.vote/privacy" },
                  { label: "Terms of Service", href: "https://staffs.vote/tos" },
                ].map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/40 hover:text-white transition-colors inline-flex items-center gap-1">
                      {l.label} <ExternalLink className="w-3 h-3 opacity-50" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/[0.05] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <span className="text-lg font-black">
                <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">Esco</span>
                <span className="text-white">MC</span>
              </span>
              <p className="text-[11px] text-white/20 mt-0.5">
                Founder: <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent font-semibold">Muzammil_Escobar</span>
              </p>
            </div>
            <p className="text-xs text-white/20 text-center">
              &copy; 2026 EscoMC Network &mdash; Not an official Minecraft product. Not affiliated with Mojang or Microsoft.
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes shimmer { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes gradient-shift { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes pulse-slow { 0%, 100% { opacity: 0.6; transform: scale(1); } 50% { opacity: 1; transform: scale(1.08); } }
        @keyframes pulse-slow2 { 0%, 100% { opacity: 0.4; transform: scale(1.05); } 50% { opacity: 0.8; transform: scale(0.95); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-shimmer { background-size: 200% 100%; animation: shimmer 3s linear infinite; }
        .animate-gradient-shift { background-size: 200% 200%; animation: gradient-shift 4s ease infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slow2 { animation: pulse-slow2 8s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
