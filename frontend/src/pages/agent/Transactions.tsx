import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  RefreshCw, 
  Download, 
  Eye,
  Receipt,
  Search,
  Filter,
  Calendar,
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AgentService, TransactionResult } from "@/services/agentService";

export default function Transactions() {
  const { toast } = useToast();
  
  // State management
  const [transactions, setTransactions] = useState<TransactionResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  // Load initial data
  useEffect(() => {
    loadTransactions();
  }, []);

  // Load transactions
  const loadTransactions = async () => {
    try {
      const data = await AgentService.getRecentTransactions();
      setTransactions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading transactions:', error);
      toast({
        title: "Error",
        description: "Failed to load transactions",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Filter transactions
  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = !searchQuery || 
      transaction.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.transaction_reference?.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Enhanced type matching that considers description
    let actualType = transaction.type;
    if (transaction.description?.toLowerCase().includes('cash-out') || transaction.description?.toLowerCase().includes('cashout')) {
      actualType = 'withdrawal';
    } else if (transaction.description?.toLowerCase().includes('cash-in') || transaction.description?.toLowerCase().includes('cashin')) {
      actualType = 'deposit';
    }
    
    const matchesType = filterType === "all" || actualType === filterType;
    const matchesStatus = filterStatus === "all" || transaction.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Get transaction type icon
  const getTransactionIcon = (type: string, description?: string) => {
    // Check description for more accurate type detection
    if (description?.toLowerCase().includes('cash-out') || description?.toLowerCase().includes('cashout')) {
      return <ArrowUpRight className="w-4 h-4 text-destructive" />;
    }
    if (description?.toLowerCase().includes('cash-in') || description?.toLowerCase().includes('cashin')) {
      return <ArrowDownLeft className="w-4 h-4 text-success" />;
    }
    
    switch (type) {
      case 'deposit':
        return <ArrowDownLeft className="w-4 h-4 text-success" />;
      case 'withdrawal':
        return <ArrowUpRight className="w-4 h-4 text-destructive" />;
      case 'transfer':
        return <DollarSign className="w-4 h-4 text-primary" />;
      default:
        return <Receipt className="w-4 h-4 text-muted-foreground" />;
    }
  };

  // Get transaction type label
  const getTransactionTypeLabel = (type: string, description?: string) => {
    // Check description for more accurate type detection
    if (description?.toLowerCase().includes('cash-out') || description?.toLowerCase().includes('cashout')) {
      return 'Cash Out';
    }
    if (description?.toLowerCase().includes('cash-in') || description?.toLowerCase().includes('cashin')) {
      return 'Cash In';
    }
    
    switch (type) {
      case 'deposit':
        return 'Cash In';
      case 'withdrawal':
        return 'Cash Out';
      case 'transfer':
        return 'Transfer';
      default:
        return 'Transaction';
    }
  };

  // Get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="default" className="bg-success/10 text-success">Completed</Badge>;
      case 'pending':
        return <Badge variant="secondary" className="bg-warning/10 text-warning">Pending</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation role="agent" />
        <main className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
              <p className="text-muted-foreground">Loading transactions...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="agent" />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Transaction History</h1>
              <p className="text-muted-foreground">View and manage your transaction history</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={loadTransactions}>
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

        {/* Filters */}
        <Card className="shadow-card border-none mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Type Filter */}
              <div className="flex gap-2">
                <Button
                  variant={filterType === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterType("all")}
                >
                  All Types
                </Button>
                <Button
                  variant={filterType === "deposit" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterType("deposit")}
                >
                  Cash In
                </Button>
                <Button
                  variant={filterType === "withdrawal" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterType("withdrawal")}
                >
                  Cash Out
                </Button>
                <Button
                  variant={filterType === "transfer" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterType("transfer")}
                >
                  Transfers
                </Button>
              </div>

              {/* Status Filter */}
              <div className="flex gap-2">
                <Button
                  variant={filterStatus === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterStatus("all")}
                >
                  All Status
                </Button>
                <Button
                  variant={filterStatus === "completed" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterStatus("completed")}
                >
                  Completed
                </Button>
                <Button
                  variant={filterStatus === "pending" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterStatus("pending")}
                >
                  Pending
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transactions List */}
        <Card className="shadow-card border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="w-5 h-5" />
              Transactions ({filteredTransactions.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredTransactions.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Receipt className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">No transactions found</h3>
                  <p className="text-sm">
                    {searchQuery || filterType !== "all" || filterStatus !== "all" 
                      ? "Try adjusting your filters to see more results"
                      : "Your transaction history will appear here"
                    }
                  </p>
                </div>
              ) : (
                filteredTransactions.map((transaction, index) => {
                  const operationType = (transaction as any).operation_type;
                  const customerName = (transaction as any).customer_name;
                  const cashAmount = (transaction as any).cash_amount;
                  const fees = (transaction as any).fees;
                  const netProfit = (transaction as any).net_profit;
                  
                  return (
                  <div key={transaction.id || index} className="p-6 rounded-lg bg-muted/50 hover:bg-muted transition-colors border">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {getTransactionIcon(transaction.type, transaction.description)}
                        <div>
                          <h3 className="font-medium">{getTransactionTypeLabel(transaction.type, transaction.description)}</h3>
                          {customerName && (
                            <p className="text-sm text-muted-foreground">
                              Customer: <span className="font-medium">{customerName}</span>
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(transaction.status || 'completed')}
                      </div>
                    </div>
                    
                                         {operationType && (
                       <div className="mb-4 p-4 bg-background rounded-lg border">
                         <h4 className="font-semibold mb-3 text-sm uppercase text-muted-foreground">
                           Transaction Breakdown
                         </h4>
                         <div className="space-y-3 text-sm">
                           {cashAmount && (
                             <div className="flex justify-between py-2 border-b">
                               <div>
                                 <p className="text-muted-foreground">Transaction Amount</p>
                                 <p className="text-xs text-muted-foreground">Amount to customer</p>
                               </div>
                               <span className="font-medium">${typeof cashAmount === 'number' ? cashAmount.toFixed(2) : cashAmount}</span>
                             </div>
                           )}
                           {fees !== null && fees !== undefined && fees > 0 && (
                             <div className="flex justify-between py-2 border-b">
                               <div>
                                 <p className="text-muted-foreground">Service Fees</p>
                                 <p className="text-xs text-muted-foreground">From customer (2%)</p>
                               </div>
                               <span className="font-medium text-orange-600">${typeof fees === 'number' ? fees.toFixed(2) : fees}</span>
                             </div>
                           )}
                           {netProfit !== null && netProfit !== undefined && (
                             <div className="flex justify-between py-2 border-b">
                               <div>
                                 <p className="text-muted-foreground">Admin Fee</p>
                                 <p className="text-xs text-muted-foreground">To admin (0.5%)</p>
                               </div>
                               <span className="font-medium text-red-600">-${typeof (cashAmount * 0.005) === 'number' ? (cashAmount * 0.005).toFixed(2) : '0.00'}</span>
                             </div>
                           )}
                           {netProfit !== null && netProfit !== undefined && (
                             <div className="flex justify-between pt-2 border-t-2 border-primary">
                               <div>
                                 <p className="text-muted-foreground font-semibold">Your Net Profit</p>
                                 <p className="text-xs text-muted-foreground">Your earnings</p>
                               </div>
                               <span className="font-bold text-success text-lg">+${typeof netProfit === 'number' ? netProfit.toFixed(2) : netProfit}</span>
                             </div>
                           )}
                         </div>
                       </div>
                     )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Amount</p>
                        <p className="font-semibold text-lg">
                          ${(Number(transaction.amount) || 0).toFixed(2)} {transaction.currency || 'USD'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Balance After</p>
                        <p className="font-medium">
                          ${(Number(transaction.balance_after) || 0).toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Reference</p>
                        <p className="font-mono text-sm">
                          {transaction.transaction_reference || 'N/A'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Date & Time</p>
                        <p className="text-sm">
                          {transaction.created_at 
                            ? new Date(transaction.created_at).toLocaleDateString() + ' ' + 
                              new Date(transaction.created_at).toLocaleTimeString()
                            : 'N/A'
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
