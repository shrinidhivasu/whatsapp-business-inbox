"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare, Users, Clock, Target, BarChart3, ArrowUp, ArrowDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalyticsData {
  totalMessages: number
  activeCustomers: number
  conversions: number
  avgResponseTime: number
  topKeywords: Array<{ keyword: string; count: number }>
  messagesTrend: Array<{ date: string; messages: number }>
  customerSatisfaction: number
  resolvedChats: number
  pendingChats: number
}

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("7d")
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    totalMessages: 1247,
    activeCustomers: 89,
    conversions: 23,
    avgResponseTime: 2.3,
    topKeywords: [
      { keyword: "order status", count: 45 },
      { keyword: "shipping", count: 38 },
      { keyword: "refund", count: 29 },
      { keyword: "support", count: 24 },
      { keyword: "delivery", count: 19 },
    ],
    messagesTrend: [
      { date: "Mon", messages: 156 },
      { date: "Tue", messages: 189 },
      { date: "Wed", messages: 167 },
      { date: "Thu", messages: 203 },
      { date: "Fri", messages: 178 },
      { date: "Sat", messages: 145 },
      { date: "Sun", messages: 209 },
    ],
    customerSatisfaction: 4.2,
    resolvedChats: 67,
    pendingChats: 12,
  })

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAnalyticsData((prev) => ({
        ...prev,
        totalMessages: prev.totalMessages + Math.floor(Math.random() * 3),
        activeCustomers: prev.activeCustomers + Math.floor(Math.random() * 2) - 1,
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getTrendIcon = (value: number) => {
    if (value > 0) return <ArrowUp className="w-4 h-4 text-green-500" />
    if (value < 0) return <ArrowDown className="w-4 h-4 text-red-500" />
    return <Minus className="w-4 h-4 text-gray-500" />
  }

  const getTrendColor = (value: number) => {
    if (value > 0) return "text-green-500"
    if (value < 0) return "text-red-500"
    return "text-gray-500"
  }

  const maxMessages = Math.max(...analyticsData.messagesTrend.map((d) => d.messages))

  return (
    <div className="p-6 space-y-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Track your business inbox performance</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="24h">Last 24h</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.totalMessages.toLocaleString()}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {getTrendIcon(12)}
              <span className={cn("ml-1", getTrendColor(12))}>+12% from last week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.activeCustomers}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {getTrendIcon(8)}
              <span className={cn("ml-1", getTrendColor(8))}>+8% from last week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversions</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.conversions}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {getTrendIcon(-3)}
              <span className={cn("ml-1", getTrendColor(-3))}>-3% from last week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.avgResponseTime}m</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {getTrendIcon(-15)}
              <span className={cn("ml-1", getTrendColor(-15))}>-15% from last week</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Messages Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Messages This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analyticsData.messagesTrend.map((day) => (
                <div key={day.date} className="flex items-center gap-3">
                  <div className="w-12 text-sm text-muted-foreground">{day.date}</div>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${(day.messages / maxMessages) * 100}%` }}
                      />
                    </div>
                    <div className="w-12 text-sm font-medium text-right">{day.messages}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Keywords */}
        <Card>
          <CardHeader>
            <CardTitle>Top Keywords</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analyticsData.topKeywords.map((item, index) => (
                <div key={item.keyword} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium">
                      {index + 1}
                    </div>
                    <span className="text-sm font-medium">{item.keyword}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {item.count}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer Satisfaction */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-4xl font-bold text-primary">{analyticsData.customerSatisfaction}</div>
              <div className="flex justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <div
                    key={star}
                    className={cn(
                      "w-6 h-6 text-yellow-400",
                      star <= Math.floor(analyticsData.customerSatisfaction) ? "fill-current" : "text-gray-300",
                    )}
                  >
                    ★
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">Based on 156 customer reviews</p>
            </div>
          </CardContent>
        </Card>

        {/* Chat Status */}
        <Card>
          <CardHeader>
            <CardTitle>Chat Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="text-sm">Resolved Chats</span>
                </div>
                <div className="text-sm font-medium">{analyticsData.resolvedChats}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <span className="text-sm">Pending Chats</span>
                </div>
                <div className="text-sm font-medium">{analyticsData.pendingChats}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                  <span className="text-sm">Active Chats</span>
                </div>
                <div className="text-sm font-medium">
                  {analyticsData.activeCustomers - analyticsData.resolvedChats - analyticsData.pendingChats}
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <div className="text-sm text-muted-foreground">
                Resolution Rate: <span className="font-medium text-foreground">84.8%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Real-time Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span>New message from Sarah Johnson</span>
              <span className="text-muted-foreground">2 minutes ago</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span>Chat resolved by John Doe</span>
              <span className="text-muted-foreground">5 minutes ago</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span>New customer inquiry received</span>
              <span className="text-muted-foreground">8 minutes ago</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span>Agent Jane Smith came online</span>
              <span className="text-muted-foreground">12 minutes ago</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
