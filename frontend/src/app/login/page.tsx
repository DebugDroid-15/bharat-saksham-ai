"use client";
import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Bot, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const demoLogin = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: "test@citizen.com",
      password: "password123"
    });
    if (error) alert("Demo user not found. Create test@citizen.com in Supabase first.");
    else router.push('/dashboard');
    setLoading(false);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-neutral-950">
      <div className="glass-card p-10 w-full max-w-md text-center border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl">
        <Bot className="w-16 h-16 text-primary mx-auto mb-6" />
        <h1 className="text-3xl font-bold mb-2">Bharat Saksham</h1>
        <p className="text-neutral-400 mb-8 text-sm uppercase tracking-widest font-bold">Hackathon Demo Access</p>
        <button 
          onClick={demoLogin}
          disabled={loading}
          className="w-full py-4 bg-primary text-white rounded-xl font-bold hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
        >
          {loading ? "Accessing..." : "One-Click Demo Login"} <Sparkles className="w-5 h-5 fill-white" />
        </button>
      </div>
    </div>
  );
}