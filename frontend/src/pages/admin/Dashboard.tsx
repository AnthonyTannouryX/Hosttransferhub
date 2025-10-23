import { Navigation } from "@/components/Navigation";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Building2, ArrowLeftRight, DollarSign, TrendingUp, AlertTriangle, Shield, Clock, Globe, RefreshCw, Download, Eye, CheckCircle, XCircle, Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export default function AdminDashboard() {
  const [isRefreshing, setIsRefreshing] = useState(false);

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

  const systemHealth = {
    uptime: "99.9%",
    responseTime: "45ms",
    activeUsers: "2,847",
    serverLoad: "23%"
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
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
              <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">System overview and key metrics</p>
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
            value="12,458"
            icon={Users}
            trend={{ value: "8% from last month", isPositive: true }}
            variant="default"
          />
          <StatCard
            title="Active Agents"
            value="847"
            icon={Building2}
            trend={{ value: "12 new this week", isPositive: true }}
            variant="success"
          />
          <StatCard
            title="Transactions (24h)"
            value="3,247"
            icon={ArrowLeftRight}
            trend={{ value: "15% increase", isPositive: true }}
            variant="default"
          />
          <StatCard
            title="Total Revenue"
            value="$487,230"
            icon={DollarSign}
            trend={{ value: "22% from last month", isPositive: true }}
            variant="success"
          />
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
                  <Badge variant="outline" className="bg-success/10 text-success">{systemHealth.uptime}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Response Time</span>
                  <span className="font-medium">{systemHealth.responseTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Users</span>
                  <span className="font-medium">{systemHealth.activeUsers}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Server Load</span>
                  <span className="font-medium">{systemHealth.serverLoad}</span>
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
