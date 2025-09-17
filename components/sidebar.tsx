"use client"

import { Button } from "@/components/ui/button"
import { MessageSquare, BarChart3, Settings, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeView: "inbox" | "analytics" | "settings" | "profile"
  onViewChange: (view: "inbox" | "analytics" | "settings" | "profile") => void
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: "inbox" as const, label: "Inbox", icon: MessageSquare },
    { id: "analytics" as const, label: "Analytics", icon: BarChart3 },
    { id: "settings" as const, label: "Settings", icon: Settings },
    { id: "profile" as const, label: "Profile", icon: User },
  ]

  return (
    <div className="w-16 gradient-sidebar border-r border-sidebar-border flex flex-col items-center py-4 shadow-xl">
      {/* Logo */}
      <div className="mb-8">
        <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg animate-glow">
          <MessageSquare className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-3">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="icon"
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-12 h-12 rounded-2xl transition-all duration-300 animate-scale-hover",
                activeView === item.id
                  ? "bg-white/30 text-white shadow-lg animate-glow backdrop-blur-sm"
                  : "text-white/80 hover:bg-white/20 hover:text-white hover:shadow-md backdrop-blur-sm",
              )}
              title={item.label}
            >
              <Icon className="w-5 h-5" />
            </Button>
          )
        })}
      </nav>
    </div>
  )
}
