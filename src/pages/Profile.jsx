import { useState, useEffect } from 'react';
import { Award, MapPin, ChevronRight } from 'lucide-react';

export default function Profile() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setCurrentUser(data[0]); 
      });
  }, []);

  if (!currentUser) return <div className="p-16 text-center text-sm font-semibold tracking-wide">Initializing identity files...</div>;

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* SQUAD SELECTION */}
      <div className="w-full md:w-64 space-y-3">
        <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider px-2">Operational Nodes</h3>
        <div className="bg-white rounded-xl border border-slate-200 p-2 shadow-sm space-y-1">
          {users.map(u => (
            <button 
              key={u.id}
              onClick={() => setCurrentUser(u)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm font-semibold transition-colors ${
                currentUser.id === u.id ? 'bg-sky-50 text-sky-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <img src={u.avatar} className="w-7 h-7 rounded object-cover" alt="" />
              <span className="flex-1 text-left">{u.name.split(' ')[0]}</span>
              {currentUser.id === u.id && <ChevronRight size={14} />}
            </button>
          ))}
        </div>
      </div>

      {/* COMPONENT SUMMARY BOARD */}
      <div className="flex-1 w-full bg-white rounded-xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
          <img 
            src={currentUser.avatar} 
            alt="Node User Avatar" 
            className="w-24 h-24 rounded-xl border border-slate-200 object-cover shadow-sm"
          />
          <div className="space-y-2 py-1">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{currentUser.name}</h1>
            <p className="text-slate-500 font-medium flex items-center justify-center sm:justify-start gap-1.5 text-sm">
              <MapPin size={15} className="text-slate-400" /> Lead Operations Hub, Nairobi
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-100">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Clearance Tier</span>
            <span className="text-sky-600 font-bold text-base flex items-center gap-1.5">
              <Award size={16} /> {currentUser.tier}
            </span>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Database Performance Ledger</span>
            <span className="text-slate-800 font-bold text-base">{currentUser.totalMiles} Metric Units</span>
          </div>
        </div>
      </div>
    </div>
  );
}