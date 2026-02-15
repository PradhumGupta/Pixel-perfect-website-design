import { useState } from "react";
import { Profile } from "../../imports/types";
import { useDashboard } from "./Dashboard";
import {
  Moon,
  Sun
} from 'lucide-react';

const SettingsPage: React.FC = () => {
  const { theme, setTheme, profile, updateProfile } = useDashboard();
  const [localProfile, setLocalProfile] = useState<Profile>(profile);

  return (
    <div className="space-y-12 animate-in fade-in duration-500 max-w-2xl font-['Poppins',sans-serif]">
      <header>
        <h1 className="text-5xl font-semibold tracking-tighter text-white">Settings</h1>
        <p className="text-gray-500 mt-2 font-medium">Customize your workspace and identity.</p>
      </header>

      <section className="space-y-6">
        <h3 className="text-xl font-bold tracking-tight text-white">General Preferences</h3>
        <div className="p-8 bg-[#111111] rounded-[2rem] border border-white/5 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-white/5 rounded-2xl text-yellow-500 shadow-inner">
              {theme === 'dark' ? <Moon size={24} /> : <Sun size={24} />}
            </div>
            <div>
              <p className="font-bold text-lg text-white">Visual Theme</p>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">Toggle {theme === 'dark' ? 'Light' : 'Dark'} Mode</p>
            </div>
          </div>
          <button 
            onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
            className={`w-16 h-9 rounded-full transition-all relative border-2 ${theme === 'dark' ? 'bg-purple-600 border-purple-400' : 'bg-gray-200 border-gray-400'}`}
          >
            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all shadow-md ${theme === 'dark' ? 'left-[1.8rem]' : 'left-1'}`} />
          </button>
        </div>
      </section>

      <section className="space-y-6">
        <h3 className="text-xl font-bold tracking-tight text-white">Identity Details</h3>
        <div className="p-10 bg-[#111111] rounded-[2rem] border border-white/5 space-y-8 shadow-lg">
          <div className="space-y-2">
            <label className="text-[11px] uppercase tracking-[0.2em] text-gray-500 font-bold ml-1">Full Name</label>
            <input 
              value={localProfile.name}
              placeholder='name'
              onChange={e => setLocalProfile({...localProfile, name: e.target.value})}
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-sm focus:ring-2 ring-purple-500/20 transition-all font-medium placeholder:text-gray-600 text-white"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] uppercase tracking-[0.2em] text-gray-500 font-bold ml-1">Work Email</label>
            <input 
              value={localProfile.email}
              placeholder='email'
              onChange={e => setLocalProfile({...localProfile, email: e.target.value})}
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-sm focus:ring-2 ring-purple-500/20 transition-all font-medium placeholder:text-gray-600 text-white"
            />
          </div>
          <button 
            onClick={() => updateProfile(localProfile)}
            className="w-full py-5 rounded-[1.25rem] font-bold text-white mt-4 bg-gradient-to-r from-[#F0939B] to-[#906EF5] transition-all hover:opacity-90 active:scale-[0.98] shadow-xl shadow-purple-500/20"
          >
            Update Profile
          </button>
        </div>
      </section>
    </div>
  );
};

export default SettingsPage