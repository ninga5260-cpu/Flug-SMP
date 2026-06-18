import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ExternalLink, Users, Crown, Star, Zap, Search,
  Shield, Copy, Check, MessageCircle, ShoppingBag,
  BookOpen, Server, Sword, Wrench, UserPlus
} from "lucide-react";
import { useServerStatus } from "@/hooks/useServerStatus";

const PRIMARY_IP = "flug.qzz.io";
const SECONDARY_IP = "Flug.aternos.me";
const SECONDARY_PORT = "42408";

const votingSites = [
  {
    id: 1,
    name: "TopMinecraft.net",
    description: "Vote every 24 hours",
    reward: "1x Vote Key + $1,000 In-Game",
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
    reward: "2x Vote Keys + Rare Cosmetic",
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
    reward: "Monthly Reward Crate Entry",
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
    gradient: "from-cyan-500 to-blue-600",
    glow: "rgba(6,182,212,0.3)",
  },
  {
    label: "Store",
    desc: "Ranks, keys & cosmetics",
    href: "/store",
    internal: true,
    icon: ShoppingBag,
    gradient: "from-teal-500 to-cyan-600",
    glow: "rgba(20,184,166,0.3)",
  },
  {
    label: "Forums",
    desc: "Ban appeals & reports",
    href: "/forums",
    internal: true,
    icon: BookOpen,
    gradient: "from-sky-500 to-cyan-600",
    glow: "rgba(14,165,233,0.3)",
  },
  {
    label: "Staff Portal",
    desc: "Staff-only dashboard",
    href: "/staff-login",
    internal: true,
    icon: Shield,
    gradient: "from-cyan-600 to-teal-700",
    glow: "rgba(6,182,212,0.3)",
  },
  {
    label: "Server Status",
    desc: "Check if we're online",
    href: `https://mcsrvstat.us/server/${PRIMARY_IP}`,
    internal: false,
    icon: Server,
    gradient: "from-teal-400 to-cyan-600",
    glow: "rgba(20,184,166,0.3)",
  },
];

const staffMembers = [
  { name: "Muzammil_Escobar", role: "Owner", roleColor: "from-yellow-400 to-orange-500", badge: "bg-yellow-400/10 border-yellow-400/30 text-yellow-300", icon: Crown, real: true },
  { name: "Fluger", role: "Co-Owner", roleColor: "from-cyan-400 to-blue-500", badge: "bg-cyan-400/10 border-cyan-400/30 text-cyan-300", icon: Sword, real: true },
  { name: "Itz_Swiftness", role: "Admin", roleColor: "from-teal-400 to-cyan-600", badge: "bg-teal-400/10 border-teal-400/30 text-teal-300", icon: Shield, real: true },
  { name: "Pvp_Carl", role: "Moderator", roleColor: "from-sky-400 to-blue-500", badge: "bg-sky-400/10 border-sky-400/30 text-sky-300", icon: Wrench, real: true },
  { name: "SirVenn", role: "Helper", roleColor: "from-cyan-300 to-teal-500", badge: "bg-cyan-300/10 border-cyan-300/30 text-cyan-200", icon: UserPlus, real: true },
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

export default function Home() {
  const [username, setUsername] = useState("");
  const [copied, setCopied] = useState(false);
  const [copiedSecondary, setCopiedSecondary] = useState(false);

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
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-600/8 blur-[140px] animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-teal-500/[0.06] blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-sky-500/[0.06] blur-[100px] animate-pulse" />
      </div>

      {/* Watermark */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[35deg] text-[10vw] font-black text-cyan-400 opacity-[0.02] pointer-events-none select-none whitespace-nowrap z-0">
        Flug SMP
      </div>

      {/* HEADER */}
      <header className="relative overflow-hidden border-b border-cyan-500/10 z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#071419] to-[#050d0f]" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 via-sky-400 to-cyan-400" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-10 flex flex-col items-center text-center gap-5">
          {/* Skin + Brand */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <motion.div
              className="relative w-[90px] h-[180px] shrink-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/25 to-teal-500/15 blur-2xl scale-150 rounded-full" />
              <img
                src="https://visage.surgeplay.com/full/256/Muzammil_Escobar"
                alt="Flug SMP character"
                className="relative w-full h-full object-contain drop-shadow-[0_0_28px_rgba(6,182,212,0.5)] animate-bounce"
                style={{ animationDuration: "3s" }}
                onError={(e) => { e.currentTarget.src = "https://crafatar.com/renders/body/MHF_Steve?overlay&scale=8"; }}
              />
            </motion.div>

            <div className="text-left">
              <motion.h1
                className="text-5xl sm:text-6xl font-black tracking-tight leading-none"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="bg-gradient-to-r from-cyan-300 via-white to-cyan-400 bg-clip-text text-transparent">Flug</span>
                <span className="text-white"> SMP</span>
              </motion.h1>
              <motion.p className="text-white/40 text-sm mt-1 tracking-widest uppercase font-medium" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                Vote daily — earn exclusive rewards
              </motion.p>
              <motion.p className="text-xs mt-2 font-semibold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <span className="text-white/30">Owner: </span>
                <span className="bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent">Muzammil_Escobar</span>
              </motion.p>
            </div>
          </div>

          {/* Stats */}
          <motion.div className="flex flex-wrap justify-center items-center gap-5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <div className="flex items-center gap-2 text-sm text-white/45">
              <Users className="w-4 h-4 text-cyan-400" />
              <span><span className="text-white font-semibold">1</span> vote so far</span>
            </div>
            <div className="w-px h-4 bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2 text-sm text-white/45">
              <Crown className="w-4 h-4 text-cyan-400" />
              <span>Owner: <span className="text-white font-semibold">Muzammil_Escobar</span></span>
            </div>
            <div className="w-px h-4 bg-white/10 hidden sm:block" />
            <ServerStatusBadge ip={PRIMARY_IP} />
          </motion.div>

          {/* Nav */}
          <motion.nav className="flex flex-wrap justify-center items-center gap-1 bg-white/[0.04] border border-cyan-500/10 rounded-full px-2 py-1 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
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

      {/* MAIN */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-14 space-y-16">

        {/* Server IP Banner */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="space-y-3">
          {/* Primary IP */}
          <div className="relative rounded-2xl overflow-hidden border border-cyan-500/15 bg-[#071419]">
            <div className="h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400" />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                  <Server className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-[11px] text-white/30 font-medium uppercase tracking-widest">Primary IP (Java)</p>
                  <p className="text-base font-bold text-white tracking-wide font-mono">{PRIMARY_IP}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ServerStatusBadge ip={PRIMARY_IP} />
                <button
                  onClick={() => copyIp(PRIMARY_IP)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/30 text-sm font-medium text-white/70 hover:text-cyan-300 transition-all"
                >
                  {copied ? <Check className="w-4 h-4 text-cyan-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied!" : "Copy IP"}
                </button>
              </div>
            </div>
          </div>

          {/* Secondary IP */}
          <div className="relative rounded-2xl overflow-hidden border border-teal-500/10 bg-[#071419]">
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
                <button
                  onClick={() => copyIp(`${SECONDARY_IP}:${SECONDARY_PORT}`, true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-teal-500/10 border border-white/10 hover:border-teal-500/30 text-sm font-medium text-white/70 hover:text-teal-300 transition-all"
                >
                  {copiedSecondary ? <Check className="w-4 h-4 text-teal-400" /> : <Copy className="w-4 h-4" />}
                  {copiedSecondary ? "Copied!" : "Copy IP"}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Username Input */}
        <motion.section variants={fadeUp} initial="hidden" animate="visible" className="flex flex-col items-center gap-3" id="vote">
          <p className="text-sm text-white/40 font-medium">Enter your Minecraft username — all vote links will be pre-filled</p>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Your Minecraft username…"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/25 text-sm font-medium focus:outline-none focus:border-cyan-500/60 focus:bg-white/[0.07] transition-all duration-200"
            />
            {username && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <span className="text-[11px] font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">Ready</span>
              </div>
            )}
          </div>
        </motion.section>

        {/* Vote Cards */}
        <section>
          <motion.div className="text-center mb-8 space-y-1" variants={fadeUp} initial="hidden" animate="visible">
            <h2 className="text-2xl font-bold text-white tracking-tight">Cast Your Vote</h2>
            <p className="text-white/35 text-sm">Voting helps Flug SMP grow and earns you in-game rewards.</p>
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
                  className="group relative rounded-2xl overflow-hidden border border-white/[0.06] bg-[#071419] flex flex-col"
                  style={{ willChange: "transform", transform: "translateZ(0)" }}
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
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-2xl border border-white/[0.06] bg-[#071419] overflow-hidden">
            <div className="h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400" />
            <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
              <Crown className="w-4 h-4 text-cyan-400" />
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
                  <span className={`text-sm font-bold shrink-0 ${voter.real ? "bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent" : "text-white/15"}`}>
                    {voter.votes > 0 ? voter.votes : "—"}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-2xl border border-white/[0.06] bg-[#071419] overflow-hidden">
            <div className="h-[2px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400" />
            <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
              <Zap className="w-4 h-4 text-teal-400" />
              <h3 className="text-sm font-bold text-white">Recent Voters</h3>
              <span className="ml-auto flex items-center gap-1.5 text-[11px] text-white/25 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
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

        {/* Portals */}
        <section id="portals">
          <motion.div className="text-center mb-8 space-y-1" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-white tracking-tight">Quick Portals</h2>
            <p className="text-white/35 text-sm">Everything you need in one place.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {portals.map((portal, i) => {
              const Icon = portal.icon;
              const inner = (
                <>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${portal.gradient} shadow-lg mb-3`} style={{ boxShadow: `0 4px 20px ${portal.glow}` }}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm font-bold text-white">{portal.label}</p>
                  <p className="text-[11px] text-white/35 mt-0.5">{portal.desc}</p>
                </>
              );
              return (
                <motion.div key={portal.label} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -4, transition: { duration: 0.15 } }}>
                  {portal.internal ? (
                    <Link href={portal.href} className="flex flex-col items-center text-center p-5 rounded-2xl border border-white/[0.06] bg-[#071419] hover:border-cyan-500/20 hover:bg-[#0a1e23] transition-all group">
                      {inner}
                    </Link>
                  ) : (
                    <a href={portal.href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center p-5 rounded-2xl border border-white/[0.06] bg-[#071419] hover:border-cyan-500/20 hover:bg-[#0a1e23] transition-all group">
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
                  className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.06] bg-[#071419] hover:border-cyan-500/15 transition-all"
                >
                  <div className="relative shrink-0">
                    <img
                      src={`https://crafatar.com/avatars/${member.name}?overlay&size=40`}
                      alt={member.name}
                      className="w-10 h-10 rounded-xl"
                      onError={(e) => { e.currentTarget.src = `https://minotar.net/avatar/${member.name}/40`; }}
                    />
                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center bg-gradient-to-br ${member.roleColor} shadow-lg`}>
                      <Icon className="w-2.5 h-2.5 text-white" />
                    </div>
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
          <span className="text-sm font-black">
            <span className="bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent">Flug</span>
            <span className="text-white"> SMP</span>
          </span>
          <p className="text-xs text-white/20">&copy; 2026 Flug SMP Network</p>
          <a href="https://discord.gg/tGd3Y7vz8w" target="_blank" rel="noopener noreferrer" className="text-xs text-cyan-400/50 hover:text-cyan-400 transition-colors">Discord ↗</a>
        </div>
      </footer>
    </div>
  );
}
