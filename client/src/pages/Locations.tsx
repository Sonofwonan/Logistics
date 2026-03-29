import { useState } from "react";
import { Link } from "wouter";
import { Package, ArrowLeft, Search, MapPin, Phone, Clock, Navigation } from "lucide-react";
import { motion } from "framer-motion";

// Assets
import mapBg from "../assets/images/map-bg.png";

const LOCATIONS = [
  { id: 1, name: "Veritas Hub - Downtown", address: "1200 Commerce St, Suite 100", city: "New York, NY", distance: "0.8 miles", status: "Open until 8:00 PM", phone: "(555) 019-8234" },
  { id: 2, name: "Veritas Drop-off - Westside", address: "459 West End Ave", city: "New York, NY", distance: "2.3 miles", status: "Open until 6:00 PM", phone: "(555) 019-4451" },
  { id: 3, name: "Partner Location - Print & Ship", address: "892 Broadway", city: "New York, NY", distance: "3.1 miles", status: "Closed • Opens at 9:00 AM", phone: "(555) 012-9932" },
];

export default function Locations() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-muted/30 font-sans flex flex-col h-screen overflow-hidden">
      {/* Navigation */}
      <nav className="bg-white border-b border-border px-6 py-4 flex items-center justify-between z-50 shrink-0">
        <Link href="/">
          <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-display font-black uppercase text-foreground hidden sm:block">
              Veritas<span className="text-secondary">Logistics</span>
            </span>
          </a>
        </Link>
        <Link href="/">
          <a className="text-sm font-bold flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </a>
        </Link>
      </nav>

      <main className="flex-1 flex flex-col md:flex-row w-full overflow-hidden">
        
        {/* Left Sidebar - Search & List */}
        <div className="w-full md:w-[400px] lg:w-[480px] bg-white border-r border-border flex flex-col shrink-0 z-10 h-full overflow-hidden shadow-2xl md:shadow-none">
          <div className="p-6 border-b border-border shrink-0">
            <h1 className="text-2xl font-display font-black text-foreground mb-4">Find a Location</h1>
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-muted-foreground" />
              <input 
                type="text"
                placeholder="ZIP code, City, or State..."
                className="w-full pl-12 pr-4 py-3 bg-muted border border-border rounded-xl font-medium outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {LOCATIONS.map((loc, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={loc.id} 
                className="p-5 rounded-2xl border border-border hover:border-primary/50 hover:shadow-md transition-all cursor-pointer bg-white group"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">{loc.name}</h3>
                  <span className="text-xs font-bold text-secondary bg-secondary/10 px-2 py-1 rounded-full">{loc.distance}</span>
                </div>
                <div className="space-y-2 mb-4">
                  <p className="text-sm text-muted-foreground flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{loc.address}<br/>{loc.city}</span>
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span className={loc.status.includes('Open') ? 'text-green-600 font-medium' : ''}>{loc.status}</span>
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Phone className="w-4 h-4 shrink-0" />
                    {loc.phone}
                  </p>
                </div>
                <button className="w-full py-2.5 rounded-xl border-2 border-primary text-primary font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Area - Map */}
        <div className="flex-1 relative bg-muted hidden md:block">
          <img src={mapBg} className="absolute inset-0 w-full h-full object-cover opacity-80" alt="Map view" />
          
          {/* Mock Map Markers */}
          <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="bg-primary text-primary-foreground font-bold px-3 py-1 rounded-full text-xs mb-1 shadow-lg shadow-primary/20">Downtown Hub</div>
            <div className="w-8 h-8 bg-primary rounded-full border-4 border-white shadow-xl flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
          </div>

          <div className="absolute top-[60%] left-[30%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
            <div className="w-6 h-6 bg-secondary rounded-full border-4 border-white shadow-xl flex items-center justify-center"></div>
          </div>

          <div className="absolute top-[30%] left-[70%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
            <div className="w-6 h-6 bg-secondary rounded-full border-4 border-white shadow-xl flex items-center justify-center"></div>
          </div>
        </div>

      </main>
    </div>
  );
}