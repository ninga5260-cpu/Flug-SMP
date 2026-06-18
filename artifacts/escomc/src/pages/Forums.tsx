import { motion } from "framer-motion";
import { Link } from "wouter";
import { BookOpen, ArrowLeft, MessageSquare, AlertTriangle, Scale, HelpCircle, ChevronRight, Pin, Clock, Users } from "lucide-react";

const categories = [
  { icon: Pin, color: "text-cyan-600", bg: "bg-cyan-50 border-cyan-200", gradient: "from-cyan-400 to-teal-500", title: "Announcements", desc: "Official server news and updates from the Flug SMP team.", threads: 3, posts: 12, latest: "Server Launch — Coming Soon", latestTime: "2 hrs ago" },
  { icon: Scale, color: "text-sky-600", bg: "bg-sky-50 border-sky-200", gradient: "from-sky-400 to-cyan-600", title: "Ban Appeals", desc: "Appeal a ban or mute. Read the guidelines before posting.", threads: 0, posts: 0, latest: "No appeals yet", latestTime: "" },
  { icon: AlertTriangle, color: "text-teal-600", bg: "bg-teal-50 border-teal-200", gradient: "from-teal-400 to-cyan-600", title: "Player Reports", desc: "Report cheaters, hackers, or rule-breakers with evidence.", threads: 0, posts: 0, latest: "No reports yet", latestTime: "" },
  { icon: HelpCircle, color: "text-cyan-500", bg: "bg-cyan-50 border-cyan-200", gradient: "from-cyan-300 to-teal-500", title: "Support", desc: "Need help? Ask questions and get support from our team.", threads: 0, posts: 0, latest: "No threads yet", latestTime: "" },
  { icon: MessageSquare, color: "text-slate-600", bg: "bg-slate-50 border-slate-200", gradient: "from-slate-400 to-cyan-500", title: "General Discussion", desc: "Talk about anything Flug SMP — suggestions, feedback, and more.", threads: 1, posts: 4, latest: "Welcome to Flug SMP!", latestTime: "1 day ago" },
  { icon: Users, color: "text-teal-600", bg: "bg-teal-50 border-teal-200", gradient: "from-teal-400 to-cyan-600", title: "Staff Applications", desc: "Apply to join the Flug SMP staff team. Applications open.", threads: 0, posts: 0, latest: "No applications yet", latestTime: "" },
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
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }),
};

export default function Forums() {
  return (
    <div className="min-h-screen text-slate-900 font-sans relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-300/20 blur-[100px]" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity }} />
        <motion.div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-teal-300/20 blur-[100px]" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 10, repeat: Infinity, delay: 2 }} />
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
              <span className="text-slate-400 font-medium text-sm">Forums</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-600" />
            <span className="text-sm font-semibold text-slate-600">Community Forums</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-10">
        <motion.div className="text-center space-y-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-black text-slate-900">Community Forums</h1>
          <p className="text-slate-500 text-sm max-w-lg mx-auto">Appeal bans, report players, get support, or just chat with the Flug SMP community.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div key={cat.title} custom={i} variants={fadeUp} initial="hidden" animate="visible"
                  whileHover={{ x: 4, boxShadow: "0 4px 20px rgba(6,182,212,0.1)", transition: { duration: 0.15 } }}
                  className="group rounded-2xl border border-cyan-100 bg-white shadow-sm overflow-hidden cursor-pointer hover:border-cyan-300 transition-all"
                >
                  <div className={`h-[3px] bg-gradient-to-r ${cat.gradient}`} />
                  <div className="p-5 flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${cat.bg}`}>
                      <Icon className={`w-5 h-5 ${cat.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900">{cat.title}</h3>
                        {cat.threads > 0 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-100 text-cyan-600">{cat.threads}</span>}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{cat.desc}</p>
                    </div>
                    <div className="text-right shrink-0 hidden sm:block">
                      {cat.latestTime ? (
                        <>
                          <p className="text-xs text-slate-600 truncate max-w-[140px]">{cat.latest}</p>
                          <p className="text-[11px] text-slate-400 flex items-center gap-1 justify-end mt-0.5"><Clock className="w-3 h-3" />{cat.latestTime}</p>
                        </>
                      ) : <p className="text-xs text-slate-300 italic">{cat.latest}</p>}
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-cyan-500 group-hover:translate-x-1 transition-all duration-200 shrink-0" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="space-y-4">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl border border-cyan-100 bg-white shadow-sm overflow-hidden">
              <div className="h-[3px] bg-gradient-to-r from-teal-400 to-cyan-400" />
              <div className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-4 h-4 text-teal-600" />
                  <h3 className="text-sm font-bold text-slate-900">Forum Rules</h3>
                </div>
                <ul className="space-y-2">
                  {rules.map((rule, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="w-4 h-4 rounded-full bg-cyan-100 border border-cyan-300 text-cyan-700 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl border border-cyan-100 bg-white shadow-sm p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Forum Stats</h3>
              {[{ label: "Total Threads", value: "4" }, { label: "Total Posts", value: "16" }, { label: "Members", value: "5" }].map((stat) => (
                <div key={stat.label} className="flex justify-between items-center">
                  <span className="text-xs text-slate-500">{stat.label}</span>
                  <span className="text-sm font-bold text-slate-900">{stat.value}</span>
                </div>
              ))}
            </motion.div>

            <motion.div custom={2} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl border border-cyan-200 bg-cyan-50 p-5">
              <p className="text-xs text-cyan-700 font-bold uppercase tracking-widest mb-2">Staff</p>
              <p className="text-sm text-slate-600 mb-3">Staff members can manage posts and approve appeals.</p>
              <Link href="/staff-login" className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-400 hover:to-teal-500 transition-all shadow-md shadow-cyan-200">
                Staff Login
              </Link>
            </motion.div>
          </div>
        </div>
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
