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
    if (!username.trim() || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }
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
    <div className="min-h-screen dark bg-[#050d0f] text-white font-sans flex flex-col relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-cyan-600/8 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-teal-500/6 blur-[120px]" />
      </div>

      <header className="relative border-b border-cyan-500/10 z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#071419] to-[#050d0f]" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-5 flex items-center gap-4">
          <Link href="/" className="flex items-center gap-1.5 text-white/40 hover:text-white transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <div className="w-px h-4 bg-white/10" />
          <span className="text-lg font-black">
            <span className="bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent">Flug</span>
            <span className="text-white"> SMP</span>
            <span className="text-white/30 font-medium text-sm ml-2">Staff Portal</span>
          </span>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 py-16 relative z-10">
        <motion.div
          className="w-full max-w-sm"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/30 to-teal-500/20 blur-xl scale-150" />
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-black text-white">Staff Login</h1>
            <p className="text-white/35 text-sm mt-1 text-center">Flug SMP internal staff dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase tracking-widest">Username</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Minecraft username"
                  autoComplete="username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 text-sm font-medium focus:outline-none focus:border-cyan-500/60 focus:bg-white/[0.07] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Staff password"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 text-sm font-medium focus:outline-none focus:border-cyan-500/60 focus:bg-white/[0.07] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <p className="text-sm text-red-300">{error}</p>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg shadow-cyan-500/25 mt-2"
            >
              {loading ? "Authenticating…" : "Login to Staff Portal"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-white/20">Staff-only. Unauthorized access is prohibited.</p>
            <Link href="/" className="text-xs text-cyan-400/40 hover:text-cyan-400 transition-colors mt-1 block">← Return to Flug SMP</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
