import { Navigation } from "@/components/Navigation";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Clock, MapPin, ArrowUpRight, Bell, Users, Shield, AlertTriangle, CheckCircle, Star, Phone, Mail, Globe, Zap, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function AgentDashboard() {
  const { user } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Get personalized greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const pendingRequests = [
    { id: "1", customer: "John Doe", amount: "$500.00", type: "Cash In", time: "5 mins ago", priority: "high", country: "🇺🇸 USA" },
    { id: "2", customer: "Jane Smith", amount: "$1,200.00", type: "Cash Out", time: "12 mins ago", priority: "medium", country: "🇬🇧 UK" },
    { id: "3", customer: "Bob Wilson", amount: "$750.00", type: "Cash In", time: "25 mins ago", priority: "low", country: "🇨🇦 Canada" },
  ];

  const notifications = [
    { id: "1", type: "success", message: "Transfer #TH2024001234 completed successfully", time: "10 mins ago" },
    { id: "2", type: "warning", message: "High volume transaction requires additional verification", time: "1 hour ago" },
    { id: "3", type: "info", message: "New customer registration pending approval", time: "2 hours ago" },
  ];

  const recentTransactions = [
    { id: "1", customer: "Alice Johnson", amount: "$300.00", type: "Cash In", status: "completed", time: "1 hour ago" },
    { id: "2", customer: "Mike Chen", amount: "$850.00", type: "Cash Out", status: "completed", time: "2 hours ago" },
    { id: "3", customer: "Sarah Davis", amount: "$1,100.00", type: "Cash In", status: "processing", time: "3 hours ago" },
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="agent" />
      
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-3 text-foreground">
                {getGreeting()}{user?.first_name ? `, ${user.first_name}` : ' there'}!
              </h1>
              <p className="text-lg text-muted-foreground">Agent Dashboard</p>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span className="text-lg">Downtown Store #1247</span>
                <span className="text-muted-foreground/50">•</span>
                <span>Today's Overview</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing} className="h-9">
                <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button variant="outline" size="sm" className="h-9">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
                <Badge variant="destructive" className="ml-2 text-xs">3</Badge>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatCard
            title="Today's Cash In"
            value="$8,450"
            icon={TrendingUp}
            trend={{ value: "12 transactions", isPositive: true }}
            variant="success"
          />
          <StatCard
            title="Today's Cash Out"
            value="$6,230"
            icon={DollarSign}
            trend={{ value: "8 transactions", isPositive: true }}
            variant="default"
          />
          <StatCard
            title="Pending Requests"
            value="3"
            icon={Clock}
            variant="warning"
          />
          <StatCard
            title="Commission Earned"
            value="$142.50"
            icon={TrendingUp}
            variant="success"
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-3 mb-10">
          {/* Pending Requests */}
          <Card className="shadow-sm border border-border/50 lg:col-span-2">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-warning" />
                  </div>
                  Pending Transfer Requests
                </CardTitle>
                <Link to="/agent/requests">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    View All
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {pendingRequests.map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-5 rounded-xl border border-border/30 hover:border-border/60 hover:bg-muted/30 transition-all duration-200">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center">
                        <Users className="w-6 h-6 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-semibold text-foreground">{request.customer}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{request.country}</span>
                          <span>•</span>
                          <span className="font-medium">{request.type}</span>
                          <span>•</span>
                          <span>{request.time}</span>
                        </div>
                        <Badge 
                          variant={request.priority === "high" ? "destructive" : request.priority === "medium" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {request.priority} priority
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-bold text-lg text-foreground">{request.amount}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="default" size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50">
                          <AlertTriangle className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Store Info & Notifications */}
          <div className="space-y-6">
            <Card className="shadow-sm border border-border/50">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  Store Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Working Hours</p>
                    <div className="space-y-1">
                      <p className="font-semibold text-foreground">Mon-Sat: 9:00 AM - 8:00 PM</p>
                      <p className="font-semibold text-foreground">Sunday: 10:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Location</p>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 mt-1 text-primary" />
                      <p className="text-sm text-foreground">123 Main Street, Downtown District, City 12345</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="h-9">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Store
                    </Button>
                    <Button variant="outline" className="h-9">
                      <Mail className="w-4 h-4 mr-2" />
                      Contact
                    </Button>
                  </div>
                  <Button variant="outline" className="w-full h-9">
                    Edit Store Details
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border border-border/50">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
                    <Bell className="w-4 h-4 text-warning" />
                  </div>
                  Recent Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div key={notification.id} className="flex items-start gap-3 p-4 rounded-xl hover:bg-muted/30 transition-all duration-200">
                      <div className={`w-3 h-3 rounded-full mt-1 ${
                        notification.type === 'success' ? 'bg-green-500' : 
                        notification.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`} />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium text-foreground">{notification.message}</p>
                        <p className="text-xs text-muted-foreground">{notification.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Transactions */}
        <Card className="shadow-sm border border-border/50 mb-10">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              Recent Transactions
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-5 rounded-xl border border-border/30 hover:border-border/60 hover:bg-muted/30 transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold text-foreground">{transaction.customer}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-medium">{transaction.type}</span>
                        <span>•</span>
                        <span>{transaction.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold text-lg text-foreground">{transaction.amount}</p>
                    </div>
                    <Badge
                      variant={transaction.status === "completed" ? "default" : "secondary"}
                      className={`text-xs ${
                        transaction.status === "completed"
                          ? "bg-green-100 text-green-700 border-green-200"
                          : "bg-yellow-100 text-yellow-700 border-yellow-200"
                      }`}
                    >
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Link to="/agent/cash">
            <Card className="shadow-sm border border-border/50 hover:border-border/80 hover:shadow-md transition-all duration-200 cursor-pointer group">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors duration-200">
                  <TrendingUp className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">Cash In</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Accept cash deposits from customers
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/agent/cash">
            <Card className="shadow-sm border border-border/50 hover:border-border/80 hover:shadow-md transition-all duration-200 cursor-pointer group">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors duration-200">
                  <DollarSign className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">Cash Out</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Disburse funds to customers
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/agent/requests">
            <Card className="shadow-sm border border-border/50 hover:border-border/80 hover:shadow-md transition-all duration-200 cursor-pointer group">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors duration-200">
                  <Clock className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">Pending Requests</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Review and process transfers
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/support">
            <Card className="shadow-sm border border-border/50 hover:border-border/80 hover:shadow-md transition-all duration-200 cursor-pointer group">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center mb-4 group-hover:bg-purple-100 transition-colors duration-200">
                  <Shield className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">Support</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Get help and assistance
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  );
}
