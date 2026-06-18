import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Shield, ArrowLeft, Eye, EyeOff, Lock, User, AlertCircle } from "lucide-react";

const STAFF_CREDENTIALS: Record<string, string> = {
  muzammil_escobar: "flugsmp2026",
  fluger: "flugsmp2026",
  itz_swiftness: "flugsmp2026",
  pvp_carl: "flugsmp2026",
  sirvenn: "flugsmp2026",
};

export default function StaffLogin() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password.trim()) { setError("Please enter your username and password."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const key = username.trim().toLowerCase();
      if (STAFF_CREDENTIALS[key] && password === STAFF_CREDENTIALS[key]) {
        setLocation("/staff-portal");
      } else {
        setError("Invalid credentials. Contact the server owner if locked out.");
      }
    }, 900);
  };

  return (
    <div className="min-h-screen text-slate-900 font-sans flex flex-col relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-cyan-300/25 blur-[140px]" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity }} />
        <motion.div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-teal-300/20 blur-[120px]" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 10, repeat: Infinity, delay: 2 }} />
      </div>

      <header className="relative border-b border-cyan-200 z-10 bg-white/70 backdrop-blur-md">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-5 flex items-center gap-4">
          <Link href="/" className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <div className="w-px h-4 bg-cyan-200" />
          <div className="flex items-center gap-2">
            <img src="/flug-smp-logo.png" alt="Flug SMP" className="h-7 object-contain" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <span className="text-slate-400 font-medium text-sm">Staff Portal</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 py-16 relative z-10">
        <motion.div className="w-full max-w-sm" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}>
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4">
              <div className="absolute inset-0 rounded-2xl bg-cyan-400/30 blur-xl scale-150" />
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center shadow-lg shadow-cyan-300/40">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-black text-slate-900">Staff Login</h1>
            <p className="text-slate-500 text-sm mt-1 text-center">Flug SMP internal staff dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Username</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Minecraft username" autoComplete="username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-300 text-sm font-medium focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition-all shadow-sm" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Staff password" autoComplete="current-password"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-300 text-sm font-medium focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition-all shadow-sm" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-red-50 border border-red-200">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <p className="text-sm text-red-600">{error}</p>
              </motion.div>
            )}

            <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.97 }}
              className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-400 hover:to-teal-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg shadow-cyan-200/50 mt-2"
            >
              {loading ? "Authenticating…" : "Login to Staff Portal"}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-slate-400">Staff-only. Unauthorized access is prohibited.</p>
            <Link href="/" className="text-xs text-cyan-600 hover:text-cyan-800 transition-colors mt-1 block font-medium">← Return to Flug SMP</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
