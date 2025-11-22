import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Send,
  Bot,
  User as UserIcon,
  Sparkles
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

        {/* Chat Interface */}
        <Card className="shadow-xl border border-border/50 max-w-5xl mx-auto overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-primary" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-background" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Support Assistant</h3>
                  <p className="text-xs text-muted-foreground font-normal">Online • Typically replies instantly</p>
                </div>
              </CardTitle>
              <Badge variant="secondary" className="gap-1">
                <Sparkles className="w-3 h-3" />
                AI Powered
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="flex flex-col h-[650px]">
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-muted/20 to-background">
                {chatHistory.map((msg, index) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Avatar */}
                    <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
                      msg.sender === 'user'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-gradient-to-br from-primary/20 to-primary/10 text-primary'
                    }`}>
                      {msg.sender === 'user' ? (
                        <UserIcon className="w-5 h-5" />
                      ) : (
                        <Bot className="w-5 h-5" />
                      )}
                    </div>

                    {/* Message Bubble */}
                    <div className={`flex flex-col max-w-[70%] ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                      <div className={`px-4 py-3 rounded-2xl shadow-sm ${
                        msg.sender === 'user'
                          ? 'bg-primary text-primary-foreground rounded-tr-sm'
                          : 'bg-card border border-border/50 rounded-tl-sm'
                      }`}>
                        <p className="text-sm leading-relaxed">{msg.message}</p>
                      </div>
                      <span className="text-xs text-muted-foreground mt-1.5 px-2">{msg.time}</span>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 animate-in fade-in slide-in-from-bottom-2">
                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 text-primary flex items-center justify-center">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div className="bg-card border border-border/50 px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{animationDelay: '0.15s'}} />
                        <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{animationDelay: '0.3s'}} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Message Input */}
              <div className="border-t bg-background p-4">
                <div className="flex gap-3 max-w-4xl mx-auto">
                  <Input
                    placeholder="Type your message..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 h-11 px-4 rounded-full border-2 focus-visible:ring-primary/20"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!chatMessage.trim()}
                    className="h-11 w-11 rounded-full p-0 shadow-lg hover:shadow-xl transition-all"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground text-center mt-3">
                  Our support team typically responds within 2 minutes
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
