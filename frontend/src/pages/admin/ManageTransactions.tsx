import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, AlertTriangle, Eye } from "lucide-react";

export default function ManageTransactions() {
  const transactions = [
    {
      id: "TH2024001234",
      sender: "Sarah Johnson",
      recipient: "Maria Garcia",
      amount: "$1,200.00",
      currency: "EUR",
      status: "processing",
      flagged: false,
      date: "2024-12-19 14:30",
      country: "Spain",
    },
    {
      id: "TH2024001235",
      sender: "Michael Chen",
      recipient: "John Smith",
      amount: "$15,000.00",
      currency: "GBP",
      status: "completed",
      flagged: true,
      date: "2024-12-19 13:20",
      country: "UK",
    },
    {
      id: "TH2024001236",
      sender: "Emma Davis",
      recipient: "David Chen",
      amount: "$750.00",
      currency: "USD",
      status: "completed",
      flagged: false,
      date: "2024-12-19 11:45",
      country: "USA",
    },
    {
      id: "TH2024001237",
      sender: "Robert Martinez",
      recipient: "Sophie Martin",
      amount: "$8,500.00",
      currency: "EUR",
      status: "under_review",
      flagged: true,
      date: "2024-12-19 10:15",
      country: "France",
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      completed: "bg-success/10 text-success",
      processing: "bg-warning/10 text-warning",
      under_review: "bg-destructive/10 text-destructive",
      refunded: "bg-muted text-muted-foreground",
    };
    return styles[status as keyof typeof styles] || styles.completed;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="admin" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Manage Transactions</h1>
          <p className="text-muted-foreground">Monitor and manage all system transactions</p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-6 md:grid-cols-4 mb-6">
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Today's Volume</p>
              <p className="text-2xl font-bold">$487,230</p>
              <p className="text-xs text-success mt-1">↑ 15% from yesterday</p>
            </CardContent>
          </Card>
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Total Transactions</p>
              <p className="text-2xl font-bold">3,247</p>
              <p className="text-xs text-muted-foreground mt-1">Last 24 hours</p>
            </CardContent>
          </Card>
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Flagged for Review</p>
              <p className="text-2xl font-bold text-destructive">12</p>
              <p className="text-xs text-muted-foreground mt-1">Requires attention</p>
            </CardContent>
          </Card>
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Average Amount</p>
              <p className="text-2xl font-bold">$2,450</p>
              <p className="text-xs text-muted-foreground mt-1">Per transaction</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="shadow-card border-none mb-6">
          <CardContent className="p-6">
            <div className="grid gap-4 md:grid-cols-5">
              <div className="relative md:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search by ID, sender or recipient..." className="pl-9" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Currencies</SelectItem>
                  <SelectItem value="usd">USD</SelectItem>
                  <SelectItem value="eur">EUR</SelectItem>
                  <SelectItem value="gbp">GBP</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="flagged">Flagged Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Transactions Table */}
        <Card className="shadow-card border-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Transactions</CardTitle>
              <Button variant="outline">Export Report</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-smooth"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{transaction.id}</h3>
                        {transaction.flagged && (
                          <AlertTriangle className="w-4 h-4 text-destructive" />
                        )}
                        <Badge className={getStatusBadge(transaction.status)}>
                          {transaction.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                        <div>
                          <p>From: <span className="font-medium text-foreground">{transaction.sender}</span></p>
                          <p>To: <span className="font-medium text-foreground">{transaction.recipient}</span></p>
                        </div>
                        <div>
                          <p>Country: {transaction.country}</p>
                          <p>Date: {transaction.date}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex items-start gap-4">
                      <div>
                        <p className="text-2xl font-bold">{transaction.amount}</p>
                        <p className="text-sm text-muted-foreground">{transaction.currency}</p>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  {transaction.flagged && (
                    <div className="mt-3 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
                      <p className="text-sm text-destructive font-medium">⚠️ Flagged for Review</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Large transaction amount detected. Please review for compliance.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
