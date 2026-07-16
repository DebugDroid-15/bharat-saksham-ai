"use client";
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { Save, User, Loader2 } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    full_name: '', age: '', income_annual: '', gender: 'Male'
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) fetchP();
  }, [user]);

  const fetchP = async () => {
    const { data } = await supabase.from('profiles').select('*').eq('id', user?.id).single();
    if (data) setProfile({
      full_name: data.full_name || '',
      age: data.age?.toString() || '',
      income_annual: data.income_annual?.toString() || '',
      gender: data.gender || 'Male'
    });
  };

  const handleSave = async (e: any) => {
    e.preventDefault();
    setSaving(true);
    await supabase.from('profiles').upsert({
      id: user?.id,
      ...profile,
      age: parseInt(profile.age),
      income_annual: parseFloat(profile.income_annual)
    });
    alert("Profile Updated!");
    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Navbar />
      <div className="max-w-2xl mx-auto pt-32 px-4">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <User className="text-primary" /> Citizen Profile
        </h1>
        <form onSubmit={handleSave} className="space-y-6 bg-white/5 p-8 rounded-3xl border border-white/10">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2 col-span-2">
              <label className="text-xs font-bold text-neutral-500 uppercase">Full Name</label>
              <input className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-primary" 
                value={profile.full_name} onChange={e => setProfile({...profile, full_name: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-500 uppercase">Age</label>
              <input type="number" className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-primary" 
                value={profile.age} onChange={e => setProfile({...profile, age: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-500 uppercase">Annual Income</label>
              <input type="number" className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-primary" 
                value={profile.income_annual} onChange={e => setProfile({...profile, income_annual: e.target.value})} />
            </div>
            <div className="space-y-2 col-span-2">
              <label className="text-xs font-bold text-neutral-500 uppercase">Gender</label>
              <select className="w-full bg-neutral-900 border border-white/10 p-3 rounded-xl outline-none focus:border-primary appearance-none" 
                value={profile.gender} onChange={e => setProfile({...profile, gender: e.target.value})}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>
          <button className="w-full py-4 bg-primary rounded-xl font-bold hover:brightness-110 flex items-center justify-center gap-2 transition-all">
            {saving ? <Loader2 className="animate-spin" /> : <><Save className="w-5 h-5" /> Save Profile</>}
          </button>
        </form>
      </div>
    </div>
  );
}