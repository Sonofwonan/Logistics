import { useState, useEffect } from "react";
import { Package, MapPin, Phone, MessageSquare, Star, CheckCircle2, Circle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Assets
import mapBg from "../assets/images/map-bg.png";
import driverAvatar from "../assets/images/driver-avatar.jpg";
import package3d from "../assets/images/package-3d.png";

// Mock Data
const TRACKING_STEPS = [
  { id: 1, title: "Order Placed", time: "10:24 AM", completed: true },
  { id: 2, title: "Preparing", time: "10:45 AM", completed: true },
  { id: 3, title: "Out for Delivery", time: "11:15 AM", completed: true },
  { id: 4, title: "Arriving Soon", time: "11:30 AM", completed: false },
  { id: 5, title: "Delivered", time: "Pending", completed: false },
];

export default function Home() {
  const [eta, setEta] = useState(15);
  const [progress, setProgress] = useState(70);

  // Simulate progress
  useEffect(() => {
    const timer = setInterval(() => {
      setEta((prev) => (prev > 0 ? prev - 1 : 0));
      setProgress((prev) => (prev < 100 ? prev + 2 : 100));
    }, 10000); // Update every 10s for mockup
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-muted font-sans">
      {/* Map Background layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src={mapBg} 
          alt="Map Background" 
          className="w-full h-full object-cover opacity-80" 
        />
        <div className="absolute inset-0 map-gradient-overlay" />
      </div>

      {/* Simulated Moving Vehicle Marker */}
      <motion.div 
        className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-lg border border-gray-100"
        animate={{ 
          y: ["-50%", "-60%", "-50%", "-40%", "-50%"],
          x: ["-50%", "-40%", "-50%", "-60%", "-50%"]
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 20,
          ease: "linear" 
        }}
      >
        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
          <Package className="w-5 h-5 text-primary" />
        </div>
        {/* Radar Ping Effect */}
        <span className="absolute w-full h-full rounded-full bg-primary/30 animate-ping opacity-75"></span>
      </motion.div>

      {/* Floating UI Elements */}
      <div className="absolute inset-x-0 bottom-0 z-20 p-4 md:p-8 flex flex-col items-center justify-end h-full pointer-events-none">
        
        {/* Main Tracking Card */}
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="w-full max-w-md pointer-events-auto glass-panel rounded-[2rem] p-6 flex flex-col gap-6"
        >
          {/* Header & Status */}
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Estimated Time</p>
              <div className="flex items-baseline gap-2">
                <h1 className="text-4xl font-bold tracking-tight text-foreground">{eta}</h1>
                <span className="text-xl font-medium text-muted-foreground">min</span>
              </div>
            </div>
            <div className="w-16 h-16 rounded-xl bg-primary/5 flex items-center justify-center p-2 shadow-inner">
               <img src={package3d} alt="Package" className="w-full h-full object-contain" />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary rounded-full relative"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeInOut" }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              </motion.div>
            </div>
            <p className="text-sm font-medium text-primary text-center">Arriving Soon</p>
          </div>

          <div className="h-[1px] w-full bg-border" />

          {/* Timeline */}
          <div className="space-y-4">
            {TRACKING_STEPS.map((step, index) => (
              <div key={step.id} className={`flex items-center gap-4 ${!step.completed && index !== TRACKING_STEPS.findIndex(s => !s.completed) ? 'opacity-40' : 'opacity-100'}`}>
                <div className="relative flex flex-col items-center justify-center">
                  {step.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  ) : index === TRACKING_STEPS.findIndex(s => !s.completed) ? (
                    <div className="w-5 h-5 rounded-full border-4 border-primary flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    </div>
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground" />
                  )}
                  {index !== TRACKING_STEPS.length - 1 && (
                    <div className={`absolute top-5 bottom-[-16px] w-[2px] ${step.completed ? 'bg-primary' : 'bg-border'}`} />
                  )}
                </div>
                <div className="flex-1 flex justify-between">
                  <span className={`text-sm ${step.completed || index === TRACKING_STEPS.findIndex(s => !s.completed) ? 'font-semibold text-foreground' : 'font-medium text-muted-foreground'}`}>
                    {step.title}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">{step.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Driver Info Profile */}
          <div className="bg-secondary/50 rounded-2xl p-4 flex items-center gap-4 border border-white/40">
            <div className="relative">
              <img src={driverAvatar} alt="Driver" className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm flex items-center gap-0.5 px-1 border border-gray-100">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className="text-[10px] font-bold">4.9</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground text-sm">Michael R.</h3>
              <p className="text-xs text-muted-foreground font-medium">Silver Toyota Prius • ABC-123</p>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-foreground hover:bg-gray-50 transition-colors">
                <MessageSquare className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full bg-primary shadow-sm flex items-center justify-center text-white hover:bg-primary/90 transition-colors">
                <Phone className="w-4 h-4" />
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}