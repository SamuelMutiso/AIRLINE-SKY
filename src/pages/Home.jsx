import { useState, useEffect } from 'react';
import { ArrowUpDown, AlertCircle, Calendar, Clock, ShieldCheck, Info, MapPin, Compass } from 'lucide-react';

export default function Home() {
  const [flights, setFlights] = useState([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  
  // FIXED UX STATES: Replaces annoying popups with inline elements
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [targetDate, setTargetDate] = useState("");
  const [notification, setNotification] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/flights")
      .then(res => res.json())
      .then(data => setFlights(data));
  }, []);

  const triggerNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(""), 4000);
  };

  const handleBookExecution = () => {
    if (!targetDate) {
      triggerNotification("Please select a target travel date before finalizing confirmation.");
      return;
    }

    const { id, ...flightData } = selectedFlight;
    
    fetch("http://localhost:3001/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        ...flightData, 
        bookingDate: new Date(targetDate).toLocaleDateString('en-GB'), 
        status: "Economy Confirmed", 
        isUpgraded: false,
        classTier: 1 // 1 = Economy, 2 = Business, 3 = First Class
      })
    })
    .then(() => {
      triggerNotification(`Flight to ${selectedFlight.to} successfully generated in database records.`);
      setSelectedFlight(null);
      setTargetDate("");
    });
  };

  const filteredAndSorted = flights
    .filter(f => f.to.toLowerCase().includes(query.toLowerCase()) || f.airline.toLowerCase().includes(query.toLowerCase())) 
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;  
      if (sortBy === "price-high") return b.price - a.price; 
      return 0; 
    });

  return (
    <div className="space-y-8">
      {/* PERSISTENT STATUS HEADER */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-3 border border-slate-700 animate-slide-in">
          <Info size={18} className="text-sky-400" />
          <span className="text-sm font-semibold">{notification}</span>
        </div>
      )}

      {/* FIXED SEARCH ENGINE HERO BACKGROUND CONTAINER */}
      <div className="bg-gradient-to-br from-sky-700 to-sky-900 rounded-2xl p-12 text-white space-y-6 shadow-xl">
        <h1 className="text-4xl font-bold tracking-tight text-center">Global Flight Manifest</h1>
        
        <div className="max-w-xl mx-auto space-y-4">
          {/* FIXED COLOR CONTRAST: Background slate-800/40 keeps it dark, but text-white + placeholder-white/60 guarantees visibility */}
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search destination or preferred air carrier..." 
              className="w-full p-4 pl-12 bg-slate-950/40 border border-white/20 rounded-xl text-white placeholder-white/60 font-medium outline-none shadow-inner focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all"
              value={query}
              onChange={(e) => setQuery(e.target.value)} 
            />
            <Compass className="absolute left-4 top-4.5 text-white/50" size={18} />
          </div>
          
          <div className="flex justify-center gap-2">
            <button 
              onClick={() => setSortBy("price-low")}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${sortBy === 'price-low' ? 'bg-white text-sky-800' : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'}`}
            >
              Price: Ascending
            </button>
            <button 
              onClick={() => setSortBy("price-high")}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${sortBy === 'price-high' ? 'bg-white text-sky-800' : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'}`}
            >
              Price: Descending
            </button>
          </div>

          {/* ADDED INFO BLOCK: Fills out background emptiness with clear user instructions */}
          <div className="pt-2 text-center border-t border-white/10 flex items-center justify-center gap-2 text-xs text-white/70">
            <Info size={14} className="text-sky-300" />
            <span>Select a flight schedule card below to configure layout itineraries, check en-route durations, and process reservations.</span>
          </div>
        </div>
      </div>

      {/* STRUCTURAL CONTENT SPLIT */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* FLIGHT RESULT FEED */}
        <div className="flex-1 w-full space-y-4">
          <div className="flex justify-between items-center px-2">
            <h2 className="text-lg font-bold text-slate-800">Available Schedules ({filteredAndSorted.length})</h2>
            <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold">
              <ArrowUpDown size={14} />
              <span>Sorted by context matrix</span>
            </div>
          </div>

          {/* FALLBACK EXPLICIT EXCEPTION GUARD */}
          {filteredAndSorted.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
              <AlertCircle size={40} className="mx-auto text-slate-400" />
              <h3 className="text-lg font-bold text-slate-700">Flight Route Not Found</h3>
              <p className="text-slate-400 text-sm max-w-sm mx-auto">We do not have active flight runs matching your query right now. Please adjust your target keywords.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredAndSorted.map(f => (
                <div 
                  key={f.id} 
                  className={`bg-white rounded-xl border overflow-hidden shadow-sm transition-all ${
                    selectedFlight?.id === f.id ? 'border-sky-500 ring-2 ring-sky-100' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="h-40 overflow-hidden relative">
                    <img src={f.image} alt={f.to} className="h-full w-full object-cover" />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded text-xs font-bold text-sky-700 shadow-sm border border-slate-100">
                      {f.airline}
                    </span>
                  </div>
                  
                  <div className="p-5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Target Hub</span>
                        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
                          <MapPin size={16} className="text-slate-400" /> {f.to}
                        </h3>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Base Cost</span>
                        <p className="text-sky-600 font-bold text-lg">KES {f.price.toLocaleString()}</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => setSelectedFlight(f)} 
                      className="w-full py-3 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-sky-600 transition-colors"
                    >
                      Configure Route
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* COMPREHENSIVE FLIGHT MANIFEST EXPLORATION OVERLAY */}
        {selectedFlight && (
          <div className="w-full lg:w-[400px] bg-white border border-slate-200 rounded-xl p-6 space-y-6 sticky top-24 shadow-md animate-fade-in">
            <div className="border-b border-slate-100 pb-4 flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">{selectedFlight.id} Route File</span>
                <h2 className="text-2xl font-bold text-slate-900">{selectedFlight.to}</h2>
              </div>
              <button onClick={() => setSelectedFlight(null)} className="text-xs text-slate-400 hover:text-slate-600 font-medium">Clear</button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-600 text-sm">
                <Clock size={16} className="text-slate-400" />
                <span>Estimated En-Route Interval: <strong>{selectedFlight.duration}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 text-sm">
                <ShieldCheck size={16} className="text-slate-400" />
                <span>Operational Operations: <strong>{selectedFlight.type} Transit</strong></span>
              </div>
            </div>

            {/* FLIGHT SCHEDULING INTERFACE */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Target Departure Window</label>
              <div className="relative">
                <input 
                  type="date" 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium outline-none text-slate-700"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                />
              </div>
            </div>

            {/* RIGID COMPLIANCE GUIDELINES */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <AlertCircle size={14} className="text-amber-500" /> Air Carrier System Policy
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Baggage quotas default to standard limits. Flights include structural modifications and seat tier changes up to 4 hours prior to launch. Standard processing loops manage administrative confirmation logs.
              </p>
            </div>

            {/* TRANSACTION ACTION TERMINAL */}
            <button 
              onClick={handleBookExecution}
              className="w-full py-4 bg-sky-600 text-white rounded-lg text-sm font-bold hover:bg-sky-700 transition-colors shadow-sm shadow-sky-100"
            >
              Confirm Reservation (KES {selectedFlight.price.toLocaleString()})
            </button>
          </div>
        )}

      </div>
    </div>
  );
}