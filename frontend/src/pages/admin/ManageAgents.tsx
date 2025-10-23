import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, CheckCircle, XCircle, Building2, Users, TrendingUp, DollarSign, Clock, Filter, RefreshCw, Download, Eye, Shield, AlertTriangle, Phone, Mail, Star, MoreVertical, Ban, Key } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function ManageAgents() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [approvalFilter, setApprovalFilter] = useState("all");

  const agents = [
    {
      id: "1",
      storeName: "Downtown Store #1247",
      owner: "Robert Martinez",
      email: "robert.m@transferhub.com",
      phone: "+1 555 234 5678",
      address: "123 Main Street, Downtown District",
      city: "New York, NY",
      status: "active",
      approved: true,
      joined: "2023-08-15",
      totalTransactions: 1247,
      commission: "$14,250",
      rating: 4.8,
      reviews: 156,
      lastActive: "2 hours ago",
      riskLevel: "low",
      workingHours: "9:00 AM - 8:00 PM",
      services: ["Cash In", "Cash Out", "Bill Payment"]
    },
    {
      id: "2",
      storeName: "Westside Hub #1250",
      owner: "Linda Thompson",
      email: "linda.t@transferhub.com",
      phone: "+1 555 345 6789",
      address: "456 West Avenue, Westside",
      city: "Los Angeles, CA",
      status: "active",
      approved: true,
      joined: "2023-09-20",
      totalTransactions: 892,
      commission: "$10,420",
      rating: 4.6,
      reviews: 98,
      lastActive: "1 hour ago",
      riskLevel: "low",
      workingHours: "8:00 AM - 9:00 PM",
      services: ["Cash In", "Cash Out"]
    },
    {
      id: "3",
      storeName: "New Store Application",
      owner: "James Wilson",
      email: "james.w@email.com",
      phone: "+1 555 456 7890",
      address: "789 East Street, Eastside",
      city: "Chicago, IL",
      status: "pending",
      approved: false,
      joined: "2024-12-15",
      totalTransactions: 0,
      commission: "$0",
      rating: 0,
      reviews: 0,
      lastActive: "Never",
      riskLevel: "medium",
      workingHours: "9:00 AM - 7:00 PM",
      services: ["Cash In", "Cash Out", "Mobile Top-up"]
    },
    {
      id: "4",
      storeName: "Suspended Store #1251",
      owner: "Maria Garcia",
      email: "maria.g@email.com",
      phone: "+1 555 567 8901",
      address: "321 North Street, Uptown",
      city: "Miami, FL",
      status: "suspended",
      approved: true,
      joined: "2023-11-10",
      totalTransactions: 234,
      commission: "$2,340",
      rating: 3.2,
      reviews: 45,
      lastActive: "1 week ago",
      riskLevel: "high",
      workingHours: "10:00 AM - 6:00 PM",
      services: ["Cash In"]
    }
  ];

  const agentStats = {
    total: 847,
    active: 789,
    pending: 23,
    suspended: 35,
    totalCommission: "$2,450,000",
    avgRating: 4.5
  };

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.storeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || agent.status === statusFilter;
    const matchesApproval = approvalFilter === "all" || 
                          (approvalFilter === "approved" && agent.approved) ||
                          (approvalFilter === "pending" && !agent.approved);
    return matchesSearch && matchesStatus && matchesApproval;
  });

  const handleApprove = (storeName: string) => {
    toast({
      title: "Agent Approved",
      description: `${storeName} has been approved and activated.`,
    });
  };

  const handleReject = (storeName: string) => {
    toast({
      title: "Application Rejected",
      description: `${storeName} application has been rejected.`,
      variant: "destructive",
    });
  };

  const handleAction = (action: string, target: string) => {
    toast({
      title: `${action} Agent`,
      description: `${action} action performed on ${target}.`,
    });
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

        {/* Agent Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="shadow-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Agents</p>
                  <p className="text-2xl font-bold">{agentStats.total.toLocaleString()}</p>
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
                  <p className="text-2xl font-bold text-success">{agentStats.active.toLocaleString()}</p>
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
                  <p className="text-2xl font-bold text-warning">{agentStats.pending}</p>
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
                  <p className="text-sm text-muted-foreground mb-1">Total Commission</p>
                  <p className="text-2xl font-bold text-primary">{agentStats.totalCommission}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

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
                All Agents ({filteredAgents.length})
              </CardTitle>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredAgents.map((agent) => (
                <div key={agent.id} className="p-6 rounded-lg border border-border hover:bg-muted/50 transition-smooth">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">{agent.storeName}</h3>
                          <Badge 
                            variant={agent.status === "active" ? "default" : agent.status === "pending" ? "secondary" : "destructive"}
                            className={agent.status === "active" ? "bg-success/10 text-success" : agent.status === "pending" ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"}
                          >
                            {agent.status}
                          </Badge>
                          {agent.approved && (
                            <Badge variant="outline" className="bg-success/10 text-success border-success">
                              <Shield className="w-3 h-3 mr-1" />
                              Approved
                            </Badge>
                          )}
                          <Badge 
                            variant={agent.riskLevel === "low" ? "default" : agent.riskLevel === "medium" ? "secondary" : "destructive"}
                            className="text-xs"
                          >
                            {agent.riskLevel} risk
                          </Badge>
                        </div>
                        <p className="text-muted-foreground mb-2">{agent.owner}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{agent.city}</span>
                          </div>
                          <span>•</span>
                          <span>Last active: {agent.lastActive}</span>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-warning text-warning" />
                            <span>{agent.rating}</span>
                            <span>({agent.reviews})</span>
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
                          <DropdownMenuItem onClick={() => handleAction("View", agent.storeName)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction("Edit", agent.storeName)}>
                            <Key className="w-4 h-4 mr-2" />
                            Edit Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction("Reset Password", agent.owner)}>
                            <Key className="w-4 h-4 mr-2" />
                            Reset Password
                          </DropdownMenuItem>
                          {agent.status === "active" && (
                            <DropdownMenuItem 
                              onClick={() => handleAction("Suspend", agent.storeName)}
                              className="text-destructive"
                            >
                              <Ban className="w-4 h-4 mr-2" />
                              Suspend Agent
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
                      <p className="text-sm font-medium">{agent.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Working Hours</p>
                      <p className="font-medium">{agent.workingHours}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Transactions</p>
                      <p className="font-medium">{agent.totalTransactions.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Commission Earned</p>
                      <p className="font-medium text-success">{agent.commission}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-2">Services Offered</p>
                    <div className="flex flex-wrap gap-2">
                      {agent.services.map((service, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {agent.status === "pending" ? (
                    <div className="flex gap-3">
                      <Button
                        variant="success"
                        className="flex-1"
                        onClick={() => handleApprove(agent.storeName)}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve Agent
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleReject(agent.storeName)}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject Application
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <Button variant="outline">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline">
                        <Key className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                      {agent.status === "active" && (
                        <Button variant="destructive">
                          <Ban className="w-4 h-4 mr-2" />
                          Suspend Agent
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredAgents.length === 0 && (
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
    </div>
  );
}
