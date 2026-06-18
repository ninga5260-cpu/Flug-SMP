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
  { label: "Total Votes", value: "1", change: "+1 today", icon: Zap, color: "text-cyan-600", gradient: "from-cyan-500 to-teal-600" },
  { label: "Active Players", value: "—", change: "Check status below", icon: Users, color: "text-teal-600", gradient: "from-teal-400 to-cyan-600" },
  { label: "Open Reports", value: "0", change: "All clear", icon: Flag, color: "text-sky-600", gradient: "from-sky-400 to-cyan-600" },
  { label: "Pending Appeals", value: "0", change: "None pending", icon: Scale, color: "text-cyan-500", gradient: "from-cyan-300 to-teal-500" },
];

const recentActivity = [
  { icon: Crown, color: "text-cyan-600", bg: "bg-cyan-50", action: "Flug SMP server created by Muzammil_Escobar", time: "Today" },
  { icon: Settings, color: "text-teal-600", bg: "bg-teal-50", action: "Staff portal initialized", time: "Today" },
  { icon: CheckCircle, color: "text-sky-600", bg: "bg-sky-50", action: "Vote page deployed", time: "Today" },
];

const staffActions = [
  { label: "Manage Players", icon: Users, href: "#", gradient: "from-cyan-500 to-teal-600" },
  { label: "Review Reports", icon: Flag, href: "#", gradient: "from-teal-500 to-cyan-600" },
  { label: "Ban Appeals", icon: Scale, href: "#", gradient: "from-sky-500 to-cyan-600" },
  { label: "Server Settings", icon: Settings, href: "#", gradient: "from-slate-400 to-slate-600" },
  { label: "Announcements", icon: Bell, href: "#", gradient: "from-cyan-600 to-teal-700" },
  { label: "View Forums", icon: MessageSquare, href: "/forums", gradient: "from-teal-400 to-cyan-600" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }),
};

function StatusRow({ label, ip }: { label: string; ip: string }) {
  const status = useServerStatus(ip);
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-cyan-50 last:border-0">
      <div>
        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">{label}</p>
        <p className="text-sm font-bold text-slate-900 mt-0.5 font-mono">{ip}</p>
      </div>
      <div className="text-right">
        {status.loading ? (
          <span className="text-xs text-slate-400">Checking…</span>
        ) : status.online ? (
          <div className="flex flex-col items-end gap-0.5">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
              <span className="text-xs font-bold text-cyan-700">Online</span>
            </div>
            {status.players && <span className="text-[10px] text-slate-400">{status.players.online}/{status.players.max} players</span>}
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            <span className="text-xs font-bold text-red-500">Offline</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function StaffPortal() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen text-slate-900 font-sans relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-300/20 blur-[140px]" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 9, repeat: Infinity }} />
        <motion.div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-teal-300/20 blur-[120px]" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 11, repeat: Infinity, delay: 3 }} />
      </div>

      <header className="relative border-b border-cyan-200 z-10 sticky top-0">
        <div className="absolute inset-0 bg-white/90 backdrop-blur-md" />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center shadow-md shadow-cyan-200">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div className="flex items-center gap-2">
              <img src="/flug-smp-logo.png" alt="Flug SMP" className="h-6 object-contain" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <span className="text-slate-400 text-xs font-medium">Staff Portal</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 shadow-sm">
              <img src="https://crafatar.com/avatars/Muzammil_Escobar?overlay&size=20" alt="Muzammil_Escobar" className="w-5 h-5 rounded" onError={(e) => { e.currentTarget.src = "https://minotar.net/avatar/Muzammil_Escobar/20"; }} />
              <span className="text-xs font-semibold text-slate-700">Muzammil_Escobar</span>
              <span className="text-[10px] text-cyan-700 bg-cyan-100 border border-cyan-200 px-1.5 py-0.5 rounded font-bold">Owner</span>
            </div>
            <button onClick={() => setLocation("/staff-login")} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-all border border-slate-200">
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-10 space-y-10">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-2xl font-black text-slate-900">Welcome back, <span className="bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">Muzammil_Escobar</span></h1>
          <p className="text-slate-500 text-sm mt-1">Flug SMP Staff Dashboard — manage players, reports, and server settings.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} custom={i} variants={fadeUp} initial="hidden" animate="visible"
                whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(6,182,212,0.12)", transition: { duration: 0.15 } }}
                className="rounded-2xl border border-cyan-100 bg-white shadow-sm overflow-hidden"
              >
                <div className={`h-[3px] bg-gradient-to-r ${stat.gradient}`} />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.label}</span>
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{stat.change}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {staffActions.map((action, i) => {
                const Icon = action.icon;
                const isInternal = action.href.startsWith("/");
                return (
                  <motion.div key={action.label} custom={i} variants={fadeUp} initial="hidden" animate="visible">
                    {isInternal ? (
                      <Link href={action.href} className="group flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-cyan-100 bg-white hover:border-cyan-300 hover:shadow-md hover:shadow-cyan-100 transition-all text-center shadow-sm">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${action.gradient} shadow-sm`}><Icon className="w-5 h-5 text-white" /></div>
                        <span className="text-xs font-semibold text-slate-600 group-hover:text-slate-900 transition-colors leading-tight">{action.label}</span>
                      </Link>
                    ) : (
                      <button className="group flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-cyan-100 bg-white hover:border-cyan-300 hover:shadow-md hover:shadow-cyan-100 transition-all w-full text-center shadow-sm">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${action.gradient} shadow-sm`}><Icon className="w-5 h-5 text-white" /></div>
                        <span className="text-xs font-semibold text-slate-600 group-hover:text-slate-900 transition-colors leading-tight">{action.label}</span>
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Live Server Status */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl border border-cyan-100 bg-white shadow-sm overflow-hidden">
              <div className="h-[3px] bg-gradient-to-r from-cyan-400 to-teal-400" />
              <div className="px-5 py-4 border-b border-cyan-50 flex items-center gap-2">
                <Server className="w-4 h-4 text-cyan-600" />
                <h3 className="text-sm font-bold text-slate-900">Live Server Status</h3>
                <span className="ml-auto flex items-center gap-1.5 text-[11px]">
                  <motion.span className="w-1.5 h-1.5 rounded-full bg-cyan-500" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
                  <span className="text-cyan-600 font-semibold">Auto-refresh 60s</span>
                </span>
              </div>
              <div className="p-5 space-y-0.5">
                <StatusRow label="Primary (Java)" ip={PRIMARY_IP} />
                <StatusRow label="Secondary (Aternos)" ip={SECONDARY_IP} />
                <div className="pt-3 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">Version</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">Java 1.20+</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">Discord</p>
                    <a href="https://discord.gg/tGd3Y7vz8w" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-cyan-600 hover:text-cyan-800 transition-colors mt-0.5 block">discord.gg/tGd3Y7vz8w</a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-4">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl border border-cyan-100 bg-white shadow-sm overflow-hidden">
              <div className="h-[3px] bg-gradient-to-r from-teal-400 to-cyan-400" />
              <div className="px-5 py-4 border-b border-cyan-50 flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-600" />
                <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
              </div>
              <ul className="divide-y divide-cyan-50">
                {recentActivity.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <li key={i} className="flex items-start gap-3 px-5 py-3">
                      <div className={`w-7 h-7 rounded-lg ${item.bg} flex items-center justify-center shrink-0 mt-0.5 border border-cyan-100`}>
                        <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-600 leading-snug">{item.action}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{item.time}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </motion.div>

            <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl border border-cyan-100 bg-white shadow-sm overflow-hidden">
              <div className="h-[3px] bg-gradient-to-r from-teal-400 to-cyan-400" />
              <div className="px-5 py-4 border-b border-cyan-50 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-teal-600" />
                <h3 className="text-sm font-bold text-slate-900">Open Tickets</h3>
              </div>
              <div className="px-5 py-8 text-center">
                <CheckCircle className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <p className="text-sm text-slate-400 italic">No open tickets</p>
                <p className="text-xs text-slate-300 mt-1">All clear!</p>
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
                  <Link key={link.label} href={link.href} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-cyan-100 bg-white hover:bg-cyan-50 hover:border-cyan-300 transition-all text-sm text-slate-500 hover:text-slate-900 group shadow-sm">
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
