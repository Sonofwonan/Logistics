import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Package, MapPin, Box, Truck, Check, ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useCreateShipment } from "../lib/api";
import { useToast } from "@/hooks/use-toast";

export default function NewShipment() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    originAddress: "",
    destinationAddress: "",
    recipientName: "",
    recipientPhone: "",
    weightLbs: "",
    dimensions: "",
    description: "",
    serviceType: "Veritas Express",
    signatureRequired: false,
  });

  const { mutate: createShipment, isPending } = useCreateShipment();

  const update = (field: string, value: string | boolean) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      createShipment(
        {
          senderName: "Veritas User",
          recipientName: formData.recipientName,
          recipientPhone: formData.recipientPhone,
          originAddress: formData.originAddress,
          destinationAddress: formData.destinationAddress,
          serviceType: formData.serviceType,
          weightLbs: parseFloat(formData.weightLbs) || null,
          dimensions: formData.dimensions,
          description: formData.description,
          signatureRequired: formData.signatureRequired,
          estimatedDelivery: formData.serviceType === "Veritas Express" ? "Tomorrow by 10:30 AM" : "3-5 Business Days",
          currentStatus: "order_received",
        },
        {
          onSuccess: (shipment) => {
            toast({
              title: "Shipment Created!",
              description: `Tracking number: ${(shipment as any).trackingNumber}`,
            });
            setLocation("/dashboard");
          },
          onError: (err) => {
            toast({ title: "Error", description: err.message, variant: "destructive" });
          },
        }
      );
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 font-sans flex flex-col">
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
          <p className="text-muted-foreground font-medium">Enter the details to generate a tracking number.</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center mb-10">
          {[1, 2, 3].map((s, i) => (
            <>
              <div key={s} className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm transition-colors ${step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground border border-border'}`}>
                {step > s ? <Check className="w-4 h-4" /> : s}
              </div>
              {i < 2 && <div className={`flex-1 h-1 mx-2 rounded-full transition-colors ${step > s ? 'bg-primary' : 'bg-border'}`} />}
            </>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 border border-border shadow-sm">
          <form onSubmit={handleNext}>
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2 border-b border-border pb-4 mb-6">
                  <MapPin className="w-5 h-5 text-secondary" /> Route Details
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Origin Address</label>
                    <input required value={formData.originAddress} onChange={e => update("originAddress", e.target.value)} placeholder="123 Warehouse St, NY" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Destination Address</label>
                    <input required value={formData.destinationAddress} onChange={e => update("destinationAddress", e.target.value)} placeholder="456 Main Ave, CA" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Recipient Name</label>
                    <input required value={formData.recipientName} onChange={e => update("recipientName", e.target.value)} placeholder="Jane Doe" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Recipient Phone</label>
                    <input required value={formData.recipientPhone} onChange={e => update("recipientPhone", e.target.value)} placeholder="(555) 123-4567" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 font-medium" />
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
                    <input type="number" required value={formData.weightLbs} onChange={e => update("weightLbs", e.target.value)} placeholder="4.5" step="0.1" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Dimensions (in)</label>
                    <input value={formData.dimensions} onChange={e => update("dimensions", e.target.value)} placeholder="12 x 10 x 8" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 font-medium" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Description of Goods</label>
                    <textarea value={formData.description} onChange={e => update("description", e.target.value)} placeholder="Electronics, Clothing, etc." className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 font-medium h-24 resize-none"></textarea>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={formData.signatureRequired} onChange={e => update("signatureRequired", e.target.checked)} className="w-5 h-5 rounded accent-primary" />
                      <span className="font-bold text-sm">Signature required on delivery</span>
                    </label>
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
                  {[
                    { id: "Veritas Express", label: "Veritas Express", desc: "Overnight delivery by 10:30 AM", price: "$45.00", popular: true },
                    { id: "Veritas Standard", label: "Veritas Standard", desc: "3-5 business days", price: "$18.50", popular: false },
                  ].map(svc => (
                    <label key={svc.id} className={`flex items-start gap-4 p-4 border-2 rounded-xl cursor-pointer transition-colors ${formData.serviceType === svc.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'}`}>
                      <div className="mt-1 cursor-pointer">
                        <div className={`w-5 h-5 rounded-full border-4 bg-white transition-colors ${formData.serviceType === svc.id ? 'border-primary' : 'border-muted-foreground/30'}`} onClick={() => update("serviceType", svc.id)}></div>
                      </div>
                      <div className="flex-1" onClick={() => update("serviceType", svc.id)}>
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-bold text-foreground">{svc.label}</h4>
                          <span className="font-black text-lg">{svc.price}</span>
                        </div>
                        <p className="text-sm text-muted-foreground font-medium mb-2">{svc.desc}</p>
                        {svc.popular && <div className="inline-flex text-[10px] font-bold uppercase tracking-wider bg-white px-2 py-1 rounded border border-border">Most Popular</div>}
                      </div>
                    </label>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="mt-10 flex justify-between items-center pt-6 border-t border-border">
              {step > 1 ? (
                <button type="button" onClick={() => setStep(step - 1)} className="px-6 py-3 font-bold text-muted-foreground hover:text-foreground transition-colors">
                  Previous
                </button>
              ) : <div />}

              <button
                type="submit"
                disabled={isPending}
                className="bg-primary text-primary-foreground font-black px-8 py-4 rounded-full flex items-center gap-2 hover:bg-primary/90 transition-transform active:scale-95 shadow-xl disabled:opacity-70"
              >
                {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                {step === 3 ? (isPending ? "Creating..." : "Complete Shipment") : "Continue"}
                {!isPending && (step === 3 ? <Check className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />)}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
