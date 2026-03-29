import { useState } from "react";
import { useLocation, Link } from "wouter";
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
  User,
  ExternalLink,
  Github,
  Database,
  Cloud
} from "lucide-react";
import { motion } from "framer-motion";

// Assets
import mapBg from "../assets/images/map-bg.png";
import package3d from "../assets/images/package-3d.png";

export default function Home() {
  const [trackingId, setTrackingId] = useState("");
  const [, setLocation] = useLocation();

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) {
      setLocation(`/track/${trackingId}`);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 font-sans">
      {/* Modern Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <Package className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-display font-black tracking-tighter uppercase text-foreground">
            Veritas<span className="text-secondary">Logistics</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          <Link href="/new-shipment"><a className="text-foreground hover:text-secondary transition-colors">Shipping</a></Link>
          <a href="#" className="text-foreground hover:text-secondary transition-colors">Tracking</a>
          <Link href="/locations"><a className="text-foreground hover:text-secondary transition-colors">Locations</a></Link>
          <a href="#" className="text-foreground hover:text-secondary transition-colors">Support</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-muted rounded-full transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="h-6 w-[1px] bg-border mx-2" />
          <Link href="/dashboard">
            <a className="flex items-center gap-2 font-bold text-sm bg-secondary text-white px-4 py-2 rounded-full hover:shadow-lg hover:shadow-secondary/20 transition-all">
              <User className="w-4 h-4" />
              Sign In
            </a>
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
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
              <form onSubmit={handleTrack} className="relative flex bg-white rounded-xl shadow-xl overflow-hidden border border-border">
                <div className="flex-1 relative flex items-center">
                  <Search className="absolute left-4 w-5 h-5 text-muted-foreground" />
                  <input 
                    type="text"
                    placeholder="Try VT-84729105 or VT-11223344"
                    className="w-full pl-12 pr-4 py-5 font-medium outline-none text-foreground placeholder:text-muted-foreground bg-transparent"
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                  />
                </div>
                <button 
                  type="submit"
                  disabled={!trackingId.trim()}
                  className="bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:hover:bg-primary text-primary-foreground px-8 py-5 font-black uppercase tracking-tighter flex items-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  Track
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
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
              </div>
            </motion.div>
          </div>
        </div>

        {/* Deployment Readiness Section */}
        <section className="bg-primary text-primary-foreground rounded-[2.5rem] p-8 md:p-12 mb-12 shadow-2xl shadow-primary/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/10 -skew-x-12 translate-x-1/2" />
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl font-display font-black mb-6 leading-tight uppercase italic">
              Deployment <br /> Ready Stack
            </h2>
            <p className="text-primary-foreground/80 text-lg font-medium mb-10 leading-relaxed">
              Your Veritas Logistics prototype is architected for a seamless handoff. Here is your targeted production environment:
            </p>
            
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-5 rounded-2xl hover:bg-white/20 transition-colors group">
                <Github className="w-8 h-8 mb-4 text-white" />
                <h3 className="font-bold text-sm uppercase tracking-widest mb-1">Source</h3>
                <p className="text-xs text-white/60">Push to GitHub for automated CI/CD</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-5 rounded-2xl hover:bg-white/20 transition-colors">
                <Cloud className="w-8 h-8 mb-4 text-white" />
                <h3 className="font-bold text-sm uppercase tracking-widest mb-1">Frontend</h3>
                <p className="text-xs text-white/60">Vercel Edge for lightning-fast UI</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-5 rounded-2xl hover:bg-white/20 transition-colors">
                <Database className="w-8 h-8 mb-4 text-white" />
                <h3 className="font-bold text-sm uppercase tracking-widest mb-1">Database</h3>
                <p className="text-xs text-white/60">Supabase for real-time Postgres</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-12 border-t border-white/10 flex flex-wrap gap-8 items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/80">Mockup Live</span>
              </div>
              <div className="flex items-center gap-2 opacity-50">
                <div className="w-2 h-2 rounded-full bg-white/20" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/80">API Connected</span>
              </div>
            </div>
            
            <button className="bg-white text-primary font-black px-8 py-4 rounded-full flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl">
              Initialize Full Stack
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>
        </section>
      </main>

      {/* Feature Section */}
      <section className="bg-white border-y border-border py-20">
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

      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:row gap-8 justify-between items-center text-muted-foreground font-medium text-xs">
          <div className="flex items-center gap-2 opacity-50">
            <Package className="w-4 h-4" />
            <span>© 2026 Veritas Logistics International</span>
          </div>
          <div className="flex gap-8 uppercase tracking-widest">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Network Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
