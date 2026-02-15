import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Settings as SettingsIcon,
  LogOut,
  Loader2,
  AlertCircle,
  LucideIcon
} from 'lucide-react';
import { useNavigate } from 'react-router';
import svgPaths from "../../imports/svg-7s7k491406";
import { DashboardContextType, Profile, User } from '../../imports/types';
import DashboardPage from './DashboardPage';
import UsersPage from './UsersPage';
import SettingsPage from './SettingsPage';


// --- Global Context & State ---

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<string>(() => localStorage.getItem('squid_theme') || 'dark');
  const [profile, setProfile] = useState<Profile>(() => {
    const saved = localStorage.getItem('squid_profile');
    return saved ? JSON.parse(saved) : { name: 'Alex Rivera', email: 'alex@squid.design' };
  });

  useEffect(() => {
    localStorage.setItem('squid_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const updateProfile = (data: Profile) => {
    setProfile(data);
    localStorage.setItem('squid_profile', JSON.stringify(data));
  };

  return (
    <DashboardContext.Provider value={{ theme, setTheme, profile, setProfile, updateProfile }}>
      <div className="font-['Poppins',sans-serif]">
        {children}
      </div>
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) throw new Error('useDashboard must be used within an DashboardProvider');
  return context;
};

// --- Reusable Components ---

interface SidebarItemProps {
  id: string;
  active: boolean;
  label: string;
  icon: LucideIcon;
  onClick: (id: string) => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ id, active, label, icon: Icon, onClick }) => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => {
        onClick(id);
        navigate(`/${id}`);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-['Poppins',sans-serif] ${
        active
          ? "bg-white/10 text-white font-semibold shadow-sm"
          : "text-gray-500 hover:text-white hover:bg-white/5"
      }`}
    >
      <Icon
        size={20}
        className={active ? "text-white" : "group-hover:text-white"}
      />
      <span className="text-sm tracking-tight">{label}</span>
    </button>
  );
}


const Dashboard: React.FC<{ view: string, setView: React.Dispatch<React.SetStateAction<string>>}> = ({ view, setView }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { profile } = useDashboard();

  useEffect(() => {
    if(!localStorage.getItem('loggedIn')) {
      navigate('/login');
    }
    console.log(view)
  }, [view])

  useEffect(() => {
    // Injecting Google Font
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const fetchData = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error('API Gateway Connection Lost');
        const data: User[] = await res.json();
        setUsers(data);
        setLoading(false);
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="h-screen w-full bg-[#050505] flex flex-col items-center justify-center text-white space-y-6 font-['Poppins',sans-serif]">
      <div className="relative">
        <Loader2 className="animate-spin text-purple-500" size={50} />
        <div className="absolute inset-0 blur-xl bg-purple-500 opacity-20"></div>
      </div>
      <p className="text-gray-500 font-bold tracking-[0.4em] uppercase text-xs animate-pulse">Initializing Squid Terminal</p>
    </div>
  );

  if (error) return (
    <div className="h-screen w-full bg-[#050505] flex flex-col items-center justify-center text-white p-8 font-['Poppins',sans-serif]">
      <div className="p-12 bg-red-500/5 border border-red-500/20 rounded-[3rem] max-w-md text-center shadow-2xl">
        <AlertCircle className="mx-auto text-red-500 mb-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]" size={64} />
        <h3 className="text-2xl font-bold mb-3 tracking-tight">System Outage</h3>
        <p className="text-gray-500 mb-8 font-medium leading-relaxed">{error}</p>
        <button onClick={() => window.location.reload()} className="w-full px-8 py-3 bg-white text-black font-bold rounded-2xl hover:bg-gray-100 transition-colors">Emergency Reset</button>
      </div>
    </div>
  );

  return (
      <div className="flex h-screen bg-[#050505] text-white selection:bg-purple-500/30 overflow-hidden font-['Poppins',sans-serif]">
        
        {/* Persistent Desktop Sidebar */}
        <aside className="flex flex-col w-[19rem] border-r border-white/5 p-8 shrink-0 bg-[#070707] shadow-2xl">
          <div className="mx-4 mb-10 w-24 md:w-32 h-auto">
                  <svg className="w-full h-auto" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 131.979 33.8426">
                    <g id="Group 127">
                      <g id="Squid">
                        <path d={svgPaths.p57b3400} fill="white" />
                        <path d={svgPaths.p14ec3fc0} fill="white" />
                        <path d={svgPaths.pcbcae00} fill="white" />
                        <path d={svgPaths.p20dfaa80} fill="white" />
                        <path d={svgPaths.p3438e080} fill="white" />
                      </g>
                      <path d={svgPaths.p3395be00} fill="white" id="Vector" />
                    </g>
                  </svg>
                </div>

          <nav className="flex-1 space-y-3">
            <SidebarItem id="dashboard" active={view === 'dashboard'} label="Dashboard" icon={LayoutDashboard} onClick={setView} />
            <SidebarItem id="users" active={view === 'users'} label="User Directory" icon={Users} onClick={setView} />
            <SidebarItem id="settings" active={view === 'settings'} label="Settings" icon={SettingsIcon} onClick={setView} />
          </nav>

          <div className="mt-auto p-6 bg-white/[0.02] border border-white/5 rounded-[1.5rem] shadow-inner">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 shadow-lg" />
              <div className="overflow-hidden">
                <p className="text-sm font-black truncate tracking-tight">{profile.name || "Full Name" }</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Admin Level</p>
              </div>
            </div>
            <button 
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.15em] text-gray-500 hover:text-red-400 transition-all"
              onClick={() => {
                localStorage.removeItem('loggedIn');
                navigate('/')
              }}>
              <LogOut size={16} /> Log out
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#050505]">
          <main className="flex-1 overflow-y-auto p-10 xl:px-16 xl:py-10 w-full max-w-[1400px] mx-auto">
            <div className="max-w-[1100px]">
              {view === 'dashboard' && <DashboardPage users={users} />}
              {view === 'users' && <UsersPage users={users} />}
              {view === 'settings' && <SettingsPage />}
            </div>
          </main>
        </div>
      </div>
  );
};

export default Dashboard;