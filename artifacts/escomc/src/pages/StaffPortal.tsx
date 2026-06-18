import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import {
  Shield, Users, Crown, AlertTriangle, Scale, BarChart3,
  Settings, Bell, LogOut, CheckCircle, Clock, MessageSquare,
  ArrowUpRight, Zap, Server, Flag
} from "lucide-react";
import { useServerStatus } from "@/hooks/useServerStatus";

const PRIMARY_IP = "flug.qzz.io";
const SECONDARY_IP = "Flug.aternos.me:42408";

const stats = [
  { label: "Total Votes", value: "1", change: "+1 today", icon: Zap, color: "text-cyan-400", gradient: "from-cyan-500 to-teal-600" },
  { label: "Active Players", value: "—", change: "Check status below", icon: Users, color: "text-teal-400", gradient: "from-teal-400 to-cyan-600" },
  { label: "Open Reports", value: "0", change: "All clear", icon: Flag, color: "text-sky-400", gradient: "from-sky-400 to-cyan-600" },
  { label: "Pending Appeals", value: "0", change: "None pending", icon: Scale, color: "text-cyan-300", gradient: "from-cyan-300 to-teal-500" },
];

const recentActivity = [
  { icon: Crown, color: "text-cyan-400", bg: "bg-cyan-500/10", action: "Flug SMP server created by Muzammil_Escobar", time: "Today" },
  { icon: Settings, color: "text-teal-400", bg: "bg-teal-500/10", action: "Staff portal initialized", time: "Today" },
  { icon: CheckCircle, color: "text-sky-400", bg: "bg-sky-500/10", action: "Vote page deployed", time: "Today" },
];

const staffActions = [
  { label: "Manage Players", icon: Users, href: "#", gradient: "from-cyan-500 to-teal-600" },
  { label: "Review Reports", icon: Flag, href: "#", gradient: "from-teal-500 to-cyan-600" },
  { label: "Ban Appeals", icon: Scale, href: "#", gradient: "from-sky-500 to-cyan-600" },
  { label: "Server Settings", icon: Settings, href: "#", gradient: "from-slate-500 to-slate-700" },
  { label: "Announcements", icon: Bell, href: "#", gradient: "from-cyan-600 to-teal-700" },
  { label: "View Forums", icon: MessageSquare, href: "/forums", gradient: "from-teal-400 to-cyan-600" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08, ease: "easeOut" } }),
};

function StatusRow({ label, ip }: { label: string; ip: string }) {
  const status = useServerStatus(ip);
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
      <div>
        <p className="text-[10px] text-white/25 uppercase tracking-widest font-medium">{label}</p>
        <p className="text-sm font-bold text-white mt-0.5 font-mono">{ip}</p>
      </div>
      <div className="text-right">
        {status.loading ? (
          <span className="text-xs text-white/30">Checking…</span>
        ) : status.online ? (
          <div className="flex flex-col items-end gap-0.5">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-bold text-cyan-400">Online</span>
            </div>
            {status.players && (
              <span className="text-[10px] text-white/30">{status.players.online}/{status.players.max} players</span>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            <span className="text-xs font-bold text-red-400">Offline</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function StaffPortal() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen dark bg-[#050d0f] text-white font-sans relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-600/6 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-teal-500/6 blur-[120px]" />
      </div>

      <header className="relative border-b border-cyan-500/10 z-10 sticky top-0">
        <div className="absolute inset-0 bg-[#050d0f]/95 backdrop-blur-md" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-sm font-black">
                <span className="bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent">Flug</span>
                <span className="text-white"> SMP</span>
              </span>
              <span className="text-white/30 text-xs ml-1.5">Staff Portal</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <img
                src="https://crafatar.com/avatars/Muzammil_Escobar?overlay&size=20"
                alt="Muzammil_Escobar"
                className="w-5 h-5 rounded"
                onError={(e) => { e.currentTarget.src = "https://minotar.net/avatar/Muzammil_Escobar/20"; }}
              />
              <span className="text-xs font-semibold text-white/70">Muzammil_Escobar</span>
              <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded font-bold">Owner</span>
            </div>
            <button
              onClick={() => setLocation("/staff-login")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white/40 hover:text-white hover:bg-white/5 transition-all border border-white/[0.06]"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-10 space-y-10">

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-2xl font-black text-white">Welcome back, <span className="bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent">Muzammil_Escobar</span></h1>
          <p className="text-white/35 text-sm mt-1">Flug SMP Staff Dashboard — manage players, reports, and server settings.</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} custom={i} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl border border-white/[0.06] bg-[#071419] overflow-hidden">
                <div className={`h-[2px] bg-gradient-to-r ${stat.gradient}`} />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-white/35 font-medium uppercase tracking-wider">{stat.label}</span>
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <p className="text-3xl font-black text-white">{stat.value}</p>
                  <p className="text-xs text-white/25 mt-1">{stat.change}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-bold text-white/50 uppercase tracking-widest">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {staffActions.map((action, i) => {
                const Icon = action.icon;
                const isInternal = action.href.startsWith("/");
                return (
                  <motion.div key={action.label} custom={i} variants={fadeUp} initial="hidden" animate="visible">
                    {isInternal ? (
                      <Link href={action.href} className="group flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-white/[0.06] bg-[#071419] hover:border-cyan-500/20 transition-all text-center">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${action.gradient}`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xs font-semibold text-white/60 group-hover:text-white transition-colors leading-tight">{action.label}</span>
                      </Link>
                    ) : (
                      <button className="group flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-white/[0.06] bg-[#071419] hover:border-cyan-500/20 transition-all w-full text-center">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${action.gradient}`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xs font-semibold text-white/60 group-hover:text-white transition-colors leading-tight">{action.label}</span>
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Real-time Server Status Panel */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl border border-white/[0.06] bg-[#071419] overflow-hidden">
              <div className="h-[2px] bg-gradient-to-r from-cyan-400 to-teal-400" />
              <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
                <Server className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-white">Live Server Status</h3>
                <span className="ml-auto flex items-center gap-1.5 text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-cyan-400 font-semibold">Auto-refresh 60s</span>
                </span>
              </div>
              <div className="p-5 space-y-1">
                <StatusRow label="Primary (Java)" ip={PRIMARY_IP} />
                <StatusRow label="Secondary (Aternos)" ip={SECONDARY_IP} />
                <div className="pt-3 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] text-white/25 uppercase tracking-widest font-medium">Version</p>
                    <p className="text-sm font-bold text-white mt-0.5">Java 1.20+</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/25 uppercase tracking-widest font-medium">Discord</p>
                    <a href="https://discord.gg/tGd3Y7vz8w" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors mt-0.5 block">discord.gg/tGd3Y7vz8w</a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-4">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl border border-white/[0.06] bg-[#071419] overflow-hidden">
              <div className="h-[2px] bg-gradient-to-r from-teal-400 to-cyan-400" />
              <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-400" />
                <h3 className="text-sm font-bold text-white">Recent Activity</h3>
              </div>
              <ul className="divide-y divide-white/[0.04]">
                {recentActivity.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <li key={i} className="flex items-start gap-3 px-5 py-3">
                      <div className={`w-7 h-7 rounded-lg ${item.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                        <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-white/60 leading-snug">{item.action}</p>
                        <p className="text-[10px] text-white/20 mt-0.5">{item.time}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </motion.div>

            <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl border border-white/[0.06] bg-[#071419] overflow-hidden">
              <div className="h-[2px] bg-gradient-to-r from-teal-400 to-cyan-400" />
              <div className="px-5 py-4 border-b border-white/[0.05] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-teal-400" />
                <h3 className="text-sm font-bold text-white">Open Tickets</h3>
              </div>
              <div className="px-5 py-8 text-center">
                <CheckCircle className="w-8 h-8 text-cyan-400 mx-auto mb-2 opacity-60" />
                <p className="text-sm text-white/30 italic">No open tickets</p>
                <p className="text-xs text-white/15 mt-1">All clear!</p>
              </div>
            </motion.div>

            <motion.div custom={2} variants={fadeUp} initial="hidden" animate="visible" className="space-y-2">
              {[
                { label: "View Voting Page", href: "/", icon: ArrowUpRight },
                { label: "View Forums", href: "/forums", icon: MessageSquare },
                { label: "View Store", href: "/store", icon: BarChart3 },
              ].map((link) => {
                const Icon = link.icon;
                return (
                  <Link key={link.label} href={link.href} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-cyan-500/5 hover:border-cyan-500/20 transition-all text-sm text-white/40 hover:text-white group">
                    <Icon className="w-4 h-4" />
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                );
              })}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
