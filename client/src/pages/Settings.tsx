import { Link } from "wouter";
import { Package, ArrowLeft, User, Bell, Shield, CreditCard, LogOut, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Settings() {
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

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-display font-black text-foreground mb-2">Account Settings</h1>
          <p className="text-muted-foreground font-medium">Manage your personal information, preferences, and billing.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-primary text-primary rounded-xl font-bold shadow-sm">
              <User className="w-5 h-5" /> Profile
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-white hover:text-foreground rounded-xl font-bold transition-colors">
              <Bell className="w-5 h-5" /> Notifications
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-white hover:text-foreground rounded-xl font-bold transition-colors">
              <Shield className="w-5 h-5" /> Security
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-white hover:text-foreground rounded-xl font-bold transition-colors">
              <CreditCard className="w-5 h-5" /> Billing
            </button>
            <div className="h-[1px] w-full bg-border my-4" />
            <button className="w-full flex items-center gap-3 px-4 py-3 text-destructive hover:bg-destructive/10 rounded-xl font-bold transition-colors">
              <LogOut className="w-5 h-5" /> Sign Out
            </button>
          </div>

          {/* Content */}
          <div className="md:col-span-2 space-y-6">
            
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl p-8 border border-border shadow-sm">
              <h2 className="text-xl font-bold mb-6">Personal Information</h2>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-2xl">
                  JD
                </div>
                <div>
                  <button className="bg-muted hover:bg-muted/80 text-foreground font-bold px-4 py-2 rounded-lg text-sm transition-colors mb-2">
                    Change Avatar
                  </button>
                  <p className="text-xs text-muted-foreground">JPG, GIF or PNG. Max size of 800K</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">First Name</label>
                  <input type="text" defaultValue="Jane" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Last Name</label>
                  <input type="text" defaultValue="Doe" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email Address</label>
                  <input type="email" defaultValue="jane.doe@example.com" className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border flex justify-end">
                <button className="bg-primary text-primary-foreground font-bold px-6 py-3 rounded-full hover:bg-primary/90 transition-colors">
                  Save Changes
                </button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-3xl p-8 border border-border shadow-sm">
              <h2 className="text-xl font-bold mb-6">Linked Accounts</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-white">
                      {/* GitHub icon approximation */}
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">GitHub</h4>
                      <p className="text-sm text-muted-foreground">Connected as @janedoe</p>
                    </div>
                  </div>
                  <button className="text-sm font-bold text-destructive hover:underline">Disconnect</button>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">Facebook</h4>
                      <p className="text-sm text-muted-foreground">Not connected</p>
                    </div>
                  </div>
                  <button className="text-sm font-bold text-primary hover:underline">Connect</button>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

      </main>
    </div>
  );
}