import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Star, Award, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const votingSites = [
    {
      name: "TopMinecraft.net",
      description: "Vote every 24 hours. Rewards: 1x Vote Key, $1000 in-game.",
      icon: Star,
      url: "https://staffs.vote/site1"
    },
    {
      name: "MinecraftServers.org",
      description: "Vote every 12 hours. Rewards: 2x Vote Keys, Rare cosmetic.",
      icon: Award,
      url: "https://staffs.vote/site2"
    },
    {
      name: "Planet Minecraft",
      description: "Vote daily for a chance to win the top monthly reward crate.",
      icon: Trophy,
      url: "https://staffs.vote/site3"
    }
  ];

  return (
    <div className="min-h-[100dvh] w-full text-foreground relative overflow-hidden dark">
      {/* Background Watermark */}
      <div className="watermark-bg font-mono">Muzammil_Escobar</div>

      {/* Fixed Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-lg border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="font-mono text-2xl font-bold tracking-wider" data-testid="link-logo">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Esco</span>
            <span className="text-white">MC</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-white/80 hover:text-white transition-colors" data-testid="link-home">Home</Link>
            <Link href="/" className="text-sm font-medium text-blue-400" data-testid="link-vote">Vote</Link>
            <Link href="/" className="text-sm font-medium text-white/80 hover:text-white transition-colors" data-testid="link-rewards">Rewards</Link>
            <Link href="/" className="text-sm font-medium text-white/80 hover:text-white transition-colors" data-testid="link-community">Community</Link>
          </nav>

          <a href="https://staffs.vote" target="_blank" rel="noopener noreferrer" data-testid="button-staff-portal">
            <Button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-medium border-none shadow-lg shadow-blue-500/25">
              Staff Portal
            </Button>
          </a>
        </div>
      </header>

      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="relative container mx-auto px-6 py-20 min-h-[60vh] flex items-center">
          <div className="glow-blob" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="space-y-6"
            >
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight font-mono leading-tight">
                Support <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">EscoMC</span>
              </h1>
              <p className="text-lg md:text-xl text-white/70 max-w-lg leading-relaxed font-sans">
                Vote daily to earn exclusive in-game rewards, rise through the ranks, and help grow the community.
              </p>
              <div className="pt-4 flex items-center gap-4">
                <Button 
                  size="lg"
                  className="pulse-btn bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-lg font-bold px-8 h-14 rounded-xl border-none"
                  onClick={() => document.getElementById('vote-section')?.scrollIntoView({ behavior: 'smooth' })}
                  data-testid="button-scroll-vote"
                >
                  START VOTING
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="flex justify-center md:justify-end"
            >
              <div className="relative w-64 h-96 drop-shadow-2xl">
                <img 
                  src="https://crafatar.com/renders/body/NotMoonXD?overlay&scale=10" 
                  alt="Minecraft Skin"
                  className="w-full h-full object-contain filter drop-shadow-[0_0_30px_rgba(59,130,246,0.3)]"
                  onError={(e) => {
                    e.currentTarget.src = "https://minotar.net/body/NotMoonXD/200.png";
                  }}
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Vote Cards Grid */}
        <section id="vote-section" className="container mx-auto px-6 py-24 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-mono font-bold text-white tracking-wide">Cast Your Vote</h2>
            <p className="text-white/60 font-sans max-w-xl mx-auto">Select a list below to vote for EscoMC. Enter your Minecraft username on the site to claim your rewards instantly.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {votingSites.map((site, index) => (
              <motion.div
                key={site.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="vote-card rounded-2xl p-8 flex flex-col items-center text-center space-y-6"
                data-testid={`card-vote-${index}`}
              >
                <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  <site.icon className="w-8 h-8 text-blue-400" />
                </div>
                
                <div className="space-y-2 flex-1">
                  <h3 className="text-xl font-bold text-white font-mono">{site.name}</h3>
                  <p className="text-sm text-white/70 font-sans leading-relaxed">{site.description}</p>
                </div>

                <a 
                  href={site.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full"
                  data-testid={`button-vote-${index}`}
                >
                  <Button className="w-full pulse-btn bg-blue-600/80 hover:bg-blue-500 text-white font-bold h-12 rounded-xl border border-blue-400/30">
                    VOTE NOW
                  </Button>
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Staff Banner */}
        <section className="container mx-auto px-6 py-12 relative z-10">
          <div className="bg-gradient-to-r from-blue-900/40 to-slate-900/80 border border-blue-500/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 bg-gradient-to-b from-blue-400 to-cyan-400 h-full"></div>
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl font-bold text-white font-mono">Staff Member?</h3>
              <p className="text-white/70 font-sans">Access the internal EscoMC dashboard to manage the network.</p>
            </div>
            <a href="https://staffs.vote" target="_blank" rel="noopener noreferrer" data-testid="button-staff-login-banner">
              <Button variant="outline" className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:text-white h-12 px-8 font-medium">
                Staff Login
              </Button>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/20 backdrop-blur-md relative z-10">
        <div className="container mx-auto px-6 py-8 flex flex-col items-center justify-center">
          <p className="text-sm text-white/40 font-sans text-center">
            © 2026 EscoMC Network. Not an official Minecraft product.<br/>
            Not approved by or associated with Mojang or Microsoft.
          </p>
        </div>
      </footer>
    </div>
  );
}
