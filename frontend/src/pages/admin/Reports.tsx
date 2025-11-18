import { Navigation } from "@/components/Navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Download,
  FileText,
  TrendingUp,
  Users,
  DollarSign,
  ArrowUpRight,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
    {
      label: "Total Revenue (MTD)",
      value: "$487,230",
      change: "+22%",
      helper: "vs last month",
    },
    {
      label: "Active Users (MTD)",
      value: "12,458",
      change: "+8%",
      helper: "vs last month",
    },
    {
      label: "Transactions (MTD)",
      value: "94,247",
      change: "+15%",
      helper: "vs last month",
    },
    {
      label: "Agent Partners",
      value: "847",
      change: "+12",
      helper: "new this month",
    },
  ];

  const recentFiles = [
    {
      name: "Transaction_Report_2024-12-19.pdf",
      date: "Dec 19, 2024 - 2:30 PM",
      size: "2.4 MB",
      type: "PDF",
    },
    {
      name: "Revenue_Report_2024-12-19.xlsx",
      date: "Dec 19, 2024 - 9:15 AM",
      size: "1.8 MB",
      type: "XLSX",
    },
    {
      name: "User_Growth_Report_Week50.pdf",
      date: "Dec 18, 2024 - 5:00 PM",
      size: "3.1 MB",
      type: "PDF",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="admin" />

      <main className="container mx-auto px-4 py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Reports &amp; Analytics</h1>
          <p className="text-muted-foreground">
            Generate, download and monitor your key business reports.
          </p>
        </div>

        {/* Quick Stats */}
        <section className="mb-8">
          <div className="grid gap-6 md:grid-cols-4">
            {quickStats.map((stat, index) => (
              <Card
                key={index}
                className="shadow-card border-none hover:shadow-elegant hover:-translate-y-0.5 transition-all"
              >
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-1">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-semibold tracking-tight mb-2">
                    {stat.value}
                  </p>
                  <div className="flex items-center text-xs font-medium text-emerald-600">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    {stat.change}
                    {stat.helper && (
                      <span className="ml-1 text-muted-foreground/80 font-normal">
                        {stat.helper}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Report Generator */}
        <section className="mb-8">
          <Card className="shadow-card border-none">
            <CardHeader className="border-b">
              <CardTitle className="text-lg">Generate Custom Report</CardTitle>
              <CardDescription>
                Choose the type, time range and format, then we&apos;ll build
                the report for you.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-muted-foreground">
                    Report Type
                  </label>
                  <Select defaultValue="transactions">
                    <SelectTrigger>
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="transactions">
                        Transaction Report
                      </SelectItem>
                      <SelectItem value="revenue">Revenue Report</SelectItem>
                      <SelectItem value="users">User Report</SelectItem>
                      <SelectItem value="agents">Agent Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-muted-foreground">
                    Date Range
                  </label>
                  <Select defaultValue="week">
                    <SelectTrigger>
                      <SelectValue placeholder="Select date range" />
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
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-muted-foreground">
                    Format
                  </label>
                  <Select defaultValue="pdf">
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF Format</SelectItem>
                      <SelectItem value="excel">Excel Format</SelectItem>
                      <SelectItem value="csv">CSV Format</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end">
                  <Button className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Report Templates / Library */}
        <section className="mt-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Report Library</h2>
            <p className="text-sm text-muted-foreground">
              One-click downloads for your most used reports.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {reportTypes.map((report) => {
              const Icon = report.icon;
              return (
                <Card
                  key={report.id}
                  className="shadow-card border-none hover:shadow-elegant hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">
                          {report.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {report.description}
                        </p>
                        <div className="flex items-center justify-between mt-1">
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <p>Last generated: {report.lastGenerated}</p>
                            <span className="inline-flex items-center rounded-full bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary">
                              {report.frequency}
                            </span>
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
        </section>

        {/* Recent Reports */}
        <section className="mt-8">
          <Card className="shadow-card border-none">
            <CardHeader className="flex flex-row items-center justify-between gap-2">
              <div>
                <CardTitle className="text-lg">Recent Downloads</CardTitle>
                <CardDescription>
                  Access the latest reports you&apos;ve exported.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/60 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{file.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {file.date} • {file.size}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                        {file.type}
                      </span>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
