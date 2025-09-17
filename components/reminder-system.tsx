"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { mockReminders, mockChats, type Reminder } from "@/lib/mock-data"
import { Bell, CheckCircle, X } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

export function ReminderSystem() {
  const [reminders, setReminders] = useState<Reminder[]>(mockReminders)
  const [showNotifications, setShowNotifications] = useState(false)

  // Check for due reminders
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date()
      const dueReminders = reminders.filter((reminder) => !reminder.isCompleted && reminder.scheduledFor <= now)

      if (dueReminders.length > 0) {
        setShowNotifications(true)
      }
    }

    const interval = setInterval(checkReminders, 60000) // Check every minute
    checkReminders() // Check immediately

    return () => clearInterval(interval)
  }, [reminders])

  const handleCompleteReminder = (reminderId: string) => {
    setReminders((prev) =>
      prev.map((reminder) => (reminder.id === reminderId ? { ...reminder, isCompleted: true } : reminder)),
    )
  }

  const handleDismissReminder = (reminderId: string) => {
    setReminders((prev) => prev.filter((reminder) => reminder.id !== reminderId))
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const activeReminders = reminders.filter((reminder) => !reminder.isCompleted)
  const dueReminders = activeReminders.filter((reminder) => reminder.scheduledFor <= new Date())

  if (!showNotifications || dueReminders.length === 0) {
    return null
  }

  return (
    <div className="fixed top-4 right-4 z-50 w-80">
      <Card className="border-accent/20 bg-accent/5 shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Bell className="w-4 h-4 text-accent" />
            Follow-up Reminders
            <Badge variant="secondary" className="ml-auto">
              {dueReminders.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {dueReminders.map((reminder) => {
            const chat = mockChats.find((c) => c.id === reminder.chatId)
            if (!chat) return null

            return (
              <div key={reminder.id} className="flex items-start gap-3 p-3 bg-background rounded-lg border">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {getInitials(chat.customerName)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-sm truncate">{chat.customerName}</h4>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(reminder.scheduledFor, { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{reminder.message}</p>
                  <div className="flex items-center gap-2">
                    <Button size="sm" onClick={() => handleCompleteReminder(reminder.id)} className="h-6 px-2 text-xs">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Done
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDismissReminder(reminder.id)}
                      className="h-6 px-2 text-xs"
                    >
                      <X className="w-3 h-3 mr-1" />
                      Dismiss
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
          <div className="pt-2 border-t border-border">
            <Button variant="ghost" size="sm" onClick={() => setShowNotifications(false)} className="w-full text-xs">
              Hide Notifications
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
