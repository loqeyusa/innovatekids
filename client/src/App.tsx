import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import Home from "@/pages/Home";
import Register from "@/pages/Register";
import MentorRegister from "@/pages/MentorRegister";
import SolutionBuildersRegister from "@/pages/SolutionBuildersRegister";
import Login from "@/pages/Login";
import DemoLogin from "@/pages/DemoLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import StudentPortal from "@/pages/StudentPortal";
import MentorPortal from "@/pages/MentorPortal";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import RefundPolicy from "@/pages/RefundPolicy";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/register" component={Register} />
      <Route path="/mentor-register" component={MentorRegister} />
      <Route path="/solution-builders-register" component={SolutionBuildersRegister} />
      <Route path="/login" component={Login} />
      <Route path="/demo-login" component={DemoLogin} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/student" component={StudentPortal} />
      <Route path="/mentor" component={MentorPortal} />
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route path="/terms" component={TermsOfService} />
      <Route path="/refund" component={RefundPolicy} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="innovation-academy-theme">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
