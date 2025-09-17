"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { ChatList } from "@/components/chat-list"
import { ChatWindow } from "@/components/chat-window"
import { CustomerInfo } from "@/components/customer-info"
import { Header } from "@/components/header"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { ReminderSystem } from "@/components/reminder-system"
import { SettingsPage } from "@/components/settings-page"
import { WallpaperProvider } from "@/lib/wallpaper-context"

export default function BusinessInboxPage() {
  const [activeView, setActiveView] = useState<"inbox" | "analytics" | "settings" | "profile">("inbox")
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <WallpaperProvider>
      <div className="flex h-screen bg-gradient-to-br from-slate-50 to-white">
        {/* Sidebar */}
        <Sidebar activeView={activeView} onViewChange={setActiveView} />

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} activeView={activeView} />

          {/* Content Area */}
          <div className="flex-1 flex">
            {activeView === "inbox" ? (
              <>
                {/* Chat List */}
                <div className="w-80 border-r border-border/50">
                  <ChatList
                    searchQuery={searchQuery}
                    selectedChatId={selectedChatId}
                    onChatSelect={setSelectedChatId}
                  />
                </div>

                {/* Chat Window */}
                <div className="flex-1 flex">
                  <div className="flex-1">
                    <ChatWindow selectedChatId={selectedChatId} />
                  </div>

                  {/* Customer Info Panel */}
                  {selectedChatId && (
                    <div className="w-80 border-l border-border/50">
                      <CustomerInfo chatId={selectedChatId} />
                    </div>
                  )}
                </div>
              </>
            ) : activeView === "analytics" ? (
              <div className="flex-1">
                <AnalyticsDashboard />
              </div>
            ) : activeView === "settings" ? (
              <div className="flex-1">
                <SettingsPage />
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Profile
                  </h2>
                  <p className="text-muted-foreground">Manage your profile information</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <ReminderSystem />
      </div>
    </WallpaperProvider>
  )
}
