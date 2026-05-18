import { motion } from "framer-motion";
import { ExternalLink, Users, Crown, Star, Zap } from "lucide-react";

const votingSites = [
  {
    id: 1,
    name: "TopMinecraft.net",
    description: "Vote every 24 hours",
    reward: "1x Vote Key + $1,000 In-Game",
    url: "https://staffs.vote/site1",
    accentColor: "#3b82f6",
    glowColor: "rgba(59,130,246,0.25)",
    icon: Star,
    tag: "Popular",
  },
  {
    id: 2,
    name: "MinecraftServers.org",
    description: "Vote every 12 hours",
    reward: "2x Vote Keys + Rare Cosmetic",
    url: "https://staffs.vote/site2",
    accentColor: "#06b6d4",
    glowColor: "rgba(6,182,212,0.25)",
    icon: Zap,
    tag: "Fast Reset",
  },
  {
    id: 3,
    name: "Planet Minecraft",
    description: "Vote once per day",
    reward: "Monthly Reward Crate Entry",
    url: "https://staffs.vote/site3",
    accentColor: "#8b5cf6",
    glowColor: "rgba(139,92,246,0.25)",
    icon: Crown,
    tag: "Top Reward",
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

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function Home() {
  return (
    <div className="min-h-screen dark bg-[#0b0f1a] text-white font-sans">
      {/* Subtle background noise texture */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "200px" }} />

      {/* Watermark */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[35deg] text-[9vw] font-black text-blue-400 opacity-[0.025] pointer-events-none select-none whitespace-nowrap z-0">
        Muzammil_Escobar
      </div>

      {/* ── HEADER BANNER ──────────────────────────────────────── */}
      <header className="relative overflow-hidden border-b border-white/5">
        {/* Gradient mesh background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#0b1628] to-[#050b18]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(59,130,246,0.18),transparent)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-10 flex flex-col items-center text-center gap-4">
          {/* Skin + Title row */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <motion.img
              src="https://crafatar.com/renders/body/NotMoonXD?overlay&scale=6"
              alt="NotMoonXD skin"
              className="w-20 drop-shadow-[0_0_20px_rgba(59,130,246,0.4)]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              onError={(e) => { e.currentTarget.src = "https://minotar.net/body/NotMoonXD/100.png"; }}
              data-testid="img-skin"
            />
            <div className="text-left">
              <motion.h1
                className="text-5xl sm:text-6xl font-black tracking-tight leading-none"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">Esco</span>
                <span className="text-white">MC</span>
              </motion.h1>
              <motion.p
                className="text-white/50 text-sm sm:text-base mt-1 tracking-wide uppercase font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Vote daily — earn exclusive rewards
              </motion.p>
            </div>
          </div>

          {/* Stats row */}
          <motion.div
            className="flex items-center gap-6 mt-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <div className="flex items-center gap-2 text-sm text-white/50">
              <Users className="w-4 h-4 text-blue-400" />
              <span><span className="text-white font-semibold">312</span> votes this month</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-2 text-sm text-white/50">
              <Crown className="w-4 h-4 text-cyan-400" />
              <span>Top voter: <span className="text-white font-semibold">NotMoonXD</span></span>
            </div>
          </motion.div>

          {/* Nav links */}
          <motion.nav
            className="flex items-center gap-1 mt-3 bg-white/5 border border-white/8 rounded-full px-2 py-1 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            {["Home", "Vote", "Rewards", "Community"].map((link) => (
              <a
                key={link}
                href="#"
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${link === "Vote" ? "bg-blue-600 text-white" : "text-white/60 hover:text-white hover:bg-white/5"}`}
                data-testid={`link-${link.toLowerCase()}`}
              >
                {link}
              </a>
            ))}
            <a
              href="https://staffs.vote"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 hover:to-cyan-500 transition-all"
              data-testid="link-staff-portal"
            >
              Staff Portal
            </a>
          </motion.nav>
        </div>
      </header>

      {/* ── MAIN CONTENT ───────────────────────────────────────── */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-14 space-y-14">

        {/* Vote Sites */}
        <section>
          <motion.div
            className="text-center mb-8 space-y-1"
            variants={fadeUp} initial="hidden" animate="visible"
          >
            <h2 className="text-2xl font-bold text-white tracking-tight">Cast Your Vote</h2>
            <p className="text-white/40 text-sm">Enter your Minecraft username on each site to claim your rewards instantly.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {votingSites.map((site, i) => {
              const Icon = site.icon;
              return (
                <motion.div
                  key={site.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="group relative rounded-2xl overflow-hidden border border-white/[0.07] bg-[#111827] flex flex-col"
                  style={{ willChange: "transform", transform: "translateZ(0)" }}
                  data-testid={`card-vote-${i}`}
                >
                  {/* Top accent bar */}
                  <div className="h-1 w-full" style={{ background: `linear-gradient(to right, ${site.accentColor}, transparent)` }} />

                  {/* Card glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                    style={{ boxShadow: `inset 0 0 40px ${site.glowColor}` }}
                  />

                  <div className="p-6 flex flex-col gap-5 flex-1">
                    {/* Icon + tag */}
                    <div className="flex items-start justify-between">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ background: `${site.accentColor}18`, border: `1px solid ${site.accentColor}30` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: site.accentColor }} />
                      </div>
                      <span
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-full border"
                        style={{ color: site.accentColor, borderColor: `${site.accentColor}40`, background: `${site.accentColor}12` }}
                      >
                        {site.tag}
                      </span>
                    </div>

                    {/* Name + meta */}
                    <div className="space-y-1 flex-1">
                      <h3 className="text-base font-bold text-white leading-tight">{site.name}</h3>
                      <p className="text-xs text-white/40 font-medium">{site.description}</p>
                      <div
                        className="inline-flex items-center gap-1.5 mt-2 text-xs font-medium px-2.5 py-1 rounded-md"
                        style={{ background: `${site.accentColor}14`, color: site.accentColor }}
                      >
                        <Crown className="w-3 h-3" />
                        {site.reward}
                      </div>
                    </div>

                    {/* Vote button */}
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vote-now-btn relative flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white transition-all duration-200 group/btn"
                      style={{
                        background: `linear-gradient(135deg, ${site.accentColor}, ${site.accentColor}bb)`,
                        boxShadow: `0 0 0 0 ${site.glowColor}`,
                      }}
                      data-testid={`button-vote-${i}`}
                    >
                      VOTE NOW
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Leaderboard + Recent Voters */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Top Voters */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="rounded-2xl border border-white/[0.07] bg-[#111827] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/[0.06] flex items-center gap-2">
              <Crown className="w-4 h-4 text-yellow-400" />
              <h3 className="text-sm font-bold text-white">Top Voters</h3>
              <span className="ml-auto text-[11px] text-white/30 font-medium">This Month</span>
            </div>
            <ul className="divide-y divide-white/[0.04]">
              {topVoters.map((voter) => (
                <li key={voter.rank} className="flex items-center gap-3 px-5 py-3">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${voter.rank === 1 ? "bg-yellow-500/20 text-yellow-400" : voter.rank === 2 ? "bg-slate-500/20 text-slate-300" : voter.rank === 3 ? "bg-orange-700/20 text-orange-400" : "bg-white/5 text-white/30"}`}
                  >
                    {voter.rank}
                  </span>
                  <img
                    src={`https://crafatar.com/avatars/${voter.name}?overlay&size=24`}
                    alt={voter.name}
                    className="w-6 h-6 rounded shrink-0"
                    onError={(e) => { e.currentTarget.src = `https://minotar.net/avatar/${voter.name}/24`; }}
                  />
                  <span className="text-sm text-white/80 font-medium flex-1 truncate">{voter.name}</span>
                  <span className="text-sm font-bold text-blue-400 shrink-0">{voter.votes}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Recent Voters */}
          <motion.div
            custom={1}
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="rounded-2xl border border-white/[0.07] bg-[#111827] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/[0.06] flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">Recent Voters</h3>
              <span className="ml-auto text-[11px] text-white/30 font-medium">Live Feed</span>
            </div>
            <ul className="divide-y divide-white/[0.04]">
              {recentVoters.map((voter, i) => (
                <li key={i} className="flex items-center gap-3 px-5 py-3">
                  <img
                    src={`https://crafatar.com/avatars/${voter.name}?overlay&size=24`}
                    alt={voter.name}
                    className="w-6 h-6 rounded shrink-0"
                    onError={(e) => { e.currentTarget.src = `https://minotar.net/avatar/${voter.name}/24`; }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white/80 truncate">{voter.name}</p>
                    <p className="text-[11px] text-white/30 truncate">{voter.site}</p>
                  </div>
                  <span className="text-[11px] text-white/25 shrink-0">{voter.time}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        {/* Staff Banner */}
        <motion.section
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden border border-blue-500/20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 to-[#0b0f1a]/90" />
          <div className="absolute left-0 inset-y-0 w-1 bg-gradient-to-b from-blue-400 to-cyan-500" />
          <div className="relative px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-1">Staff Access</p>
              <h3 className="text-lg font-bold text-white">Are you a Staff Member?</h3>
              <p className="text-sm text-white/45 mt-0.5">Access the internal EscoMC dashboard via staffs.vote</p>
            </div>
            <a
              href="https://staffs.vote"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 flex items-center gap-2 px-6 py-2.5 rounded-xl border border-blue-500/40 text-sm font-semibold text-blue-300 hover:bg-blue-500/10 hover:text-white transition-all"
              data-testid="button-staff-login"
            >
              Staff Login
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.section>
      </main>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-white/[0.05] mt-8">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-lg font-black">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Esco</span>
            <span className="text-white">MC</span>
          </span>
          <p className="text-xs text-white/25 text-center">
            &copy; 2026 EscoMC Network &mdash; Not an official Minecraft product. Not affiliated with Mojang or Microsoft.
          </p>
          <a
            href="https://staffs.vote"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/25 hover:text-white/50 transition-colors"
            data-testid="link-footer-staff"
          >
            staffs.vote
          </a>
        </div>
      </footer>

      <style>{`
        .vote-now-btn:hover {
          filter: brightness(1.15);
          box-shadow: 0 8px 25px -5px var(--btn-glow, rgba(59,130,246,0.5));
          transform: translateY(-1px);
        }
        .vote-now-btn {
          transition: filter 0.2s, box-shadow 0.2s, transform 0.2s;
          will-change: transform;
        }
      `}</style>
    </div>
  );
}
