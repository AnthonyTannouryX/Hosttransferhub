import { Navigation } from "@/components/Navigation";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Building2, ArrowLeftRight, DollarSign, TrendingUp, AlertTriangle, Shield, Clock, Globe, RefreshCw, Download, Eye, CheckCircle, XCircle, Bell, Wallet, Eye as EyeIcon, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { AdminService } from "@/services/adminService";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [walletData, setWalletData] = useState<any>(null);
  const [walletTransactions, setWalletTransactions] = useState<any[]>([]);
  const [loadingWallet, setLoadingWallet] = useState(true);
  const [balanceVisible, setBalanceVisible] = useState(false);
  const [statistics, setStatistics] = useState<any>(null);
  const [systemHealth, setSystemHealth] = useState<any>(null);
  const { toast } = useToast();

  // Get personalized greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const alerts = [
    { id: "1", type: "fraud", message: "Suspicious activity detected on account #12345", severity: "high", time: "2 mins ago" },
    { id: "2", type: "compliance", message: "KYC verification pending for 15 users", severity: "medium", time: "1 hour ago" },
    { id: "3", type: "system", message: "Agent store #247 requires approval", severity: "low", time: "3 hours ago" },
    { id: "4", type: "security", message: "Multiple failed login attempts detected", severity: "high", time: "5 mins ago" },
  ];

  const recentActivity = [
    { id: "1", action: "New User Registered", user: "john.doe@email.com", time: "5 mins ago", type: "user" },
    { id: "2", action: "Agent Store Approved", user: "Downtown Store #1250", time: "15 mins ago", type: "agent" },
    { id: "3", action: "Large Transfer Flagged", user: "Transfer #TH2024005678", time: "1 hour ago", type: "transaction" },
    { id: "4", action: "System Maintenance", user: "Database optimization completed", time: "2 hours ago", type: "system" },
  ];

  const pendingApprovals = [
    { id: "1", type: "agent", name: "Downtown Store #1250", location: "New York, NY", submitted: "2 hours ago" },
    { id: "2", type: "user", name: "jane.smith@email.com", location: "London, UK", submitted: "4 hours ago" },
    { id: "3", type: "transaction", name: "Transfer #TH2024005678", location: "$5,000 to Canada", submitted: "6 hours ago" },
  ];

  // Remove the hardcoded systemHealth object since we're getting it from API

  // Load wallet data
  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    console.log('🔍 AdminDashboard: Loading wallet data...');
    try {
      setLoadingWallet(true);
      console.log('📡 AdminDashboard: Making API calls...');
      
      const [dashboardResponse, transactionsResponse] = await Promise.all([
        AdminService.getDashboard(),
        AdminService.getWalletTransactions()
      ]);
      
      console.log('📊 AdminDashboard: Dashboard response:', dashboardResponse);
      console.log('💰 AdminDashboard: Transactions response:', transactionsResponse);
      
      if (dashboardResponse && dashboardResponse.wallets) {
        console.log('✅ AdminDashboard: Setting wallet data:', dashboardResponse.wallets);
        setWalletData(dashboardResponse);
      } else {
        console.warn('⚠️ AdminDashboard: No wallet data in dashboard response');
      }
      
      if (dashboardResponse && dashboardResponse.statistics) {
        console.log('✅ AdminDashboard: Setting statistics:', dashboardResponse.statistics);
        setStatistics(dashboardResponse.statistics);
      } else {
        console.warn('⚠️ AdminDashboard: No statistics in dashboard response');
      }
      
      if (dashboardResponse && dashboardResponse.system_health) {
        console.log('✅ AdminDashboard: Setting system health:', dashboardResponse.system_health);
        setSystemHealth(dashboardResponse.system_health);
      } else {
        console.warn('⚠️ AdminDashboard: No system health in dashboard response');
      }
      
      if (transactionsResponse && transactionsResponse.transactions) {
        console.log('✅ AdminDashboard: Setting transactions:', transactionsResponse.transactions);
        setWalletTransactions(transactionsResponse.transactions);
      } else {
        console.warn('⚠️ AdminDashboard: No transactions in response');
      }
    } catch (error) {
      console.error('❌ AdminDashboard: Failed to load wallet data:', error);
      toast({
        title: "Error",
        description: "Failed to load wallet data",
        variant: "destructive",
      });
    } finally {
      setLoadingWallet(false);
      console.log('🏁 AdminDashboard: Wallet data loading completed');
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadWalletData();
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="admin" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {getGreeting()}{user?.first_name ? `, ${user.first_name}` : ' there'}!
              </h1>
              <p className="text-muted-foreground">Admin Dashboard - System overview and key metrics</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
                <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
                <Badge variant="destructive" className="ml-2">4</Badge>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatCard
            title="Total Users"
            value={statistics ? statistics.total_users?.toLocaleString() || '0' : '0'}
            icon={Users}
            trend={{ 
              value: statistics ? `${statistics.active_users || 0} active` : '0 active', 
              isPositive: true 
            }}
            variant="default"
          />
          <StatCard
            title="Active Agents"
            value={statistics ? statistics.agent_users?.toLocaleString() || '0' : '0'}
            icon={Building2}
            trend={{ 
              value: statistics ? `${statistics.pending_users || 0} pending approval` : '0 pending', 
              isPositive: true 
            }}
            variant="success"
          />
          <StatCard
            title="Transactions (24h)"
            value={statistics ? statistics.transfers_24h?.toLocaleString() || '0' : '0'}
            icon={ArrowLeftRight}
            trend={{ 
              value: statistics ? `${statistics.transfers_24h_completed || 0} completed` : '0 completed', 
              isPositive: true 
            }}
            variant="default"
          />
          <StatCard
            title="Total Revenue"
            value={statistics ? `$${statistics.total_revenue?.toLocaleString() || '0'}` : '$0'}
            icon={DollarSign}
            trend={{ 
              value: statistics ? `${statistics.revenue_growth_percentage || 0}% from last month` : '0% from last month', 
              isPositive: (statistics?.revenue_growth_percentage || 0) >= 0 
            }}
            variant="success"
          />
        </div>

        {/* Admin Wallet Section */}
        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {/* Wallet Balance */}
          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-primary" />
                Admin Wallet
                {loadingWallet && <Loader2 className="w-4 h-4 animate-spin" />}
              </CardTitle>
            </CardHeader>
            <CardContent>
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
                        {wallet.is_active ? 'Active' : 'Inactive'} • Fee Collection Wallet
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
                        <p className="text-sm text-muted-foreground">Total Revenue (Balance)</p>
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
            </CardContent>
          </Card>

          {/* Recent Fee Transactions */}
          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-success" />
                Recent Fee Transactions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loadingWallet ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin mr-2" />
                  <span>Loading transactions...</span>
                </div>
              ) : walletTransactions.length > 0 ? (
                <div className="space-y-3">
                  {walletTransactions.slice(0, 5).map((transaction: any) => (
                    <div key={transaction.id} className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-smooth">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">{transaction.transaction_reference}</span>
                        <span className="text-sm font-semibold text-success">+${transaction.amount}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{transaction.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(transaction.created_at).toLocaleString()}
                      </p>
                    </div>
                  ))}
                  <Button 
                    variant="outline" 
                    className="w-full mt-4"
                    onClick={() => window.location.href = '/admin/wallet'}
                  >
                    <EyeIcon className="w-4 h-4 mr-2" />
                    View All Transactions
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <DollarSign className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No fee transactions yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-8">
          {/* System Health */}
          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-success" />
                System Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Uptime</span>
                  <Badge variant="outline" className="bg-success/10 text-success">
                    {systemHealth ? systemHealth.uptime : '99.9%'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Response Time</span>
                  <span className="font-medium">
                    {systemHealth ? systemHealth.response_time : '45ms'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Users</span>
                  <span className="font-medium">
                    {systemHealth ? systemHealth.active_users?.toLocaleString() : '0'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Server Load</span>
                  <span className="font-medium">
                    {systemHealth ? systemHealth.server_load : '23%'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">DB Connections</span>
                  <span className="font-medium">
                    {systemHealth ? systemHealth.database_connections : '0'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Cache Hit Rate</span>
                  <span className="font-medium">
                    {systemHealth ? systemHealth.cache_hit_rate : '95%'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pending Approvals */}
          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-warning" />
                Pending Approvals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingApprovals.map((approval) => (
                  <div key={approval.id} className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-smooth">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">
                        {approval.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{approval.submitted}</span>
                    </div>
                    <p className="font-medium text-sm">{approval.name}</p>
                    <p className="text-xs text-muted-foreground">{approval.location}</p>
                    <div className="flex gap-2 mt-2">
                      <Button variant="success" size="sm" className="flex-1">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Approve
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <XCircle className="w-3 h-3 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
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
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Manage Users
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Building2 className="w-4 h-4 mr-2" />
                  Manage Agents
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <ArrowLeftRight className="w-4 h-4 mr-2" />
                  View Transactions
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Generate Reports
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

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
                  <div key={alert.id} className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-smooth">
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant={alert.severity === "high" ? "destructive" : alert.severity === "medium" ? "default" : "secondary"}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground capitalize">{alert.type}</span>
                        <span className="text-xs text-muted-foreground">{alert.time}</span>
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
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === "user" ? "bg-success" :
                      activity.type === "agent" ? "bg-primary" :
                      activity.type === "transaction" ? "bg-warning" : "bg-secondary"
                    }`} />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.user}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
