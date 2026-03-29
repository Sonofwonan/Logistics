import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Package, MapPin, Box, User, Calendar, Truck, Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function NewShipment() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Simulate submission
      setTimeout(() => setLocation("/dashboard"), 800);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 font-sans flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <Link href="/dashboard">
          <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-display font-black uppercase text-foreground hidden sm:block">
              Veritas<span className="text-secondary">Logistics</span>
            </span>
          </a>
        </Link>
        <Link href="/dashboard">
          <a className="text-sm font-bold flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </a>
        </Link>
      </nav>

      <main className="flex-1 w-full max-w-3xl mx-auto p-4 md:p-8 flex flex-col justify-center">
        
        <div className="mb-8">
          <h1 className="text-3xl font-display font-black text-foreground mb-2">Create New Shipment</h1>
          <p className="text-muted-foreground font-medium">Enter the details below to generate a new tracking number.</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center mb-10">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground border border-border'}`}>
            1
          </div>
          <div className={`flex-1 h-1 mx-2 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-border'}`} />
          <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground border border-border'}`}>
            2
          </div>
          <div className={`flex-1 h-1 mx-2 rounded-full ${step >= 3 ? 'bg-primary' : 'bg-border'}`} />
          <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${step >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground border border-border'}`}>
            3
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 border border-border shadow-sm relative overflow-hidden">
          
          <form onSubmit={handleNext}>
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2 border-b border-border pb-4 mb-6">
                  <MapPin className="w-5 h-5 text-secondary" /> Route Details
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Origin Address</label>
                    <input type="text" required placeholder="123 Warehouse St, NY" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Destination Address</label>
                    <input type="text" required placeholder="456 Main Ave, CA" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Recipient Name</label>
                    <input type="text" required placeholder="Jane Doe" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Recipient Phone</label>
                    <input type="tel" required placeholder="(555) 123-4567" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2 border-b border-border pb-4 mb-6">
                  <Box className="w-5 h-5 text-secondary" /> Package Details
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Weight (lbs)</label>
                    <input type="number" required placeholder="4.5" step="0.1" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Dimensions (in)</label>
                    <input type="text" required placeholder="12 x 10 x 8" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Description of Goods</label>
                    <textarea required placeholder="Electronics, Clothing, etc." className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium h-24 resize-none"></textarea>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2 border-b border-border pb-4 mb-6">
                  <Truck className="w-5 h-5 text-secondary" /> Service Selection
                </h2>
                <div className="space-y-4">
                  <label className="flex items-start gap-4 p-4 border-2 border-primary rounded-xl cursor-pointer bg-primary/5">
                    <div className="mt-1"><div className="w-5 h-5 rounded-full border-4 border-primary bg-white"></div></div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-foreground">Veritas Express</h4>
                        <span className="font-black text-lg">$45.00</span>
                      </div>
                      <p className="text-sm text-muted-foreground font-medium mb-2">Overnight delivery by 10:30 AM</p>
                      <div className="inline-flex text-[10px] font-bold uppercase tracking-wider bg-white px-2 py-1 rounded border border-border">Most Popular</div>
                    </div>
                  </label>
                  
                  <label className="flex items-start gap-4 p-4 border border-border rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
                    <div className="mt-1"><div className="w-5 h-5 rounded-full border border-border bg-white"></div></div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-foreground">Veritas Standard</h4>
                        <span className="font-black text-lg">$18.50</span>
                      </div>
                      <p className="text-sm text-muted-foreground font-medium">3-5 business days</p>
                    </div>
                  </label>
                </div>
              </motion.div>
            )}

            <div className="mt-10 flex justify-between items-center pt-6 border-t border-border">
              {step > 1 ? (
                <button 
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 font-bold text-muted-foreground hover:text-foreground transition-colors"
                >
                  Previous
                </button>
              ) : <div></div>}
              
              <button 
                type="submit"
                className="bg-primary text-primary-foreground font-black px-8 py-4 rounded-full flex items-center gap-2 hover:bg-primary/90 transition-transform active:scale-95 shadow-xl"
              >
                {step === 3 ? "Complete Shipment" : "Continue"}
                {step === 3 ? <Check className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
              </button>
            </div>
          </form>

        </div>
      </main>
    </div>
  );
}