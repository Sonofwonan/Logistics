import { Link } from "wouter";
import { Package, User, Bell, Search, MapPin, Truck, CheckCircle2, Circle, ArrowRight, Loader2 } from "lucide-react";
import { useUserShipments } from "../lib/api";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: shipments, isLoading } = useUserShipments();

  return (
    <div className="min-h-screen bg-muted/30 font-sans flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-50">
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
        
        <div className="flex items-center gap-4">
          <div className="relative hidden md:flex items-center">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3" />
            <input 
              type="text" 
              placeholder="Search shipments..." 
              className="pl-9 pr-4 py-2 bg-muted rounded-full text-sm outline-none focus:ring-2 focus:ring-primary/20 w-64"
            />
          </div>
          <button className="p-2 hover:bg-muted rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full border-2 border-white"></span>
          </button>
          <Link href="/settings">
            <a className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold hover:bg-primary/20 transition-colors">
              JD
            </a>
          </Link>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-black text-foreground mb-2">Welcome back, Jane.</h1>
            <p className="text-muted-foreground font-medium">Here's the status of your recent shipments.</p>
          </div>
          <Link href="/new-shipment">
            <a className="bg-primary text-primary-foreground font-bold px-6 py-3 rounded-full hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 text-sm hidden sm:block">
              New Shipment
            </a>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
            <div className="text-muted-foreground text-sm font-bold uppercase tracking-wider mb-2">Active</div>
            <div className="text-3xl font-black text-secondary">2</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
            <div className="text-muted-foreground text-sm font-bold uppercase tracking-wider mb-2">Delivered</div>
            <div className="text-3xl font-black text-foreground">14</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
            <div className="text-muted-foreground text-sm font-bold uppercase tracking-wider mb-2">Exceptions</div>
            <div className="text-3xl font-black text-destructive">0</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
            <div className="text-muted-foreground text-sm font-bold uppercase tracking-wider mb-2">Saved</div>
            <div className="text-3xl font-black text-foreground">5</div>
          </div>
        </div>

        {/* Shipments List */}
        <div className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border flex justify-between items-center bg-gray-50/50">
            <h2 className="text-xl font-black text-foreground">Active Shipments</h2>
          </div>
          
          {isLoading ? (
            <div className="p-12 flex flex-col items-center justify-center text-primary">
              <Loader2 className="w-8 h-8 animate-spin mb-4" />
              <p className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Loading Shipments...</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {shipments?.map((shipment, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={shipment.id} 
                  className="p-6 hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center shrink-0">
                        {shipment.current_status === 'delivered' ? (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        ) : shipment.current_status === 'out_for_delivery' ? (
                          <Truck className="w-6 h-6 text-secondary" />
                        ) : (
                          <Package className="w-6 h-6 text-primary" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-lg text-foreground">{shipment.tracking_number}</h3>
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground uppercase tracking-wider">
                            {shipment.service_type}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5" />
                          To: {shipment.destination}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex-1 md:text-center">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Status</p>
                      <p className={`font-medium ${shipment.current_status === 'out_for_delivery' ? 'text-secondary font-bold' : 'text-foreground'}`}>
                        {shipment.events[shipment.events.length - 1]?.description || 'Processing'}
                      </p>
                    </div>

                    <div className="flex-1 md:text-right">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Est. Delivery</p>
                      <p className="font-bold text-foreground">{shipment.estimated_delivery}</p>
                    </div>

                    <div className="shrink-0">
                      <Link href={`/track/${shipment.tracking_number}`}>
                        <a className="w-10 h-10 rounded-full bg-white border border-border shadow-sm flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}