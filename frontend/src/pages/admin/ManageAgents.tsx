import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, CheckCircle, XCircle, Building2, Users, TrendingUp, DollarSign, Clock, Filter, RefreshCw, Download, Eye, Shield, AlertTriangle, Phone, Mail, Star, MoreVertical, Ban, Key, BarChart3, Activity, Target, Award } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { AdminService, AdminAgent } from "@/services/adminService";
import AgentDetailsModal from "@/components/AgentDetailsModal";

interface AgentPerformanceStats {
  total_transactions: number;
  total_cash_in: number;
  total_cash_out: number;
  total_volume_processed: number;
  total_commissions_earned: number;
  total_admin_revenue: number;
  average_success_rate: number;
  total_active_agents: number;
  top_performers: Array<{
    id: string;
    name: string;
    store_name: string;
    transactions_count: number;
    cash_in: number;
    cash_out: number;
    volume_processed: number;
    commissions_earned: number;
    admin_revenue: number;
  }>;
}

export default function ManageAgents() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [approvalFilter, setApprovalFilter] = useState("all");
  const [agents, setAgents] = useState<AdminAgent[]>([]);
  const [loading, setLoading] = useState(true);
  const [statistics, setStatistics] = useState({
    total: 0,
    active: 0,
    pending: 0,
    approved: 0,
    suspended: 0,
  });
  const [performanceStats, setPerformanceStats] = useState<AgentPerformanceStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    per_page: 15,
    total: 0,
  });
  const [selectedAgent, setSelectedAgent] = useState<AdminAgent | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  // Load performance statistics
  const loadPerformanceStats = async () => {
    try {
      setLoadingStats(true);
      const response = await AdminService.getAgentPerformanceStats();
      
      if (response.success) {
        setPerformanceStats(response.performance_stats);
      } else {
        console.error('Failed to load performance statistics:', response.message);
        toast({
          title: "Error",
          description: "Failed to load performance statistics",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Failed to load performance statistics:', error);
      toast({
        title: "Error",
        description: "Failed to load performance statistics",
        variant: "destructive",
      });
    } finally {
      setLoadingStats(false);
    }
  };

  // Load agents data
  const loadAgents = async () => {
    try {
      setLoading(true);
      const response = await AdminService.getAgents({
        search: searchTerm,
        status: statusFilter,
        approval: approvalFilter,
        per_page: 15,
      });
      
      if (response.success) {
        setAgents(response.agents);
        setStatistics(response.statistics);
        setPagination(response.pagination);
      }
    } catch (error) {
      console.error('Failed to load agents:', error);
      toast({
        title: "Error",
        description: "Failed to load agents data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAgents();
  }, [searchTerm, statusFilter, approvalFilter]);

  useEffect(() => {
    loadPerformanceStats();
  }, []);

  // Handle agent actions
  const handleApprove = async (agentId: string) => {
    try {
      const response = await AdminService.approveAgent(agentId);
      if (response.success) {
        toast({
          title: "Success",
          description: response.message,
        });
        loadAgents(); // Refresh the list
      }
    } catch (error) {
      console.error('Failed to approve agent:', error);
      toast({
        title: "Error",
        description: "Failed to approve agent",
        variant: "destructive",
      });
    }
  };

  const handleReject = async (agentId: string) => {
    try {
      const response = await AdminService.rejectAgent(agentId);
      if (response.success) {
        toast({
          title: "Success",
          description: response.message,
        });
        loadAgents(); // Refresh the list
      }
    } catch (error) {
      console.error('Failed to reject agent:', error);
      toast({
        title: "Error",
        description: "Failed to reject agent",
        variant: "destructive",
      });
    }
  };

  const handleSuspend = async (agentId: string) => {
    try {
      const response = await AdminService.suspendAgent(agentId);
      if (response.success) {
        toast({
          title: "Success",
          description: response.message,
        });
        loadAgents(); // Refresh the list
      }
    } catch (error) {
      console.error('Failed to suspend agent:', error);
      toast({
        title: "Error",
        description: "Failed to suspend agent",
        variant: "destructive",
      });
    }
  };

  const handleActivate = async (agentId: string) => {
    try {
      const response = await AdminService.activateAgent(agentId);
      if (response.success) {
        toast({
          title: "Success",
          description: response.message,
        });
        loadAgents(); // Refresh the list
      }
    } catch (error) {
      console.error('Failed to activate agent:', error);
      toast({
        title: "Error",
        description: "Failed to activate agent",
        variant: "destructive",
      });
    }
  };

  const handleViewDetails = (agent: AdminAgent) => {
    setSelectedAgent(agent);
    setIsDetailsModalOpen(true);
  };

  const handleCloseDetails = () => {
    setSelectedAgent(null);
    setIsDetailsModalOpen(false);
  };

  // Helper function to generate opening hours summary
  const getOpeningHoursSummary = (openingHours: any) => {
    if (!openingHours) return null;
    
    const days = Object.keys(openingHours);
    const openDays = days.filter(day => openingHours[day].isOpen);
    const closedDays = days.filter(day => !openingHours[day].isOpen);
    
    if (openDays.length === 0) {
      return "Closed all days";
    }
    
    if (openDays.length === 7) {
      return "Open 7 days a week";
    }
    
    if (openDays.length === 5 && closedDays.length === 2) {
      const weekdays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
      const weekends = ['saturday', 'sunday'];
      
      if (openDays.every(day => weekdays.includes(day)) && 
          closedDays.every(day => weekends.includes(day))) {
        return "Weekdays only";
      }
    }
    
    // Get common hours for open days
    const openDayHours = openDays.map(day => openingHours[day].hours);
    const hasCommonHours = openDayHours.every(dayHours => 
      dayHours.length === 1 && 
      dayHours[0].open === openDayHours[0][0].open && 
      dayHours[0].close === openDayHours[0][0].close
    );
    
    if (hasCommonHours && openDayHours[0].length > 0) {
      const commonTime = `${openDayHours[0][0].open} - ${openDayHours[0][0].close}`;
      return `${openDays.length} days (${commonTime})`;
    }
    
    return `${openDays.length} days open`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="admin" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Manage Agents</h1>
              <p className="text-muted-foreground">View and manage partner stores and agents</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={loadAgents}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm" onClick={loadPerformanceStats}>
                <BarChart3 className="w-4 h-4 mr-2" />
                Refresh Stats
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Agent Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Agents</p>
                  <p className="text-2xl font-bold">{statistics.total.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Active Agents</p>
                  <p className="text-2xl font-bold text-success">{statistics.active.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Pending Approval</p>
                  <p className="text-2xl font-bold text-warning">{statistics.pending}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Suspended</p>
                  <p className="text-2xl font-bold text-primary">{statistics.suspended}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Statistics Dashboard */}
        {performanceStats && (
          <div className="mb-8">
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Agent Performance Overview
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Key performance metrics and top performing agents
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
                  {/* Total Transactions */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Activity className="w-4 h-4" />
                      Total Transactions
                    </div>
                    <div className="text-2xl font-bold">{performanceStats.total_transactions.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">
                      All cash-in & cash-out transactions
                    </div>
                  </div>

                  {/* Total Cash In */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <TrendingUp className="w-4 h-4" />
                      Total Cash In
                    </div>
                    <div className="text-2xl font-bold text-green-600">${performanceStats.total_cash_in.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    <div className="text-sm text-muted-foreground">
                      Cash received from customers
                    </div>
                  </div>

                  {/* Total Cash Out */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <TrendingUp className="w-4 h-4 rotate-180" />
                      Total Cash Out
                    </div>
                    <div className="text-2xl font-bold text-blue-600">${performanceStats.total_cash_out.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    <div className="text-sm text-muted-foreground">
                      Cash given to customers
                    </div>
                  </div>

                  {/* Admin Revenue */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Target className="w-4 h-4" />
                      Admin Revenue
                    </div>
                    <div className="text-2xl font-bold text-purple-600">${performanceStats.total_admin_revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    <div className="text-sm text-muted-foreground">
                      Total system revenue
                    </div>
                  </div>
                </div>

                {/* Additional Stats Row */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
                  {/* Active Agents */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Users className="w-4 h-4" />
                      Active Agents
                    </div>
                    <div className="text-2xl font-bold text-green-600">{performanceStats.total_active_agents}</div>
                    <div className="text-sm text-muted-foreground">
                      Currently active
                    </div>
                  </div>

                  {/* Agent Commissions */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <DollarSign className="w-4 h-4" />
                      Agent Commissions
                    </div>
                    <div className="text-2xl font-bold text-orange-600">${performanceStats.total_commissions_earned.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    <div className="text-sm text-muted-foreground">
                      Total agent earnings
                    </div>
                  </div>

                  {/* Volume Processed */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <TrendingUp className="w-4 h-4" />
                      Volume Processed
                    </div>
                    <div className="text-2xl font-bold">${performanceStats.total_volume_processed.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    <div className="text-sm text-muted-foreground">
                      Total transaction volume
                    </div>
                  </div>

                  {/* Success Rate */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Target className="w-4 h-4" />
                      Success Rate
                    </div>
                    <div className="text-2xl font-bold text-blue-600">{performanceStats.average_success_rate}%</div>
                    <div className="text-sm text-muted-foreground">
                      Average completion rate
                    </div>
                  </div>
                </div>

                {/* Top Performers */}
                {performanceStats.top_performers.length > 0 ? (
                  <div className="border-t pt-6">
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="font-semibold text-lg flex items-center gap-2">
                        <Award className="w-5 h-5 text-yellow-500" />
                        Top Performing Agents
                      </h4>
                      <Badge variant="secondary" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                        {performanceStats.top_performers.length} Agents
                      </Badge>
                    </div>
                    
                    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                      {performanceStats.top_performers.map((performer, index) => {
                        const isFirst = index === 0;
                        const isSecond = index === 1;
                        const isThird = index === 2;
                        
                        return (
                          <div key={performer.id} className={`relative p-6 rounded-xl border-2 transition-all hover:shadow-lg ${
                            isFirst ? 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50' :
                            isSecond ? 'border-gray-200 bg-gradient-to-br from-gray-50 to-slate-50' :
                            'border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50'
                          }`}>
                            {/* Ranking Badge */}
                            <div className={`absolute -top-3 -right-3 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                              isFirst ? 'bg-yellow-500' :
                              isSecond ? 'bg-gray-400' :
                              'bg-amber-600'
                            }`}>
                              {index + 1}
                            </div>
                            
                            {/* Medal Icon for top 3 */}
                            {isFirst && (
                              <div className="absolute -top-2 -left-2">
                                <Award className="w-6 h-6 text-yellow-500" />
                              </div>
                            )}
                            
                            {/* Agent Info */}
                            <div className="mb-4">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                  <Building2 className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                  <h5 className="font-semibold text-lg">{performer.name}</h5>
                                  <p className="text-sm text-muted-foreground">{performer.store_name}</p>
                                </div>
                              </div>
                            </div>
                            
                            {/* Performance Metrics */}
                            <div className="grid grid-cols-2 gap-4 mb-4">
                              <div className="text-center p-3 rounded-lg bg-white/50">
                                <div className="text-2xl font-bold text-primary">{performer.transactions_count}</div>
                                <div className="text-xs text-muted-foreground">Transactions</div>
                              </div>
                              <div className="text-center p-3 rounded-lg bg-white/50">
                                <div className="text-2xl font-bold text-green-600">${performer.commissions_earned.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                <div className="text-xs text-muted-foreground">Earned</div>
                              </div>
                            </div>
                            
                            {/* Additional Stats */}
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-muted-foreground">Cash In:</span>
                                <span className="font-medium text-green-600">${performer.cash_in.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-muted-foreground">Cash Out:</span>
                                <span className="font-medium text-blue-600">${performer.cash_out.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-muted-foreground">Volume Processed:</span>
                                <span className="font-medium">${performer.volume_processed.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                              </div>
                              <div className="flex justify-between items-center pt-2 border-t">
                                <span className="text-sm font-semibold text-muted-foreground">Admin Revenue:</span>
                                <span className="font-bold text-purple-600">${performer.admin_revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                              </div>
                            </div>
                            
                            {/* Performance Badge */}
                            <div className="mt-4 flex justify-center">
                              <Badge variant={isFirst ? "default" : "secondary"} className={
                                isFirst ? "bg-yellow-100 text-yellow-800 border-yellow-200" :
                                isSecond ? "bg-gray-100 text-gray-800 border-gray-200" :
                                "bg-amber-100 text-amber-800 border-amber-200"
                              }>
                                {isFirst ? "🥇 Top Performer" :
                                 isSecond ? "🥈 Runner Up" :
                                 "🥉 Third Place"}
                              </Badge>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    {/* Summary Stats */}
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 text-blue-800 mb-2">
                        <TrendingUp className="w-4 h-4" />
                        <span className="font-medium text-sm">Performance Summary</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-blue-700">
                            <span className="font-medium">{performanceStats.top_performers.reduce((sum, p) => sum + p.transactions_count, 0)}</span> total transactions
                          </p>
                        </div>
                        <div>
                          <p className="text-blue-700">
                            <span className="font-medium">${performanceStats.top_performers.reduce((sum, p) => sum + p.volume_processed, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> total volume
                          </p>
                        </div>
                        <div>
                          <p className="text-blue-700">
                            <span className="font-medium">${performanceStats.top_performers.reduce((sum, p) => sum + p.commissions_earned, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> agent earnings
                          </p>
                        </div>
                        <div>
                          <p className="text-blue-700">
                            <span className="font-medium">${performanceStats.top_performers.reduce((sum, p) => sum + p.admin_revenue, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> admin revenue
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="border-t pt-6">
                    <div className="text-center py-12">
                      <Award className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                      <h4 className="font-medium text-lg text-muted-foreground mb-2">No Performance Data Yet</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Top performing agents will appear here once they start processing cash-in and cash-out transactions
                      </p>
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm">
                        <Clock className="w-4 h-4" />
                        Performance rankings update in real-time
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Loading State for Performance Stats */}
        {loadingStats && (
          <div className="mb-8">
            <Card className="shadow-card border-none">
              <CardContent className="p-6">
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="ml-2 text-sm text-muted-foreground">Loading performance statistics...</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filters */}
        <Card className="shadow-card border-none mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-primary" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="relative md:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by store name, owner, or city..." 
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
              <Select value={approvalFilter} onValueChange={setApprovalFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Agents</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending Approval</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Agents List */}
        <Card className="shadow-card border-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                All Agents ({agents.length})
              </CardTitle>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Loading agents...</p>
                </div>
              ) : (
                agents.map((agent) => (
                <div key={agent.id} className="p-6 rounded-lg border border-border hover:bg-muted/50 transition-smooth">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">{agent.store?.store_name || 'No Store'}</h3>
                          <Badge 
                            variant={agent.status === "active" ? "default" : agent.status === "pending" ? "secondary" : "destructive"}
                            className={agent.status === "active" ? "bg-success/10 text-success" : agent.status === "pending" ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"}
                          >
                            {!agent.admin_approved && agent.status === "inactive" ? "rejected" : agent.status}
                          </Badge>
                          {agent.admin_approved && (
                            <Badge variant="outline" className="bg-success/10 text-success border-success">
                              <Shield className="w-3 h-3 mr-1" />
                              Approved
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground mb-2">{agent.first_name} {agent.last_name}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{agent.store?.city || 'N/A'}</span>
                          </div>
                          <span>•</span>
                          <span>Joined: {new Date(agent.created_at).toLocaleDateString()}</span>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            <span>{agent.email}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Mail className="w-4 h-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDetails(agent)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          {!agent.admin_approved && agent.status !== 'inactive' && (
                            <>
                              <DropdownMenuItem onClick={() => handleApprove(agent.id)}>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Approve Agent
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleReject(agent.id)}>
                                <XCircle className="w-4 h-4 mr-2" />
                                Reject Agent
                              </DropdownMenuItem>
                            </>
                          )}
                          {!agent.admin_approved && agent.status === 'inactive' && (
                            <DropdownMenuItem disabled className="text-muted-foreground">
                              <XCircle className="w-4 h-4 mr-2" />
                              Application Rejected
                            </DropdownMenuItem>
                          )}
                          {agent.status === "active" && agent.admin_approved && (
                            <DropdownMenuItem 
                              onClick={() => handleSuspend(agent.id)}
                              className="text-destructive"
                            >
                              <Ban className="w-4 h-4 mr-2" />
                              Suspend Agent
                            </DropdownMenuItem>
                          )}
                          {agent.status === "suspended" && (
                            <DropdownMenuItem 
                              onClick={() => handleActivate(agent.id)}
                              className="text-success"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Activate Agent
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-4 mb-4 p-4 rounded-lg bg-muted/50">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Contact</p>
                      <p className="text-sm font-medium">{agent.email}</p>
                      <p className="text-sm font-medium">{agent.phone || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Store Address</p>
                      <p className="font-medium">{agent.store?.address || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Status</p>
                      <p className="font-medium capitalize">{!agent.admin_approved && agent.status === "inactive" ? "rejected" : agent.status}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email Verified</p>
                      <p className="font-medium">{agent.email_verified ? 'Yes' : 'No'}</p>
                    </div>
                  </div>

                  {agent.store?.opening_hours && (
                    <div className="mb-4 p-3 rounded-lg bg-blue-50 border border-blue-200">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-600" />
                        <p className="text-sm font-medium text-blue-800">Opening Hours</p>
                      </div>
                      <p className="text-sm text-blue-700 mt-1">
                        {getOpeningHoursSummary(agent.store.opening_hours)}
                      </p>
                    </div>
                  )}

                  {!agent.admin_approved && agent.status !== 'inactive' ? (
                    <div className="flex gap-3">
                      <Button
                        variant="success"
                        className="flex-1"
                        onClick={() => handleApprove(agent.id)}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve Agent
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleReject(agent.id)}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject Application
                      </Button>
                    </div>
                  ) : !agent.admin_approved && agent.status === 'inactive' ? (
                    <div className="flex gap-3">
                      <Button variant="destructive" className="flex-1" disabled>
                        <XCircle className="w-4 h-4 mr-2" />
                        Application Rejected
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <Button 
                        variant="outline"
                        onClick={() => handleViewDetails(agent)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline">
                        <Key className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                      {agent.status === "active" && (
                        <Button 
                          variant="destructive"
                          onClick={() => handleSuspend(agent.id)}
                        >
                          <Ban className="w-4 h-4 mr-2" />
                          Suspend Agent
                        </Button>
                      )}
                      {agent.status === "suspended" && (
                        <Button 
                          variant="success"
                          onClick={() => handleActivate(agent.id)}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Activate Agent
                        </Button>
                      )}
                    </div>
                  )}
                </div>
                ))
              )}
            </div>

            {agents.length === 0 && !loading && (
              <div className="text-center py-12">
                <Building2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No agents found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchTerm ? "Try adjusting your search terms" : "No agents match your current filters"}
                </p>
                <Button variant="outline" onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                  setApprovalFilter("all");
                }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Agent Details Modal */}
      <AgentDetailsModal
        agent={selectedAgent}
        isOpen={isDetailsModalOpen}
        onClose={handleCloseDetails}
        onApprove={handleApprove}
        onReject={handleReject}
        onSuspend={handleSuspend}
        onActivate={handleActivate}
      />
    </div>
  );
}
