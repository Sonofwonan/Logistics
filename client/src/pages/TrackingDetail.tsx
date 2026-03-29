import { useState, useEffect } from "react";
import { useRoute, Link } from "wouter";
import { 
  Package, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Star, 
  CheckCircle2, 
  Circle,
  ArrowLeft,
  Calendar,
  Weight,
  Truck,
  ShieldCheck,
  Loader2,
  AlertCircle
} from "lucide-react";
import { motion } from "framer-motion";
import { useShipment } from "../lib/api";

// Assets
import mapBg from "../assets/images/map-bg.png";
import driverAvatar from "../assets/images/driver-avatar.jpg";
import package3d from "../assets/images/package-3d.png";

// Helper to map status to timeline
const STATUS_ORDER = ['order_received', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered'];
const STATUS_LABELS = {
  'order_received': 'Order Info Received',
  'picked_up': 'Picked Up by Courier',
  'in_transit': 'In Transit',
  'out_for_delivery': 'Out for Delivery',
  'delivered': 'Delivered'
};

export default function TrackingDetail() {
  const [, params] = useRoute("/track/:id");
  const trackingId = params?.id || "";

  const { data: shipment, isLoading, error } = useShipment(trackingId);

  const [eta, setEta] = useState(0);
  const [progress, setProgress] = useState(0);

  // Initialize eta when data loads
  useEffect(() => {
    if (shipment?.eta_minutes) {
      setEta(shipment.eta_minutes);
      setProgress(85);
    } else {
      setProgress(50);
    }
  }, [shipment]);

  // Simulate live ETA countdown
  useEffect(() => {
    if (!shipment?.eta_minutes) return;
    const timer = setInterval(() => {
      setEta((prev) => (prev > 0 ? prev - 1 : 0));
      setProgress((prev) => (prev < 100 ? prev + 1 : 100));
    }, 10000); 
    return () => clearInterval(timer);
  }, [shipment]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-primary">
          <Loader2 className="w-12 h-12 animate-spin" />
          <p className="font-bold uppercase tracking-widest text-sm">Locating Shipment...</p>
        </div>
      </div>
    );
  }

  if (error || !shipment) {
    return (
      <div className="min-h-screen bg-muted/30 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-border">
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="text-2xl font-black text-foreground mb-2">Tracking Not Found</h2>
          <p className="text-muted-foreground mb-8">
            We couldn't find a shipment with the tracking number <span className="font-bold text-foreground">{trackingId}</span>. Please check the number and try again.
          </p>
          <Link href="/">
            <a className="bg-primary text-primary-foreground font-bold py-4 px-8 rounded-full inline-flex items-center gap-2 hover:bg-primary/90 transition-colors w-full justify-center">
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </a>
          </Link>
        </div>
      </div>
    );
  }

  // Build timeline steps based on data
  const currentStatusIndex = STATUS_ORDER.indexOf(shipment.current_status);
  
  const timelineSteps = STATUS_ORDER.map((status, index) => {
    const event = shipment.events.find(e => e.status === status);
    return {
      id: status,
      title: event ? event.description : STATUS_LABELS[status as keyof typeof STATUS_LABELS],
      location: event ? event.location : "Pending",
      time: event ? event.timestamp : "--",
      completed: index <= currentStatusIndex,
      isCurrent: index === currentStatusIndex,
      isFuture: index > currentStatusIndex
    };
  });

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
          <Link href="/">
            <a className="text-sm font-bold flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Search
            </a>
          </Link>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 grid lg:grid-cols-3 gap-8">
        
        {/* Left Column: Details & Timeline */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 border border-border shadow-sm"
          >
            <div className="mb-6">
              <h1 className="text-2xl font-black text-foreground mb-1">{shipment.tracking_number}</h1>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider">
                {shipment.current_status !== 'delivered' && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                  </span>
                )}
                {STATUS_LABELS[shipment.current_status as keyof typeof STATUS_LABELS]}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="space-y-1">
                <span className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1"><Calendar className="w-3 h-3"/> Est. Delivery</span>
                <p className="text-sm font-medium text-foreground">{shipment.estimated_delivery}</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1"><MapPin className="w-3 h-3"/> Service</span>
                <p className="text-sm font-medium text-foreground">{shipment.service_type}</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1"><Weight className="w-3 h-3"/> Weight</span>
                <p className="text-sm font-medium text-foreground">{shipment.weight_lbs} lbs</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1"><ShieldCheck className="w-3 h-3"/> Signature</span>
                <p className="text-sm font-medium text-foreground">{shipment.signature_required ? 'Required' : 'Not Required'}</p>
              </div>
            </div>

            <div className="h-[1px] w-full bg-border mb-6" />

            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Journey</h3>
            <div className="space-y-6">
              {timelineSteps.map((step, index) => {
                return (
                  <div key={step.id} className={`flex gap-4 ${step.isFuture ? 'opacity-40' : 'opacity-100'}`}>
                    <div className="relative flex flex-col items-center">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${step.completed ? 'bg-primary text-primary-foreground' : step.isCurrent ? 'border-4 border-secondary bg-white' : 'bg-muted border border-border text-muted-foreground'}`}>
                        {step.completed ? <CheckCircle2 className="w-4 h-4" /> : step.isCurrent ? <div className="w-2 h-2 bg-secondary rounded-full" /> : <Circle className="w-4 h-4 opacity-0" />}
                      </div>
                      {index !== timelineSteps.length - 1 && (
                        <div className={`absolute top-6 bottom-[-24px] w-[2px] ${step.completed ? 'bg-primary' : 'bg-border'}`} />
                      )}
                    </div>
                    <div className="flex-1 pb-2">
                      <h4 className={`text-sm ${step.completed || step.isCurrent ? 'font-bold text-foreground' : 'font-medium text-muted-foreground'}`}>
                        {step.title}
                      </h4>
                      <p className="text-xs font-medium text-muted-foreground">{step.location}</p>
                      <p className="text-xs text-muted-foreground/70 mt-0.5">{step.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Live Map & Driver */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 min-h-[400px] relative rounded-2xl overflow-hidden border border-border shadow-sm bg-muted"
          >
            <img src={mapBg} className="absolute inset-0 w-full h-full object-cover opacity-80" alt="Map" />
            
            {/* Live Map Overlay UI */}
            {shipment.eta_minutes !== undefined && (
              <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none">
                <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-sm border border-white/50 pointer-events-auto">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-0.5">Live ETA</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-secondary">{eta}</span>
                    <span className="text-sm font-bold text-muted-foreground">mins</span>
                  </div>
                </div>
              </div>
            )}

            {/* Simulated Moving Vehicle Marker */}
            {shipment.current_status === 'out_for_delivery' ? (
              <>
                <motion.div 
                  className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-lg border border-gray-100"
                  animate={{ 
                    y: ["-50%", "-45%", "-50%", "-55%", "-50%"],
                    x: ["-50%", "-55%", "-50%", "-45%", "-50%"]
                  }}
                  transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                >
                  <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
                    <Truck className="w-4 h-4 text-secondary" />
                  </div>
                  <span className="absolute w-full h-full rounded-full bg-secondary/30 animate-ping opacity-75"></span>
                </motion.div>
                
                {/* Package floating next to truck */}
                <motion.div 
                  className="absolute z-10 top-[45%] left-[55%] w-16"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                >
                  <img src={package3d} alt="Package" className="drop-shadow-xl" />
                </motion.div>
              </>
            ) : (
              <div className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-xl border border-gray-100 p-2">
                <img src={package3d} alt="Package" className="w-full h-full object-contain" />
              </div>
            )}
            
            {/* Map UI Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-2">
               <button className="w-10 h-10 bg-white rounded-lg shadow-sm border border-border flex items-center justify-center hover:bg-gray-50 transition-colors">
                 <span className="text-xl font-medium leading-none">+</span>
               </button>
               <button className="w-10 h-10 bg-white rounded-lg shadow-sm border border-border flex items-center justify-center hover:bg-gray-50 transition-colors">
                 <span className="text-xl font-medium leading-none">-</span>
               </button>
            </div>
          </motion.div>

          {shipment.driver_name && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-primary rounded-2xl p-6 text-primary-foreground flex flex-col sm:flex-row items-center gap-6 shadow-xl shadow-primary/10"
            >
              <div className="relative">
                <img src={driverAvatar} alt="Driver" className="w-16 h-16 rounded-full object-cover border-2 border-white/20 shadow-md" />
                {shipment.driver_rating && (
                  <div className="absolute -bottom-2 -right-2 bg-white text-foreground rounded-full p-1 shadow-sm flex items-center gap-1 px-2">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-[10px] font-bold">{shipment.driver_rating}</span>
                  </div>
                )}
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-bold text-lg">{shipment.driver_name} is approaching</h3>
                <p className="text-primary-foreground/70 text-sm font-medium">{shipment.driver_vehicle}</p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none h-12 px-6 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white border border-white/10 backdrop-blur-sm">
                  <MessageSquare className="w-5 h-5" />
                </button>
                <button className="flex-1 sm:flex-none h-12 px-8 rounded-full bg-secondary hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2 text-white font-bold shadow-lg shadow-secondary/20">
                  <Phone className="w-4 h-4" />
                  Contact
                </button>
              </div>
            </motion.div>
          )}
        </div>

      </main>
    </div>
  );
}