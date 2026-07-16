"use client";
import React, { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { Send, Bot, User, Loader2, Languages, Mic, Volume2 } from 'lucide-react';

export default function ChatPage() {
  const { user } = useAuth();
  const [lang, setLang] = useState('en');
  const [messages, setMessages] = useState([
    { role: 'bot', content: 'Namaste! I can assist you in English, Hindi, or Tamil. How can I help?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = async (e: any) => {
    e.preventDefault();
    if (!input) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);
    setInput('');

    try {
      const res = await fetch('http://localhost:8000/api/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, user_id: user?.id, lang: lang })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'bot', content: data.response }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', content: 'Agent connection lost...' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#0a0a0a] text-white">
      <Navbar />
      <div className="flex-1 max-w-5xl mx-auto w-full pt-24 pb-6 flex gap-6 px-4 overflow-hidden">
        
        {/* Left Side: Chat */}
        <div className="flex-1 flex flex-col glass-card overflow-hidden">
          <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Gnani.ai Real-time Voice Link</span>
            </div>
            <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value)}
                className="bg-neutral-900 border border-white/10 text-[10px] font-bold rounded-lg px-2 py-1 outline-none"
            >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="ta">Tamil</option>
            </select>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center border ${m.role === 'user' ? 'bg-primary/20 border-primary/20' : 'bg-white/10 border-white/10'}`}>
                    {m.role === 'bot' ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white/5 border border-white/10 rounded-tl-none'}`}>
                    {m.content}
                    {m.role === 'bot' && (
                        <button className="block mt-2 opacity-50 hover:opacity-100 transition-all">
                            <Volume2 size={14} />
                        </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {loading && <div className="flex gap-2 items-center text-primary text-xs font-bold animate-pulse"><Loader2 className="animate-spin" /> ALCHEMYST AGENTS THINKING...</div>}
          </div>

          <form onSubmit={sendMessage} className="p-4 border-t border-white/5 bg-neutral-900/50">
            <div className="relative">
              <Mic className="absolute left-4 top-4 text-neutral-500 hover:text-primary cursor-pointer transition-colors" />
              <input 
                className="w-full bg-white/5 border border-white/10 p-4 pl-12 pr-16 rounded-2xl outline-none focus:border-primary transition-all text-sm" 
                placeholder="Type or Speak your question..." 
                value={input} 
                onChange={e => setInput(e.target.value)} 
              />
              <button className="absolute right-2 top-2 p-2 bg-primary rounded-xl hover:scale-105 transition-all">
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Alchemyst AI Agent Terminal */}
        <div className="w-80 hidden lg:flex flex-col gap-6">
            <div className="flex-1 glass-card p-6 overflow-hidden flex flex-col">
                <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Alchemyst Agent Logs</h3>
                <div className="flex-1 font-mono text-[10px] text-green-500/80 space-y-2 overflow-y-auto">
                    <p className="">[SYSTEM] Initializing Bharat-Agent-01...</p>
                    <p className="text-white/40">[AUTH] User Identity Verified via Supabase</p>
                    <p className="">[FETCH] Connecting to Ministry API...</p>
                    <p className="text-blue-400">[AI] Gemini-Pro calculating weights...</p>
                    <p className="">[SUCCESS] Found 3 Eligibility matches.</p>
                    <div className="w-full h-1 bg-white/5 mt-4"><div className="w-2/3 h-full bg-green-500 animate-pulse" /></div>
                </div>
            </div>
            
            <div className="glass-card p-6 bg-gradient-to-br from-orange-500/10 to-transparent">
                <p className="text-[10px] font-black text-neutral-400 uppercase mb-2">Slashy Workflow</p>
                <p className="text-xs font-bold">Dev Sync Active</p>
            </div>
        </div>
      </div>
    </div>
  );
}