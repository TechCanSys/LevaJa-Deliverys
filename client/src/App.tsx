import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AuthPage from "@/pages/Auth";
import Dashboard from "@/pages/Dashboard";
import NewOrder from "@/pages/NewOrder";
import Settings from "@/pages/Settings";

import OrderDetails from "@/pages/OrderDetails";
import { WhatsAppButton } from "@/components/WhatsAppButton";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/login" component={AuthPage}/>
      <Route path="/register" component={AuthPage}/>
      <Route path="/dashboard" component={Dashboard}/>
      <Route path="/dashboard/new" component={NewOrder}/>
      <Route path="/dashboard/settings" component={Settings}/>
      <Route path="/dashboard/order/:id" component={OrderDetails}/>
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
        <WhatsAppButton />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;