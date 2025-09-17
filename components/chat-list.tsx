"use client"

import { useState, useMemo } from "react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockChats, mockAgents, type Chat } from "@/lib/mock-data"
import { formatDistanceToNow } from "date-fns"
import { cn } from "@/lib/utils"
import { UserPlus, Clock } from "lucide-react"

interface ChatListProps {
  searchQuery: string
  selectedChatId: string | null
  onChatSelect: (chatId: string) => void
}

export function ChatList({ searchQuery, selectedChatId, onChatSelect }: ChatListProps) {
  const [chats, setChats] = useState<Chat[]>(mockChats)

  const filteredChats = useMemo(() => {
    if (!searchQuery.trim()) return chats

    const query = searchQuery.toLowerCase()
    return chats.filter(
      (chat) =>
        chat.customerName.toLowerCase().includes(query) ||
        chat.lastMessage.toLowerCase().includes(query) ||
        chat.customerPhone.includes(query) ||
        chat.tags.some((tag) => tag.toLowerCase().includes(query)) ||
        chat.orderId?.toLowerCase().includes(query),
    )
  }, [chats, searchQuery])

  const handleAssignAgent = (chatId: string, agentName: string) => {
    setChats((prevChats) =>
      prevChats.map((chat) => (chat.id === chatId ? { ...chat, assignedAgent: agentName } : chat)),
    )
  }

  const getStatusColor = (status: Chat["status"]) => {
    switch (status) {
      case "active":
        return "bg-emerald-500 shadow-emerald-500/50"
      case "pending":
        return "bg-amber-500 shadow-amber-500/50"
      case "resolved":
        return "bg-slate-400 shadow-slate-400/50"
      default:
        return "bg-slate-400 shadow-slate-400/50"
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-slate-50 to-white">
      {/* Chat List Header */}
      <div className="p-4 border-b border-border bg-white/80 backdrop-blur-sm">
        <h2 className="font-bold text-lg bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Conversations
        </h2>
        <p className="text-sm text-slate-600">
          {filteredChats.length} {filteredChats.length === 1 ? "conversation" : "conversations"}
        </p>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.length === 0 ? (
          <div className="p-4 text-center text-slate-600">
            {searchQuery ? "No conversations match your search" : "No conversations yet"}
          </div>
        ) : (
          <div className="p-2 space-y-2">
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                className={cn(
                  "p-4 rounded-2xl transition-all duration-300 animate-scale-hover cursor-pointer",
                  "bg-white/90 backdrop-blur-sm border border-slate-200 shadow-lg hover:shadow-xl",
                  selectedChatId === chat.id &&
                    "bg-gradient-to-r from-purple-100 to-pink-100 border-purple-300 shadow-purple-200/50",
                )}
                onClick={() => onChatSelect(chat.id)}
              >
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className="relative">
                    <Avatar className="w-12 h-12 ring-2 ring-white shadow-lg">
                      <AvatarFallback className="bg-gradient-to-br from-purple-200 to-pink-200 text-purple-800 font-bold">
                        {getInitials(chat.customerName)}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={cn(
                        "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white shadow-lg",
                        getStatusColor(chat.status),
                      )}
                    />
                  </div>

                  {/* Chat Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-sm truncate text-slate-800">{chat.customerName}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-medium">
                          {formatDistanceToNow(chat.timestamp, { addSuffix: true })}
                        </span>
                        {chat.unreadCount > 0 && (
                          <Badge className="bg-purple-600 text-white text-xs px-2 py-0.5 min-w-[20px] h-5 rounded-full flex items-center justify-center shadow-lg animate-bounce-subtle">
                            {chat.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 truncate mb-2 font-medium">{chat.lastMessage}</p>

                    {/* Tags and Order ID */}
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      {chat.orderId && (
                        <Badge variant="outline" className="text-xs border-purple-300 text-purple-700 bg-purple-50">
                          {chat.orderId}
                        </Badge>
                      )}
                      {chat.tags.slice(0, 2).map((tag) => (
                        <Badge
                          key={tag}
                          className="text-xs bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border-blue-200"
                        >
                          {tag}
                        </Badge>
                      ))}
                      {chat.tags.length > 2 && (
                        <Badge className="text-xs bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border-emerald-200">
                          +{chat.tags.length - 2}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Agent Assignment */}
                      <Select
                        value={chat.assignedAgent || ""}
                        onValueChange={(value) => handleAssignAgent(chat.id, value)}
                      >
                        <SelectTrigger className="h-7 text-xs flex-1 max-w-[140px] rounded-xl bg-white border-slate-300 text-slate-700">
                          <div className="flex items-center gap-1">
                            <UserPlus className="w-3 h-3 text-purple-600" />
                            <SelectValue placeholder="Assign agent" />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          {mockAgents.map((agent) => (
                            <SelectItem key={agent.id} value={agent.name}>
                              <div className="flex items-center gap-2">
                                <div
                                  className={cn(
                                    "w-2 h-2 rounded-full shadow-sm",
                                    agent.status === "online"
                                      ? "bg-emerald-500"
                                      : agent.status === "busy"
                                        ? "bg-amber-500"
                                        : "bg-slate-400",
                                  )}
                                />
                                {agent.name}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      {/* Reminder Button */}
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 px-2 text-xs bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-300 text-orange-700 hover:from-orange-100 hover:to-yellow-100 rounded-xl"
                        onClick={(e) => {
                          e.stopPropagation()
                          alert(`Reminder set for ${chat.customerName}`)
                        }}
                      >
                        <Clock className="w-3 h-3 mr-1" />
                        Remind
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
