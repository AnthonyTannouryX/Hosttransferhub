import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";

// User Pages
import UserDashboard from "./pages/user/Dashboard";
import NewTransfer from "./pages/user/NewTransfer";
import TransferTracking from "./pages/user/TransferTracking";
import TransactionHistory from "./pages/user/TransactionHistory";
import Beneficiaries from "./pages/user/Beneficiaries";
import AgentMap from "./pages/user/AgentMap";
import Support from "./pages/Support";
import Settings from "./pages/Settings";

// Agent Pages
import AgentDashboard from "./pages/agent/Dashboard";
import TransferRequests from "./pages/agent/TransferRequests";
import CashOperations from "./pages/agent/CashOperations";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageAgents from "./pages/admin/ManageAgents";
import ManageTransactions from "./pages/admin/ManageTransactions";
import Reports from "./pages/admin/Reports";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          
          {/* User Routes */}
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/new-transfer" element={<NewTransfer />} />
          <Route path="/user/tracking" element={<TransferTracking />} />
          <Route path="/user/history" element={<TransactionHistory />} />
          <Route path="/user/beneficiaries" element={<Beneficiaries />} />
          <Route path="/user/agents" element={<AgentMap />} />
          <Route path="/support" element={<Support />} />
          <Route path="/settings" element={<Settings />} />
          
          {/* Agent Routes */}
          <Route path="/agent/dashboard" element={<AgentDashboard />} />
          <Route path="/agent/requests" element={<TransferRequests />} />
          <Route path="/agent/cash" element={<CashOperations />} />
          
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/agents" element={<ManageAgents />} />
          <Route path="/admin/transactions" element={<ManageTransactions />} />
          <Route path="/admin/reports" element={<Reports />} />
          
          {/* Catch-all 404 route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
