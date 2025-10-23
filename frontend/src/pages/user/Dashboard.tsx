import { Navigation } from "@/components/Navigation";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Send, TrendingUp, Clock, CheckCircle2, ArrowUpRight, Bell, MapPin, Globe, CreditCard, Smartphone, AlertCircle, Star, DollarSign, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function UserDashboard() {
  const recentTransactions = [
    { id: "1", recipient: "John Smith", amount: "$500.00", status: "completed", date: "Today, 2:30 PM", country: "🇬🇧 UK", method: "Bank Transfer" },
    { id: "2", recipient: "Maria Garcia", amount: "$1,200.00", status: "processing", date: "Yesterday, 4:15 PM", country: "🇪🇸 Spain", method: "Mobile Wallet" },
    { id: "3", recipient: "David Chen", amount: "$750.00", status: "completed", date: "Dec 18, 10:20 AM", country: "🇨🇳 China", method: "Bank Transfer" },
  ];

  const notifications = [
    { id: "1", type: "success", message: "Transfer to John Smith completed successfully", time: "2 hours ago" },
    { id: "2", type: "info", message: "New agent store opened near you", time: "4 hours ago" },
    { id: "3", type: "warning", message: "KYC verification required for transfers over $5,000", time: "1 day ago" },
  ];

  const quickActions = [
    { title: "Send Money", description: "Transfer funds internationally", icon: Send, link: "/user/new-transfer", color: "primary" },
    { title: "Track Transfer", description: "Monitor your transfers", icon: Clock, link: "/user/tracking", color: "secondary" },
    { title: "Find Agents", description: "Locate nearby agent stores", icon: MapPin, link: "/user/agents", color: "success" },
    { title: "Add Beneficiary", description: "Save recipient details", icon: Users, link: "/user/beneficiaries", color: "warning" },
  ];

  const exchangeRates = [
    { currency: "EUR", rate: "0.92", change: "+0.02" },
    { currency: "GBP", rate: "0.79", change: "-0.01" },
    { currency: "INR", rate: "83.45", change: "+0.15" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="user" />
      
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, Sarah!</h1>
              <p className="text-muted-foreground">Here's your transfer activity overview</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
                <Badge variant="destructive" className="ml-2">3</Badge>
              </Button>
              <Button variant="outline" size="sm">
                <Globe className="w-4 h-4 mr-2" />
                Exchange Rates
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatCard
            title="Total Transferred"
            value="$12,450"
            icon={TrendingUp}
            trend={{ value: "12% from last month", isPositive: true }}
            variant="default"
          />
          <StatCard
            title="Pending Transfers"
            value="3"
            icon={Clock}
            variant="warning"
          />
          <StatCard
            title="Completed"
            value="47"
            icon={CheckCircle2}
            variant="success"
          />
          <StatCard
            title="Active Beneficiaries"
            value="12"
            icon={Send}
            variant="default"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            const colorClasses = {
              primary: "bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white",
              secondary: "bg-secondary/10 group-hover:bg-secondary text-secondary group-hover:text-white",
              success: "bg-success/10 group-hover:bg-success text-success group-hover:text-white",
              warning: "bg-warning/10 group-hover:bg-warning text-warning group-hover:text-white",
            };
            
            return (
              <Link key={index} to={action.link}>
                <Card className="shadow-card hover:shadow-elegant transition-smooth cursor-pointer group border-none">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl ${colorClasses[action.color as keyof typeof colorClasses]} flex items-center justify-center mb-4 transition-smooth`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 transition-smooth">{action.title}</h3>
                    <p className="text-muted-foreground text-sm transition-smooth">
                      {action.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Exchange Rates & Notifications */}
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                Live Exchange Rates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {exchangeRates.map((rate, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-semibold">{rate.currency}</span>
                      <span className="text-sm text-muted-foreground">vs USD</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{rate.rate}</p>
                      <p className={`text-xs ${rate.change.startsWith('+') ? 'text-success' : 'text-destructive'}`}>
                        {rate.change}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-warning" />
                Recent Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-smooth">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      notification.type === 'success' ? 'bg-success' : 
                      notification.type === 'warning' ? 'bg-warning' : 'bg-primary'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{notification.message}</p>
                      <p className="text-xs text-muted-foreground">{notification.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card className="shadow-card border-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Transactions</CardTitle>
            <Link to="/user/history">
              <Button variant="ghost" size="sm">
                View All
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-smooth">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Send className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{transaction.recipient}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{transaction.country}</span>
                        <span>•</span>
                        <span>{transaction.method}</span>
                        <span>•</span>
                        <span>{transaction.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{transaction.amount}</p>
                    <Badge
                      variant={transaction.status === "completed" ? "default" : "secondary"}
                      className={`text-xs ${
                        transaction.status === "completed"
                          ? "bg-success/10 text-success"
                          : "bg-warning/10 text-warning"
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
      </main>
    </div>
  );
}
