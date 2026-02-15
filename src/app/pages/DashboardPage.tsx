import { User } from "../../imports/types";
import { 
  LayoutDashboard, 
  Users, 
  Settings as SettingsIcon, 
  Search, 
  ChevronRight, 
  ChevronLeft, 
  ArrowUpDown,
  Mail,
  Building2,
  Globe,
  X,
  Moon,
  Sun,
  LogOut,
  Loader2,
  AlertCircle,
  LucideIcon
} from 'lucide-react';
interface PageProps {
  users: User[];
}

const DashboardPage: React.FC<PageProps> = ({ users }) => {
  const stats = [
    { label: 'Total Members', value: users.length, icon: Users, trend: '+12% this month' },
    { label: 'Platform ID Avg', value: (users.reduce((acc, u) => acc + u.id, 0) / users.length).toFixed(1), icon: ArrowUpDown, trend: 'Stable Performance' },
    { label: 'Client Base', value: [...new Set(users.map(u => u.company.name))].length, icon: Building2, trend: 'Global footprint' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 font-['Poppins',sans-serif]">
      <header>
        <h1 className="text-5xl font-semibold tracking-tighter text-white">Overview</h1>
        <p className="text-gray-500 mt-2 font-medium">Real-time snapshots of your platform members.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="p-8 bg-[#111111] rounded-[2rem] border border-white/5 hover:border-white/10 transition-all duration-300 group">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-white/5 rounded-2xl text-purple-400 group-hover:scale-110 transition-transform"><s.icon size={24} /></div>
              <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">{s.trend}</span>
            </div>
            <p className="text-sm font-semibold text-gray-500">{s.label}</p>
            <p className="text-3xl font-bold mt-2 tracking-tight text-white">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="p-8 bg-[#111111] rounded-[2rem] border border-white/5">
        <h2 className="text-2xl font-semibold mb-4 text-white">Recent Activity</h2>
        <div className="space-y-2">
          {users.slice(0, 4).map(u => (
            <div key={u.id} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center font-bold text-sm text-gray-300 border border-white/5">
                  {u.name.charAt(0)}
                </div>
                <div>
                  <p className="text-base font-semibold text-white">{u.name}</p>
                  <p className="text-xs text-gray-500 font-medium">Joined from {u.company.name}</p>
                </div>
              </div>
              <span className="text-xs text-gray-600 font-bold uppercase tracking-widest">Active</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage