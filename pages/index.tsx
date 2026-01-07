import { useState, useEffect, useRef } from "react";
import Head from "next/head";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Grid, Layers, Terminal, Server, Shield, Activity, ChevronRight, Cpu, Code2, Lock } from "lucide-react";
import LoadingScreen from "@/components/LoadingScreen";
import { Button } from "@/components/ui/Button";
import Cursor from "@/components/Cursor";
import { GlitchText } from "@/components/ui/GlitchText";
import { cn } from "@/lib/utils";

const modules = [
  { name: "Web Systems", desc: "Scalable and maintainable web-based systems", icon: Grid },
  { name: "Automation & Workflows", desc: "Process automation and system orchestration", icon: Cpu },
  { name: "Internal Tools", desc: "Custom tools for internal business operations", icon: Terminal },
];

const activeSystems = [
  { id: "SYS_01", status: "Operational", load: "34%" },
  { id: "SYS_02", status: "Optimization", load: "89%" },
  { id: "SYS_03", status: "Secure", load: "12%" },
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  // Signature Element: Interactive Terminal Log
  const [logs, setLogs] = useState<string[]>([]);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      const messages = ["Scanning port 3000...", "Optimizing assets...", "Verifying integrity...", "Ping: 12ms", "Packets secure"];
      const msg = messages[Math.floor(Math.random() * messages.length)];
      setLogs(prev => [...prev.slice(-4), `> ${msg}`]);
    }, 2500);
    return () => clearInterval(interval);
  }, [isLoading]);

  return (
    <>
      <Head>
        <title>System | Digital Systems Engineering</title>
        <meta name="description" content="We don’t build software — we engineer systems." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Cursor />

      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <div className="min-h-screen flex flex-col relative bg-background overflow-x-hidden selection:bg-neon-green/20 selection:text-neon-green">

          {/* Animated Background Noise */}
          <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0"
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise%22%3E%3C/svg%3E")' }}
          />

          {/* Fixed System Status Navigation */}
          <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-background/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse group-hover:scale-125 transition-transform" />
                <span className="font-mono text-xs tracking-widest text-text-secondary group-hover:text-neon-green transition-colors">SYSTEM_OS v2.0</span>
              </div>
              <div className="hidden md:flex gap-6 text-[10px] font-mono uppercase text-text-secondary">
                <span>Mem: 64%</span>
                <span>Net: Secure</span>
                <span>Uptime: 99.9%</span>
              </div>
            </div>
          </header>

          <main className="flex-grow pt-14 z-10">
            {/* 1. Initialization (Hero) */}
            <motion.section
              style={{ opacity, scale }}
              className="relative px-6 h-[90vh] flex flex-col justify-center items-center text-center border-b border-white/5"
            >
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[500px] w-full bg-neon-green/5 blur-[120px] rounded-full pointer-events-none" />

              <GlitchText text="CHAOS DETECTED" className="text-xs font-mono text-electric-purple mb-6 tracking-[0.2em]" />

              <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-8 leading-none mix-blend-screen">
                <span className="block text-text-secondary opacity-50 text-4xl md:text-6xl mb-2">Engineering</span>
                ORDER
              </h1>

              <p className="max-w-xl text-text-secondary text-lg md:text-xl leading-relaxed mb-12">
                We don't just build software. We architect <span className="text-foreground border-b border-neon-green/50">digital control systems</span> that scale, analyze, and optimize themselves.
              </p>

              <Button size="lg" className="rounded-none border-neon-green/30 hover:border-neon-green text-neon-green hover:bg-neon-green/10">
                [ INITIALIZE PROJECT Protocol ]
              </Button>
            </motion.section>

            {/* 2. System Scan (Running Log + Mission) */}
            <section className="py-32 border-b border-white/5 bg-white/[0.01]">
              <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-6">System Scan</h2>
                  <p className="text-text-secondary mb-8 leading-relaxed">
                    Most digital products are fragile. They break under pressure. Our engineered systems are designed to thrive in chaos, bringing logic to complex business operations.
                  </p>
                  <ul className="space-y-4 font-mono text-sm text-text-secondary">
                    <li className="flex items-center gap-3">
                      <span className="text-neon-green">✓</span> <span className="border-b border-white/10 pb-1 w-full relative group"><span className="absolute bottom-0 left-0 w-0 h-px bg-neon-green transition-all group-hover:w-full" />Fault-tolerant architecture</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-neon-green">✓</span> <span className="border-b border-white/10 pb-1 w-full relative group"><span className="absolute bottom-0 left-0 w-0 h-px bg-neon-green transition-all group-hover:w-full" />Self-healing capabilities</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-neon-green">✓</span> <span className="border-b border-white/10 pb-1 w-full relative group"><span className="absolute bottom-0 left-0 w-0 h-px bg-neon-green transition-all group-hover:w-full" />Automated optimization</span>
                    </li>
                  </ul>
                </div>

                {/* Signature Element: Live Terminal */}
                <div className="bg-[#050505] border border-white/10 p-6 font-mono text-xs rounded-lg shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-20" />
                  <div className="flex justify-between text-text-secondary mb-4 border-b border-white/5 pb-2">
                    <span>TERMINAL_OUTPUT</span>
                    <span className="text-neon-green animate-pulse">● LIVE</span>
                  </div>
                  <div className="space-y-2 h-40 overflow-hidden flex flex-col justify-end" ref={logRef}>
                    {logs.map((log, i) => (
                      <div key={i} className="text-text-secondary/70">
                        <span className="text-electric-purple mr-2">root@system:~$</span>
                        {log}
                      </div>
                    ))}
                    <div className="w-2 h-4 bg-neon-green animate-pulse inline-block" />
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Active Systems (Modules) */}
            <section className="py-32 px-6 overflow-hidden">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-end justify-between mb-20">
                  <div>
                    <GlitchText text="CORE MODULES" className="text-4xl font-bold mb-2 block" />
                    <p className="text-text-secondary font-mono text-xs">/active_services/public</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {modules.map((mod, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group relative bg-[#050505] border border-white/10 p-8 hover:border-neon-green/50 transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="absolute top-4 right-4 text-xs font-mono text-text-secondary group-hover:text-neon-green">
                        MOD_0{i + 1}
                      </div>
                      <mod.icon className="w-10 h-10 mb-8 text-text-secondary group-hover:text-neon-green transition-colors" />
                      <h3 className="text-xl font-bold mb-2">{mod.name}</h3>
                      <p className="text-text-secondary text-sm leading-relaxed">{mod.desc}</p>

                      <div className="absolute bottom-0 left-0 w-full h-1 bg-neon-green scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. Active Systems Dash (Visual Break) */}
            <section className="py-24 border-y border-white/5 bg-white/[0.02]">
              <div className="max-w-7xl mx-auto px-6">
                <h3 className="text-xs font-mono uppercase text-text-secondary mb-8 tracking-widest text-center">System Status Monitor</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {activeSystems.map((sys, i) => (
                    <div key={i} className="flex flex-col items-center justify-center p-6 border border-white/5 hover:bg-white/5 transition-colors cursor-crosshair group">
                      <div className="text-2xl font-bold font-mono mb-1 group-hover:text-electric-purple transition-colors">{sys.load}</div>
                      <div className="text-[10px] uppercase text-text-secondary mb-2">{sys.id}</div>
                      <div className="px-2 py-0.5 rounded-full bg-neon-green/10 text-neon-green text-[10px] border border-neon-green/20">
                        {sys.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. Access Request (Footer Form) */}
            <section id="access" className="py-32 relative">
              <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
                <h2 className="text-5xl font-bold mb-6">Initialize</h2>
                <p className="text-text-secondary mb-12">
                  Nothing random here. Order restored. <br />
                  Submit credentials to begin logic application.
                </p>

                <form className="text-left space-y-2 group">
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-xs font-mono text-neon-green">{'>'}</span>
                    <input type="text" className="w-full bg-background border border-white/20 px-8 py-3 text-sm focus:outline-none focus:border-neon-green transition-colors text-foreground placeholder:text-text-secondary/30 font-mono" placeholder="Subject Name" />
                  </div>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-xs font-mono text-neon-green">{'>'}</span>
                    <textarea className="w-full bg-background border border-white/20 px-8 py-3 text-sm focus:outline-none focus:border-neon-green transition-colors h-32 text-foreground placeholder:text-text-secondary/30 font-mono" placeholder="Input System Parameters..." />
                  </div>
                  <Button className="w-full rounded-none h-14 text-sm tracking-widest hover:bg-neon-green hover:text-black transition-all" size="lg">
                    EXECUTE REQUEST
                  </Button>
                </form>
              </div>

              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-electric-purple/10 via-background to-background pointer-events-none opacity-50" />
            </section>
          </main>

          <footer className="border-t border-white/10 py-8 bg-background relative z-10">
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-[10px] font-mono uppercase text-text-secondary/50">
              <div>© {new Date().getFullYear()} SYSTEM_OS</div>
              <div>Status: ALL_SYSTEMS_GO</div>
            </div>
          </footer>
        </div>
      )}
    </>
  );
}
