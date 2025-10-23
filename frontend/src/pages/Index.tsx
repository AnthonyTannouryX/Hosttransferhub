import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeftRight, 
  Shield, 
  Zap, 
  Globe, 
  CheckCircle, 
  Star,
  Users,
  TrendingUp,
  Clock,
  DollarSign,
  Smartphone,
  Lock,
  Award,
  ArrowRight,
  Play,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ChevronDown,
  Sparkles,
  Target,
  Heart,
  Building2,
  CreditCard,
  Banknote,
  Send,
  Download,
  Eye,
  BarChart3
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "256-bit SSL encryption, PCI DSS compliance, and fraud protection",
      highlight: "99.9% Secure"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Instant transfers to 150+ countries with real-time tracking",
      highlight: "Under 1 Minute"
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Send to 150+ countries with local banking partnerships",
      highlight: "150+ Countries"
    },
    {
      icon: DollarSign,
      title: "Best Rates",
      description: "Competitive exchange rates with transparent, low fees",
      highlight: "0.5% Fee"
    },
    {
      icon: Smartphone,
      title: "Mobile First",
      description: "Beautiful mobile app with biometric authentication",
      highlight: "iOS & Android"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support in multiple languages",
      highlight: "Always Available"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Business Owner",
      location: "New York, USA",
      content: "TransferHub has revolutionized how I send money to my suppliers. The rates are unbeatable and transfers are instant.",
      rating: 5,
      avatar: "SJ"
    },
    {
      name: "Ahmed Hassan",
      role: "Software Engineer",
      location: "Dubai, UAE",
      content: "I've been using TransferHub for 3 years. The security features give me complete peace of mind.",
      rating: 5,
      avatar: "AH"
    },
    {
      name: "Maria Rodriguez",
      role: "Freelancer",
      location: "Barcelona, Spain",
      content: "The mobile app is incredible. I can send money to my family in seconds, even while traveling.",
      rating: 5,
      avatar: "MR"
    }
  ];

  const pricingPlans = [
    {
      name: "Personal",
      price: "Free",
      description: "Perfect for individuals",
      features: [
        "Up to $5,000/month",
        "Standard exchange rates",
        "Email support",
        "Mobile app access",
        "Basic security features"
      ],
      popular: false
    },
    {
      name: "Business",
      price: "$29",
      period: "/month",
      description: "Ideal for small businesses",
      features: [
        "Up to $50,000/month",
        "Preferred exchange rates",
        "Priority support",
        "API access",
        "Advanced security",
        "Multi-user accounts"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations",
      features: [
        "Unlimited transfers",
        "Best exchange rates",
        "Dedicated account manager",
        "Custom integrations",
        "White-label solutions",
        "Compliance reporting"
      ],
      popular: false
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Sign Up",
      description: "Create your account in under 2 minutes with just your email and phone number",
      icon: Users
    },
    {
      step: "2", 
      title: "Add Recipient",
      description: "Enter recipient details or choose from your saved beneficiaries",
      icon: Target
    },
    {
      step: "3",
      title: "Send Money",
      description: "Enter amount, review exchange rate, and confirm your transfer",
      icon: Send
    },
    {
      step: "4",
      title: "Track & Confirm",
      description: "Monitor your transfer in real-time and get instant notifications",
      icon: Eye
    }
  ];

  const securityBadges = [
    { name: "PCI DSS", icon: Lock },
    { name: "ISO 27001", icon: Award },
    { name: "256-bit SSL", icon: Shield },
    { name: "SOC 2", icon: Building2 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg gradient-hero flex items-center justify-center shadow-elegant">
                <ArrowLeftRight className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">TransferHub</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</a>
              <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</a>
              <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">Reviews</a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/auth">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/auth">
                <Button className="gradient-hero text-white border-0">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 animate-gradient-shift"></div>
        <div className="container mx-auto px-4 py-24 text-center relative">
          <div className="max-w-5xl mx-auto">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 animate-fade-in">
              <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
              Trusted by 500,000+ users worldwide
            </Badge>
            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight animate-fade-in-up">
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient-shift">
                Send Money
              </span>
              <br />
              <span className="text-foreground">Worldwide, Instantly</span>
          </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              Transfer money internationally with the lowest fees, best exchange rates, 
              and bank-level security. Join millions who trust TransferHub.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-scale-in" style={{animationDelay: '0.4s'}}>
            <Link to="/auth">
                <Button size="lg" className="text-lg px-8 py-6 gradient-hero text-white border-0 shadow-elegant hover:shadow-xl transition-all hover:scale-105 animate-pulse-glow">
                  Start Transferring Now
                  <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 hover:bg-primary hover:text-white transition-all hover:scale-105">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
            </Button>
          </div>

          {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-fade-in" style={{animationDelay: '0.6s'}}>
              <div className="flex items-center justify-center gap-2 text-sm hover:scale-105 transition-transform">
                <CheckCircle className="w-5 h-5 text-success animate-pulse" />
                <span className="font-medium">Licensed & Regulated</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm hover:scale-105 transition-transform">
                <CheckCircle className="w-5 h-5 text-success animate-pulse" />
                <span className="font-medium">150+ Countries</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm hover:scale-105 transition-transform">
                <CheckCircle className="w-5 h-5 text-success animate-pulse" />
                <span className="font-medium">24/7 Support</span>
            </div>
              <div className="flex items-center justify-center gap-2 text-sm hover:scale-105 transition-transform">
                <CheckCircle className="w-5 h-5 text-success animate-pulse" />
                <span className="font-medium">Bank-Level Security</span>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <Card className="shadow-elegant border-none gradient-hero text-white overflow-hidden">
            <CardContent className="p-12">
              <div className="grid gap-8 md:grid-cols-4 text-center">
                <div className="space-y-2">
                  <p className="text-5xl font-bold">$2.5B+</p>
                  <p className="text-white/80 text-lg">Total Transferred</p>
                  <p className="text-white/60 text-sm">Across 150+ countries</p>
                </div>
                <div className="space-y-2">
                  <p className="text-5xl font-bold">500K+</p>
                  <p className="text-white/80 text-lg">Happy Customers</p>
                  <p className="text-white/60 text-sm">Growing daily</p>
                </div>
                <div className="space-y-2">
                  <p className="text-5xl font-bold">99.9%</p>
                  <p className="text-white/80 text-lg">Success Rate</p>
                  <p className="text-white/60 text-sm">Reliable transfers</p>
                </div>
                <div className="space-y-2">
                  <p className="text-5xl font-bold">24/7</p>
                  <p className="text-white/80 text-lg">Support</p>
                  <p className="text-white/60 text-sm">Always available</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose TransferHub?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We combine cutting-edge technology with exceptional service to deliver 
              the best international money transfer experience.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
                <Card key={index} className={`group shadow-card border-none hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-fade-in-up`} style={{animationDelay: `${index * 0.1}s`}}>
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform animate-float" style={{animationDelay: `${index * 0.2}s`}}>
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-semibold">{feature.title}</h3>
                          <Badge variant="secondary" className="text-xs animate-pulse">{feature.highlight}</Badge>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Send money internationally in just 4 simple steps. 
              It's that easy.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {howItWorks.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card key={index} className="text-center shadow-card border-none hover:shadow-elegant transition-all">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                      {step.step}
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                  </div>
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            );
          })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What Our Customers Say</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join thousands of satisfied customers who trust TransferHub for their international transfers.
            </p>
              </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className={`shadow-card border-none hover:shadow-elegant transition-all hover:scale-105 animate-fade-in-up`} style={{animationDelay: `${index * 0.2}s`}}>
                <CardContent className="p-8">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-pulse" style={{animationDelay: `${i * 0.1}s`}} />
                    ))}
              </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-semibold animate-float">
                      {testimonial.avatar}
              </div>
              <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.location}</p>
              </div>
            </div>
          </CardContent>
        </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the plan that fits your needs. No hidden fees, no surprises.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`shadow-card border-none hover:shadow-elegant transition-all hover:scale-105 animate-fade-in-up ${plan.popular ? 'ring-2 ring-primary scale-105 animate-pulse-glow' : ''}`} style={{animationDelay: `${index * 0.2}s`}}>
                {plan.popular && (
                  <div className="bg-gradient-to-r from-primary to-secondary text-white text-center py-2 text-sm font-medium animate-pulse">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="text-4xl font-bold">
                    {plan.price}
                    {plan.period && <span className="text-lg text-muted-foreground">{plan.period}</span>}
                  </div>
                  <p className="text-muted-foreground">{plan.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3 animate-fade-in" style={{animationDelay: `${featureIndex * 0.1}s`}}>
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0 animate-pulse" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                  <Button className={`w-full mt-6 hover:scale-105 transition-transform ${plan.popular ? 'gradient-hero text-white border-0 animate-pulse-glow' : ''}`}>
                    {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Your Security is Our Priority</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We use industry-leading security measures to protect your money and personal information.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-4 max-w-4xl mx-auto">
            {securityBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <Card key={index} className="text-center shadow-card border-none hover:shadow-elegant transition-all">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold">{badge.name}</h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-muted-foreground mb-12">
              Join over 500,000 users who trust TransferHub for their international money transfers. 
              Start your first transfer in under 2 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/auth">
                <Button size="lg" className="text-lg px-12 py-6 gradient-hero text-white border-0 shadow-elegant">
              Create Free Account
                  <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
              <Button size="lg" variant="outline" className="text-lg px-12 py-6 border-2">
                <Download className="w-5 h-5 mr-2" />
                Download App
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              No setup fees • No monthly fees • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg gradient-hero flex items-center justify-center">
                  <ArrowLeftRight className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl">TransferHub</span>
              </div>
              <p className="text-muted-foreground">
                The world's most trusted platform for international money transfers. 
                Fast, secure, and reliable.
              </p>
              <div className="flex gap-4">
                <Button variant="ghost" size="icon">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Instagram className="w-5 h-5" />
                </Button>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold">Product</h3>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">API</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Mobile App</a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold">Support</h3>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Help Center</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Contact Us</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Status</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Security</a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold">Contact</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>support@transferhub.com</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 TransferHub. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
