import { useState, useMemo } from "react";
import { User } from "../../imports/types";
import {
  Settings as SettingsIcon, 
  Search, 
  ChevronRight, 
  ChevronLeft, 
  ArrowUpDown,
  Mail,
  Building2,
  Globe,
  X
} from 'lucide-react';

interface PageProps {
  users: User[];
}

interface UserModalProps {
  user: User | null;
  onClose: () => void;
}

const UserModal: React.FC<UserModalProps> = ({ user, onClose }) => {
  if (!user) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-['Poppins',sans-serif]">
      <div className="w-full max-w-lg bg-[#0A0A0A] border border-white/10 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-white/10 flex justify-between items-center text-white">
          <h3 className="text-xl font-bold">User Details</h3>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors"><X size={20} /></button>
        </div>
        <div className="p-8 space-y-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#F0939B] to-[#906EF5] flex items-center justify-center text-3xl font-bold text-white shadow-lg">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{user.name}</h2>
              <p className="text-gray-400 font-medium">@{user.username}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Email</label>
              <div className="flex items-center gap-2 text-sm text-white/90 font-medium truncate"><Mail size={14} className="text-purple-400 shrink-0" /> {user.email}</div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Website</label>
              <div className="flex items-center gap-2 text-sm text-white/90 font-medium"><Globe size={14} className="text-pink-400 shrink-0" /> {user.website}</div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Company</label>
              <div className="flex items-center gap-2 text-sm text-white/90 font-medium truncate"><Building2 size={14} className="text-purple-400 shrink-0" /> {user.company.name}</div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Location</label>
              <div className="flex items-center gap-2 text-sm text-white/90 font-medium truncate">{user.address.city}</div>
            </div>
          </div>
        </div>
        <div className="p-6 bg-white/5 text-right">
          <button onClick={onClose} className="px-8 py-2.5 bg-white text-black font-bold rounded-xl text-sm hover:bg-gray-200 transition-colors">Close</button>
        </div>
      </div>
    </div>
  );
};

const UsersPage: React.FC<PageProps> = ({ users }) => {
  const [search, setSearch] = useState<string>('');
  const [sort, setSort] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState<number>(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const perPage = 6;

  const filtered = useMemo(() => {
    return users
      .filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => sort === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
  }, [users, search, sort]);

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500 font-['Poppins',sans-serif]">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-5xl font-semibold tracking-tighter text-white">Directory</h1>
          <p className="text-gray-500 mt-2 font-medium">Manage and view your global platform members.</p>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
            <input 
              value={search}
              onChange={e => {setSearch(e.target.value); setPage(1);}}
              className="bg-[#111111] border-none rounded-2xl pl-12 pr-6 py-3.5 text-sm focus:ring-2 ring-purple-500/20 w-full md:w-80 transition-all font-medium text-white placeholder:text-gray-600" 
              placeholder="Search by name or email..." 
            />
          </div>
          <button 
            onClick={() => setSort(s => s === 'asc' ? 'desc' : 'asc')}
            className="px-6 py-3.5 bg-[#111111] rounded-2xl text-sm font-bold flex items-center gap-3 hover:bg-[#181818] border border-white/5 transition-colors text-white"
          >
            <ArrowUpDown size={18} />
            {sort === 'asc' ? 'A-Z' : 'Z-A'}
          </button>
        </div>
      </header>

      <div className="bg-[#111111] rounded-[2rem] border border-white/5 overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5">
              <th className="px-8 py-6 text-[11px] uppercase tracking-[0.2em] text-gray-500 font-bold">Member</th>
              <th className="px-8 py-6 text-[11px] uppercase tracking-[0.2em] text-gray-500 font-bold hidden md:table-cell">Contact Info</th>
              <th className="px-8 py-6 text-[11px] uppercase tracking-[0.2em] text-gray-500 font-bold hidden lg:table-cell">Affiliation</th>
              <th className="px-8 py-6"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {paginated.map(u => (
              <tr key={u.id} className="group hover:bg-white/[0.02] transition-colors">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 flex items-center justify-center font-bold text-sm border border-white/5 text-purple-400 group-hover:border-purple-500/30 transition-all">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-base text-white">{u.name}</p>
                      <p className="text-xs text-gray-500 font-medium tracking-tight">ID: #SQD-{1000 + u.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 hidden md:table-cell">
                  <p className="text-sm font-semibold text-white/80">{u.email}</p>
                  <p className="text-xs text-gray-500 font-medium">{u.phone}</p>
                </td>
                <td className="px-8 py-6 hidden lg:table-cell">
                  <span className="text-[11px] px-3 py-1 bg-white/5 rounded-full text-gray-400 border border-white/10 font-bold uppercase tracking-wider">{u.company.name}</span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button 
                    onClick={() => setSelectedUser(u)}
                    className="p-3 hover:bg-purple-500/10 rounded-xl text-gray-500 hover:text-purple-400 transition-all"
                  >
                    <ChevronRight size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filtered.length === 0 && (
          <div className="p-20 text-center">
            <p className="text-gray-500 font-bold italic text-lg">No matches in your workspace.</p>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center px-4">
        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Showing {paginated.length} of {filtered.length} members</p>
        <div className="flex gap-3">
          <button 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="p-3 bg-[#111111] rounded-xl border border-white/5 disabled:opacity-20 hover:bg-[#181818] transition-colors text-white"
          ><ChevronLeft size={20} /></button>
          <div className="flex items-center px-6 bg-[#111111] rounded-xl text-xs font-black border border-white/5 tracking-widest text-white">{page} / {totalPages}</div>
          <button 
            disabled={page === totalPages}
            onClick={() => setPage(p => p + 1)}
            className="p-3 bg-[#111111] rounded-xl border border-white/5 disabled:opacity-20 hover:bg-[#181818] transition-colors text-white"
          ><ChevronRight size={20} /></button>
        </div>
      </div>

      {selectedUser && <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />}
    </div>
  );
};

export default UsersPage