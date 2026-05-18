import { motion } from "framer-motion";
import { Link } from "wouter";
import { BookOpen, ArrowLeft, MessageSquare, AlertTriangle, Scale, HelpCircle, ChevronRight, Pin, Clock, Users } from "lucide-react";

const categories = [
  {
    icon: Pin,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10 border-yellow-500/20",
    gradient: "from-yellow-400 to-orange-500",
    title: "Announcements",
    desc: "Official server news and updates from the EscoMC team.",
    threads: 3,
    posts: 12,
    latest: "Server Launch — Coming Soon",
    latestTime: "2 hrs ago",
  },
  {
    icon: Scale,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    gradient: "from-blue-500 to-violet-600",
    title: "Ban Appeals",
    desc: "Appeal a ban or mute. Read the guidelines before posting.",
    threads: 0,
    posts: 0,
    latest: "No appeals yet",
    latestTime: "",
  },
  {
    icon: AlertTriangle,
    color: "text-rose-400",
    bg: "bg-rose-500/10 border-rose-500/20",
    gradient: "from-rose-500 to-pink-600",
    title: "Player Reports",
    desc: "Report cheaters, hackers, or rule-breakers with evidence.",
    threads: 0,
    posts: 0,
    latest: "No reports yet",
    latestTime: "",
  },
  {
    icon: HelpCircle,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/20",
    gradient: "from-cyan-400 to-teal-600",
    title: "Support",
    desc: "Need help? Ask questions and get support from our team.",
    threads: 0,
    posts: 0,
    latest: "No threads yet",
    latestTime: "",
  },
  {
    icon: MessageSquare,
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20",
    gradient: "from-violet-400 to-purple-600",
    title: "General Discussion",
    desc: "Talk about anything EscoMC — suggestions, feedback, and more.",
    threads: 1,
    posts: 4,
    latest: "Welcome to EscoMC!",
    latestTime: "1 day ago",
  },
  {
    icon: Users,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
    gradient: "from-emerald-400 to-teal-600",
    title: "Staff Applications",
    desc: "Apply to join the EscoMC staff team. Applications open.",
    threads: 0,
    posts: 0,
    latest: "No applications yet",
    latestTime: "",
  },
];

const rules = [
  "Be respectful to all players and staff.",
  "No spamming, harassment, or toxic behavior.",
  "Provide clear evidence in reports and appeals.",
  "Follow the correct format for ban appeals.",
  "Staff have the final say on all decisions.",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08, ease: "easeOut" } }),
};

export default function Forums() {
  return (
    <div className="min-h-screen dark bg-[#070b14] text-white font-sans relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-amber-600/8 blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/8 blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative border-b border-white/[0.06] z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1224] to-[#070b14]" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-1.5 text-white/40 hover:text-white transition-colors text-sm" data-testid="link-back-home">
              <ArrowLeft className="w-4 h-4" /> Back
            </Link>
            <div className="w-px h-4 bg-white/10" />
            <span className="text-lg font-black">
              <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">Esco</span>
              <span className="text-white">MC</span>
              <span className="text-white/30 font-medium text-sm ml-2">Forums</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-semibold text-white/60">Community Forums</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-10">
        {/* Hero */}
        <motion.div className="text-center space-y-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-black text-white">Community Forums</h1>
          <p className="text-white/40 text-sm max-w-lg mx-auto">Appeal bans, report players, get support, or just chat with the EscoMC community.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Categories */}
          <div className="lg:col-span-2 space-y-3">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ x: 4, transition: { duration: 0.15 } }}
                  className="group rounded-2xl border border-white/[0.06] bg-[#0e1220] overflow-hidden cursor-pointer hover:border-white/[0.12] transition-all"
                  data-testid={`card-forum-${i}`}
                >
                  <div className={`h-[2px] bg-gradient-to-r ${cat.gradient}`} />
                  <div className="p-5 flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${cat.bg}`}>
                      <Icon className={`w-5 h-5 ${cat.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-white">{cat.title}</h3>
                        {cat.threads > 0 && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-white/40">{cat.threads}</span>
                        )}
                      </div>
                      <p className="text-xs text-white/35 mt-0.5 truncate">{cat.desc}</p>
                    </div>
                    <div className="text-right shrink-0 hidden sm:block">
                      {cat.latestTime ? (
                        <>
                          <p className="text-xs text-white/50 truncate max-w-[140px]">{cat.latest}</p>
                          <p className="text-[11px] text-white/20 flex items-center gap-1 justify-end mt-0.5">
                            <Clock className="w-3 h-3" />{cat.latestTime}
                          </p>
                        </>
                      ) : (
                        <p className="text-xs text-white/20 italic">{cat.latest}</p>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/50 group-hover:translate-x-1 transition-all duration-200 shrink-0" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Rules */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible"
              className="rounded-2xl border border-white/[0.06] bg-[#0e1220] overflow-hidden"
            >
              <div className="h-[2px] bg-gradient-to-r from-rose-400 to-orange-400" />
              <div className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <h3 className="text-sm font-bold text-white">Forum Rules</h3>
                </div>
                <ul className="space-y-2">
                  {rules.map((rule, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-white/45">
                      <span className="w-4 h-4 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              custom={1}
              variants={fadeUp} initial="hidden" animate="visible"
              className="rounded-2xl border border-white/[0.06] bg-[#0e1220] p-5 space-y-3"
            >
              <h3 className="text-sm font-bold text-white">Forum Stats</h3>
              {[
                { label: "Total Threads", value: "4" },
                { label: "Total Posts", value: "16" },
                { label: "Members", value: "1" },
              ].map((stat) => (
                <div key={stat.label} className="flex justify-between items-center">
                  <span className="text-xs text-white/35">{stat.label}</span>
                  <span className="text-sm font-bold text-white">{stat.value}</span>
                </div>
              ))}
            </motion.div>

            {/* Staff login prompt */}
            <motion.div
              custom={2}
              variants={fadeUp} initial="hidden" animate="visible"
              className="rounded-2xl border border-violet-500/20 bg-violet-950/20 p-5"
            >
              <p className="text-xs text-violet-400 font-bold uppercase tracking-widest mb-2">Staff</p>
              <p className="text-sm text-white/60 mb-3">Staff members can manage posts and approve appeals.</p>
              <Link
                href="/staff-login"
                className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-500 hover:to-purple-600 transition-all"
                data-testid="link-staff-login"
              >
                Staff Login
              </Link>
            </motion.div>
          </div>
        </div>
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
