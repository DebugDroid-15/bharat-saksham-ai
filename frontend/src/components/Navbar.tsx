"use client";
import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Bot, User as UserIcon, LogOut, LayoutDashboard, MessageSquare } from 'lucide-react';

export default function Navbar() {
  const { user, signOut } = useAuth();

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-neutral-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-primary rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-all">
            <Bot className="text-white w-6 h-6" />
          </div>
          <span className="font-black text-2xl tracking-tighter">
            BHARAT<span className="text-primary italic">SAKSHAM</span>
          </span>
        </Link>

        <div className="flex items-center gap-8">
          {user ? (
            <>
              <Link href="/dashboard" className="flex items-center gap-2 text-sm font-bold text-neutral-400 hover:text-white transition-colors">
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
              <Link href="/chat" className="flex items-center gap-2 text-sm font-bold text-neutral-400 hover:text-white transition-colors">
                <MessageSquare className="w-4 h-4" /> AI Assistant
              </Link>
              <div className="h-6 w-[1px] bg-white/10 mx-2" />
              <Link href="/profile" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                <UserIcon className="w-5 h-5 text-primary" />
              </Link>
              <button onClick={() => signOut()} className="text-neutral-500 hover:text-red-500 transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
            <Link href="/login" className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-black hover:bg-primary hover:text-white transition-all shadow-xl shadow-white/5">
              GET STARTED
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}