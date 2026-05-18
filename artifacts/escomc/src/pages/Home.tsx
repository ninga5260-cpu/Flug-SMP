import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Users, Crown, Star, Zap, Search } from "lucide-react";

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

const topVoters = [
  { rank: 1, name: "NotMoonXD", votes: 94 },
  { rank: 2, name: "Muzammil_Escobar", votes: 87 },
  { rank: 3, name: "CreeperKing22", votes: 73 },
  { rank: 4, name: "ShadowBlade_", votes: 61 },
  { rank: 5, name: "xAquaStorm", votes: 58 },
];

const recentVoters = [
  { name: "NotMoonXD", site: "TopMinecraft.net", time: "2 min ago" },
  { name: "ShadowBlade_", site: "Planet Minecraft", time: "11 min ago" },
  { name: "xAquaStorm", site: "MinecraftServers.org", time: "23 min ago" },
  { name: "CreeperKing22", site: "TopMinecraft.net", time: "41 min ago" },
  { name: "IronFoxMC", site: "MinecraftServers.org", time: "1 hr ago" },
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

export default function Home() {
  const [username, setUsername] = useState("");

  const buildVoteUrl = (base: string) =>
    username.trim() ? `${base}?username=${encodeURIComponent(username.trim())}` : base;

  return (
    <div className="min-h-screen dark bg-[#070b14] text-white font-sans relative overflow-x-hidden">

      {/* ── Animated gradient mesh background ────────────────── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[120px] animate-pulse-slow" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/8 blur-[100px] animate-pulse-slow2" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-rose-500/8 blur-[90px] animate-pulse-slow" />
      </div>

      {/* Watermark */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[35deg] text-[10vw] font-black text-white opacity-[0.018] pointer-events-none select-none whitespace-nowrap z-0">
        Muzammil_Escobar
      </div>

      {/* ── HEADER BANNER ────────────────────────────────────── */}
      <header className="relative overflow-hidden border-b border-white/[0.06] z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1224] to-[#070b14]" />
        {/* Animated rainbow gradient line at very top */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-violet-500 via-pink-500 via-orange-400 to-cyan-400 animate-shimmer" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-10 flex flex-col items-center text-center gap-5">

          {/* 3D Skin Viewer + Branding */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* 3D Minecraft skin render */}
            <motion.div
              className="relative w-[90px] h-[180px] shrink-0"
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/30 to-cyan-500/20 blur-2xl scale-150" />
              <img
                src="https://visage.surgeplay.com/full/256/NotMoonXD"
                alt="EscoMC 3D Skin"
                className="relative w-full h-full object-contain drop-shadow-[0_0_28px_rgba(139,92,246,0.6)] animate-float"
                onError={(e) => {
                  e.currentTarget.src = "https://crafatar.com/renders/body/NotMoonXD?overlay&scale=8";
                }}
                data-testid="img-3d-skin"
              />
            </motion.div>

            <div className="text-left">
              <motion.h1
                className="text-5xl sm:text-6xl font-black tracking-tight leading-none"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-shift">
                  Esco
                </span>
                <span className="text-white">MC</span>
              </motion.h1>
              <motion.p
                className="text-white/40 text-sm mt-1 tracking-widest uppercase font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Vote daily — earn exclusive rewards
              </motion.p>
              <motion.p
                className="text-xs mt-2 font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-white/30">Founder: </span>
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  Muzammil_Escobar
                </span>
              </motion.p>
            </div>
          </div>

          {/* Stats row */}
          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <div className="flex items-center gap-2 text-sm text-white/45">
              <Users className="w-4 h-4 text-blue-400" />
              <span><span className="text-white font-semibold">312</span> votes this month</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-2 text-sm text-white/45">
              <Crown className="w-4 h-4 text-yellow-400" />
              <span>Top voter: <span className="text-white font-semibold">NotMoonXD</span></span>
            </div>
          </motion.div>

          {/* Nav pills */}
          <motion.nav
            className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.06] rounded-full px-2 py-1 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            {["Home", "Vote", "Rewards", "Community"].map((link) => (
              <a
                key={link}
                href="#"
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${link === "Vote" ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-violet-500/20" : "text-white/50 hover:text-white hover:bg-white/5"}`}
                data-testid={`link-${link.toLowerCase()}`}
              >
                {link}
              </a>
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
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-14 space-y-14">

        {/* Username Input */}
        <motion.section
          variants={fadeUp} initial="hidden" animate="visible"
          className="flex flex-col items-center gap-3"
        >
          <p className="text-sm text-white/40 font-medium">Enter your username once — all vote links will be pre-filled</p>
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
                <span className="text-[11px] font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full">
                  Ready
                </span>
              </div>
            )}
          </div>
        </motion.section>

        {/* Vote Cards */}
        <section>
          <motion.div
            className="text-center mb-8 space-y-1"
            variants={fadeUp} initial="hidden" animate="visible"
          >
            <h2 className="text-2xl font-bold text-white tracking-tight">Cast Your Vote</h2>
            <p className="text-white/35 text-sm">Voting helps the server grow and earns you rewards.</p>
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
                  {/* Top gradient accent bar */}
                  <div className={`h-[3px] w-full bg-gradient-to-r ${site.gradient}`} />

                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                    style={{ boxShadow: `inset 0 0 50px ${site.glowColor}` }}
                  />
                  {/* Border glow on hover */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                    style={{ border: `1px solid ${site.borderGlow}` }}
                  />

                  <div className="p-6 flex flex-col gap-5 flex-1 relative z-10">
                    {/* Icon + tag */}
                    <div className="flex items-start justify-between">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${site.gradient} p-[1px]`}>
                        <div className="w-full h-full rounded-xl bg-[#0e1220] flex items-center justify-center">
                          <Icon className={`w-5 h-5 bg-gradient-to-br ${site.gradient} bg-clip-text`} style={{ color: "transparent", fill: "none", stroke: "url(#g)" }} />
                          {/* Use direct color instead */}
                          <Icon className="w-5 h-5 text-white absolute" />
                        </div>
                      </div>
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${site.tagColor}`}>
                        {site.tag}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="space-y-1.5 flex-1">
                      <h3 className="text-base font-bold text-white">{site.name}</h3>
                      <p className="text-xs text-white/35 font-medium">{site.description}</p>
                      <div className={`inline-flex items-center gap-1.5 mt-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-gradient-to-r ${site.gradient} text-white/90`}>
                        <Crown className="w-3 h-3" />
                        {site.reward}
                      </div>
                    </div>

                    {/* Vote button */}
                    <a
                      href={buildVoteUrl(site.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`relative flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r ${site.btnGradient} hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg`}
                      style={{ boxShadow: `0 4px 20px ${site.glowColor}` }}
                      data-testid={`button-vote-${i}`}
                    >
                      VOTE NOW
                      <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Leaderboard + Recent */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Top Voters */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="rounded-2xl border border-white/[0.06] bg-[#0e1220] overflow-hidden"
          >
            <div className="h-[2px] bg-gradient-to-r from-yellow-400 via-orange-400 to-rose-400" />
            <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
              <Crown className="w-4 h-4 text-yellow-400" />
              <h3 className="text-sm font-bold text-white">Top Voters</h3>
              <span className="ml-auto text-[11px] text-white/25 font-medium">This Month</span>
            </div>
            <ul className="divide-y divide-white/[0.04]">
              {topVoters.map((voter) => (
                <li key={voter.rank} className="flex items-center gap-3 px-5 py-3 hover:bg-white/[0.02] transition-colors">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${rankStyle(voter.rank)}`}>
                    {voter.rank}
                  </span>
                  <img
                    src={`https://crafatar.com/avatars/${voter.name}?overlay&size=24`}
                    alt={voter.name}
                    className="w-6 h-6 rounded shrink-0"
                    onError={(e) => { e.currentTarget.src = `https://minotar.net/avatar/${voter.name}/24`; }}
                  />
                  <span className="text-sm text-white/75 font-medium flex-1 truncate">{voter.name}</span>
                  <span className="text-sm font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent shrink-0">
                    {voter.votes}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Recent Voters */}
          <motion.div
            custom={1}
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="rounded-2xl border border-white/[0.06] bg-[#0e1220] overflow-hidden"
          >
            <div className="h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400" />
            <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">Recent Voters</h3>
              <span className="ml-auto flex items-center gap-1.5 text-[11px] text-white/25 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Live
              </span>
            </div>
            <ul className="divide-y divide-white/[0.04]">
              {recentVoters.map((voter, i) => (
                <li key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-white/[0.02] transition-colors">
                  <img
                    src={`https://crafatar.com/avatars/${voter.name}?overlay&size=24`}
                    alt={voter.name}
                    className="w-6 h-6 rounded shrink-0"
                    onError={(e) => { e.currentTarget.src = `https://minotar.net/avatar/${voter.name}/24`; }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white/75 truncate">{voter.name}</p>
                    <p className="text-[11px] text-white/25 truncate">{voter.site}</p>
                  </div>
                  <span className="text-[11px] text-white/20 shrink-0">{voter.time}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        {/* Staff Banner */}
        <motion.section
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden border border-violet-500/20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-violet-950/80 via-[#0e1220]/90 to-[#070b14]/95" />
          <div className="absolute left-0 inset-y-0 w-[3px] bg-gradient-to-b from-violet-400 via-pink-500 to-orange-400" />
          <div className="relative px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold text-violet-400 uppercase tracking-widest mb-1">Staff Access</p>
              <h3 className="text-lg font-bold text-white">Are you a Staff Member?</h3>
              <p className="text-sm text-white/35 mt-0.5">Access the internal EscoMC dashboard via staffs.vote</p>
            </div>
            <a
              href="https://staffs.vote"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 transition-all shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40"
              data-testid="button-staff-login"
            >
              Staff Login
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.section>
      </main>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-white/[0.05] mt-4">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <span className="text-lg font-black">
              <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">Esco</span>
              <span className="text-white">MC</span>
            </span>
            <p className="text-[11px] text-white/20 mt-0.5">
              Founder: <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent font-semibold">Muzammil_Escobar</span>
            </p>
          </div>
          <p className="text-xs text-white/20 text-center">
            &copy; 2026 EscoMC Network &mdash; Not an official Minecraft product.
          </p>
          <a
            href="https://staffs.vote"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/20 hover:text-white/45 transition-colors"
            data-testid="link-footer-staff"
          >
            staffs.vote
          </a>
        </div>
      </footer>

      <style>{`
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.08); }
        }
        @keyframes pulse-slow2 {
          0%, 100% { opacity: 0.4; transform: scale(1.05); }
          50% { opacity: 0.8; transform: scale(0.95); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-shimmer {
          background-size: 200% 100%;
          animation: shimmer 3s linear infinite;
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 4s ease infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
        .animate-pulse-slow2 {
          animation: pulse-slow2 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
