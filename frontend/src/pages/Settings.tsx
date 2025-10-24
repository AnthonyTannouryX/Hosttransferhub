import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { WalletBalanceCard } from "@/components/WalletBalanceCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  User, 
  Bell, 
  Shield, 
  Globe, 
  CreditCard, 
  Smartphone, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  Save, 
  Download, 
  Upload, 
  Trash2, 
  AlertTriangle, 
  CheckCircle, 
  Settings as SettingsIcon, 
  Key, 
  Smartphone as Mobile, 
  Monitor, 
  Moon, 
  Sun,
  Wallet as WalletIcon,
  Plus,
  Minus,
  ArrowUpRight,
  ArrowDownLeft
} from "lucide-react";
import { walletService, Wallet } from "@/services/walletService";

export default function Settings() {
  const [showPassword, setShowPassword] = useState(false);
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("profile");
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [selectedWallet, setSelectedWallet] = useState<string>("");
  
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    push: true,
    marketing: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: "private",
    dataSharing: false,
    analytics: true
  });

  const [security, setSecurity] = useState({
    twoFactor: true,
    biometric: true,
    sessionTimeout: "30"
  });

  const paymentMethods = [
    { id: "1", type: "card", last4: "4242", brand: "Visa", expiry: "12/25", isDefault: true },
    { id: "2", type: "card", last4: "5555", brand: "Mastercard", expiry: "08/26", isDefault: false },
    { id: "3", type: "bank", last4: "1234", brand: "Chase Bank", expiry: null, isDefault: false }
  ];

  const devices = [
    { id: "1", name: "iPhone 15 Pro", type: "mobile", lastActive: "2 hours ago", isCurrent: true },
    { id: "2", name: "MacBook Pro", type: "desktop", lastActive: "1 day ago", isCurrent: false },
    { id: "3", name: "iPad Air", type: "tablet", lastActive: "3 days ago", isCurrent: false }
  ];

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "mobile": return Smartphone;
      case "desktop": return Monitor;
      case "tablet": return Mobile;
      default: return Monitor;
    }
  };

  const getCardIcon = (brand: string) => {
    switch (brand.toLowerCase()) {
      case "visa": return "💳";
      case "mastercard": return "💳";
      case "chase bank": return "🏦";
      default: return "💳";
    }
  };

  useEffect(() => {
    loadWallets();
  }, []);

  const loadWallets = async () => {
    try {
      const walletsData = await walletService.getWallets();
      setWallets(walletsData);
      if (walletsData.length > 0) {
        setSelectedWallet(walletsData[0].id);
      }
    } catch (error) {
      console.error('Failed to load wallets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeposit = async () => {
    if (!selectedWallet || !depositAmount) return;
    
    try {
      const selectedWalletData = wallets.find(w => w.id === selectedWallet);
      if (selectedWalletData) {
        await walletService.deposit({
          currency: selectedWalletData.currency,
          amount: parseFloat(depositAmount),
          description: 'Wallet deposit via settings'
        });
        setDepositAmount("");
        loadWallets(); // Refresh wallets
      }
    } catch (error) {
      console.error('Deposit failed:', error);
    }
  };

  const handleWithdraw = async () => {
    if (!selectedWallet || !withdrawAmount) return;
    
    try {
      const selectedWalletData = wallets.find(w => w.id === selectedWallet);
      if (selectedWalletData) {
        await walletService.withdraw({
          currency: selectedWalletData.currency,
          amount: parseFloat(withdrawAmount),
          description: 'Wallet withdrawal via settings'
        });
        setWithdrawAmount("");
        loadWallets(); // Refresh wallets
      }
    } catch (error) {
      console.error('Withdrawal failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="user" />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your account preferences and security settings</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Settings Navigation */}
          <Card className="shadow-card border-none h-fit">
            <CardHeader>
              <CardTitle className="text-lg">Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { id: "profile", label: "Profile", icon: User },
                { id: "wallet", label: "Wallet Management", icon: WalletIcon },
                { id: "notifications", label: "Notifications", icon: Bell },
                { id: "security", label: "Security", icon: Shield },
                { id: "payments", label: "Payment Methods", icon: CreditCard },
                { id: "privacy", label: "Privacy", icon: Lock },
                { id: "devices", label: "Devices", icon: Smartphone },
                { id: "preferences", label: "Preferences", icon: SettingsIcon }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={activeSection === item.id ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveSection(item.id)}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
            </CardContent>
          </Card>

          {/* Main Settings Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Wallet Management */}
            {activeSection === "wallet" && (
              <div className="space-y-6">
                {/* Wallet Balances */}
                <Card className="shadow-card border-none">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <WalletIcon className="w-5 h-5 text-primary" />
                      Your Wallets
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loading ? (
                      <div className="flex items-center justify-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                        <span className="ml-2 text-muted-foreground">Loading wallets...</span>
                      </div>
                    ) : wallets.length > 0 ? (
                      <div className="grid gap-4 md:grid-cols-2">
                        {wallets.map((wallet) => (
                          <WalletBalanceCard
                            key={wallet.id}
                            wallet={wallet}
                            showActions={false}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <WalletIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No wallets found</h3>
                        <p className="text-muted-foreground">Your wallets will appear here once you make your first transfer.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Deposit/Withdraw Actions */}
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Deposit */}
                  <Card className="shadow-card border-none">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <ArrowDownLeft className="w-5 h-5 text-success" />
                        Deposit Funds
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="deposit-wallet">Select Wallet</Label>
                        <Select value={selectedWallet} onValueChange={setSelectedWallet}>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose wallet" />
                          </SelectTrigger>
                          <SelectContent>
                            {wallets.map((wallet) => (
                              <SelectItem key={wallet.id} value={wallet.id}>
                                {wallet.currency} - ${wallet.balance.toFixed(2)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="deposit-amount">Amount</Label>
                        <Input
                          id="deposit-amount"
                          type="number"
                          placeholder="0.00"
                          value={depositAmount}
                          onChange={(e) => setDepositAmount(e.target.value)}
                        />
                      </div>
                      <Button onClick={handleDeposit} className="w-full" disabled={!depositAmount || !selectedWallet}>
                        <Plus className="w-4 h-4 mr-2" />
                        Deposit Funds
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Withdraw */}
                  <Card className="shadow-card border-none">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <ArrowUpRight className="w-5 h-5 text-warning" />
                        Withdraw Funds
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="withdraw-wallet">Select Wallet</Label>
                        <Select value={selectedWallet} onValueChange={setSelectedWallet}>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose wallet" />
                          </SelectTrigger>
                          <SelectContent>
                            {wallets.map((wallet) => (
                              <SelectItem key={wallet.id} value={wallet.id}>
                                {wallet.currency} - ${wallet.balance.toFixed(2)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="withdraw-amount">Amount</Label>
                        <Input
                          id="withdraw-amount"
                          type="number"
                          placeholder="0.00"
                          value={withdrawAmount}
                          onChange={(e) => setWithdrawAmount(e.target.value)}
                        />
                      </div>
                      <Button onClick={handleWithdraw} className="w-full" disabled={!withdrawAmount || !selectedWallet}>
                        <Minus className="w-4 h-4 mr-2" />
                        Withdraw Funds
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Profile Settings */}
            {activeSection === "profile" && (
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="Sarah" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Johnson" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="sarah.johnson@email.com" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Select defaultValue="us">
                    <SelectTrigger id="country">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">🇺🇸 United States</SelectItem>
                      <SelectItem value="uk">🇬🇧 United Kingdom</SelectItem>
                      <SelectItem value="ca">🇨🇦 Canada</SelectItem>
                      <SelectItem value="au">🇦🇺 Australia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button className="gradient-hero text-white border-0">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
            )}

            {/* Notification Settings */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive updates via email</p>
                  </div>
                  <Switch
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">SMS Notifications</p>
                    <p className="text-sm text-muted-foreground">Get text message alerts</p>
                  </div>
                  <Switch
                    checked={notifications.sms}
                    onCheckedChange={(checked) => setNotifications({...notifications, sms: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Mobile app notifications</p>
                  </div>
                  <Switch
                    checked={notifications.push}
                    onCheckedChange={(checked) => setNotifications({...notifications, push: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Marketing Emails</p>
                    <p className="text-sm text-muted-foreground">Promotional content and offers</p>
                  </div>
                  <Switch
                    checked={notifications.marketing}
                    onCheckedChange={(checked) => setNotifications({...notifications, marketing: checked})}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Security Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <div className="relative">
                    <Input
                      id="currentPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter current password"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" placeholder="Enter new password" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input id="confirmPassword" type="password" placeholder="Confirm new password" />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                  </div>
                  <Switch checked={security.twoFactor} />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Biometric Login</p>
                    <p className="text-sm text-muted-foreground">Use fingerprint or face ID</p>
                  </div>
                  <Switch checked={security.biometric} />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout</Label>
                  <Select value={security.sessionTimeout}>
                    <SelectTrigger id="sessionTimeout">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="240">4 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button className="gradient-hero text-white border-0">
                  <Key className="w-4 h-4 mr-2" />
                  Update Security Settings
                </Button>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  Payment Methods
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {paymentMethods.map((method) => {
                  const DeviceIcon = getDeviceIcon(method.type);
                  return (
                    <div key={method.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{getCardIcon(method.brand)}</span>
                        <div>
                          <p className="font-medium">{method.brand} •••• {method.last4}</p>
                          {method.expiry && <p className="text-sm text-muted-foreground">Expires {method.expiry}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {method.isDefault && (
                          <Badge variant="default">Default</Badge>
                        )}
                        <Button variant="ghost" size="icon">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
                
                <Button variant="outline" className="w-full">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Add Payment Method
                </Button>
              </CardContent>
            </Card>

            {/* Connected Devices */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-primary" />
                  Connected Devices
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {devices.map((device) => {
                  const DeviceIcon = getDeviceIcon(device.type);
                  return (
                    <div key={device.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <DeviceIcon className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{device.name}</p>
                          <p className="text-sm text-muted-foreground">Last active: {device.lastActive}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {device.isCurrent && (
                          <Badge variant="default">Current</Badge>
                        )}
                        <Button variant="ghost" size="icon">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="shadow-card border-none border-destructive/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <AlertTriangle className="w-5 h-5" />
                  Danger Zone
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                  <h3 className="font-semibold text-destructive mb-2">Delete Account</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    This action cannot be undone. All your data will be permanently deleted.
                  </p>
                  <Button variant="destructive">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Account
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
