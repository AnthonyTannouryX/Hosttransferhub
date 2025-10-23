import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Package, Truck, Search, MapPin, Phone, Mail, Download, Share2, RefreshCw, Globe, Shield, Zap, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function TransferTracking() {
  const [trackingId, setTrackingId] = useState("TH2024001234");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const trackingData = {
    id: "TH2024001234",
    amount: "$1,200.00",
    recipient: "Maria Garcia",
    country: "Spain",
    status: "processing",
    estimatedArrival: "Dec 20, 2024 - 3:00 PM",
    exchangeRate: "1 USD = 0.92 EUR",
    recipientAmount: "€1,104.00",
    fee: "$4.99",
    method: "Mobile Wallet",
    stages: [
      { title: "Transfer Initiated", description: "Your transfer has been created and payment verified", completed: true, time: "Dec 19, 2:30 PM", icon: CheckCircle2 },
      { title: "Payment Received", description: "We've received your payment and funds are secured", completed: true, time: "Dec 19, 2:35 PM", icon: Shield },
      { title: "Processing", description: "Converting currency and preparing transfer with partner bank", completed: true, time: "Dec 19, 3:00 PM", icon: Globe },
      { title: "In Transit", description: "Funds are being sent to recipient's mobile wallet", completed: false, time: "Est. Dec 20, 12:00 PM", icon: Truck },
      { title: "Delivered", description: "Recipient will receive the funds in their wallet", completed: false, time: "Est. Dec 20, 3:00 PM", icon: CheckCircle2 },
    ],
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="user" />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Track Transfer</h1>
          <p className="text-muted-foreground">Monitor your transfer status in real-time</p>
        </div>

        {/* Search Card */}
        <Card className="shadow-card border-none mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              Track Your Transfer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <div className="flex-1">
                <Input
                  placeholder="Enter tracking ID (e.g., TH2024001234)"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  className="text-lg"
                />
                <p className="text-sm text-muted-foreground mt-2">
                  You can find your tracking number in your confirmation email or SMS
                </p>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
                <Button className="gradient-hero text-white border-0">
                  <Search className="w-4 h-4 mr-2" />
                  Track
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transfer Info */}
        <Card className="shadow-card border-none mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-success" />
                Transfer #{trackingData.id}
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">Secure and encrypted transfer</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Receipt
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Amount Sent</p>
                  <p className="text-3xl font-bold">{trackingData.amount}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Recipient</p>
                  <p className="text-lg font-semibold">{trackingData.recipient}</p>
                  <p className="text-sm text-muted-foreground">{trackingData.country} 🇪🇸</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Transfer Method</p>
                  <p className="text-lg font-semibold">{trackingData.method}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Exchange Rate</p>
                  <p className="text-lg font-semibold">{trackingData.exchangeRate}</p>
                  <p className="text-xs text-success">Rate locked for 24 hours</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Recipient Receives</p>
                  <p className="text-2xl font-bold text-success">{trackingData.recipientAmount}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Transfer Fee</p>
                  <p className="text-lg font-semibold">{trackingData.fee}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Tracker */}
        <Card className="shadow-card border-none mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Transfer Progress
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Estimated arrival: <span className="font-medium text-foreground">{trackingData.estimatedArrival}</span>
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {trackingData.stages.map((stage, index) => {
                const Icon = stage.icon;
                return (
                  <div key={index} className="relative">
                    {/* Connector Line */}
                    {index < trackingData.stages.length - 1 && (
                      <div className={`absolute left-6 top-12 w-0.5 h-12 ${stage.completed ? 'bg-success' : 'bg-border'}`} />
                    )}
                    
                    <div className="flex gap-4">
                      {/* Icon */}
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                        stage.completed 
                          ? 'bg-success text-success-foreground' 
                          : index === 3 
                          ? 'bg-primary text-primary-foreground animate-pulse' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 pb-6">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className={`font-semibold text-lg ${!stage.completed && index !== 3 ? 'text-muted-foreground' : ''}`}>
                            {stage.title}
                          </h3>
                          <span className={`text-sm ${stage.completed ? 'text-success' : 'text-muted-foreground'}`}>
                            {stage.time}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{stage.description}</p>
                        {index === 3 && !stage.completed && (
                          <Badge variant="default" className="mt-2 animate-pulse">
                            In Progress
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Info Box */}
            <div className="mt-6 bg-primary/5 border border-primary/20 rounded-lg p-4">
              <p className="text-sm font-medium mb-1 flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                What's happening now?
              </p>
              <p className="text-sm text-muted-foreground">
                Your funds are currently being processed by our banking partners and will be sent to the recipient's mobile wallet shortly.
                You'll receive a notification once the transfer is complete.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Support Section */}
        <Card className="shadow-card border-none">
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <Button variant="outline" className="h-auto p-4">
                <div className="text-center">
                  <Phone className="w-6 h-6 mx-auto mb-2" />
                  <p className="font-semibold">Call Support</p>
                  <p className="text-xs text-muted-foreground">24/7 available</p>
                </div>
              </Button>
              <Button variant="outline" className="h-auto p-4">
                <div className="text-center">
                  <Mail className="w-6 h-6 mx-auto mb-2" />
                  <p className="font-semibold">Live Chat</p>
                  <p className="text-xs text-muted-foreground">Instant response</p>
                </div>
              </Button>
              <Button variant="outline" className="h-auto p-4">
                <div className="text-center">
                  <AlertCircle className="w-6 h-6 mx-auto mb-2" />
                  <p className="font-semibold">Report Issue</p>
                  <p className="text-xs text-muted-foreground">Get help fast</p>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
