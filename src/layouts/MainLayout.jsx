import { NavLink, Outlet } from 'react-router-dom';
import { Plane, Search, Ticket, User } from 'lucide-react';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 antialiased selection:bg-sky-500 selection:text-white">
      {/* GLOBAL NAVIGATION HEADER */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* CORPORATE BRANDING */}
          <div className="flex items-center gap-3">
            <div className="bg-sky-600 p-2 rounded-lg text-white">
              <Plane size={22} className="-rotate-45" />
            </div>
            <span className="text-xl font-bold tracking-tight uppercase text-slate-900">SkyBound</span>
          </div>

          {/* LINK MATRIX */}
          <div className="flex gap-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive ? 'bg-sky-50 text-sky-600' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`
              }
            >
              <Search size={16} /> Search Flights
            </NavLink>

            <NavLink 
              to="/bookings" 
              className={({ isActive }) => 
                `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive ? 'bg-sky-50 text-sky-600' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`
              }
            >
              <Ticket size={16} /> My Bookings
            </NavLink>
          </div>

          {/* PROFILE GATEWAY */}
          <NavLink 
            to="/profile" 
            className={({ isActive }) => `w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
              isActive ? 'bg-sky-600 text-white shadow-md' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            <User size={18} />
          </NavLink>
        </div>
      </nav>

      {/* RENDER VIEWPORT CONTAINER */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}