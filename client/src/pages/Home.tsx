import { useState } from "react";
import { 
  Search, 
  Package, 
  Truck, 
  MapPin, 
  ChevronRight, 
  Bell, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  Globe,
  Menu,
  User
} from "lucide-react";
import { motion } from "framer-motion";

// Assets
import mapBg from "../assets/images/map-bg.png";
import package3d from "../assets/images/package-3d.png";

export default function Home() {
  const [trackingId, setTrackingId] = useState("");

  const recentShipments = [
    { id: "JD0123456789", status: "In Transit", destination: "New York, NY", date: "Oct 24" },
    { id: "FE9876543210", status: "Delivered", destination: "Los Angeles, CA", date: "Oct 22" },
  ];

  return (
    <div className="min-h-screen bg-muted/30 font-sans">
      {/* Modern Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <Package className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-display font-black tracking-tighter italic uppercase text-foreground">
            Swift<span className="text-secondary">Logistics</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          <a href="#" className="text-foreground hover:text-secondary transition-colors">Shipping</a>
          <a href="#" className="text-foreground hover:text-secondary transition-colors">Tracking</a>
          <a href="#" className="text-foreground hover:text-secondary transition-colors">Locations</a>
          <a href="#" className="text-foreground hover:text-secondary transition-colors">Support</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-muted rounded-full transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="h-6 w-[1px] bg-border mx-2" />
          <button className="flex items-center gap-2 font-bold text-sm bg-secondary text-white px-4 py-2 rounded-full hover:shadow-lg hover:shadow-secondary/20 transition-all">
            <User className="w-4 h-4" />
            Sign In
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content: Tracking Input */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              <Globe className="w-3 h-3" />
              Global Delivery Network
            </div>
            <h1 className="text-6xl font-display font-black leading-[1.1] text-foreground">
              Track your <br />
              <span className="text-secondary italic">world</span> in <br />
              real-time.
            </h1>
            <p className="text-lg text-muted-foreground max-w-md font-medium">
              Precision tracking for the modern world. Enter your tracking number to see exactly where your shipment is.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative group max-w-lg"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
            <div className="relative flex bg-white rounded-xl shadow-xl overflow-hidden border border-border">
              <div className="flex-1 relative flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-muted-foreground" />
                <input 
                  type="text"
                  placeholder="Enter Tracking Number..."
                  className="w-full pl-12 pr-4 py-5 font-medium outline-none text-foreground placeholder:text-muted-foreground"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                />
              </div>
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-5 font-black uppercase tracking-tighter flex items-center gap-2 transition-all">
                Track
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 pt-4">
            <div className="space-y-1">
              <div className="text-2xl font-black text-foreground">12.4k</div>
              <div className="text-xs font-bold text-muted-foreground uppercase">Deliveries Today</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-black text-foreground">99.9%</div>
              <div className="text-xs font-bold text-muted-foreground uppercase">Success Rate</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-black text-foreground">15min</div>
              <div className="text-xs font-bold text-muted-foreground uppercase">Avg Delivery</div>
            </div>
          </div>
        </div>

        {/* Right Content: Visual Mockup */}
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="relative rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl aspect-[4/5] bg-muted"
          >
            <img src={mapBg} className="absolute inset-0 w-full h-full object-cover opacity-60" alt="Map" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
            
            {/* Floating Package Card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-20 left-1/2 -translate-x-1/2 z-10 w-48"
            >
              <img src={package3d} alt="3D Package" className="w-full drop-shadow-2xl" />
            </motion.div>

            {/* Live Status Overlay */}
            <div className="absolute bottom-8 inset-x-8 space-y-4">
              <div className="glass-card rounded-2xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Status</div>
                  <div className="text-sm font-black text-foreground">Out for Delivery</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">ETA</div>
                  <div className="text-sm font-black text-secondary">12:45 PM</div>
                </div>
              </div>
              
              <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-muted overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                    </div>
                  ))}
                </div>
                <div className="text-xs font-bold text-muted-foreground">
                  +1.2k people tracking now
                </div>
              </div>
            </div>
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
        </div>
      </main>

      {/* Feature Section */}
      <section className="bg-white border-y border-border py-20 mt-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h3 className="text-lg font-black text-foreground mb-1 italic">Secure Transit</h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">End-to-end encryption for every shipment detail and location update.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h3 className="text-lg font-black text-foreground mb-1 italic">Real-time ETA</h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">Hyper-accurate arrival estimates powered by local traffic data.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h3 className="text-lg font-black text-foreground mb-1 italic">Visual Route</h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">Interactive maps showing the exact path your package is taking.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
