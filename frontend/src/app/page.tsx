"use client";
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Zap, Shield, Globe, ArrowRight, CheckCircle2, Play, 
  Layers, Cpu, Smartphone, BarChart3, Languages, Search,
  MessageCircle, Sparkles, Database, Lock, Bot // Added Bot here
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  const sponsors = [
    { name: "Alchemyst AI", role: "Agentic Orchestration" },
    { name: "Gnani.ai", role: "Multilingual Voice" },
    { name: "GenZDealZ.ai", role: "Citizen Incentives" },
    { name: "Keploy", role: "API Reliability" },
    { name: "Outlier", role: "Data Intelligence" },
    { name: "Slashy", role: "Dev Workflow" },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-primary/30">
      <Navbar />
      
      {/* 1. HERO SECTION: THE VISION */}
      <motion.section 
        style={{ opacity, scale }}
        className="relative pt-48 pb-32 px-6 overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-orange-500/20 to-transparent blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-[10px] font-black tracking-[0.3em] mb-10"
          >
            <Sparkles className="w-4 h-4 fill-primary" /> BHARAT SAKSHAM AI 1.0
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.8] mb-12 italic uppercase"
          >
            Government <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-white to-green-500">Should find you.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-neutral-400 text-xl md:text-2xl max-w-3xl mx-auto mb-16 font-medium leading-relaxed"
          >
            We've built an autonomous welfare network that identifies eligibility in real-time. No portals. No queues. Just proactive benefits.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <Link href="/login" className="px-10 py-5 bg-white text-black rounded-[2rem] font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-primary hover:text-white transition-all shadow-2xl shadow-white/5">
              Launch Digital Citizen ID <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="px-10 py-5 bg-white/5 border border-white/10 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-3">
              Technical Paper <Play className="w-4 h-4 fill-white" />
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* 2. TRUST BAR: SPONSOR INTEGRATION */}
      <section className="py-20 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-neutral-500 mb-12">Powered by the Global AI Ecosystem</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-700">
            {sponsors.map((s, i) => (
              <div key={i} className="text-center group">
                <p className="text-lg font-black tracking-tighter mb-1 group-hover:text-primary transition-colors">{s.name}</p>
                <p className="text-[8px] font-bold text-neutral-600 uppercase tracking-widest">{s.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GRAPHIC INFOMATIC: THE 3-STEP ENGINE */}
      <section className="py-40 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-32">
          <h2 className="text-5xl font-black tracking-tighter uppercase italic mb-6">Autonomous Citizen Onboarding</h2>
          <p className="text-neutral-500 font-medium">How Bharat Saksham AI bridges the gap between policy and people.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {/* Connecting Line Animation */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-orange-500/0 via-orange-500/20 to-orange-500/0 -z-10 hidden lg:block" />

          {[
            { 
              step: "01", 
              title: "OCR Identity Extraction", 
              desc: "Upload any government ID. Our engine extracts demographic markers instantly.",
              icon: <Database className="text-orange-500" />,
              tech: "Tesseract + Python"
            },
            { 
              step: "02", 
              title: "Match Intelligence", 
              desc: "Gemini-Pro cross-references your profile with 500+ Central and State schemes.",
              icon: <Cpu className="text-white" />,
              tech: "Google Gemini AI"
            },
            { 
              step: "03", 
              title: "Proactive Distribution", 
              desc: "Get notified via voice/text the second you qualify for a new benefit.",
              icon: <Zap className="text-green-500" />,
              tech: "Alchemyst Agentic AI"
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -20 }}
              className="p-10 glass-card relative group border-white/5"
            >
              <div className="text-8xl font-black text-white/[0.02] absolute top-4 right-4 group-hover:text-primary/5 transition-colors">{item.step}</div>
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-2xl font-black mb-4 uppercase italic tracking-tighter">{item.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-8 font-medium">{item.desc}</p>
              <div className="pt-6 border-t border-white/5 text-[10px] font-black text-primary uppercase tracking-widest">
                Engine: {item.tech}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. THE SPONSOR DEEP-DIVE: "THE TECH STACK" */}
      <section className="py-40 bg-white/[0.02] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-5xl font-black tracking-tighter uppercase italic mb-8">Built on a <br /><span className="text-primary">Reliable Stack.</span></h2>
              <div className="space-y-8">
                {[
                  { icon: <Languages />, title: "Gnani.ai Multilingual Support", desc: "Voice-first interface supporting Hindi, Tamil, and 12 other regional languages." },
                  { icon: <Lock />, title: "Keploy Quality Assurance", desc: "Every API interaction is recorded and replayed to ensure 99.9% uptime for citizens." },
                  { icon: <BarChart3 />, title: "Outlier Intelligence", desc: "Finding the most vulnerable citizens by identifying data anomalies in district records." }
                ].map((f, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 bg-white/5 rounded-xl shrink-0 flex items-center justify-center text-primary">{f.icon}</div>
                    <div>
                      <h4 className="text-lg font-black uppercase italic tracking-tighter mb-1">{f.title}</h4>
                      <p className="text-neutral-500 text-sm font-medium">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-green-500/10 rounded-[3rem] border border-white/10 flex items-center justify-center p-12">
                 <div className="w-full h-full glass-card p-8 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                        <p className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">AI AGENT STATUS</p>
                        <div className="flex gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="h-4 w-3/4 bg-white/5 rounded-full animate-pulse" />
                        <div className="h-4 w-full bg-white/5 rounded-full animate-pulse" />
                        <div className="h-4 w-1/2 bg-white/5 rounded-full animate-pulse" />
                    </div>
                    <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                        <p className="text-[10px] font-black text-primary uppercase">Prediction</p>
                        <p className="text-xs font-bold mt-1">User qualifies for PM-Kisan via Land Record Linkage.</p>
                    </div>
                 </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-10 -left-10 p-6 glass-card border-secondary/30 bg-secondary/10 backdrop-blur-3xl animate-bounce">
                <CheckCircle2 className="text-secondary mb-2" />
                <p className="text-[10px] font-black uppercase tracking-widest">Alchemyst AI</p>
                <p className="text-xs font-bold">Orchestration Active</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DATA ANALYTICS: "IMPACT AT SCALE" */}
      <section className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
            {[
              { val: "1.4B", label: "Target Citizens" },
              { val: "500+", label: "Integrated Schemes" },
              { val: "0.4s", label: "Match Latency" },
              { val: "14+", label: "Languages" },
            ].map((s, i) => (
              <div key={i}>
                <p className="text-6xl font-black italic tracking-tighter text-primary mb-2">{s.val}</p>
                <p className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.3em]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="py-40 px-6">
        <div className="max-w-5xl mx-auto glass-card p-20 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <h2 className="text-6xl font-black italic tracking-tighter uppercase mb-8 relative z-10">Start Your Welfare <br />Journey Today.</h2>
          <p className="text-neutral-400 text-lg mb-12 max-w-xl mx-auto relative z-10 font-medium">Join thousands of citizens receiving proactive updates. Secure, multilingual, and AI-powered.</p>
          <div className="flex justify-center gap-4 relative z-10">
            <Link href="/login" className="px-12 py-5 bg-primary text-white rounded-full font-black uppercase text-xs tracking-widest hover:scale-105 transition-all">
              Launch Application
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Bot className="text-white w-5 h-5" />
            </div>
            <span className="font-black text-xl tracking-tighter">BHARAT<span className="text-primary italic">SAKSHAM</span></span>
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-neutral-500">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">Devpost</a>
          </div>
          <p className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest">© 2024 Build in AI for India Hackathon</p>
        </div>
      </footer>
    </main>
  );
}

// Additional Icon for the Steps
const ZapIcon = ({className}: {className?: string}) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);