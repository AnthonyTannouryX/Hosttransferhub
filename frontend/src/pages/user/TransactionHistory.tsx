import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { WalletTransactionItem } from "@/components/WalletTransactionItem";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Search, ArrowUpRight, Send, Wallet as WalletIcon } from "lucide-react";
import { walletService, WalletTransaction } from "@/services/walletService";

export default function TransactionHistory() {
  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("transfers");

  useEffect(() => {
    loadWalletTransactions();
  }, []);

  const loadWalletTransactions = async () => {
    try {
      const transactions = await walletService.getTransactions(undefined, 50);
      setWalletTransactions(transactions);
    } catch (error) {
      console.error('Failed to load wallet transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const transferTransactions = [
    { id: "TH2024001234", recipient: "Maria Garcia", amount: "$1,200.00", currency: "EUR", status: "processing", date: "2024-12-19", country: "Spain" },
    { id: "TH2024001233", recipient: "John Smith", amount: "$500.00", currency: "GBP", status: "completed", date: "2024-12-18", country: "UK" },
    { id: "TH2024001232", recipient: "David Chen", amount: "$750.00", currency: "USD", status: "completed", date: "2024-12-18", country: "USA" },
    { id: "TH2024001231", recipient: "Sophie Martin", amount: "$2,100.00", currency: "EUR", status: "completed", date: "2024-12-15", country: "France" },
    { id: "TH2024001230", recipient: "Ahmed Hassan", amount: "$890.00", currency: "AED", status: "refunded", date: "2024-12-14", country: "UAE" },
    { id: "TH2024001229", recipient: "Lisa Anderson", amount: "$1,500.00", currency: "CAD", status: "completed", date: "2024-12-12", country: "Canada" },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      completed: "bg-success/10 text-success",
      processing: "bg-warning/10 text-warning",
      refunded: "bg-destructive/10 text-destructive",
    };
    return styles[status as keyof typeof styles] || styles.completed;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="user" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Transaction History</h1>
          <p className="text-muted-foreground">View and manage all your past transfers</p>
        </div>

        {/* Filters */}
        <Card className="shadow-card border-none mb-6">
          <CardContent className="p-6">
            <div className="grid gap-4 md:grid-cols-4">
              <div className="relative md:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search by recipient or ID..." className="pl-9" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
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
            </div>
          </CardContent>
        </Card>

        {/* Transactions Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="transfers" className="flex items-center gap-2">
              <Send className="w-4 h-4" />
              Transfer History
            </TabsTrigger>
            <TabsTrigger value="wallet" className="flex items-center gap-2">
              <WalletIcon className="w-4 h-4" />
              Wallet Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="transfers">
            <Card className="shadow-card border-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Transfer History</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transferTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-smooth"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <p className="font-medium truncate">{transaction.recipient}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusBadge(transaction.status)}`}>
                            {transaction.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{transaction.id}</span>
                          <span>•</span>
                          <span>{transaction.country}</span>
                          <span>•</span>
                          <span>{transaction.date}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="font-semibold">{transaction.amount}</p>
                          <p className="text-sm text-muted-foreground">{transaction.currency}</p>
                        </div>
                        <Button variant="ghost" size="icon">
                          <ArrowUpRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between mt-6 pt-6 border-t">
                  <p className="text-sm text-muted-foreground">Showing 1-6 of 47 transactions</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" disabled>Previous</Button>
                    <Button variant="outline" size="sm">Next</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="wallet">
            <Card className="shadow-card border-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Wallet Activity</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    <span className="ml-2 text-muted-foreground">Loading wallet transactions...</span>
                  </div>
                ) : walletTransactions.length > 0 ? (
                  <div className="space-y-3">
                    {walletTransactions.map((transaction) => (
                      <WalletTransactionItem
                        key={transaction.id}
                        transaction={transaction}
                        showDetails={true}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <WalletIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No wallet transactions</h3>
                    <p className="text-muted-foreground">Your wallet activity will appear here.</p>
                  </div>
                )}

                {/* Pagination */}
                {walletTransactions.length > 0 && (
                  <div className="flex items-center justify-between mt-6 pt-6 border-t">
                    <p className="text-sm text-muted-foreground">
                      Showing {walletTransactions.length} wallet transactions
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" disabled>Previous</Button>
                      <Button variant="outline" size="sm">Next</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
