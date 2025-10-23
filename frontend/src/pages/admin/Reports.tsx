import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, TrendingUp, Users, DollarSign } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Reports() {
  const reportTypes = [
    {
      id: "1",
      title: "Transaction Report",
      description: "Detailed breakdown of all transactions",
      icon: FileText,
      lastGenerated: "2024-12-19",
      frequency: "Daily",
    },
    {
      id: "2",
      title: "Revenue Report",
      description: "Commission and revenue analysis",
      icon: DollarSign,
      lastGenerated: "2024-12-19",
      frequency: "Daily",
    },
    {
      id: "3",
      title: "User Growth Report",
      description: "New registrations and user metrics",
      icon: Users,
      lastGenerated: "2024-12-18",
      frequency: "Weekly",
    },
    {
      id: "4",
      title: "Performance Report",
      description: "System performance and transaction speed",
      icon: TrendingUp,
      lastGenerated: "2024-12-15",
      frequency: "Monthly",
    },
  ];

  const quickStats = [
    { label: "Total Revenue (MTD)", value: "$487,230", change: "+22%" },
    { label: "Active Users (MTD)", value: "12,458", change: "+8%" },
    { label: "Transactions (MTD)", value: "94,247", change: "+15%" },
    { label: "Agent Partners", value: "847", change: "+12 new" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="admin" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Reports & Analytics</h1>
          <p className="text-muted-foreground">Generate and download comprehensive reports</p>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          {quickStats.map((stat, index) => (
            <Card key={index} className="shadow-card border-none">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                <p className="text-2xl font-bold mb-1">{stat.value}</p>
                <p className="text-xs text-success">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Report Generator */}
        <Card className="shadow-card border-none mb-8">
          <CardHeader>
            <CardTitle>Generate Custom Report</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <Select defaultValue="transactions">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="transactions">Transaction Report</SelectItem>
                  <SelectItem value="revenue">Revenue Report</SelectItem>
                  <SelectItem value="users">User Report</SelectItem>
                  <SelectItem value="agents">Agent Report</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="week">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="pdf">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF Format</SelectItem>
                  <SelectItem value="excel">Excel Format</SelectItem>
                  <SelectItem value="csv">CSV Format</SelectItem>
                </SelectContent>
              </Select>
              <Button className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Report Templates */}
        <div className="grid gap-6 md:grid-cols-2">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            return (
              <Card key={report.id} className="shadow-card border-none hover:shadow-elegant transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">{report.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{report.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <p className="text-muted-foreground">Last generated: {report.lastGenerated}</p>
                          <p className="text-muted-foreground">Frequency: {report.frequency}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Reports */}
        <Card className="shadow-card border-none mt-8">
          <CardHeader>
            <CardTitle>Recent Downloads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Transaction_Report_2024-12-19.pdf", date: "Dec 19, 2024 - 2:30 PM", size: "2.4 MB" },
                { name: "Revenue_Report_2024-12-19.xlsx", date: "Dec 19, 2024 - 9:15 AM", size: "1.8 MB" },
                { name: "User_Growth_Report_Week50.pdf", date: "Dec 18, 2024 - 5:00 PM", size: "3.1 MB" },
              ].map((file, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-smooth">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">{file.date} • {file.size}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
