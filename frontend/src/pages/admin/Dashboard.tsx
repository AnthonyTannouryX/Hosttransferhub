import { Navigation } from "@/components/Navigation";
import { useNavigate } from "react-router-dom";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
<<<<<<< Updated upstream
import { Users, Building2, ArrowLeftRight, DollarSign, RefreshCw, Eye as EyeIcon, Loader2, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { AdminService } from "@/services/adminService";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [walletData, setWalletData] = useState<any>(null);
  const [walletTransactions, setWalletTransactions] = useState<any[]>([]);
  const [loadingWallet, setLoadingWallet] = useState(true);
  const [balanceVisible, setBalanceVisible] = useState(false);
  const [statistics, setStatistics] = useState<any>(null);
  const { toast } = useToast();

  // Get personalized greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Load wallet data
  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    try {
      setLoadingWallet(true);

      const [dashboardResponse, transactionsResponse] = await Promise.all([
        AdminService.getDashboard(),
        AdminService.getWalletTransactions()
      ]);

      if (dashboardResponse && dashboardResponse.wallets) {
        setWalletData(dashboardResponse);
      }

      if (dashboardResponse && dashboardResponse.statistics) {
        setStatistics(dashboardResponse.statistics);
      }

      if (transactionsResponse && transactionsResponse.transactions) {
        setWalletTransactions(transactionsResponse.transactions);
      }
    } catch (error) {
      console.error('Failed to load wallet data:', error);
      toast({
        title: "Error",
        description: "Failed to load dashboard data",
        variant: "destructive",
      });
    } finally {
      setLoadingWallet(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadWalletData();
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
=======
import {
  Users,
  Building2,
  ArrowLeftRight,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Shield,
  Clock,
  Globe,
  RefreshCw,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  Bell,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";

// === Types that match your Laravel /admin/dashboard response ===

type AdminStatistics = {
  total_users: number;
  agent_users: number;
  transfers_24h: number;
  transfers_24h_completed: number;
  total_revenue: number;
  revenue_growth_percentage: number;
};

type SystemHealthApi = {
  uptime: string;
  response_time: string;
  active_users: number;
  server_load: string;
  // backend also sends database_connections, cache_hit_rate, but we don't need them here
};

type AdminDashboardResponse = {
  success: boolean;
  message?: string;
  statistics: AdminStatistics;
  system_health: SystemHealthApi;
  // backend also returns admin, wallets, speed_tier_info, recent_fees – not used here
};

type SystemHealthView = {
  uptime: string;
  responseTime: string;
  activeUsers: string;
  serverLoad: string;
};

// ---- Types for /admin/pending-approvals ----

type PendingAgentApi = {
  id: number | string;
  name: string;
  location: string;
  created_at: string;
};

type PendingUserApi = {
  id: number | string;
  name: string;
  created_at: string;
};

type PendingTransferApi = {
  id: number | string;
  name: string;
  amount: number | string;
  created_at: string;
};

type PendingApprovalsApiResponse = {
  success: boolean;
  data: {
    agents: PendingAgentApi[];
    users: PendingUserApi[];
    transfers: PendingTransferApi[];
  };
  message?: string;
};

type PendingApproval = {
  id: number | string;
  type: "agent" | "user" | "transaction";
  name: string;
  location: string;
  submitted: string;
};

const API_URL =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dashboardData, setDashboardData] =
    useState<AdminDashboardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [pendingApprovals, setPendingApprovals] = useState<PendingApproval[]>(
    []
  );
  const [pendingError, setPendingError] = useState<string | null>(null);
  const [pendingLoading, setPendingLoading] = useState(false);

  // ---- STATIC data (for now) ----

  const alerts = [
    {
      id: "1",
      type: "fraud",
      message: "Suspicious activity detected on account #12345",
      severity: "high" as const,
      time: "2 mins ago",
    },
    {
      id: "2",
      type: "compliance",
      message: "KYC verification pending for 15 users",
      severity: "medium" as const,
      time: "1 hour ago",
    },
    {
      id: "3",
      type: "system",
      message: "Agent store #247 requires approval",
      severity: "low" as const,
      time: "3 hours ago",
    },
    {
      id: "4",
      type: "security",
      message: "Multiple failed login attempts detected",
      severity: "high" as const,
      time: "5 mins ago",
    },
  ];

  const recentActivity = [
    {
      id: "1",
      action: "New User Registered",
      user: "john.doe@email.com",
      time: "5 mins ago",
      type: "user" as const,
    },
    {
      id: "2",
      action: "Agent Store Approved",
      user: "Downtown Store #1250",
      time: "15 mins ago",
      type: "agent" as const,
    },
    {
      id: "3",
      action: "Large Transfer Flagged",
      user: "Transfer #TH2024005678",
      time: "1 hour ago",
      type: "transaction" as const,
    },
    {
      id: "4",
      action: "System Maintenance",
      user: "Database optimization completed",
      time: "2 hours ago",
      type: "system" as const,
    },
  ];

  // ---- Load data from Laravel /api/admin/dashboard ----

  const loadDashboard = async () => {
    try {
      setIsRefreshing(true);
      setError(null);

      const token = localStorage.getItem("access_token");

      const res = await fetch(`${API_URL}/admin/dashboard`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const json = (await res.json()) as AdminDashboardResponse;

      if (!json.success) {
        throw new Error(json.message ?? "Failed to load admin dashboard");
      }

      setDashboardData(json);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Unknown error while loading dashboard");
    } finally {
      setIsRefreshing(false);
    }
  };

  // ---- Load pending approvals from /api/admin/pending-approvals ----

  const loadPendingApprovals = async () => {
    try {
      setPendingLoading(true);
      setPendingError(null);

      const token = localStorage.getItem("access_token");

      const res = await fetch(`${API_URL}/admin/pending-approvals`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const json = (await res.json()) as PendingApprovalsApiResponse;

      if (!json.success) {
        throw new Error(json.message ?? "Failed to load pending approvals");
      }

      const approvals: PendingApproval[] = [];

      // Agents
      (json.data.agents ?? []).forEach((agent) => {
        approvals.push({
          id: agent.id,
          type: "agent",
          name: agent.name,
          location: agent.location,
          submitted: new Date(agent.created_at).toLocaleString(),
        });
      });

      // Users
      (json.data.users ?? []).forEach((user) => {
        approvals.push({
          id: user.id,
          type: "user",
          name: user.name,
          location: "New user registration",
          submitted: new Date(user.created_at).toLocaleString(),
        });
      });

      // Transfers
      (json.data.transfers ?? []).forEach((tx) => {
        approvals.push({
          id: tx.id,
          type: "transaction",
          name: tx.name,
          location:
            typeof tx.amount === "number"
              ? `Amount: $${tx.amount.toLocaleString()}`
              : `Amount: ${tx.amount}`,
          submitted: new Date(tx.created_at).toLocaleString(),
        });
      });

      // You can sort by date desc if you want
      approvals.sort(
        (a, b) =>
          new Date(b.submitted).getTime() - new Date(a.submitted).getTime()
      );

      // Limit to 5 for the widget (optional)
      setPendingApprovals(approvals.slice(0, 5));
    } catch (err: unknown) {
      if (err instanceof Error) setPendingError(err.message);
      else setPendingError("Unknown error while loading pending approvals");
    } finally {
      setPendingLoading(false);
    }
  };

  // ---- Approve / Reject actions ----

  const handleApprove = async (approval: PendingApproval) => {
    if (approval.type !== "agent") {
      window.alert("Approve action not implemented for this type yet.");
      return;
    }

    try {
      const confirm = window.confirm(
        `Approve ${approval.name}? This will activate the agent.`
      );
      if (!confirm) return;

      const token = localStorage.getItem("access_token");

      const res = await fetch(
        `${API_URL}/admin/agents/${approval.id}/approve`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          credentials: "include",
        }
      );

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message ?? `HTTP ${res.status}`);
      }

      await loadPendingApprovals();
    } catch (err: unknown) {
      if (err instanceof Error)
        window.alert(`Failed to approve: ${err.message}`);
      else window.alert("Failed to approve agent");
    }
  };

  const handleReject = async (approval: PendingApproval) => {
    if (approval.type !== "agent") {
      window.alert("Reject action not implemented for this type yet.");
      return;
    }

    try {
      const confirm = window.confirm(
        `Reject ${approval.name}? This will mark the agent as inactive.`
      );
      if (!confirm) return;

      const token = localStorage.getItem("access_token");

      const res = await fetch(
        `${API_URL}/admin/agents/${approval.id}/reject`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          credentials: "include",
        }
      );

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message ?? `HTTP ${res.status}`);
      }

      await loadPendingApprovals();
    } catch (err: unknown) {
      if (err instanceof Error)
        window.alert(`Failed to reject: ${err.message}`);
      else window.alert("Failed to reject agent");
    }
  };

  useEffect(() => {
    void loadDashboard();
    void loadPendingApprovals();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- Map API system health to what your UI expects ----

  const systemHealth: SystemHealthView = dashboardData
    ? {
        uptime: dashboardData.system_health.uptime,
        responseTime: dashboardData.system_health.response_time,
        activeUsers:
          dashboardData.system_health.active_users.toLocaleString(),
        serverLoad: dashboardData.system_health.server_load,
      }
    : {
        uptime: "99.9%",
        responseTime: "45ms",
        activeUsers: "2,847",
        serverLoad: "23%",
      };

  const formatCurrency = (value?: number): string => {
    if (value == null) return "---";
    return `$${value.toLocaleString()}`;
  };

  const stats = dashboardData?.statistics;

  const handleRefreshClick = () => {
    void Promise.all([loadDashboard(), loadPendingApprovals()]);
>>>>>>> Stashed changes
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="admin" />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
<<<<<<< Updated upstream
              <h1 className="text-3xl font-bold mb-2">
                {getGreeting()}{user?.first_name ? `, ${user.first_name}` : ' there'}!
              </h1>
              <p className="text-muted-foreground">Admin Dashboard Overview</p>
=======
              <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">
                System overview and key metrics
              </p>
              {error && (
                <p className="mt-2 text-sm text-red-600">
                  Failed to load dashboard data: {error}
                </p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefreshClick}
                disabled={isRefreshing}
              >
                <RefreshCw
                  className={`w-4 h-4 mr-2 ${
                    isRefreshing ? "animate-spin" : ""
                  }`}
                />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
                <Badge variant="destructive" className="ml-2">
                  4
                </Badge>
              </Button>
>>>>>>> Stashed changes
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatCard
            title="Total Users"
<<<<<<< Updated upstream
            value={statistics ? statistics.total_users?.toLocaleString() || '0' : '0'}
            icon={Users}
            trend={{
              value: statistics ? `${statistics.active_users || 0} active` : '0 active',
              isPositive: true
=======
            value={stats ? stats.total_users.toLocaleString() : "---"}
            icon={Users}
            trend={{
              value: "vs last month",
              isPositive: true,
>>>>>>> Stashed changes
            }}
            variant="default"
          />
          <StatCard
            title="Active Agents"
<<<<<<< Updated upstream
            value={statistics ? statistics.agent_users?.toLocaleString() || '0' : '0'}
            icon={Building2}
=======
            value={stats ? stats.agent_users.toLocaleString() : "---"}
            icon={Building2}
            trend={{
              value: "active agents",
              isPositive: true,
            }}
>>>>>>> Stashed changes
            variant="success"
          />
          <StatCard
            title="Transactions (24h)"
<<<<<<< Updated upstream
            value={statistics ? statistics.transfers_24h?.toLocaleString() || '0' : '0'}
            icon={ArrowLeftRight}
            trend={{
              value: statistics ? `${statistics.transfers_24h_completed || 0} completed` : '0 completed',
              isPositive: true
=======
            value={stats ? stats.transfers_24h.toLocaleString() : "---"}
            icon={ArrowLeftRight}
            trend={{
              value: stats
                ? `${stats.transfers_24h_completed.toLocaleString()} completed`
                : "completed",
              isPositive: true,
>>>>>>> Stashed changes
            }}
            variant="default"
          />
          <StatCard
            title="Total Revenue"
<<<<<<< Updated upstream
            value={statistics ? `$${statistics.total_revenue?.toLocaleString() || '0'}` : '$0'}
            icon={DollarSign}
=======
            value={formatCurrency(stats?.total_revenue)}
            icon={DollarSign}
            trend={{
              value: stats
                ? `${stats.revenue_growth_percentage.toFixed(2)}% growth`
                : "growth",
              isPositive: (stats?.revenue_growth_percentage ?? 0) >= 0,
            }}
>>>>>>> Stashed changes
            variant="success"
          />
        </div>

<<<<<<< Updated upstream
        {/* Admin Wallet Section */}
        <div className="mb-8">
          {/* Wallet Balance */}
          <Card className="shadow-card border-none max-w-2xl">
=======
        {/* System Health / Pending Approvals / Quick Actions */}
        <div className="grid gap-6 lg:grid-cols-3 mb-8">
          {/* System Health */}
          <Card className="shadow-card border-none">
>>>>>>> Stashed changes
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-primary" />
                Admin Wallet
                {loadingWallet && <Loader2 className="w-4 h-4 animate-spin" />}
              </CardTitle>
            </CardHeader>
            <CardContent>
<<<<<<< Updated upstream
              {loadingWallet ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin mr-2" />
                  <span>Loading wallet data...</span>
                </div>
              ) : walletData && walletData.wallets ? (
                <div className="space-y-4">
                  {walletData.wallets.map((wallet: any) => (
                    <div key={wallet.id} className="p-4 rounded-lg border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Balance</span>
                        <Badge variant="outline" className="bg-success/10 text-success">
                          {wallet.currency}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold">
                          {balanceVisible ? `$${wallet.formatted_balance}` : '••••••'}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setBalanceVisible(!balanceVisible)}
                          title={balanceVisible ? "Hide balance" : "Show balance"}
                        >
                          <EyeIcon className={`w-4 h-4 ${balanceVisible ? 'text-muted-foreground' : 'text-muted-foreground/50'}`} />
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Fee Collection Wallet
                      </p>
                    </div>
                  ))}
                  {walletData.statistics && (
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Fees Collected</p>
                        <p className="text-lg font-semibold">${walletData.statistics.total_fees_collected?.toLocaleString() || '0.00'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Current Balance</p>
                        <p className="text-lg font-semibold">${walletData.statistics.total_revenue?.toLocaleString() || '0.00'}</p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Wallet className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No wallet data available</p>
                </div>
              )}
=======
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Uptime
                  </span>
                  <Badge
                    variant="outline"
                    className="bg-success/10 text-success"
                  >
                    {systemHealth.uptime}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Response Time
                  </span>
                  <span className="font-medium">
                    {systemHealth.responseTime}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Active Users
                  </span>
                  <span className="font-medium">
                    {systemHealth.activeUsers}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Server Load
                  </span>
                  <span className="font-medium">
                    {systemHealth.serverLoad}
                  </span>
                </div>
              </div>
>>>>>>> Stashed changes
            </CardContent>
          </Card>
        </div>

<<<<<<< Updated upstream
        {/* Quick Actions */}
        <Card className="shadow-card border-none">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              <Link to="/admin/users">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Manage Users
                </Button>
              </Link>
              <Link to="/admin/agents">
                <Button variant="outline" className="w-full justify-start">
                  <Building2 className="w-4 h-4 mr-2" />
                  Manage Agents
                </Button>
              </Link>
              <Link to="/admin/transactions">
                <Button variant="outline" className="w-full justify-start">
                  <ArrowLeftRight className="w-4 h-4 mr-2" />
                  View Transactions
                </Button>
              </Link>
              <Link to="/admin/wallet">
                <Button variant="outline" className="w-full justify-start">
                  <Wallet className="w-4 h-4 mr-2" />
                  Admin Wallet
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
=======
          {/* Pending Approvals */}
          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-warning" />
                Pending Approvals
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pendingError && (
                <p className="mb-3 text-xs text-red-600">
                  Failed to load pending approvals: {pendingError}
                </p>
              )}
              {pendingLoading ? (
                <p className="text-sm text-muted-foreground">
                  Loading pending approvals...
                </p>
              ) : pendingApprovals.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No pending approvals.
                </p>
              ) : (
                <div className="space-y-3">
                  {pendingApprovals.map((approval) => (
                    <div
                      key={`${approval.type}-${approval.id}`}
                      className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-smooth"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-xs">
                          {approval.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {approval.submitted}
                        </span>
                      </div>
                      <p className="font-medium text-sm">
                        {approval.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {approval.location}
                      </p>
                      {approval.type === "agent" && (
                        <div className="flex gap-2 mt-2">
                          <Button
                            variant="success"
                            size="sm"
                            className="flex-1"
                            onClick={() => void handleApprove(approval)}
                          >
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Approve
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={() => void handleReject(approval)}
                          >
                            <XCircle className="w-3 h-3 mr-1" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => navigate("/dashboard/users")}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Manage Users
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => navigate("/dashboard/agents")}
                >
                  <Building2 className="w-4 h-4 mr-2" />
                  Manage Agents
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => navigate("/dashboard/transactions")}
                >
                  <ArrowLeftRight className="w-4 h-4 mr-2" />
                  View Transactions
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => navigate("/dashboard/reports")}
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Generate Reports
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts + Recent Activity */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Alerts */}
          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" />
                Alerts & Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-smooth"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Badge
                        variant={
                          alert.severity === "high"
                            ? "destructive"
                            : alert.severity === "medium"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground capitalize">
                          {alert.type}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {alert.time}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm">{alert.message}</p>
                    <div className="flex gap-2 mt-3">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-3 h-3 mr-1" />
                        View
                      </Button>
                      <Button variant="ghost" size="sm">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Resolve
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === "user"
                          ? "bg-success"
                          : activity.type === "agent"
                          ? "bg-primary"
                          : activity.type === "transaction"
                          ? "bg-warning"
                          : "bg-secondary"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm">
                        {activity.action}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {activity.user}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
>>>>>>> Stashed changes
      </main>
    </div>
  );
}
