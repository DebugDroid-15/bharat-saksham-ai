"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import { Sparkles, ShoppingBag, CreditCard, Gift, Zap, ArrowLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function PerksPage() {
  const perks = [
    { brand: "Amazon India", offer: "₹100 Off on Grocery", status: "Unlocked", icon: <ShoppingBag />, color: "bg-orange-500" },
    { brand: "Jio", offer: "Extra 2GB Data / Day", status: "Unlocked", icon: <Zap />, color: "bg-blue-500" },
    { brand: "Zomato", offer: "Free Delivery (30 Days)", status: "Locked", icon: <Gift />, color: "bg-red-500" }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white pb-20 selection:bg-primary/30">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 pt-32">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-neutral-500 hover:text-primary transition-colors mb-10">
            <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        <div className="p-12 glass-card bg-gradient-to-br from-primary/20 via-transparent to-transparent border-primary/20 mb-12 relative overflow-hidden">
            <Sparkles className="absolute top-0 right-0 p-8 opacity-10 w-64 h-64 rotate-12" />
            <h1 className="text-6xl font-black italic tracking-tighter uppercase mb-6 leading-[0.8]">
                Citizen <br /><span className="text-primary">Perks</span>
            </h1>
            <p className="text-xl text-neutral-400 max-w-xl font-medium leading-relaxed">
                Powered by <span className="text-white font-black italic">GenZDealZ.ai</span>. 
                Your welfare status is your new credit score. High-trust citizens unlock massive savings.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {perks.map((p, i) => (
                <div key={i} className={`p-10 glass-card border-white/5 relative group transition-all duration-500 ${p.status === 'Locked' ? 'opacity-40 grayscale' : 'hover:border-primary/40 hover:-translate-y-2'}`}>
                    <div className={`w-14 h-14 ${p.status === 'Locked' ? 'bg-white/5' : p.color + '/20'} rounded-2xl flex items-center justify-center mb-8 shadow-2xl`}>
                        {React.cloneElement(p.icon as React.ReactElement, { size: 28, className: p.status === 'Locked' ? 'text-neutral-500' : p.color.replace('bg-', 'text-') })}
                    </div>
                    <h3 className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em] mb-2">{p.brand}</h3>
                    <p className="text-2xl font-black mb-8 italic uppercase tracking-tighter leading-none">{p.offer}</p>
                    
                    <div className="flex items-center gap-2 mb-8">
                        <CheckCircle2 size={14} className={p.status === 'Unlocked' ? 'text-secondary' : 'text-neutral-600'} />
                        <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">{p.status}</span>
                    </div>

                    <button 
                        disabled={p.status === 'Locked'}
                        className={`w-full py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all shadow-xl ${p.status === 'Unlocked' ? 'bg-white text-black hover:bg-primary hover:text-white' : 'bg-white/5 text-white/20 cursor-not-allowed'}`}
                    >
                        {p.status === 'Unlocked' ? 'Claim Voucher' : 'Complete Profile'}
                    </button>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}