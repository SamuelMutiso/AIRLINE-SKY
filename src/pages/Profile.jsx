import { useState, useEffect } from 'react';
import { User, Mail, Award, MapPin, Settings, ChevronRight } from 'lucide-react';

export default function Profile() {
  // STATE: 'users' holds the full squad list, 'currentUser' holds the selected person
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  // READ: Initial data fetch from the /users endpoint
  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        // INITIALIZATION: Automatically selecting the first user (Sam) as default
        setCurrentUser(data[0]); 
      });
  }, []);

  /**
   * LOADING GUARD
   * Since 'fetch' is asynchronous, 'currentUser' is null for the first few milliseconds.
   * This prevent the app from crashing by checking if data exists before rendering.
   */
  if (!currentUser) return <div className="p-20 text-center font-black animate-pulse">LOADING SQUAD...</div>;

  return (
    <div className="flex gap-10">
      {/* SIDEBAR: The Team Switcher Logic */}
      <div className="w-64 space-y-4">
        <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] px-4">SkyBound Squad</h3>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-2 shadow-sm">
          {users.map(u => (
            <button 
              key={u.id}
              // TRIGGER: Clicking a teammate updates the global 'currentUser' state
              onClick={() => setCurrentUser(u)}
              className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all ${
                // DYNAMIC STYLING: Highlights the active squad member
                currentUser.id === u.id ? 'bg-sky-50 text-sky-600 shadow-inner' : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              <img src={u.avatar} className="w-8 h-8 rounded-lg object-cover" />
              {/* LOGIC: Using .split() to only show the first name for a cleaner UI */}
              <span className="text-xs font-black text-left flex-1">{u.name.split(' ')[0]}</span>
              {currentUser.id === u.id && <ChevronRight size={14} />}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN VIEW: Renders based on whichever user is in 'currentUser' state */}
      <div className="flex-1 space-y-10">
        <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden shadow-sm">
          {/* ... Header Visuals ... */}
          <div className="px-12 pb-12">
            <div className="relative -mt-16 mb-6">
              <img 
                src={currentUser.avatar} 
                alt="Profile" 
                className="w-32 h-32 rounded-[2.5rem] border-8 border-white shadow-xl object-cover"
              />
              {/* ONLINE STATUS INDICATOR */}
              <div className="absolute bottom-0 left-24 bg-emerald-500 border-4 border-white w-8 h-8 rounded-full"></div>
            </div>

            {/* DYNAMIC DATA BINDING: Using {} to inject current user's variables */}
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <h1 className="text-3xl font-black text-slate-900 tracking-tighter">{currentUser.name}</h1>
                <p className="text-slate-400 font-bold flex items-center gap-2 text-sm">
                  <MapPin size={16} /> SkyBound HQ, Nairobi
                </p>
              </div>
            </div>

            {/* MILEAGE & TIER DASHBOARD */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-slate-50">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Membership</p>
                <p className="text-sky-600 font-black flex items-center gap-2">
                  <Award size={18} /> {currentUser.tier}
                </p>
              </div>
              {/* miles formatting: simply displaying the string from db.json */}
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Total Miles</p>
                <p className="text-slate-900 font-black italic">{currentUser.totalMiles} km</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}