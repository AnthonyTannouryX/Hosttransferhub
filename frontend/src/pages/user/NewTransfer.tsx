import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Info, Zap, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function NewTransfer() {
  const [amount, setAmount] = useState("1000");
  const { toast } = useToast();
  const exchangeRate = 0.92;
  const fee = 4.99;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Transfer Initiated!",
      description: "Your transfer is being processed and will arrive within 1-2 business days.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="user" />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Send Money</h1>
          <p className="text-muted-foreground">Transfer funds internationally with competitive rates</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Transfer Form */}
          <Card className="shadow-card border-none lg:col-span-2">
            <CardHeader>
              <CardTitle>Transfer Details</CardTitle>
              <CardDescription>Enter the details for your money transfer</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Amount Section */}
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="amount">You Send</Label>
                      <div className="relative">
                        <Input
                          id="amount"
                          type="number"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="pl-8"
                        />
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Select defaultValue="usd">
                        <SelectTrigger id="currency">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usd">USD - US Dollar</SelectItem>
                          <SelectItem value="eur">EUR - Euro</SelectItem>
                          <SelectItem value="gbp">GBP - British Pound</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Recipient Gets</Label>
                      <div className="relative">
                        <Input
                          type="text"
                          value={(parseFloat(amount) * exchangeRate - fee).toFixed(2)}
                          readOnly
                          className="pl-8 bg-muted"
                        />
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">€</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="to-currency">To Currency</Label>
                      <Select defaultValue="eur">
                        <SelectTrigger id="to-currency">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="eur">EUR - Euro</SelectItem>
                          <SelectItem value="gbp">GBP - British Pound</SelectItem>
                          <SelectItem value="inr">INR - Indian Rupee</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Recipient Details */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Recipient Details</h3>
                  <div className="space-y-2">
                    <Label htmlFor="recipient">Select Beneficiary</Label>
                    <Select>
                      <SelectTrigger id="recipient">
                        <SelectValue placeholder="Choose from saved beneficiaries" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="john">John Smith - GB24****8521</SelectItem>
                        <SelectItem value="maria">Maria Garcia - ES34****2134</SelectItem>
                        <SelectItem value="new">+ Add New Beneficiary</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="country">Destination Country</Label>
                    <Select defaultValue="es">
                      <SelectTrigger id="country">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="es">Spain</SelectItem>
                        <SelectItem value="gb">United Kingdom</SelectItem>
                        <SelectItem value="de">Germany</SelectItem>
                        <SelectItem value="fr">France</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="method">Payout Method</Label>
                    <Select defaultValue="bank">
                      <SelectTrigger id="method">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bank">Bank Transfer</SelectItem>
                        <SelectItem value="wallet">Mobile Wallet</SelectItem>
                        <SelectItem value="cash">Cash Pickup</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                {/* Transfer Speed */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Transfer Speed</h3>
                  <div className="grid gap-3">
                    <label className="flex items-center gap-4 p-4 border-2 border-primary rounded-lg cursor-pointer bg-primary/5">
                      <input type="radio" name="speed" defaultChecked className="w-4 h-4" />
                      <Zap className="w-5 h-5 text-primary" />
                      <div className="flex-1">
                        <p className="font-medium">Express (1-2 hours)</p>
                        <p className="text-sm text-muted-foreground">+ $9.99 fee</p>
                      </div>
                    </label>
                    <label className="flex items-center gap-4 p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary/50 transition-smooth">
                      <input type="radio" name="speed" className="w-4 h-4" />
                      <Clock className="w-5 h-5 text-muted-foreground" />
                      <div className="flex-1">
                        <p className="font-medium">Standard (1-2 days)</p>
                        <p className="text-sm text-muted-foreground">Standard fee</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button type="submit" className="flex-1" size="lg">
                    Send Now
                  </Button>
                  <Button type="button" variant="outline" size="lg">
                    Save as Draft
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Summary Card */}
          <Card className="shadow-card border-none h-fit">
            <CardHeader>
              <CardTitle className="text-lg">Transfer Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-medium">${amount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Transfer fee</span>
                  <span className="font-medium">${fee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Exchange rate</span>
                  <span className="font-medium">1 USD = {exchangeRate} EUR</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="font-semibold">Total Cost</span>
                  <span className="font-bold text-lg">${(parseFloat(amount) + fee).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-success">
                  <span className="text-sm">Recipient receives</span>
                  <span className="font-semibold">€{(parseFloat(amount) * exchangeRate - fee).toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 flex gap-2">
                <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-xs text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Rate guaranteed for 24 hours</p>
                  <p>Lock in this exchange rate by completing your transfer within 24 hours.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
