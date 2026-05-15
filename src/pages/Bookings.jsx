import { useState, useEffect } from 'react';
import { Trash2, ArrowUpCircle } from 'lucide-react';

export default function Bookings() {
  // STATE: Local storage for the bookings fetched from the server
  const [myTrips, setMyTrips] = useState([]);

  // READ: Fetching the data when the component first loads
  useEffect(() => {
    fetch("http://localhost:3001/bookings")
      .then(res => res.json())
      .then(data => setMyTrips(data)); // Synchronizing server data with React state
  }, []);

  /**
   * DELETE LOGIC: Remove a record
   * Uses the DELETE HTTP method to target a specific resource ID.
   */
  const cancelBooking = (id, destination) => {
    // UI GUARD: Ensuring the user didn't click by mistake
    const confirmed = window.confirm(`Are you sure you want to cancel your flight to ${destination}?`);
    
    if (confirmed) {
      fetch(`http://localhost:3001/bookings/${id}`, { method: "DELETE" })
        .then(() => {
          // OPTIMISTIC UPDATE: Filter out the deleted item from state 
          // so the UI updates without a page reload.
          setMyTrips(myTrips.filter(t => t.id !== id));
          alert("Booking cancelled successfully.");
        });
    }
  };

  /**
   * UPDATE LOGIC (PATCH): Modify existing record
   * PATCH is used instead of PUT because we are only changing specific fields 
   * (status & isUpgraded), not replacing the entire booking object.
   */
  const upgradeTrip = (id) => {
    fetch(`http://localhost:3001/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        status: "Business Class", // Updating the status string
        isUpgraded: true          // Flipping the boolean flag for UI styling
      })
    })
    .then(res => res.json())
    .then(updatedTrip => {
      // DATA MAPPING: Replace only the modified trip in our state array
      setMyTrips(myTrips.map(t => t.id === id ? updatedTrip : t));
      alert("Upgrade successful! Enjoy the lounge access. 🥂");
    });
  };

  return (
    <div className="space-y-8">
      {/* HEADER SECTION */}
      <div>
        <h1 className="text-4xl font-black text-slate-900">My Itinerary</h1>
        <p className="text-slate-500 font-medium">Manage your upcoming SkyBound adventures</p>
      </div>

      {/* DATA TABLE SECTION */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          {/* Table Headings omitted for brevity */}
          <tbody className="divide-y divide-slate-50">
            {/* CONDITIONAL RENDERING: Checking if any data exists */}
            {myTrips.length === 0 ? (
              <tr><td colSpan="4" className="text-center py-20 text-slate-300">No flights booked yet</td></tr>
            ) : (
              myTrips.map(trip => (
                <tr key={trip.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-10 py-6 font-bold text-slate-700">{trip.to}</td>
                  <td className="px-10 py-6 text-slate-500 font-medium">{trip.bookingDate}</td>
                  
                  {/* STATUS BADGE: Dynamic styling based on 'isUpgraded' boolean */}
                  <td className="px-10 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      trip.isUpgraded 
                        ? 'bg-amber-100 text-amber-600 border border-amber-200' // Gold for Business
                        : 'bg-emerald-100 text-emerald-600 border border-emerald-200' // Green for Economy
                    }`}>
                      {trip.status}
                    </span>
                  </td>

                  {/* ACTION BUTTONS: Hover-triggered visibility */}
                  <td className="px-10 py-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {/* Only show Upgrade button if NOT already upgraded */}
                      {!trip.isUpgraded && (
                        <button onClick={() => upgradeTrip(trip.id)} className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold">
                          Upgrade
                        </button>
                      )}
                      <button onClick={() => cancelBooking(trip.id, trip.to)} className="text-rose-500">
                        <Trash2 size={20} />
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