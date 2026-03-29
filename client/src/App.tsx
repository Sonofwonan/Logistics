import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import TrackingDetail from "@/pages/TrackingDetail";
import Dashboard from "@/pages/Dashboard";
import NewShipment from "@/pages/NewShipment";
import Locations from "@/pages/Locations";
import Settings from "@/pages/Settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/track/:id" component={TrackingDetail} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/new-shipment" component={NewShipment} />
      <Route path="/locations" component={Locations} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;