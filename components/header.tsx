"use client"

import { Input } from "@/components/ui/input"
import { Search, Sparkles } from "lucide-react"

interface HeaderProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  activeView: string
}

export function Header({ searchQuery, onSearchChange, activeView }: HeaderProps) {
  const getTitle = () => {
    switch (activeView) {
      case "inbox":
        return "Business Inbox"
      case "analytics":
        return "Analytics Dashboard"
      case "settings":
        return "Settings"
      case "profile":
        return "Profile"
      default:
        return "Business Inbox"
    }
  }

  return (
    <header className="h-16 border-b border-slate-200 bg-slate-800 px-6 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-yellow-400 animate-bounce-subtle" />
          <h1 className="text-xl font-bold text-white">{getTitle()}</h1>
        </div>
      </div>

      {activeView === "inbox" && (
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-600" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-white/90 backdrop-blur-sm border-white/50 text-slate-800 placeholder:text-slate-500 focus:bg-white focus:border-purple-300 rounded-2xl"
          />
        </div>
      )}
    </header>
  )
}
