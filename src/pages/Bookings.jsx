import { useState, useEffect } from 'react';
import { Trash2, ArrowUp, ArrowDown, Shield, Info } from 'lucide-react';

export default function Bookings() {
  const [myTrips, setMyTrips] = useState([]);
  const [notification, setNotification] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/bookings")
      .then(res => res.json())
      .then(data => setMyTrips(data));
  }, []);

  const triggerNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(""), 4000);
  };

  const cancelBooking = (id) => {
    fetch(`http://localhost:3001/bookings/${id}`, { method: "DELETE" })
      .then(() => {
        setMyTrips(myTrips.filter(t => t.id !== id));
        triggerNotification("Flight record purged from active manifest database.");
      });
  };

  // BIDIRECTIONAL SYSTEM: 1 = Economy, 2 = Business, 3 = First Class
  const adjustClassTier = (id, direction) => {
    const targetTrip = myTrips.find(t => t.id === id);
    let currentTier = targetTrip.classTier || 1;
    
    let nextTier = currentTier + direction;
    if (nextTier < 1 || nextTier > 3) return; // Guard logic checking boundaries

    let statusText = "Economy Confirmed";
    if (nextTier === 2) statusText = "Business Class";
    if (nextTier === 3) statusText = "First Class Elite";

    fetch(`http://localhost:3001/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        status: statusText,
        isUpgraded: nextTier > 1,
        classTier: nextTier
      })
    })
    .then(res => res.json())
    .then(updated => {
      setMyTrips(myTrips.map(t => t.id === id ? updated : t));
      triggerNotification(`Itinerary modified status mapping to: ${statusText}`);
    });
  };

  return (
    <div className="space-y-6">
      {/* PERSISTENT RUNTIME LOGGER */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-3 border border-slate-700">
          <Info size={18} className="text-sky-400" />
          <span className="text-sm font-semibold">{notification}</span>
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-slate-900">Active Passenger Records</h1>
        <p className="text-slate-500 font-medium text-sm">Linear seat modification and processing interface</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500 tracking-wider">
              <th className="px-6 py-4">Destination</th>
              <th className="px-6 py-4">Flight Window</th>
              <th className="px-6 py-4">Tier Status</th>
              <th className="px-6 py-4 text-right">Operational Modification Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {myTrips.length === 0 ? (
              <tr><td colSpan="4" className="text-center py-16 text-slate-400 text-sm font-medium">No files written onto booking database arrays.</td></tr>
            ) : (
              myTrips.map(trip => (
                <tr key={trip.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-5 font-bold text-slate-800">{trip.to}</td>
                  <td className="px-6 py-5 text-slate-500 font-medium text-sm">{trip.bookingDate}</td>
                  
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded text-[11px] font-bold uppercase tracking-wider ${
                      (trip.classTier === 3) ? 'bg-purple-100 text-purple-700 border border-purple-200' :
                      (trip.classTier === 2 || trip.status === "Business Class") ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                      'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}>
                      {trip.status}
                    </span>
                  </td>

                  {/* VISIBLE OPERATIONS MATRIX */}
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end items-center gap-3">
                      
                      {/* BIDIRECTIONAL TIERS CONTROLS */}
                      <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200">
                        <button 
                          onClick={() => adjustClassTier(trip.id, 1)} 
                          disabled={trip.classTier >= 3}
                          className="p-1.5 text-slate-600 hover:text-sky-600 disabled:opacity-30 disabled:hover:text-slate-600 transition-colors"
                          title="Upgrade Seat Class"
                        >
                          <ArrowUp size={16} />
                        </button>
                        <span className="text-xs font-bold px-1 text-slate-400">|</span>
                        <button 
                          onClick={() => adjustClassTier(trip.id, -1)} 
                          disabled={(trip.classTier || 1) <= 1}
                          className="p-1.5 text-slate-600 hover:text-rose-600 disabled:opacity-30 disabled:hover:text-slate-600 transition-colors"
                          title="Degrade Seat Class"
                        >
                          <ArrowDown size={16} />
                        </button>
                      </div>

                      {/* CLEAR TRASH PURGE BUTTON */}
                      <button 
                        onClick={() => cancelBooking(trip.id)} 
                        className="p-2 bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 rounded-lg transition-colors"
                        title="Purge Ticket"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}