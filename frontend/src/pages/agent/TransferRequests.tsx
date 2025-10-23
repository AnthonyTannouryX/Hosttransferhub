import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, CheckCircle2, XCircle, Clock, AlertTriangle, Phone, Mail, MapPin, DollarSign, Users, Filter, RefreshCw, Eye, Shield, Calendar, User, CreditCard, Building2, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function TransferRequests() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const requests = [
    {
      id: "TR2024001234",
      customer: "John Doe",
      amount: "$500.00",
      type: "Cash In",
      status: "pending",
      priority: "high",
      transferId: "TH2024005678",
      time: "2024-12-19 14:30",
      phone: "+1 555 123 4567",
      email: "john.doe@email.com",
      country: "🇺🇸 USA",
      commission: "$12.50",
      verification: "verified"
    },
    {
      id: "TR2024001235",
      customer: "Jane Smith",
      amount: "$1,200.00",
      type: "Cash Out",
      status: "pending",
      priority: "medium",
      transferId: "TH2024005679",
      time: "2024-12-19 14:42",
      phone: "+1 555 987 6543",
      email: "jane.smith@email.com",
      country: "🇬🇧 UK",
      commission: "$30.00",
      verification: "pending"
    },
    {
      id: "TR2024001236",
      customer: "Bob Wilson",
      amount: "$750.00",
      type: "Cash In",
      status: "approved",
      priority: "low",
      transferId: "TH2024005680",
      time: "2024-12-19 14:55",
      phone: "+1 555 456 7890",
      email: "bob.wilson@email.com",
      country: "🇨🇦 Canada",
      commission: "$18.75",
      verification: "verified"
    },
    {
      id: "TR2024001237",
      customer: "Alice Johnson",
      amount: "$2,500.00",
      type: "Cash Out",
      status: "pending",
      priority: "high",
      transferId: "TH2024005681",
      time: "2024-12-19 15:10",
      phone: "+1 555 321 9876",
      email: "alice.johnson@email.com",
      country: "🇦🇺 Australia",
      commission: "$62.50",
      verification: "verified"
    }
  ];

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.transferId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.phone.includes(searchTerm);
    const matchesStatus = filterStatus === "all" || request.status === filterStatus;
    const matchesType = filterType === "all" || request.type.toLowerCase().replace(" ", "") === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleApprove = (id: string, customer: string) => {
    toast({
      title: "Request Approved",
      description: `Transfer request for ${customer} has been approved.`,
    });
  };

  const handleReject = (id: string, customer: string) => {
    toast({
      title: "Request Rejected",
      description: `Transfer request for ${customer} has been rejected.`,
      variant: "destructive",
    });
  };

  const handleComplete = (id: string, customer: string) => {
    toast({
      title: "Transaction Completed",
      description: `Transaction for ${customer} has been marked as completed.`,
    });
  };

  const handleViewRequest = (request: any) => {
    setSelectedRequest(request);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="agent" />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Transfer Requests</h1>
              <p className="text-gray-600">Manage and process customer transfer requests efficiently</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="h-9 px-4">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm" className="h-9 px-4">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
          
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Requests</p>
                  <p className="text-2xl font-bold text-gray-900">{requests.length}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">{requests.filter(r => r.status === 'pending').length}</p>
                </div>
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Approved</p>
                  <p className="text-2xl font-bold text-green-600">{requests.filter(r => r.status === 'approved').length}</p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Value</p>
                  <p className="text-2xl font-bold text-gray-900">${requests.reduce((sum, r) => sum + parseFloat(r.amount.replace('$', '').replace(',', '')), 0).toLocaleString()}</p>
                </div>
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
              <Search className="w-4 h-4 text-gray-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Search & Filter</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input 
                  placeholder="Search by customer name, transfer ID, or phone..." 
                  className="pl-10 h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="cashin">Cash In</SelectItem>
                  <SelectItem value="cashout">Cash Out</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Requests List */}
        <div className="space-y-4">
          {filteredRequests.map((request) => (
            <div key={request.id} className="bg-white rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-200 overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-semibold text-gray-900">{request.customer}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          request.priority === "high" 
                            ? "bg-red-100 text-red-700" 
                            : request.priority === "medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                        }`}>
                          {request.priority} priority
                        </span>
                        {request.verification === "verified" && (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 flex items-center gap-1">
                            <Shield className="w-3 h-3" />
                            Verified
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="font-mono">{request.id}</span>
                        <span>•</span>
                        <span>{request.country}</span>
                        <span>•</span>
                        <span>{request.time}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      request.type === "Cash In" 
                        ? "bg-green-100 text-green-700" 
                        : "bg-blue-100 text-blue-700"
                    }`}>
                      {request.type}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      request.status === "pending" 
                        ? "bg-yellow-100 text-yellow-700"
                        : request.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}>
                      {request.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Amount</p>
                    <p className="text-2xl font-bold text-gray-900">{request.amount}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Transfer ID</p>
                    <p className="font-mono text-sm text-gray-900">{request.transferId}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Commission</p>
                    <p className="text-lg font-semibold text-green-600">{request.commission}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Contact</p>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100">
                        <Phone className="w-4 h-4 text-gray-600" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100">
                        <Mail className="w-4 h-4 text-gray-600" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-3">
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 h-10"
                      onClick={() => handleApprove(request.id, request.customer)}
                      disabled={request.status === "approved"}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      variant="outline"
                      className="border-red-200 text-red-600 hover:bg-red-50 px-6 py-2 h-10"
                      onClick={() => handleReject(request.id, request.customer)}
                      disabled={request.status === "approved"}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 h-10"
                      onClick={() => handleComplete(request.id, request.customer)}
                      disabled={request.status !== "approved"}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Complete
                    </Button>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-10 w-10 p-0 hover:bg-gray-100"
                    onClick={() => handleViewRequest(request)}
                  >
                    <Eye className="w-4 h-4 text-gray-600" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRequests.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Clock className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">No requests found</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {searchTerm ? "Try adjusting your search terms" : "No transfer requests match your current filters"}
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm("");
                setFilterStatus("all");
                setFilterType("all");
              }} 
              className="h-11 px-6 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Request Details Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                Transfer Request Details
              </DialogTitle>
            </DialogHeader>
            
            {selectedRequest && (
              <div className="space-y-6">
                {/* Header Info */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{selectedRequest.customer}</h3>
                        <p className="text-sm text-gray-500">{selectedRequest.id}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          selectedRequest.priority === "high" 
                            ? "bg-red-100 text-red-700" 
                            : selectedRequest.priority === "medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                        }`}>
                          {selectedRequest.priority} priority
                        </span>
                        {selectedRequest.verification === "verified" && (
                          <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700 flex items-center gap-1">
                            <Shield className="w-3 h-3" />
                            Verified
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        selectedRequest.type === "Cash In" 
                          ? "bg-green-100 text-green-700" 
                          : "bg-blue-100 text-blue-700"
                      }`}>
                        {selectedRequest.type}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        selectedRequest.status === "pending" 
                          ? "bg-yellow-100 text-yellow-700"
                          : selectedRequest.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {selectedRequest.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Financial Information */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-green-600" />
                      Financial Details
                    </h4>
                    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Amount</span>
                        <span className="text-2xl font-bold text-gray-900">{selectedRequest.amount}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Commission</span>
                        <span className="text-lg font-semibold text-green-600">{selectedRequest.commission}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Transfer ID</span>
                        <span className="font-mono text-sm text-gray-900">{selectedRequest.transferId}</span>
                      </div>
                    </div>
                  </div>

                  {/* Customer Information */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <User className="w-5 h-5 text-blue-600" />
                      Customer Information
                    </h4>
                    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-900">{selectedRequest.phone}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-900">{selectedRequest.email}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-900">{selectedRequest.country}</span>
                      </div>
                    </div>
                  </div>

                  {/* Transaction Details */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-purple-600" />
                      Transaction Details
                    </h4>
                    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-900">{selectedRequest.time}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-900">Bank Transfer</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Building2 className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-900">Downtown Store #1247</span>
                      </div>
                    </div>
                  </div>

                  {/* Verification Status */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-600" />
                      Verification Status
                    </h4>
                    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">KYC Status</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          selectedRequest.verification === "verified" 
                            ? "bg-green-100 text-green-700" 
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {selectedRequest.verification}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Document Verification</span>
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          Completed
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Risk Assessment</span>
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          Low Risk
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <div className="flex gap-3">
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 h-10"
                      onClick={() => {
                        handleApprove(selectedRequest.id, selectedRequest.customer);
                        setIsModalOpen(false);
                      }}
                      disabled={selectedRequest.status === "approved"}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Approve Request
                    </Button>
                    <Button
                      variant="outline"
                      className="border-red-200 text-red-600 hover:bg-red-50 px-6 py-2 h-10"
                      onClick={() => {
                        handleReject(selectedRequest.id, selectedRequest.customer);
                        setIsModalOpen(false);
                      }}
                      disabled={selectedRequest.status === "approved"}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject Request
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 h-10"
                      onClick={() => {
                        handleComplete(selectedRequest.id, selectedRequest.customer);
                        setIsModalOpen(false);
                      }}
                      disabled={selectedRequest.status !== "approved"}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Mark Complete
                    </Button>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-2 h-10"
                  >
                    Close
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
