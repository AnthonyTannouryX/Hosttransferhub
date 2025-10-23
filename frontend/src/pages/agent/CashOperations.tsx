import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Printer, ArrowDownToLine, ArrowUpFromLine, DollarSign, TrendingUp, Clock, Users, Shield, AlertTriangle, CheckCircle, RefreshCw, Download, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CashOperations() {
  const { toast } = useToast();
  const [cashInAmount, setCashInAmount] = useState("");
  const [cashOutAmount, setCashOutAmount] = useState("");

  const handleCashIn = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Cash In Completed",
      description: `Successfully received $${cashInAmount} from customer.`,
    });
    setCashInAmount("");
  };

  const handleCashOut = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Cash Out Completed",
      description: `Successfully disbursed $${cashOutAmount} to customer.`,
    });
    setCashOutAmount("");
  };

  const recentTransactions = [
    { id: "1", type: "Cash In", customer: "John Doe", amount: "$500.00", time: "2:30 PM", status: "completed", commission: "$5.00", transferId: "TH2024001234" },
    { id: "2", type: "Cash Out", customer: "Jane Smith", amount: "$1,200.00", time: "2:15 PM", status: "completed", commission: "$18.00", transferId: "TH2024001235" },
    { id: "3", type: "Cash In", customer: "Bob Wilson", amount: "$750.00", time: "1:45 PM", status: "completed", commission: "$7.50", transferId: "TH2024001236" },
    { id: "4", type: "Cash Out", customer: "Alice Johnson", amount: "$2,500.00", time: "1:20 PM", status: "pending", commission: "$37.50", transferId: "TH2024001237" },
  ];

  const todayStats = {
    totalCashIn: "$8,450.00",
    totalCashOut: "$6,230.00",
    totalCommission: "$142.50",
    transactionCount: 12
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="agent" />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Cash Operations</h1>
              <p className="text-muted-foreground">Process cash in and cash out transactions</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Today's Stats */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Cash In Today</p>
                  <p className="text-2xl font-bold text-success">{todayStats.totalCashIn}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                  <ArrowDownToLine className="w-6 h-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Cash Out Today</p>
                  <p className="text-2xl font-bold text-primary">{todayStats.totalCashOut}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <ArrowUpFromLine className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Commission Earned</p>
                  <p className="text-2xl font-bold text-warning">{todayStats.totalCommission}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Transactions</p>
                  <p className="text-2xl font-bold">{todayStats.transactionCount}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Operations Form */}
          <Card className="shadow-card border-none lg:col-span-2">
            <CardHeader>
              <CardTitle>New Transaction</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="cashin" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="cashin" className="gap-2">
                    <ArrowDownToLine className="w-4 h-4" />
                    Cash In
                  </TabsTrigger>
                  <TabsTrigger value="cashout" className="gap-2">
                    <ArrowUpFromLine className="w-4 h-4" />
                    Cash Out
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="cashin">
                  <form onSubmit={handleCashIn} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="cashin-customer">Customer Name</Label>
                      <Input id="cashin-customer" placeholder="Enter customer name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cashin-phone">Phone Number</Label>
                      <Input id="cashin-phone" type="tel" placeholder="+1 555 123 4567" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cashin-transfer">Transfer ID</Label>
                      <Input id="cashin-transfer" placeholder="TH2024001234" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cashin-amount">Amount</Label>
                      <div className="relative">
                        <Input
                          id="cashin-amount"
                          type="number"
                          placeholder="0.00"
                          value={cashInAmount}
                          onChange={(e) => setCashInAmount(e.target.value)}
                          className="pl-8"
                          required
                        />
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      </div>
                    </div>
                    <div className="bg-success/5 border border-success/20 rounded-lg p-4">
                      <p className="text-sm font-medium text-success mb-1">Commission</p>
                      <p className="text-2xl font-bold text-success">
                        ${cashInAmount ? (parseFloat(cashInAmount) * 0.01).toFixed(2) : "0.00"}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">1% of transaction amount</p>
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                      Complete Cash In
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="cashout">
                  <form onSubmit={handleCashOut} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="cashout-customer">Customer Name</Label>
                      <Input id="cashout-customer" placeholder="Enter customer name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cashout-phone">Phone Number</Label>
                      <Input id="cashout-phone" type="tel" placeholder="+1 555 123 4567" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cashout-transfer">Transfer ID</Label>
                      <Input id="cashout-transfer" placeholder="TH2024001234" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cashout-amount">Amount to Disburse</Label>
                      <div className="relative">
                        <Input
                          id="cashout-amount"
                          type="number"
                          placeholder="0.00"
                          value={cashOutAmount}
                          onChange={(e) => setCashOutAmount(e.target.value)}
                          className="pl-8"
                          required
                        />
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      </div>
                    </div>
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                      <p className="text-sm font-medium text-primary mb-1">Commission</p>
                      <p className="text-2xl font-bold text-primary">
                        ${cashOutAmount ? (parseFloat(cashOutAmount) * 0.015).toFixed(2) : "0.00"}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">1.5% of transaction amount</p>
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                      Complete Cash Out
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card className="shadow-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Recent Transactions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-smooth">
                    <div className="flex items-center justify-between mb-3">
                      <Badge 
                        variant={transaction.type === "Cash In" ? "default" : "secondary"}
                        className={transaction.type === "Cash In" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}
                      >
                        {transaction.type}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Printer className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm">{transaction.customer}</p>
                        <Badge 
                          variant={transaction.status === "completed" ? "default" : "secondary"}
                          className={transaction.status === "completed" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}
                        >
                          {transaction.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{transaction.time}</p>
                      <div className="flex items-center justify-between">
                        <p className="font-semibold">{transaction.amount}</p>
                        <p className="text-xs text-success font-medium">{transaction.commission}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">ID: {transaction.transferId}</p>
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
