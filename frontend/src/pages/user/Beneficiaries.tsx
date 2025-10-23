import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Mail, Phone, Building2, Search, Star, Shield, Zap, CreditCard, Smartphone, Banknote, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function Beneficiaries() {
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const beneficiaries = [
    {
      id: "1",
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+44 20 7123 4567",
      country: "United Kingdom",
      countryCode: "🇬🇧",
      bank: "Barclays Bank",
      accountNumber: "GB24****8521",
      type: "bank",
      isVerified: true,
      lastTransfer: "2 days ago",
      totalTransfers: 12,
      favorite: true
    },
    {
      id: "2",
      name: "Maria Garcia",
      email: "maria.garcia@email.com",
      phone: "+34 91 123 4567",
      country: "Spain",
      countryCode: "🇪🇸",
      bank: "Banco Santander",
      accountNumber: "ES34****2134",
      type: "bank",
      isVerified: true,
      lastTransfer: "1 week ago",
      totalTransfers: 8,
      favorite: false
    },
    {
      id: "3",
      name: "David Chen",
      email: "david.chen@email.com",
      phone: "+86 138 0013 8000",
      country: "China",
      countryCode: "🇨🇳",
      bank: "Mobile Wallet",
      accountNumber: "WeChat Pay",
      type: "wallet",
      isVerified: false,
      lastTransfer: "3 weeks ago",
      totalTransfers: 3,
      favorite: false
    },
    {
      id: "4",
      name: "Sophie Martin",
      email: "sophie.martin@email.com",
      phone: "+33 1 42 86 82 00",
      country: "France",
      countryCode: "🇫🇷",
      bank: "BNP Paribas",
      accountNumber: "FR76****5432",
      type: "bank",
      isVerified: true,
      lastTransfer: "1 month ago",
      totalTransfers: 5,
      favorite: true
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "bank": return CreditCard;
      case "wallet": return Smartphone;
      case "cash": return Banknote;
      default: return User;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "bank": return "bg-primary/10 text-primary";
      case "wallet": return "bg-secondary/10 text-secondary";
      case "cash": return "bg-warning/10 text-warning";
      default: return "bg-muted/10 text-muted-foreground";
    }
  };

  const filteredBeneficiaries = beneficiaries.filter(beneficiary => {
    const matchesSearch = beneficiary.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         beneficiary.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         beneficiary.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || beneficiary.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = (name: string) => {
    toast({
      title: "Beneficiary Removed",
      description: `${name} has been removed from your beneficiaries.`,
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="user" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Beneficiaries</h1>
          <p className="text-muted-foreground">Manage your saved recipients for quick transfers</p>
        </div>

        {/* Search and Filter */}
        <Card className="shadow-card border-none mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <Input
                  placeholder="Search beneficiaries by name, email, or country"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="text-lg"
                />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="bank">Bank Transfer</SelectItem>
                  <SelectItem value="wallet">Mobile Wallet</SelectItem>
                  <SelectItem value="cash">Cash Pickup</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Add Beneficiary Button */}
        <div className="mb-6">
          <Button onClick={() => setIsAdding(true)} className="gradient-hero text-white border-0">
            <Plus className="w-4 h-4 mr-2" />
            Add New Beneficiary
          </Button>
        </div>

        {/* Add Beneficiary Form */}
        {isAdding && (
          <Card className="shadow-card border-none mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                Add New Beneficiary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Enter full name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="email@example.com" required />
                  </div>
                </div>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Select>
                      <SelectTrigger id="country">
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="us">🇺🇸 United States</SelectItem>
                        <SelectItem value="uk">🇬🇧 United Kingdom</SelectItem>
                        <SelectItem value="es">🇪🇸 Spain</SelectItem>
                        <SelectItem value="de">🇩🇪 Germany</SelectItem>
                        <SelectItem value="fr">🇫🇷 France</SelectItem>
                        <SelectItem value="cn">🇨🇳 China</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Payment Method</Label>
                  <Select>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bank">Bank Transfer</SelectItem>
                      <SelectItem value="wallet">Mobile Wallet</SelectItem>
                      <SelectItem value="cash">Cash Pickup</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="details">Account Details</Label>
                  <Input id="details" placeholder="Enter account number or wallet ID" required />
                </div>

                <div className="flex gap-3">
                  <Button type="submit" className="gradient-hero text-white border-0">
                    Add Beneficiary
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Beneficiaries List */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBeneficiaries.map((beneficiary) => {
            const TypeIcon = getTypeIcon(beneficiary.type);
            return (
              <Card key={beneficiary.id} className="shadow-card hover:shadow-elegant transition-smooth border-none">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">{beneficiary.name}</CardTitle>
                          {beneficiary.favorite && (
                            <Star className="w-4 h-4 text-warning fill-warning" />
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{beneficiary.countryCode}</span>
                          <span className="text-sm text-muted-foreground">{beneficiary.country}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(beneficiary.name)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{beneficiary.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{beneficiary.email}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium">Account Details</p>
                      <Badge variant="outline" className={getTypeColor(beneficiary.type)}>
                        <TypeIcon className="w-3 h-3 mr-1" />
                        {beneficiary.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{beneficiary.bank}</p>
                    <p className="text-sm font-medium">{beneficiary.accountNumber}</p>
                    {beneficiary.isVerified && (
                      <div className="flex items-center gap-1 mt-2">
                        <Shield className="w-3 h-3 text-success" />
                        <span className="text-xs text-success">Verified</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last transfer:</span>
                      <span>{beneficiary.lastTransfer}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total transfers:</span>
                      <span className="font-semibold">{beneficiary.totalTransfers}</span>
                    </div>
                  </div>

                  <Button className="w-full gradient-hero text-white border-0">
                    <Zap className="w-4 h-4 mr-2" />
                    Send Money
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredBeneficiaries.length === 0 && (
          <Card className="shadow-card border-none">
            <CardContent className="text-center py-12">
              <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No beneficiaries found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? "Try adjusting your search terms" : "Add your first beneficiary to get started"}
              </p>
              <Button onClick={() => setIsAdding(true)} className="gradient-hero text-white border-0">
                <Plus className="w-4 h-4 mr-2" />
                Add Beneficiary
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
