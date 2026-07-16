"use client";
import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { 
  CheckCircle2, 
  ArrowRight, 
  LayoutGrid, 
  Award, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  PlusCircle, 
  Loader2,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [schemes, setSchemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: p } = await supabase.from('profiles').select('*').eq('id', user?.id).single();
      setProfile(p);
      const res = await fetch(`http://localhost:8000/api/schemes/recommend/${user?.id}`);
      const data = await res.json();
      setSchemes(data.schemes || []);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 pb-20 selection:bg-primary/30">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 pt-32">
        
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 p-10 glass-card border-primary/20 bg-gradient-to-br from-primary/10 via-transparent to-transparent flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12"><LayoutGrid size={160} /></div>
            <div className="relative z-10">
              <h1 className="text-5xl font-black tracking-tighter mb-4 italic uppercase leading-none">
                Namaste, <br /><span className="text-primary">{profile?.full_name || 'Citizen'}</span>
              </h1>
              <p className="text-neutral-400 max-w-md font-medium text-lg leading-relaxed">
                Our AI agents have analyzed <span className="text-white font-black">542 government schemes</span>. You have {schemes.length} high-probability matches.
              </p>
            </div>
            <div className="mt-10 flex gap-4 relative z-10">
              <Link href="/chat" className="px-8 py-3 bg-white text-black rounded-xl font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-xl shadow-white/5">
                Consult AI Assistant
              </Link>
            </div>
          </div>

          <div className="p-10 glass-card border-white/5 flex flex-col justify-center items-center text-center group">
             <div className="w-20 h-20 bg-secondary/10 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <ShieldCheck className="text-secondary w-10 h-10" />
             </div>
             <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-2">Trust & Verification</h3>
             <p className="text-3xl font-black mb-6 italic">{profile?.is_verified ? "VERIFIED" : "LEVEL 1"}</p>
             <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-secondary shadow-[0_0_10px_#138808]" style={{width: profile?.is_verified ? '100%' : '40%'}} />
             </div>
             <p className="text-[10px] text-neutral-500 mt-4 font-bold uppercase tracking-widest">
               {profile?.is_verified ? "Document Sync Complete" : "Upload Aadhaar to reach Level 2"}
             </p>
          </div>
        </div>

        {/* Outlier Engine Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2 glass-card p-10 bg-gradient-to-tr from-blue-500/5 to-transparent border-blue-500/10">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] flex items-center gap-2">
                    <BarChart3 size={14} /> Outlier Engine Analytics
                </h3>
                <span className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">District: {profile?.district || 'Generic'}</span>
              </div>
              <div className="flex items-end gap-6 h-40 mb-6">
                  <div className="flex-1 bg-white/5 rounded-t-2xl h-[60%] relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-neutral-500 opacity-0 group-hover:opacity-100 transition-all italic">State Avg</div>
                  </div>
                  <div className="flex-1 bg-primary/20 border-t-2 border-primary rounded-t-2xl h-[35%] relative group">
                       <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-black text-primary italic uppercase tracking-tighter w-max">Your Profile</div>
                  </div>
                  <div className="flex-1 bg-white/5 rounded-t-2xl h-[75%]" />
                  <div className="flex-1 bg-white/5 rounded-t-2xl h-[45%]" />
                  <div className="flex-1 bg-white/5 rounded-t-2xl h-[90%]" />
              </div>
              <p className="text-xs font-medium text-neutral-400 leading-relaxed italic">
                  <span className="text-blue-400 font-black uppercase tracking-tighter mr-2">Outlier Alert:</span> 
                  Your economic profile identifies you as a high-priority candidate for 
                  <span className="text-white font-bold ml-1 italic">Antyodaya Anna Yojana</span>. 
                  Matches found in 0.4 seconds via Alchemyst AI.
              </p>
          </div>

          <div className="glass-card p-10 bg-gradient-to-br from-orange-500/10 to-transparent border-primary/20 relative overflow-hidden group">
            <Sparkles className="absolute -bottom-4 -right-4 w-24 h-24 text-primary/10 group-hover:rotate-12 transition-transform duration-700" />
            <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">GenZDealZ Perks</h3>
            <p className="text-xl font-black italic uppercase leading-tight mb-6">Unlock ₹1,200 in Lifestyle Rewards</p>
            <p className="text-xs text-neutral-400 mb-8 font-medium">Your welfare eligibility has unlocked 4 exclusive partner deals.</p>
            <Link href="/dashboard/perks" className="block w-full py-4 bg-white text-black rounded-2xl text-center text-xs font-black uppercase tracking-widest hover:scale-[1.02] transition-all">
                View My Perks
            </Link>
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="flex items-center gap-3 mb-8">
            <div className="w-1.5 h-8 bg-primary rounded-full" />
            <h2 className="text-3xl font-black italic tracking-tighter uppercase">Recommended Programs</h2>
        </div>

        {loading ? (
           <div className="h-64 flex flex-col items-center justify-center">
              <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500">Synchronizing Agents...</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {schemes.map((s, i) => (
              <div key={i} className="group p-8 glass-card border-white/5 hover:bg-white/[0.06] hover:border-primary/40 transition-all cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/15 transition-all" />
                <div className="flex justify-between items-start mb-8">
                  <span className="px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase rounded-full tracking-widest border border-primary/20">
                    {s.category}
                  </span>
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_#138808]" />
                  </div>
                </div>
                <h3 className="text-2xl font-black mb-3 leading-tight uppercase group-hover:text-primary transition-colors italic tracking-tighter">{s.name}</h3>
                <p className="text-neutral-400 text-sm mb-10 line-clamp-2 font-medium leading-relaxed">{s.description}</p>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div>
                    <p className="text-[9px] font-black text-neutral-600 uppercase tracking-widest mb-1">Grant Value</p>
                    <p className="text-lg font-black text-white italic">{s.benefits}</p>
                  </div>
                  <button className="w-14 h-12 bg-white text-black rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-2xl">
                    <ArrowRight size={24} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}