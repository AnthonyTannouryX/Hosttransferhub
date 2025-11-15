import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Clock, 
  HelpCircle, 
  Search, 
  Send, 
  Bot, 
  User, 
  Star, 
  ThumbsUp, 
  ThumbsDown,
  FileText,
  Video,
  Headphones,
  Globe,
  Shield,
  Zap
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function Support() {
  const { user } = useAuth();
  
  // Determine navigation role based on user type
  const getNavigationRole = (): "user" | "agent" | "admin" => {
    if (!user) return "user";
    if (user.user_type === "admin") return "admin";
    if (user.user_type === "agent") return "agent";
    return "user";
  };
  
  const [chatMessage, setChatMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const chatHistory = [
    { id: "1", sender: "user", message: "How do I track my transfer?", time: "2:30 PM" },
    { id: "2", sender: "bot", message: "You can track your transfer by going to the 'Track Transfer' page and entering your tracking number. You'll find this in your confirmation email.", time: "2:31 PM" },
    { id: "3", sender: "user", message: "What are the fees for sending money to Europe?", time: "2:32 PM" },
    { id: "4", sender: "bot", message: "Our fees for transfers to Europe start at $4.99 for amounts up to $1,000. For larger amounts, the fee is 0.5% of the transfer amount. Exchange rates are updated in real-time.", time: "2:33 PM" },
  ];

  const faqCategories = [
    {
      title: "Getting Started",
      icon: HelpCircle,
      questions: [
        "How do I create an account?",
        "What documents do I need for verification?",
        "How long does verification take?",
        "Can I send money without an account?"
      ]
    },
    {
      title: "Sending Money",
      icon: Send,
      questions: [
        "What are the transfer limits?",
        "How long do transfers take?",
        "What currencies do you support?",
        "Can I cancel a transfer?"
      ]
    },
    {
      title: "Receiving Money",
      icon: User,
      questions: [
        "How do I receive money?",
        "What payout methods are available?",
        "How do I find an agent store?",
        "What are the fees for receiving?"
      ]
    },
    {
      title: "Account & Security",
      icon: Shield,
      questions: [
        "How do I update my profile?",
        "Is my information secure?",
        "How do I change my password?",
        "What if I forget my password?"
      ]
    }
  ];

  const supportOptions = [
    {
      title: "Live Chat",
      description: "Get instant help from our support team",
      icon: MessageCircle,
      color: "primary",
      available: true
    },
    {
      title: "Phone Support",
      description: "Call us 24/7 for urgent matters",
      icon: Phone,
      color: "success",
      available: true
    },
    {
      title: "Email Support",
      description: "Send us a detailed message",
      icon: Mail,
      color: "secondary",
      available: true
    },
    {
      title: "Video Call",
      description: "Schedule a video consultation",
      icon: Video,
      color: "warning",
      available: false
    }
  ];

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setIsTyping(true);
      // Simulate bot response
      setTimeout(() => {
        setIsTyping(false);
        setChatMessage("");
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role={getNavigationRole()} />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Support Center</h1>
          <p className="text-muted-foreground">Get help with your transfers and account questions</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Chat Interface */}
          <Card className="shadow-card border-none lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary" />
                Chat with Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Chat Messages */}
                <div className="h-96 overflow-y-auto space-y-4 p-4 bg-muted/30 rounded-lg">
                  {chatHistory.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs p-3 rounded-lg ${
                        msg.sender === 'user' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-card border'
                      }`}>
                        <p className="text-sm">{msg.message}</p>
                        <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-card border p-3 rounded-lg">
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.1s'}} />
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.2s'}} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Message Input */}
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your message..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} disabled={!chatMessage.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Support Options */}
          <div className="space-y-6">
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="text-lg">Contact Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {supportOptions.map((option, index) => {
                  const Icon = option.icon;
                  const colorClasses = {
                    primary: "bg-primary/10 text-primary",
                    success: "bg-success/10 text-success",
                    secondary: "bg-secondary/10 text-secondary",
                    warning: "bg-warning/10 text-warning"
                  };
                  
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      className={`w-full h-auto p-4 justify-start ${!option.available ? 'opacity-50' : ''}`}
                      disabled={!option.available}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${colorClasses[option.color as keyof typeof colorClasses]} flex items-center justify-center`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <p className="font-semibold">{option.title}</p>
                          <p className="text-xs text-muted-foreground">{option.description}</p>
                        </div>
                      </div>
                    </Button>
                  );
                })}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="text-lg">Support Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Response Time</span>
                  <span className="font-semibold text-success">&lt; 2 minutes</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Satisfaction</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-warning fill-warning" />
                    <span className="font-semibold">4.9/5</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Languages</span>
                  <span className="font-semibold">12+</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <Card className="shadow-card border-none mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {faqCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5 text-primary" />
                      <h3 className="font-semibold">{category.title}</h3>
                    </div>
                    <div className="space-y-2">
                      {category.questions.map((question, qIndex) => (
                        <Button
                          key={qIndex}
                          variant="ghost"
                          className="w-full justify-start text-left h-auto p-2"
                        >
                          <span className="text-sm">{question}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Popular Articles */}
        <Card className="shadow-card border-none mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Popular Articles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                "How to send money internationally",
                "Understanding exchange rates",
                "Setting up beneficiaries",
                "Security best practices",
                "Mobile app features",
                "Agent store locations"
              ].map((article, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto p-4 justify-start text-left"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{article}</span>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
